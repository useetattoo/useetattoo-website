// GET /api/gc/admin/report?from=YYYY-MM-DD&to=YYYY-MM-DD — everything for the printable report.
// Period figures use the sale date (activated_at) and the booking date (gc_tx.created_at), both
// inclusive, as Berlin calendar days (timestamps are stored in UTC). "Now" figures (open balance,
// blank cards, expiring) are as of today.
import { GC } from '../../../../server/giftcards/config.js';
import { json, bad, handle, db, isAdmin, today } from '../../../../server/giftcards/util.js';

const isDay = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '');

// UTC instant of 00:00 Berlin time on the given day (handles summer / winter time).
function berlinMidnight(day) {
  const [y, m, d] = day.split('-').map(Number);
  const g = Date.UTC(y, m - 1, d);
  const f = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Berlin', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' });
  const p = Object.fromEntries(f.formatToParts(new Date(g)).map((x) => [x.type, x.value]));
  const offset = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - g;
  return new Date(g - offset).toISOString();
}
const nextDay = (day) => new Date(Date.parse(day + 'T12:00:00Z') + 864e5).toISOString().slice(0, 10);

export const onRequestGet = handle(async ({ request, env }) => {
  if (!(await isAdmin(env, request))) return bad('login', 401);
  const u = new URL(request.url);
  const from = u.searchParams.get('from'), to = u.searchParams.get('to');
  if (!isDay(from) || !isDay(to) || from > to) return bad('period');
  const a = berlinMidnight(from), b = berlinMidnight(nextDay(to)); // [a, b) in UTC
  const DB = await db(env);
  const q = (sql, ...p) => DB.prepare(sql).bind(...p);
  const sale = `status NOT IN ('inactive','void') AND activated_at >= ? AND activated_at < ?`;
  const [tot, bySource, byDesign, sold, redeemed, sales, redemptions, voids, now, expiring, blanks] = await DB.batch([
    q(`SELECT
        COALESCE(SUM(CASE WHEN is_bonus=0 THEN initial_value END),0) sold_value,
        COALESCE(SUM(CASE WHEN is_bonus=0 THEN 1 END),0) sold_count,
        COALESCE(SUM(CASE WHEN is_bonus=1 THEN initial_value END),0) bonus_value,
        COALESCE(SUM(CASE WHEN is_bonus=1 THEN 1 END),0) bonus_count
      FROM gc_cards WHERE ${sale}`, a, b),
    q(`SELECT source k, COUNT(*) n, SUM(initial_value) v FROM gc_cards WHERE ${sale} AND is_bonus=0 GROUP BY source ORDER BY v DESC`, a, b),
    q(`SELECT edition k, COUNT(*) n, SUM(initial_value) v FROM gc_cards WHERE ${sale} AND is_bonus=0 GROUP BY edition ORDER BY v DESC`, a, b),
    q(`SELECT t.staff k, COUNT(*) n, SUM(t.amount) v FROM gc_tx t JOIN gc_cards c ON c.code=t.code
       WHERE t.kind='activate' AND c.is_bonus=0 AND t.created_at >= ? AND t.created_at < ? GROUP BY t.staff ORDER BY v DESC`, a, b),
    q(`SELECT staff k, COUNT(*) n, -SUM(amount) v FROM gc_tx WHERE kind='redeem' AND created_at >= ? AND created_at < ? GROUP BY staff ORDER BY v DESC`, a, b),
    q(`SELECT code, activated_at, source, edition, format, initial_value, is_bonus, sold_by, buyer_name, recipient_name
       FROM gc_cards WHERE ${sale} ORDER BY activated_at LIMIT 1000`, a, b),
    q(`SELECT t.code, t.created_at, -t.amount amount, t.balance_after, t.staff, t.note, c.is_bonus FROM gc_tx t LEFT JOIN gc_cards c ON c.code=t.code
       WHERE t.kind='redeem' AND t.created_at >= ? AND t.created_at < ? ORDER BY t.created_at LIMIT 1000`, a, b),
    q(`SELECT t.code, t.created_at, t.staff, t.note, c.initial_value, c.is_bonus FROM gc_tx t LEFT JOIN gc_cards c ON c.code=t.code
       WHERE t.kind='void' AND t.created_at >= ? AND t.created_at < ? ORDER BY t.created_at`, a, b),
    q(`SELECT
        COALESCE(SUM(CASE WHEN status='active' AND expires_at >= ? THEN balance END),0) open_balance,
        COALESCE(SUM(CASE WHEN status='active' AND is_bonus=0 AND expires_at >= ? THEN balance END),0) open_paid,
        COALESCE(SUM(CASE WHEN status='active' AND expires_at >= ? THEN 1 END),0) open_count
      FROM gc_cards`, today(), today(), today()),
    q(`SELECT code, balance, expires_at, recipient_name, is_bonus FROM gc_cards WHERE status='active' AND expires_at BETWEEN ? AND date(?, '+60 day') ORDER BY expires_at`, today(), today()),
    q(`SELECT edition k, COUNT(*) n FROM gc_cards WHERE status='inactive' GROUP BY edition`),
  ]);
  const redeemedTotal = redemptions.results.reduce((s, r) => s + r.amount, 0);
  return json({
    ok: true, from, to, today: today(),
    totals: { ...tot.results[0], redeemed_value: redeemedTotal, redeemed_count: redemptions.results.length, void_count: voids.results.length },
    bySource: bySource.results, byDesign: byDesign.results, sold: sold.results, redeemed: redeemed.results,
    sales: sales.results, redemptions: redemptions.results, voids: voids.results,
    now: now.results[0], expiring: expiring.results, blanks: blanks.results,
    designs: Object.fromEntries(GC.designs.map((d) => [d.id, d.name])),
  });
});
