// built:true → page is generated this round. Others appear in listings only.
export const artists = [
  {
    slug: 'josef', name: 'Josef', built: true,
    portrait: '/images/artists/Josef-Profile.webp',
    folder: 'Josef',
    book: 'https://book.useetattoo.com/josef',
    // ND-432 (niloo 16.11, prerequisite 2): on Josef's own page every booking button
    // opens Fresha with Josef pre-selected (employeeId=3319240), the same link as the
    // approved Google Ads sitelink (ND-428). Elsewhere `book` stays unchanged.
    pageBook: 'https://www.fresha.com/a/usee-tattoo-studio-berlin-neue-kantstrasse-6-hrwzrip0/booking?menu=true&pId=1394031&dppub=true&employeeId=3319240',
    // ND-432 consultation block. DE text = ADS-CRO HANDOFF 30.10, section 6,
    // lines 1-5 verbatim; line 6 (rating) omitted until niloo supplies a sourced figure.
    // EN added 21.12.2026 (Hossein: both languages must match); translation of the DE text.
    consult: {
      de: {
        h: 'Foto-Realismus in Schwarz-Grau. Schon im Gespräch zeigt dir Josef, wo Licht und Schatten auf deiner Haut sitzen müssen, damit das Motiv wie ein Foto wirkt.',
        intro: 'Das Gespräch kostet nichts. Abgerechnet wird ab dem Tattoo-Termin.',
        lines: [
          'Ohne das Gespräch müsste Josef raten, was du dir vorstellst. Deshalb steht es am Anfang und nicht auf der Rechnung.',
          'Vor Ort in Charlottenburg oder per Video, wenn du nicht in Berlin bist.',
          'Die Skizze entsteht im Gespräch, vor deinen Augen.',
          'Am Ende kennst du den Festpreis und die Zahl der Sitzungen.',
          'Ab der Beratung schreibst du direkt mit Josef, für Fragen und für jede Änderung an der Skizze, bis zum Tattoo-Tag.',
          'Die Anzahlung wird erst mit dem Tattoo-Termin fällig und von deinem Endpreis abgezogen.',
        ],
        cta: 'Beratung anfragen',
      },
      en: {
        h: 'Photo-realism in black and grey. Already in the consultation, Josef shows you where light and shadow have to sit on your skin so the piece reads like a photograph.',
        intro: 'The consultation costs nothing. Billing starts with the tattoo appointment.',
        lines: [
          'Without the conversation, Josef would have to guess what you have in mind. That is why it comes first and is not on the bill.',
          'At the studio in Charlottenburg or by video if you are not in Berlin.',
          'The sketch is made during the conversation, in front of you.',
          'At the end you know the fixed price and the number of sessions.',
          'From the consultation on, you message Josef directly, with questions and with any change to the design, right up to tattoo day.',
          'The deposit is only due with the tattoo appointment and is deducted from your final price.',
        ],
        cta: 'Request a consultation',
      },
    },
    // Josef mobile (2026-11-11, niloo CRITICAL): on phones the first screen shows his
    // work + the booking button instead of a full-screen portrait. Small 400x500
    // crops of real portfolio pieces (originals in /images/portfolio/Josef/, opened
    // in the lightbox on tap). Only artists with firstWorks get the mobile block,
    // so the other artist pages stay unchanged.
    firstWorks: [
      { src: '/images/artists/josef-first/josef-work-1.webp', full: '/images/portfolio/Josef/AAA_Josef_New_1.webp', alt: { de: 'Black & Grey Realistic, griechischer Statuen-Krieger', en: 'Black & grey realistic, Greek statue warrior' } },
      { src: '/images/artists/josef-first/josef-work-2.webp', full: '/images/portfolio/Josef/AAA_Josef_New_2.webp', alt: { de: 'Black & Grey Realistic, Statue mit Strahlenkranz', en: 'Black & grey realistic, statue with a sunburst halo' } },
      { src: '/images/artists/josef-first/josef-work-3.webp', full: '/images/portfolio/Josef/AAA_Josef_New_3.webp', alt: { de: 'Black & Grey Realistic, Buddha-Statue', en: 'Black & grey realistic, Buddha statue' } },
      { src: '/images/artists/josef-first/josef-work-4.webp', full: '/images/portfolio/Josef/AAA_Josef_New_4.webp', alt: { de: 'Black & Grey Realistic, Frauenporträt', en: 'Black & grey realistic, woman portrait' } },
      { src: '/images/artists/josef-first/josef-work-5.webp', full: '/images/portfolio/Josef/Josef_49.webp', alt: { de: 'Black & Grey Realistic, Totenkopf', en: 'Black & grey realistic, skull' } },
      { src: '/images/artists/josef-first/josef-work-6.webp', full: '/images/portfolio/Josef/AAA_Josef_New_5.webp', alt: { de: 'Black & Grey Realistic, Frauenporträt mit Drache', en: 'Black & grey realistic, woman portrait with a dragon' } },
    ],
    specialties: { de: 'Realistic · Black & Grey · Portraits · Maori · Japanese', en: 'Realistic · Black & Grey · Portraits · Maori · Japanese' },
    meta: {
      de: 'Josef hat Usee Tattoo mitaufgebaut und prägt bis heute die künstlerische Linie des Studios, spezialisiert auf Realismus in Schwarz-Grau, Porträts und Maori-Kunst.',
      en: 'Josef helped build Usee Tattoo and still shapes the studio\'s artistic direction today, specializing in black & grey realism, portraits, and Maori art.',
    },
    bio: {
      de: 'Josef hat Usee Tattoo mitaufgebaut und prägt bis heute die künstlerische Linie des Studios. Sein Schwerpunkt liegt auf Realismus in Schwarz-Grau, von Tierporträts über Gesichter bis zu großflächigen Sleeves, umgesetzt mit exakter Kontrolle über Licht, Schatten und Tiefe, damit ein Motiv wie eine Fotografie auf der Haut wirkt statt wie eine Zeichnung. Daneben bringt er seine Erfahrung in Maori-Kunst und seine wachsende Leidenschaft für japanische Tattoos in jede Beratung ein. Wie schon von Anfang an wählt Josef seine Projekte bewusst aus. In der Beratung klärt ihr Motiv, Stelle und Größe, und die Skizze entsteht vor deinen Augen. Wer ein Motiv sucht, das fotografische Tiefe und Präzision zeigt, ist bei Josef richtig.',
      en: 'Josef helped build Usee Tattoo and still shapes the studio\'s artistic direction today. His focus is realism in black & grey, from animal portraits to faces to large-scale sleeves, executed with exact control over light, shadow and depth so a piece reads like a photograph on skin rather than a drawing. He also brings his experience in Maori art and his growing passion for Japanese tattoos into every consultation. As he has from the start, Josef chooses his projects deliberately. In the consultation you settle motif, placement and size with him, and the sketch is made in front of you. If you\'re looking for a piece with photographic depth and precision, Josef is the artist for that.',
    },
  },
  {
    slug: 'cali', name: 'Cali', built: true,
    portrait: '/images/artists/Cali.webp',
    folder: 'Cali',
    book: 'https://book.useetattoo.com/cali',
    // ND-485 (niloo 19.11): Cali's buttons go to the on-page quick form, not Fresha.
    toForm: true,
    specialties: { de: 'Micro Realism · Fine Line · Conceptual', en: 'Micro Realism · Fine Line · Conceptual' },
    meta: {
      de: 'Cali ist seit der Eröffnung Teil von Usee Tattoo, bekannt für präzise Arbeit und feinste Details.',
      en: 'Cali began his journey at UseeTattoo when the studio first opened and has since become a standout artist. Known for his precise work and intricate details.',
    },
    bio: {
      de: 'Cali ist seit der Eröffnung Teil von Usee Tattoo und hat sich seither zu einem herausragenden Artist entwickelt. Bekannt für seine präzise Arbeit und feinsten Details, hat Cali ein Talent für moderne Tattoos mit zeitloser Note. Seine Designs greifen oft Statuen, historische Motive und zeitgenössische Interpretationen auf. Calis Fähigkeit, Tradition mit moderner Kunst zu verbinden, macht jedes Stück bedeutungsvoll und visuell fesselnd.',
      en: 'Cali began his journey at Usee Tattoo when the studio first opened and has since become a standout artist. Known for his precise work and intricate details, Cali has a talent for modern tattoos with a timeless touch. His designs often feature elements inspired by statues, historical motifs, and contemporary interpretations. Cali’s ability to blend tradition with modern artistry ensures that every piece he creates is both meaningful and visually captivating.',
    },
  },
  {
    slug: 'jvd', name: 'Jvd', built: true,
    portrait: '/images/artists/Javad.webp',
    folder: 'Jvd',
    book: 'https://book.useetattoo.com/jvd',
    specialties: { de: 'Micro Realism · Fine Line · Schriftzug', en: 'Micro Realism · Fine Line · Lettering' },
    meta: {
      de: 'Micro Realism und Fine Line bei Usee Tattoo in Berlin. Jvd bespricht mit dir vorab, welche Größe und welche Stelle dein Motiv braucht.',
      en: 'Micro realism and fine line at Usee Tattoo in Berlin. Jvd talks through with you beforehand which size and placement your piece needs.',
    },
    bio: {
      de: 'Jvd ist auf Micro Realism und Fine Line spezialisiert, zwei Stile, bei denen wenige Millimeter das Bild verändern. Er arbeitet mit reduzierter Nadeltiefe und bewusst gewählten Linienstärken. Bevor dein Motiv steht, klärt er mit dir, welche Größe und welche Stelle es braucht, damit die Details lesbar bleiben.',
      en: 'Jvd specializes in micro realism and fine line, two styles where a few millimeters change the picture. He works with reduced needle depth and deliberately chosen line weights. Before your piece is settled, he works out with you which size and placement it needs so the details stay readable.',
    },
  },
  {
    slug: 'nana', name: 'Nana', built: true,
    portrait: '/images/artists/Nazanin.webp',
    folder: 'Nana',
    book: 'https://book.useetattoo.com/piercing',
    piercing: true,
    specialties: { de: 'Piercing · Nippelpiercing · Septum · Lippe · Bauchnabel', en: 'Piercing · Nipple · Septum · Lip · Navel' },
    meta: {
      de: 'Nana ist unsere Piercing-Spezialistin bei Usee Tattoo Berlin. Jedes Piercing sticht sie mit steriler Einwegnadel, nie mit einer Piercing-Gun.',
      en: 'Nana is our piercing specialist. Every piercing is placed with a sterile single-use needle, never a gun.',
    },
    bio: {
      de: 'Nana ist unsere Piercing-Spezialistin und verbindet ihre herzliche Art mit fachkundigem Können. Von Ohr-Piercings (Helix, Tragus, Conch, Lobe) über Nasen- und Septum- bis zu Lippen- und Bauchnabel-Piercings sorgt sie für ein sicheres, stilvolles und angenehmes Erlebnis, kuratiert und nach Termin.',
      en: 'Nana is our piercing specialist, combining a warm approach with expert skill. From ear piercings (helix, tragus, conch, lobe) to nose, septum, lip and navel, she ensures a safe, stylish and comfortable experience, curated and by appointment, with a considered selection of fine jewellery.',
    },
  },
];

export const artistsBySlug = Object.fromEntries(artists.map((a) => [a.slug, a]));
