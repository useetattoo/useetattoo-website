// Cloudflare Pages Function (middleware) — runs on EVERY request, before
// functions/index.js and before public/_redirects.
//
// ND-136 (root-cause fix for ~49k non-indexed URLs; approved by niloo,
// Hub decision 2026-09-28):
//
// The legacy Joomla site used ?p=<post-id> links (e.g. /?p=55474,
// /de/?p=55474, /de/index.php?p=55474). The repo has no route or feature
// that reads a `p` query parameter for anything legitimate. Today these URLs
// are kept alive by redirects that preserve the query string, so Google keeps
// re-crawling thousands of stub URLs that only differ by a dead post id.
//
// Fix: any request carrying a `p` query parameter gets 410 Gone.
//
// utm_* and gclid are never touched: the query string is only checked for the
// single key `p`; every other request flows to context.next() unchanged.
//
// ND-602 (niloo, 2026-12-04): seasonal campaign pages (/weihnachten/, /neujahr/ …,
// data: src/data/campaigns.js) stay hidden from Google until their own start day
// and are indexed from that day on, with no rebuild needed. The static build
// contains all three states (teaser / live / ended); this middleware picks the
// state for TODAY (Europe/Berlin) at request time and
//   (1) before start and after end: <meta name="robots" content="noindex"> +
//       X-Robots-Tag: noindex; from the start day to the end day: indexable;
//   (2) removes the HTML of the other two states, so the raw HTML only carries
//       the current state's text (no offer/bonus text before the start);
//   (3) adds the campaign URL to /sitemap.xml only while the campaign is live;
//   (4) homepage /de/ and /en/: the campaign strip keeps only today's campaign.
// ?preview=pre|live|post (campaign page) and ?campaign=<slug> (homepage) still
// show everything for previews; a ?preview= page is always noindex.
import { campaigns } from '../src/data/campaigns.js';

const SITE = 'https://useetattoo.com';
const STATES = ['pre', 'live', 'post'];
const bySlug = Object.fromEntries(campaigns.map((c) => [c.slug, c]));

export function berlinToday(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(now);
}

export function campaignState(c, today) {
  if (today < c.start) return 'pre';
  if (today > c.end) return 'post';
  return 'live';
}

function deDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

// Meta description for the hidden states: only text that is already on the page.
function quietDescription(c, state) {
  const note = state === 'pre' ? `Diese Aktion startet am ${deDate(c.start)}.` : 'Diese Aktion ist beendet.';
  return `${c.sub.de} ${note} ${c.sub.en}`;
}

function isHtml(res) {
  return (res.headers.get('content-type') || '').includes('text/html');
}

function noindexHeaders(res) {
  const r = new Response(res.body, res);
  r.headers.set('X-Robots-Tag', 'noindex');
  return r;
}

const robotsMeta = {
  element(el) { el.append('<meta name="robots" content="noindex" />', { html: true }); },
};

function campaignPage(res, c, preview, today) {
  if (preview) {
    return new HTMLRewriter().on('head', robotsMeta).transform(noindexHeaders(res));
  }
  const state = campaignState(c, today);
  let rw = new HTMLRewriter();
  for (const s of STATES) {
    if (s !== state) rw = rw.on(`.cp-only-${s}`, { element(el) { el.remove(); } });
  }
  if (state === 'live') return rw.transform(res);
  const desc = quietDescription(c, state);
  rw = rw
    .on('head', robotsMeta)
    .on('meta[name="description"]', { element(el) { el.setAttribute('content', desc); } })
    .on('meta[property="og:description"]', { element(el) { el.setAttribute('content', desc); } });
  return rw.transform(noindexHeaders(res));
}

function homepage(res, today) {
  return new HTMLRewriter()
    .on('#campaignStrip .cs-item', {
      element(el) {
        const s = el.getAttribute('data-start');
        const e = el.getAttribute('data-end');
        if (!(s && e && today >= s && today <= e)) el.remove();
      },
    })
    .transform(res);
}

export function sitemapWithCampaigns(xml, today) {
  const live = campaigns.filter((c) => campaignState(c, today) === 'live');
  if (!live.length || !xml.includes('</urlset>')) return xml;
  const add = live
    .map((c) => `<url>\n<loc>${SITE}/${c.slug}/</loc>\n<lastmod>${c.start}</lastmod>\n</url>`)
    .join('\n');
  return xml.replace('</urlset>', `${add}\n</urlset>`);
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.searchParams.has('p')) {
    return new Response('Gone', {
      status: 410,
      headers: { 'content-type': 'text/plain;charset=UTF-8' },
    });
  }

  const path = url.pathname;
  const slugMatch = path.match(/^\/([a-z0-9-]+)\/?$/);
  const campaign = slugMatch && bySlug[slugMatch[1]];
  const isHome = path === '/de/' || path === '/en/';
  const isSitemap = path === '/sitemap.xml';
  if (!campaign && !isHome && !isSitemap) return context.next();

  const res = await context.next();
  if (res.status !== 200) return res;
  try {
    const today = berlinToday();
    if (isSitemap) {
      const xml = await res.text();
      const headers = new Headers(res.headers);
      headers.delete('content-length');
      return new Response(sitemapWithCampaigns(xml, today), { status: 200, headers });
    }
    if (!isHtml(res)) return res;
    if (campaign) {
      const preview = STATES.includes(url.searchParams.get('preview'));
      return campaignPage(res, campaign, preview, today);
    }
    if (url.searchParams.has('campaign')) return res;
    return homepage(res, today);
  } catch (e) {
    return res;
  }
}
