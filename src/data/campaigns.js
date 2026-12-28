// Seasonal campaigns Dec 2026 – Dec 2027 (Hossein, 2 Dec 2026).
// Each campaign has its own bilingual page at useetattoo.com/<slug> (the printed QR codes
// point there) and a short strip in the homepage hero. Pages and strip switch themselves
// on and off by date (Europe/Berlin), so nothing needs to be published by hand:
//   before `start`  -> "starts on …" teaser, no code shown
//   start … end     -> full campaign
//   after `end`     -> "this offer has ended" + booking link
// Dates are inclusive, format YYYY-MM-DD.
// Preview any state: /<slug>?preview=live (or pre / post). Homepage strip: /de/?campaign=<slug>.
// The discount codes are set up in Fresha with the same dates.

// Set this once the online gift card shop is live (e.g. '/gutscheine/'); until then the
// gift card buttons point to the contact page and say gift cards are available in the studio.
export const GIFT_URL = '/de/gift-cards/';

export const BOOK_URL = 'https://book.useetattoo.com/Consultation';
export const CONSULT_URL = 'https://book.useetattoo.com/online-consultation';

export const campaigns = [
  {
    slug: 'neujahr', start: '2027-01-01', end: '2027-01-31', theme: 'light', accent: '#7A5A22',
    eyebrow: { de: 'Neujahr 2027', en: 'New Year 2027' },
    title: { de: 'Neues Jahr, neues Tattoo.', en: 'New year, new tattoo.' },
    sub: { de: 'Buche im Januar und lass dich bis Ende März tätowieren.', en: 'Book in January and get tattooed by the end of March.' },
    offer: {
      label: { de: 'Dein Code', en: 'Your code' }, code: 'NEWINK27',
      de: '10 % auf deine Januar-Buchung.', en: '10% off when you book in January.',
      small: { de: 'Gültig für Buchungen vom 01.-31.01.2027, Termine bis 31.03.2027.', en: 'Valid for bookings from 1-31 Jan 2027, appointments until 31 Mar 2027.' },
    },
    details: [
      { label: { de: 'Beratung', en: 'Consultation' }, title: { de: 'Steht nicht auf der Rechnung', en: 'Not on the invoice' }, text: { de: 'Die Skizze entsteht im Gespräch, im Studio oder per Video. Ohne dieses Gespräch könnte dein Artist nur raten.', en: 'The sketch is made while you talk, in the studio or by video. Without that conversation your artist would only be guessing.' } },
      { label: { de: 'Artists', en: 'Artists' }, title: { de: 'Josef · Cali · Jvd · Nana', en: 'Josef · Cali · Jvd · Nana' }, text: { de: 'Sichere dir jetzt deinen Termin für den Jahresanfang.', en: 'Secure your appointment for the start of the year now.' } },
    ],
    ctas: ['book', 'consult'],
    banner: { de: 'Neues Jahr, neues Tattoo: 10 % mit Code NEWINK27, im Januar buchen.', en: 'New year, new tattoo: 10% off with code NEWINK27 when you book in January.' },
  },
  {
    slug: 'valentinstag', start: '2027-01-20', end: '2027-02-14', theme: 'light', accent: '#9E1B32',
    eyebrow: { de: 'Valentinstag 2027', en: "Valentine's Day 2027" },
    title: { de: 'Zwei Menschen, ein Motiv.', en: 'Two people, one design.' },
    sub: { de: 'Partner-Tattoos für Paare und beste Freund:innen.', en: 'Matching tattoos for couples and best friends.' },
    offer: {
      label: { de: 'Dein Code', en: 'Your code' }, code: 'LOVEINK27',
      de: 'Zu zweit buchen: 10 % für beide.', en: 'Book as a pair: 10% off for both.',
      small: { de: 'Gültig 20.01.-14.02.2027.', en: 'Valid 20 Jan to 14 Feb 2027.' },
    },
    details: [
      { label: { de: 'Couples Flash Day', en: 'Couples Flash Day' }, title: { de: 'Sa 13.02.2027', en: 'Sat 13 Feb 2027' }, text: { de: 'Kleine Partner-Motive ab 100 € pro Person.', en: 'Small matching designs from €100 per person.' } },
      { label: { de: 'Gutschein', en: 'Gift card' }, title: { de: 'Valentins-Edition', en: "Valentine's edition" }, text: { de: 'Gutscheine ab 50 €, für Tattoos und Piercings.', en: 'Gift cards from €50, for tattoos and piercings.' } },
    ],
    ctas: ['book', 'gift'],
    banner: { de: 'Valentinstag: Partner-Tattoos zu zweit, 10 % mit Code LOVEINK27.', en: "Valentine's: matching tattoos for two, 10% off with code LOVEINK27." },
  },
  {
    slug: 'frauentag', start: '2027-02-22', end: '2027-03-08', theme: 'light', accent: '#5B2A86',
    eyebrow: { de: 'Frauentag · 8. März 2027', en: "International Women's Day · 8 March 2027" },
    title: { de: 'Stärke, fein gezeichnet.', en: 'Strength, finely drawn.' },
    sub: { de: 'Fine-Line Week zum Internationalen Frauentag, 01.-06.03.2027.', en: "Fine-Line Week for International Women's Day, 1-6 March 2027." },
    offer: {
      label: { de: 'Dein Code', en: 'Your code' }, code: 'WOMENINK27',
      de: '10 % in der Fine-Line Week.', en: '10% off during Fine-Line Week.',
      small: { de: 'Gültig 22.02.-08.03.2027.', en: 'Valid 22 Feb to 8 Mar 2027.' },
    },
    details: [
      { label: { de: 'Fine-Line Week', en: 'Fine-Line Week' }, title: { de: '01.-06.03.2027', en: '1-6 March 2027' }, text: { de: 'Feine Flash-Motive über Stärke und Selbstausdruck.', en: 'Fine flash designs about strength and self-expression.' } },
      { label: { de: 'Flash', en: 'Flash' }, title: { de: 'ab 100 €', en: 'from €100' }, text: { de: 'Kleine Motive, großer Ausdruck.', en: 'Small designs, big expression.' } },
    ],
    ctas: ['book', 'consult'],
    banner: { de: 'Frauentag: Fine-Line Week 01.-06.03., 10 % mit Code WOMENINK27.', en: "Women's Day: Fine-Line Week 1-6 March, 10% off with code WOMENINK27." },
  },
  {
    slug: 'muttertag', start: '2027-04-19', end: '2027-05-09', theme: 'light', accent: '#3F5A36',
    eyebrow: { de: 'Vatertag & Muttertag 2027', en: "Father's & Mother's Day 2027" },
    title: { de: 'Ein Motiv für die Familie.', en: 'A design for the family.' },
    sub: { de: 'Gutscheine für Mama und Papa, oder zusammen tätowieren lassen.', en: 'Gift cards for mum and dad, or get tattooed together.' },
    offer: {
      label: { de: 'Dein Code', en: 'Your code' }, code: 'FAMILYINK27',
      de: 'Ab 2 Personen: 10 % für alle.', en: '2+ people booking together: 10% off for all.',
      small: { de: 'Gültig 19.04.-09.05.2027, ab 18 Jahren.', en: 'Valid 19 Apr to 9 May 2027, 18+ only.' },
    },
    details: [
      { label: { de: 'Family Flash Day', en: 'Family Flash Day' }, title: { de: 'Sa 08.05.2027', en: 'Sat 8 May 2027' }, text: { de: 'Passende Motive für die Familie, ab 18 Jahren.', en: 'Matching family designs, 18+ only.' } },
      { label: { de: 'Gutschein', en: 'Gift card' }, title: { de: 'Für Mama · Für Papa', en: 'For Mum · For Dad' }, text: { de: 'Ab 50 €, für Tattoos und Piercings.', en: 'From €50, for tattoos and piercings.' } },
    ],
    ctas: ['gift', 'book'],
    banner: { de: 'Vatertag & Muttertag: Gutscheine für Mama und Papa, Family Flash Day am 08.05.', en: "Father's & Mother's Day: gift cards for mum and dad, Family Flash Day on 8 May." },
  },
  {
    slug: 'pride', start: '2027-06-15', end: '2027-07-25', theme: 'light', accent: '#6E1E2B', rainbow: true,
    eyebrow: { de: 'Pride · CSD Berlin 2027', en: 'Pride · CSD Berlin 2027' },
    title: { de: 'Kunst für alle.', en: 'Art for everyone.' },
    sub: { de: 'Pride Flash Week bis zum CSD am 24. Juli.', en: 'Pride Flash Week leading up to CSD on 24 July.' },
    offer: {
      label: { de: 'Dein Code', en: 'Your code' }, code: 'PRIDEINK27',
      de: '10 % auf Pride Flash.', en: '10% off Pride flash.',
      small: { de: 'Gültig 15.06.-25.07.2027.', en: 'Valid 15 Jun to 25 Jul 2027.' },
    },
    details: [
      { label: { de: 'Pride Flash Week', en: 'Pride Flash Week' }, title: { de: '17.-24.07.2027', en: '17-24 July 2027' }, text: { de: 'Flash-Motive ab 100 €.', en: 'Flash designs from €100.' } },
      { label: { de: 'Usee Tattoo', en: 'Usee Tattoo' }, title: { de: 'Willkommen, wie du bist', en: 'Welcome as you are' }, text: { de: 'Usee ist ein sicherer Ort für alle.', en: 'Usee is a safe place for everyone.' } },
    ],
    ctas: ['book', 'consult'],
    banner: { de: 'Pride Flash Week 17.-24.07., 10 % mit Code PRIDEINK27.', en: 'Pride Flash Week 17-24 July, 10% off with code PRIDEINK27.' },
  },
  {
    slug: 'freitag13', start: '2027-07-30', end: '2027-08-13', theme: 'dark', accent: '#8C2F39', accentText: '#E08A7E',
    eyebrow: { de: 'Freitag, der 13.', en: 'Friday the 13th' },
    title: { de: '13 Motive. 113 €.', en: '13 designs. €113 each.' },
    sub: { de: 'Nur am Freitag, 13. August 2027.', en: 'Friday 13 August 2027 only.' },
    offer: {
      label: { de: 'Flash Day', en: 'Flash Day' }, code: null,
      de: 'Walk-in oder vorab buchen.', en: 'Walk in or book ahead.',
      small: { de: 'Wer zuerst kommt, sticht zuerst.', en: 'First come, first served.' },
    },
    details: [
      { label: { de: 'Datum', en: 'Date' }, title: { de: 'Fr 13.08.2027', en: 'Fri 13 Aug 2027' }, text: { de: '11-19 Uhr', en: '11 am to 7 pm' } },
      { label: { de: 'Preis', en: 'Price' }, title: { de: '113 €', en: '€113' }, text: { de: 'pro Motiv, fester Preis', en: 'per design, fixed price' } },
    ],
    ctas: ['book'],
    banner: { de: 'Freitag, der 13.: 13 Flash-Motive je 113 €, nur am 13.08.', en: 'Friday the 13th: 13 flash designs at €113 each, 13 Aug only.' },
  },
  {
    slug: 'halloween', start: '2027-10-11', end: '2027-10-31', theme: 'dark', accent: '#D9772B', accentText: '#E8954F', accentInk: '#16120F',
    eyebrow: { de: 'Halloween 2027', en: 'Halloween 2027' },
    title: { de: 'Im Dunkeln erzählt.', en: 'Stories told in the dark.' },
    sub: { de: 'Dark Flash Day am Samstag, 30.10.2027.', en: 'Dark Flash Day on Saturday 30 Oct 2027.' },
    offer: {
      label: { de: 'Dein Code', en: 'Your code' }, code: 'HALLOWINK27',
      de: '10 % auf Oktober-Buchungen.', en: '10% off October bookings.',
      small: { de: 'Gültig 11.-31.10.2027.', en: 'Valid 11-31 Oct 2027.' },
    },
    details: [
      { label: { de: 'Dark Flash Day', en: 'Dark Flash Day' }, title: { de: 'Sa 30.10.2027', en: 'Sat 30 Oct 2027' }, text: { de: 'Motive ab 100 €.', en: 'Designs from €100.' } },
      { label: { de: 'Stile', en: 'Styles' }, title: { de: 'Dark · Horror · Occult', en: 'Dark · Horror · Occult' }, text: { de: 'Von unseren Artists.', en: 'By our artists.' } },
    ],
    ctas: ['book'],
    banner: { de: 'Dark Flash Day am 30.10., 10 % mit Code HALLOWINK27.', en: 'Dark Flash Day on 30 Oct, 10% off with code HALLOWINK27.' },
  },
  {
    slug: 'blackfriday', start: '2027-11-26', end: '2027-11-29', theme: 'dark', accent: '#C9A44C', accentText: '#D8B868', accentInk: '#111111',
    eyebrow: { de: 'Black Friday · 26.-29.11.2027', en: 'Black Friday · 26-29 Nov 2027' },
    title: { de: 'Kein Rabatt auf Kunst.', en: 'No discount on art.' },
    sub: { de: 'Aber ein Geschenk dazu.', en: 'But a gift on top.' },
    offer: {
      label: { de: 'Gutschein-Bonus', en: 'Gift card bonus' }, code: null,
      de: 'Ab 100 € Gutscheinwert: 20 € extra.', en: 'Gift card of €100 or more: get €20 extra.',
      small: { de: 'Bonus gültig 03.01.-31.03.2028.', en: 'Bonus valid 3 Jan to 31 Mar 2028.' },
    },
    details: [
      { label: { de: 'Nur', en: 'Only' }, title: { de: '26.-29.11.2027', en: '26-29 Nov 2027' }, text: { de: 'Freitag bis Montag', en: 'Friday to Monday' } },
      { label: { de: 'Gutschein', en: 'Gift card' }, title: { de: 'ab 50 €', en: 'from €50' }, text: { de: 'Für Tattoos und Piercings.', en: 'For tattoos and piercings.' } },
    ],
    ctas: ['gift'],
    banner: { de: 'Black Friday: 20 € extra auf Gutscheine ab 100 €, nur 26.-29.11.', en: 'Black Friday: €20 extra on gift cards of €100+, 26-29 Nov only.' },
  },
  {
    slug: 'weihnachten', start: '2027-11-30', end: '2027-12-31', theme: 'light', accent: '#6E1E2B',
    eyebrow: { de: 'Weihnachten 2027', en: 'Christmas 2027' },
    title: { de: 'Verschenke Kunst.', en: 'Give art this Christmas.' },
    sub: { de: 'Gutscheine für Tattoos und Piercings, ab 50 €.', en: 'Gift cards for tattoos and piercings, from €50.' },
    offer: {
      label: { de: 'Bonus', en: 'Bonus' }, code: null,
      de: 'Ab 100 € Gutscheinwert: 15 € Bonus geschenkt.', en: 'Gift card of €100 or more: get a €15 bonus voucher.',
      small: { de: 'Bonus gültig 03.01.-29.02.2028.', en: 'Bonus valid 3 Jan to 29 Feb 2028.' },
    },
    details: [
      { label: { de: 'Winter Flash Day', en: 'Winter Flash Day' }, title: { de: 'Sa 18.12.2027', en: 'Sat 18 Dec 2027' }, text: { de: 'Kleine Winter-Motive ab 100 €.', en: 'Small winter designs from €100.' } },
      { label: { de: 'Code MERRYINK27', en: 'Code MERRYINK27' }, title: { de: '−10 %', en: '−10%' }, text: { de: 'Im Dezember buchen, im Januar oder Februar stechen lassen.', en: 'Book in December for an appointment in January or February.' } },
    ],
    ctas: ['gift', 'book'],
    banner: { de: 'Verschenke Kunst: Gutscheine ab 50 €, ab 100 € gibt es 15 € Bonus.', en: 'Give art: gift cards from €50, €15 bonus on €100 or more.' },
  },
];

export const campaignBySlug = Object.fromEntries(campaigns.map((c) => [c.slug, c]));
