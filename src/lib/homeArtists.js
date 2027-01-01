// Homepage artists section: each artist with three works (small 400x500 crops that
// already exist for the artist pages). `pick` = which of the six first works to show.
import { artists } from '../data/artists.js';
import firstWorksData from '../data/firstWorks.json';

const pick = { josef: [3, 5, 1], cali: [1, 4, 2], jvd: [2, 3, 4], nana: [5, 3, 4] };

export function homeArtists(lang) {
  return artists.map((a) => {
    const all = a.firstWorks
      ? a.firstWorks.map((w) => ({ src: w.src, alt: w.alt[lang] }))
      : (firstWorksData[`artist-${a.slug}`] || []).map((w) => ({ src: w.src, alt: `${a.name}, Usee Tattoo` }));
    const works = (pick[a.slug] || [1, 2, 3]).map((n) => all[n - 1]).filter(Boolean);
    return {
      slug: a.slug,
      name: a.name,
      portrait: a.portrait,
      spec: a.specialties[lang],
      href: a.built ? `/${lang}/artists/${a.slug}/` : `/${lang}/#artists`,
      works,
    };
  });
}
