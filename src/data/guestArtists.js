// Guest Artists switch.
// true  = the guest artists page is on: built, shown in the menu, footer, sitemap and on the homepage.
// false = the page is off: not built, hidden everywhere. When switching OFF, also add these 4 lines to
//         the top of public/_redirects so old links do not end on a 404:
//           /de/events/guest-artists /de/events/past-events/ 302
//           /de/events/guest-artists/ /de/events/past-events/ 302
//           /en/events/guest-artists /en/events/past-events/ 302
//           /en/events/guest-artists/ /en/events/past-events/ 302
export const guestArtistsActive = true;

const MIHAI = '/images/guest_artists/mihai-turuianu';

// Guest artists shown on /de|en/events/guest-artists/. The first one is also the homepage teaser.
// Text source: "Mihai Turuianu — Text für die Website (DE + EN) — 22.–29.04.2027", Stand 21.12.2026.
export const guestArtists = [
  {
    slug: 'mihai-turuianu',
    name: 'Mihai Turuianu',
    ig: 'turuianu.mihai',
    portrait: `${MIHAI}/profile.webp`,
    homeImg: `${MIHAI}/home-teaser.webp`,
    homeImgPos: 'center 10%', // which part of the image the wide desktop crop on the homepage shows
    // End of the residency (Berlin time, midnight after the last day). From this moment the page and the
    // homepage block switch by themselves to the "past" version below (script in src/components/GuestPast.astro).
    endsAt: '2027-04-30T00:00:00+02:00',
    // Interest that the contact form preselects on this page (must match an option in QuickForm.astro).
    formInterest: { de: 'Guest Artist / Event', en: 'Guest artist / event' },
    spec: {
      de: 'Black & Grey Realism · vom 22. bis 29. April 2027 bei Usee Tattoo',
      en: 'Black and grey realism · 22 to 29 April 2027 at Usee Tattoo',
    },
    metaTitle: {
      de: 'Mihai Turuianu, Black & Grey Realism, vom 22. bis 29. April 2027 bei Usee Tattoo',
      en: 'Mihai Turuianu, black and grey realism, 22 to 29 April 2027 at Usee Tattoo',
    },
    metaDescription: {
      de: 'Guest Artist Mihai Turuianu: Black & Grey Realism und Surrealism. Vom 22. bis 29. April 2027 bei Usee Tattoo in Berlin. Schick uns deine Idee und Referenzbilder.',
      en: 'Guest artist Mihai Turuianu: black and grey realism and surrealism. From 22 to 29 April 2027 at Usee Tattoo in Berlin. Send us your idea and reference images.',
    },
    text: {
      de: [
        'Mihai Turuianu baut seine Bilder aus zwei Welten. Ein Gesicht, so fein schattiert, dass du die Falten um die Augen und das Licht in der Pupille siehst, und direkt daneben tiefes Schwarz, Pinselspuren und Schrift, die das Motiv aufbrechen. Aus diesem Wechsel entsteht die Tiefe seiner Arbeiten.',
        'Er arbeitet in Black & Grey Realism und Surrealism, am liebsten auf großen Flächen. Bei Rücken, Beinen oder Brust folgt seine Komposition der Form des Körpers. Geboren in Bukarest, ist er lange durch Europa gereist. Heute ist er Resident Artist bei No Regrets in Bristol.',
        'Vom 22. bis 29. April 2027 arbeitet er bei Usee Tattoo in Berlin. Eine Sitzung geht von 12 bis 18 Uhr, größere Projekte brauchen oft zwei oder drei Sitzungen. Schick uns deine Idee und Referenzbilder. Mihai schaut sie sich an und sagt uns, wie viel Zeit dein Motiv braucht. Danach legen wir deine Termine fest.',
        'Mihai nimmt Black & Grey Realism und abstrakte schwarze Kompositionen an. Fine Line und Minimal-Tattoos macht er nicht.',
      ],
      en: [
        'Mihai Turuianu builds his images from two worlds. A face shaded so finely that you see the lines around the eyes and the light in the pupil, and right next to it deep black, brush strokes and lettering that break the image open. That contrast is where the depth in his work comes from.',
        'He works in black and grey realism and surrealism, and he is at his best on large areas. On backs, legs or chests his composition follows the shape of the body. Born in Bucharest, he travelled through Europe for years and is now a resident artist at No Regrets in Bristol.',
        'From 22 to 29 April 2027 he is working at Usee Tattoo in Berlin. A session runs from 12:00 to 18:00, and larger projects often need two or three sessions. Send us your idea and reference images. Mihai looks at them and tells us how much time your piece needs, then we set your dates.',
        'Mihai takes on black and grey realism and abstract black compositions. He does not do fine line or minimal tattoos.',
      ],
    },
    // Homepage teaser (sentences taken from the text above).
    home: {
      de: 'Black & Grey Realism und Surrealism, am liebsten auf großen Flächen. Vom 22. bis 29. April 2027 arbeitet Mihai Turuianu bei Usee Tattoo in Berlin.',
      en: 'Black and grey realism and surrealism, at his best on large areas. From 22 to 29 April 2027 Mihai Turuianu is working at Usee Tattoo in Berlin.',
    },
    // "Past" version, shown automatically after endsAt: the visitor sees that this is a look back.
    // Paragraphs 1 and 2 of the text stay; the booking paragraphs, the form button and WhatsApp are hidden.
    past: {
      keepParagraphs: 2,
      eyebrow: { de: 'Guest Artist · Rückblick', en: 'Guest Artist · Looking back' },
      spec: {
        de: 'Black & Grey Realism · 22. bis 29. April 2027 bei Usee Tattoo',
        en: 'Black and grey realism · 22 to 29 April 2027 at Usee Tattoo',
      },
      note: {
        de: 'Diese Residency ist vorbei. Mihai Turuianu war vom 22. bis 29. April 2027 als Guest Artist bei Usee Tattoo in Berlin.',
        en: 'This residency is over. Mihai Turuianu was a guest artist at Usee Tattoo in Berlin from 22 to 29 April 2027.',
      },
      home: {
        de: 'Black & Grey Realism und Surrealism auf großen Flächen. Mihai Turuianu war vom 22. bis 29. April 2027 als Guest Artist bei Usee Tattoo in Berlin.',
        en: 'Black and grey realism and surrealism on large areas. Mihai Turuianu was a guest artist at Usee Tattoo in Berlin from 22 to 29 April 2027.',
      },
      homeLink: { de: 'Zum Rückblick', en: 'Look back' },
      metaTitle: {
        de: 'Mihai Turuianu, Guest Artist bei Usee Tattoo, 22. bis 29. April 2027 (Rückblick)',
        en: 'Mihai Turuianu, guest artist at Usee Tattoo, 22 to 29 April 2027 (looking back)',
      },
      metaDescription: {
        de: 'Rückblick: Mihai Turuianu, Black & Grey Realism und Surrealism, war vom 22. bis 29. April 2027 als Guest Artist bei Usee Tattoo in Berlin.',
        en: 'Looking back: Mihai Turuianu, black and grey realism and surrealism, was a guest artist at Usee Tattoo in Berlin from 22 to 29 April 2027.',
      },
    },
    // Gallery, in this order. Works with well-known film or cartoon figures (13, 14, 15) stay at the very END:
    // management's note says they must never be the first image. They were on hold on 21.12.2026 and were
    // put back the same day after management's OK (Hossein).
    works: [
      { img: '01-portrait-child', alt: { de: 'Black & Grey Tattoo, Porträt eines lachenden Kindes', en: 'Black and grey tattoo, portrait of a laughing child' } },
      { img: '02-full-back', alt: { de: 'Black & Grey Rückentattoo mit drei bärtigen Männern, der mittlere mit Krone', en: 'Black and grey back tattoo of three bearded men, the one in the middle wearing a crown' } },
      { img: '03-hand-machine', alt: { de: 'Tattoo am Oberarm, zwei Hände halten eine Tätowiermaschine', en: 'Upper arm tattoo of two hands holding a tattoo machine' } },
      { img: '04-bear', alt: { de: 'Black & Grey Tattoo eines Bären mit aufgerissenem Maul', en: 'Black and grey tattoo of a bear with its jaws wide open' } },
      { img: '05-portrait-beard', alt: { de: 'Realistisches Tattoo, Gesicht eines alten Mannes mit langem Bart', en: 'Realistic tattoo, face of an old man with a long beard' } },
      { img: '06-chest', alt: { de: 'Brusttattoo mit bärtigen Gesichtern und dem Schriftzug «Banned»', en: 'Chest tattoo with bearded faces and the word "Banned"' } },
      { img: '07-sleeve', alt: { de: 'Sleeve in Schwarz-Grau mit Nonne, tiefem Schwarz und Schriftzügen', en: 'Black and grey sleeve with a nun, deep black areas and lettering' } },
      { img: '08-forearm-lettering', alt: { de: 'Unterarmtattoo, Flasche mit Smiley-Etikett und rumänischer Schriftzug', en: 'Forearm tattoo of a bottle with a smiley label and Romanian lettering' } },
      { img: '09-calf', alt: { de: 'Wadentattoo, helle Maske mit dunklen Lippen, von Händen gehalten', en: 'Calf tattoo of a pale mask with dark lips, held by hands' } },
      { img: '10-sleeve-lettering', alt: { de: 'Armtattoo mit Clownsgesicht und dem Schriftzug «Sometimes»', en: 'Arm tattoo with a clown face and the word "Sometimes"' } },
      { video: '11-back-lion', alt: { de: 'Video, Rückentattoo mit Löwe und Schriftzügen', en: 'Video, back tattoo with a lion and lettering' } },
      { video: '12-portrait', alt: { de: 'Video, realistisches Porträt eines lächelnden Mannes', en: 'Video, realistic portrait of a smiling man' } },
      { img: '13-leg', alt: { de: 'Beintattoo mit schreiendem Gesicht, der Zahl 5 und einer Comic-Ente', en: 'Leg tattoo with a screaming face, the number 5 and a cartoon duck' } },
      { img: '14-arm', alt: { de: 'Armtattoo mit grinsendem Gesicht, schreiender Frau und Zeitungsausschnitt', en: 'Arm tattoo with a grinning face, a screaming woman and a newspaper clipping' } },
      { img: '15-healed-fresh', alt: { de: 'Dasselbe Tattoo eines grinsenden Esels in zwei Aufnahmen nebeneinander', en: 'The same tattoo of a grinning donkey in two photos side by side' } },
    ].map((w) => (w.img
      ? { type: 'img', alt: w.alt, thumb: `${MIHAI}/${w.img}-thumb.webp`, full: `${MIHAI}/${w.img}.webp` }
      : { type: 'video', alt: w.alt, src: `${MIHAI}/${w.video}.mp4`, poster: `${MIHAI}/${w.video}-poster.webp` })),
  },
];

