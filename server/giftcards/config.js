// Gift card settings — the ONE place to change amounts, offers and designs.
// Everything here is public business logic (no secrets). Secrets live in
// Cloudflare Pages environment variables, see GIFTCARDS.md.

export const GC = {
  currency: 'EUR',

  // Preset amounts shown as buttons on the shop page.
  amounts: [50, 100, 150, 200, 300],
  // Free amount the buyer can type in.
  customMin: 50,
  customMax: 2000,

  // Purchased value is valid 3 years, until 31 Dec of (year of purchase + 3)
  // (§§ 195, 199 BGB). Do not shorten without legal advice.
  validityYears: 3,

  // Printed cards ordered online (posted by the studio). false = the shop sells
  // digital cards only and shows printed cards as "coming soon". Turn on once the
  // printed cards are in the studio. Selling blank cards on the studio iPad is
  // not affected by this switch.
  physicalEnabled: true,
  shippingFee: 3.9, // Deutsche Post Standardbrief + Einschreiben Einwurf (tracked), from 1 Jan 2027: 1.15 + 2.35, plus envelope
  shipCountries: ['DE'], // flat fee covers Germany only

  // Digital delivery date can be chosen up to this many days ahead
  // (email provider limit is 30 days).
  maxDeliveryDays: 29,

  // Card designs (fronts). The buyer picks one in the shop; every card keeps the
  // design it was bought with (stored on the card as `edition`).
  //   always: true        on the shop all year (Classic, Birthday)
  //   windows: [[a, b]]   on the shop only between these dates (inclusive, Berlin time).
  //                       Add next year's dates here; nothing else has to change.
  //   layout 'voucher'    the studio's voucher fronts, A6 landscape (148:105). The site
  //                       writes the amount under "GIFT VOUCHER" and the two names bottom
  //                       left. inkTop / inkBottom: 'light' or 'dark' text for those spots.
  //                       narrow: true = little room for the names (Classic).
  //   layout 'plain'      older artwork: name + amount bottom left (Christmas 2026).
  //   teaser              one line for the small corner teaser that shows site-wide while a
  //                       seasonal design is on (src/components/GiftTeaser.astro). No teaser
  //                       text = no teaser for that design.
  // While a seasonal design is on, it is the one selected first; otherwise Classic.
  designs: [
    { id: 'classic', name: { de: 'Classic', en: 'Classic' }, image: '/images/giftcards/design-classic.jpg',
      layout: 'voucher', inkTop: 'light', inkBottom: 'dark', narrow: true, always: true },
    { id: 'birthday', name: { de: 'Geburtstag', en: 'Birthday' }, image: '/images/giftcards/design-birthday.jpg',
      layout: 'voucher', inkTop: 'dark', inkBottom: 'dark', always: true },
    { id: 'christmas-2026', name: { de: 'Christmas Edition', en: 'Christmas Edition' }, image: '/images/giftcards/edition-christmas-2026.jpg',
      layout: 'plain', windows: [['2026-11-24', '2026-12-31']],
      teaser: { de: 'Noch kein Geschenk? Ein Gutschein per E-Mail, in wenigen Minuten da.', en: 'Still need a gift? A gift card by email, there in minutes.' } },
    { id: 'valentine', name: { de: 'Valentinstag', en: "Valentine's Day" }, image: '/images/giftcards/design-valentine.jpg',
      layout: 'voucher', inkTop: 'light', inkBottom: 'light', windows: [['2027-01-20', '2027-02-14']],
      teaser: { de: 'Zum Valentinstag: ein Gutschein für Tattoo oder Piercing.', en: "For Valentine's Day: a gift card for a tattoo or piercing." } },
    { id: 'mother', name: { de: 'Muttertag', en: "Mother's Day" }, image: '/images/giftcards/design-mother.jpg',
      layout: 'voucher', inkTop: 'light', inkBottom: 'light', windows: [['2027-04-15', '2027-05-09']],
      teaser: { de: 'Zum Muttertag: ein Gutschein für Tattoo oder Piercing.', en: "For Mother's Day: a gift card for a tattoo or piercing." } },
    { id: 'father', name: { de: 'Vatertag', en: "Father's Day" }, image: '/images/giftcards/design-father.jpg',
      layout: 'voucher', inkTop: 'light', inkBottom: 'light', windows: [['2027-04-15', '2027-05-06']],
      teaser: { de: 'Zum Vatertag: ein Gutschein für Tattoo oder Piercing.', en: "For Father's Day: a gift card for a tattoo or piercing." } },
  ],
  // The design used where nobody picks one (blank printed cards, studio sales).
  get edition() { return defaultDesign(); },

  // "Gift for the giver" offer: buying at least `min` gives the BUYER a separate
  // bonus card of `bonus`. Highest matching rule wins. Bonus credit is free, so it
  // can expire earlier than paid credit. Bonus cards are personal to the buyer
  // (not transferable) so they cannot just be handed on with the gift.
  bonus: {
    activeFrom: '2026-11-24',
    activeUntil: '2026-12-31',
    expires: '2027-06-30',
    rules: [
      { min: 300, bonus: 50 },
      { min: 200, bonus: 25 },
    ],
  },

  // Staff that can sell and redeem at the studio (PINs are set in the admin page).
  staff: ['Josef', 'Nilou', 'Nana', 'Cali', 'JVD'],

  // Where order notifications (physical cards to post) are sent.
  studioEmail: 'info@useetattoo.com',
  siteUrl: 'https://useetattoo.com',
};

const berlinDay = (now = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(now);

// graceDays keeps a design valid a little past its last day, for buyers who had the page open.
export function designActive(d, now = new Date(), graceDays = 0) {
  if (d.always) return true;
  const day = berlinDay(now);
  const early = berlinDay(new Date(now.getTime() - graceDays * 864e5));
  return (d.windows || []).some(([a, b]) => day >= a && early <= b);
}
// Seasonal designs first, then the all-year ones.
export function activeDesigns(now = new Date()) {
  const on = GC.designs.filter((d) => designActive(d, now));
  return [...on.filter((d) => !d.always), ...on.filter((d) => d.always)];
}
export function defaultDesign(now = new Date()) {
  return activeDesigns(now)[0] || GC.designs[0];
}
export function designById(id) {
  return GC.designs.find((d) => d.id === id) || GC.designs[0];
}

export function bonusFor(amount, now = new Date()) {
  const b = GC.bonus;
  const day = now.toISOString().slice(0, 10);
  if (day < b.activeFrom || day > b.activeUntil) return 0;
  const rule = [...b.rules].sort((x, y) => y.min - x.min).find((r) => amount >= r.min);
  return rule ? rule.bonus : 0;
}

export function expiryFor(now = new Date()) {
  return `${now.getUTCFullYear() + GC.validityYears}-12-31`;
}

export function validAmount(n) {
  return Number.isInteger(n) && n >= GC.customMin && n <= GC.customMax;
}
