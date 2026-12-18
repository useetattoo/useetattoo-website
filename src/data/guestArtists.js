// Guest Artists switch.
// false = the guest artists page is off: not built, hidden from the menu, footer, sitemap and homepage,
// and /de|en/events/guest-artists/ redirects to past events (public/_redirects, remove those lines when switching back on).
export const guestArtistsActive = false;

// Guest artists to show on the page once it is active again (new artist goes here).
export const guestArtists = [];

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