// BACKUP: the five past guest artists, removed from the site on 18.12.2026 at management's request.
// Kept for reference only; nothing imports this list. Their photos stay in public/images/guest_artists/.
export const pastGuestArtistsBackup = [
  { name: 'Ihara Sandoval', img: '/images/guest_artists/Past-artists/Ihara/Ihara-Profile.webp', when: 'April 2026', fromDe: 'Berlin', fromEn: 'Berlin', ig: 'soulsovivid',
    de: 'Spezialisiert auf konzeptionelle, abstrakte und Fine-Line-Tattoos. Ihara war für eine eintägige Gast-Residency bei uns, mit feinem Gespür für Emotion, Symbolik und zeitgenössisches Design.',
    en: 'Specializing in conceptual, abstract and fine line tattoos, Ihara joined us for a one-day guest residency, balancing emotion, symbolism and contemporary design.' },
  { name: 'Alex', img: '/images/guest_artists/Past-artists/Alex/Alex.webp', when: 'May 2026', fromDe: 'Berlin', fromEn: 'Berlin', ig: 'str.tatt',
    de: 'Konzeptioneller Mikro-Realismus und zeitgenössische Fine Line. Präzise Details, Symbolik und modernes visuelles Storytelling prägen Alex’ Handschrift.',
    en: 'Conceptual microrealism and contemporary fine line. Precise detail, symbolism and modern visual storytelling define Alex’s hand.' },
  { name: 'Marie · MLX', img: '/images/guest_artists/Past-artists/Marie/Marie.webp', when: 'April 2025', fromDe: 'Vosges, FR', fromEn: 'Vosges, FR', ig: 'mlxtattoo',
    de: 'Poetische Fine-Line-Arbeiten, inspiriert von floralen Elementen, Fantasy und Mythologie. Ein zweitägiger Gastaufenthalt aus den Vogesen.',
    en: 'Poetic fine line work inspired by floral elements, fantasy and mythology. A two-day guest spot from the Vosges.' },
  { name: 'Eric Waeny', img: '/images/guest_artists/guests_profile/EricWaeny.webp', when: 'August 2023', fromDe: 'Rio, BR', fromEn: 'Rio, BR', ig: 'ericwaeny',
    de: 'Beeindruckende Lettering-Tattoos, bekannt für Präzision und zeitlose, bedeutungsvolle Designs. Zwei Wochen im Studio.',
    en: 'Striking lettering tattoos, known for precision and timeless, meaningful designs. Two weeks at the studio.' },
  { name: 'Bruno Vitoi', img: '/images/guest_artists/guests_profile/BrunoVitoi.webp', when: 'May 2023', fromDe: 'Rio, BR', fromEn: 'Rio, BR', ig: 'brunavitoi',
    de: 'Zwei Wochen voller herzlicher, persönlicher Designs.',
    en: 'Two weeks of heartfelt, personal designs.' },
];
