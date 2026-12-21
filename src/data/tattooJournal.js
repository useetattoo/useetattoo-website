// Tattoo Journal (ND-346c / ND-347b / ND-377 / ND-380).
// Text source: Inbox file "Usee-Tattoo_Journal-Nachsorge_3-Artikel_DE-EN_v2.3_2026-11-11"
// (SEO Content, based on v2.2 approved by niloo 28.10.2026 + her answers 9.11.2026).
// DO NOT edit the wording here; send changes back to SEO Content.
//
// Slugs differ per language (ND-377, niloo 11.11.2026), so every article carries
// slug.de and slug.en and the pages pass explicit alternates to Base.
//
// Body format: array of sections { h?, c: [ 'paragraph' | { ul: [] } | { ol: [] } ] }.
// Inline links inside a paragraph: [[a1|anchor text]] points at another article in the
// same language; [[/de/walk-in/|anchor]] at a site path. **x** = bold lead-in.
// { klaerung: '…' } = open question for niloo, rendered in the PREVIEW ONLY: it must be
// answered or deleted before merge (KLAERUNG_OPEN below then becomes false).
//
// Links to /de/verheilte-tattoos/ and /en/healed-tattoos/ stay INACTIVE until that
// page is live (v2.3 "Technische Punkte"): flip HEALED_PAGE_LIVE then.
export const HEALED_PAGE_LIVE = false;
export const KLAERUNG_OPEN = false;

// ND-425 (niloo 16.11.2026, AS-135): A1 fresh / A2 healed, same piece, client consent given.
// Alt text style-first, no artist name (brand rule). Second-Skin (a2) stays without a photo.
const IMG_FRESH_HERO = { src: '/images/journal/tattoo-frisch-16x9.webp', w: 1600, h: 900, alt: { de: 'Black-&-Grey-Realism-Porträt-Tattoo am Unterarm, frisch gestochen', en: 'Black and grey realism portrait tattoo on the forearm, freshly done' } };
const IMG_FRESH = { src: '/images/journal/tattoo-frisch.webp', w: 1200, h: 1500, alt: IMG_FRESH_HERO.alt };
const IMG_HEALED = { src: '/images/journal/tattoo-abgeheilt.webp', w: 1200, h: 1500, alt: { de: 'Dasselbe Black-&-Grey-Realism-Porträt-Tattoo am Unterarm, abgeheilt', en: 'The same black and grey realism portrait tattoo on the forearm, healed' } };

// published: false keeps an article out of every page, the overview and the sitemap.
// ND-673 (niloo 17.12.2026): p1 price, p2 portrait reference, p3 cover-up (ND-612 Batch 1)
// replace the unpublished p1 draft of 12.11.2026. ctaHref = where the article's one CTA goes.
// FAQ answers may carry [[/path/|anchor]] links (plain text in the FAQPage schema).
const allTattooJournal = [
  {
    id: 'a1',
    series: 'aftercare',
    slug: { de: 'tattoo-nachsorge', en: 'tattoo-aftercare' },
    metaTitle: {
      de: 'Tattoo-Nachsorge Berlin: die ersten vier Wochen | Usee Tattoo',
      en: 'Tattoo Aftercare Berlin: The First Four Weeks | Usee Tattoo',
    },
    metaDesc: {
      de: 'In Woche zwei entstehen viele vermeidbare Schäden: Kratzen, Duschgel, zu viel Creme. Was in vier Wochen passiert, was normal ist und wann du dich meldest.',
      en: 'Much avoidable damage happens in week two: scratching, shower gel, too much cream. What happens over four weeks, what is normal and when to get in touch.',
    },
    label: { de: 'Nachsorge', en: 'Aftercare' },
    h1: {
      de: 'Tattoo-Nachsorge: was in den ersten vier Wochen wirklich passiert',
      en: 'Tattoo aftercare: what really happens in the first four weeks',
    },
    readTime: { de: '6 Min.', en: '6 min' },
    heroImg: IMG_FRESH_HERO,
    extraLinks: [
      { href: { de: '/de/styles/fine-line/', en: '/en/styles/fine-line/' }, text: { de: 'Fine Line Tattoo Berlin', en: 'Fine Line Tattoo Berlin' } },
    ],
    body: {
      de: [
        { c: [
          'Ein Tattoo ist am Tag des Termins nicht fertig. Es ist eine Wunde mit Farbe darin. Was in den nächsten vier Wochen mit dieser Wunde passiert, entscheidet mit darüber, wie die Linien in zehn Jahren aussehen.',
          'Schäden an frischen Tattoos entstehen oft in Woche zwei: durch Kratzen, durch Duschgel, durch zu viel Creme. Hier steht, was in jeder Phase passiert und was du in dieser Phase tust.',
        ] },
        { h: 'Tag 0 bis Tag 5: die Second-Skin bleibt drauf', c: [
          'Die Second-Skin bleibt bei uns drei bis fünf Tage drauf. Das ist unser Protokoll für den normalen Verlauf, keine Zahl von der Verpackung. Am Tresen sagen wir Pflaster dazu.',
          'Der Film ist atmungsaktiv und von außen wasserdicht. Unter ihm entsteht ein feuchtes Milieu. Das macht Schorfbildung unwahrscheinlicher, und was keinen Schorf bildet, kann auch nicht aufreißen.',
          'In diesen Tagen tust du nichts. Duschen ist erlaubt, langes Duschen nicht. Bei langem Duschen kann sich der Rand lösen. Duschgel und Shampoo laufen nicht über den Film.',
          'Flüssigkeit unter dem Film ist normal. Das ist Wundwasser mit etwas Farbe darin.',
          'Früher runter muss die Second-Skin, wenn die Haut darunter rot wird oder juckt oder wenn der Film an einer Kante undicht wird. Dann sofort, nicht am nächsten Tag. Die Einzelheiten stehen in [[a2|Second-Skin auf dem frischen Tattoo]].',
        ] },
        { h: 'Das Abnehmen', c: [
          'Unter der Dusche, mit lauwarmem Wasser. Erst durchweichen lassen, dann langsam und parallel zur Haut abziehen. Nicht senkrecht nach oben, nicht in einem Ruck: Schnelles Abziehen kann die Haut in der Heilung verletzen. Wer sich das nicht zutraut, kommt damit ins Studio. Das dauert fünf Minuten.',
        ] },
        { h: 'Woche 1 bis Woche 2: nur Wasser, sehr wenig Creme', c: [
          'Ab dem Tag, an dem der Film runter ist, für zwei Wochen:',
          { ul: [
            'Nur Wasser auf dem Tattoo, kein Duschgel, kein Shampoo.',
            'Einmal täglich eine sehr dünne Schicht Tattoo-Pflegecreme aus der Apotheke oder einem Fachgeschäft. Dünn heißt: Die Haut glänzt danach nicht.',
            'Nicht kratzen. Es wird jucken, und das ist die Phase, in der viele Tattoos Schaden nehmen.',
          ] },
          'Was du in dieser Zeit siehst, ist nicht das Ergebnis. Warum, steht in [[a3|Wann du dein Tattoo beurteilen darfst]].',
        ] },
        { h: 'Woche 3 bis Woche 4: die Haut arbeitet weiter', c: [
          'Die Oberfläche ist geschlossen, darunter ist die Heilung nicht fertig. Jetzt gilt noch: kein Schwimmbad, kein See, keine Sauna, keine direkte Sonne auf dem Tattoo, und enge Kleidung reibt an Rippen, Fuß und Innenarm mehr als anderswo.',
          'Sonne gehört zu den größten Belastungen für ein verheiltes Tattoo, und ihre Wirkung summiert sich über die Jahre. Nach der Heilung gehört Lichtschutz auf das Tattoo, jeden Sommer.',
        ] },
        { h: 'Wenn du auf Pflaster reagierst, sag es vorher', c: [
          'Manche Haut reagiert auf den Klebstoff des Films. Wer schon weiß, dass er auf Pflaster oder Wundauflagen reagiert, sagt das vor dem Termin. Dann arbeiten wir von Anfang an anders.',
          'Ohne Film gilt in den ersten zwei bis drei Tagen nach dem Termin: nicht duschen, nur mit einem feuchten Tuch tupfen, danach eine dünne Schicht Tattoo-Pflegecreme. Einzelheiten in [[a2|Second-Skin auf dem frischen Tattoo]].',
        ] },
        { h: 'Nachkontrolle und Nachstechen: gehören dazu, ohne Zeitlimit', c: [
          'Haut hält Pigment unterschiedlich. Zwei Menschen, dieselbe Nadel, dieselbe Tiefe: Nach vier Wochen sieht es nicht gleich aus. Das ist Biologie, kein Fehler.',
          'Deshalb ist ein Tattoo erst nach der Abheilung fertig, nicht auf dem Stuhl. Nachkontrolle und, wenn eine Stelle es braucht, Nachstechen gehören bei jedem Tattoo aus unserem Studio dazu, ohne Aufpreis und ohne Zeitlimit, wenn die Pflegehinweise befolgt wurden. Nicht als Aktion, sondern als Standard, weil die Arbeit sonst nicht abgeschlossen ist.',
          { img: IMG_HEALED },
        ] },
        { h: 'Wann du dich meldest', c: [
          'Bei zunehmenden Schmerzen, sich ausbreitender Rötung, eitrigem Ausfluss oder Fieber solltest du die Beschwerden zeitnah ärztlich abklären lassen. Das ist keine Frage der Optik und keine Aufgabe, die ein Studio übernimmt.',
          'Bei Unsicherheit über die normale Heilung kannst du uns zusätzlich ein Foto schicken. Das kostet dich zwei Minuten, wir schauen es uns an.',
        ] },
      ],
      en: [
        { c: [
          'A tattoo is not finished on the day of the appointment. It is a wound with ink in it. What happens to that wound over the next four weeks helps decide how the lines look in ten years.',
          'Damage to fresh tattoos often happens in week two: scratching, shower gel, too much cream. This is what happens in each phase, and what you do in it.',
        ] },
        { h: 'Day 0 to day 5: the second skin stays on', c: [
          'With us, the second skin stays on for three to five days. That is our protocol for a normal healing, not a number from the packaging. At the counter we just call it the plaster.',
          'The film is breathable and waterproof from the outside. Underneath it, the skin stays moist. That makes scabbing less likely, and what does not scab cannot crack open.',
          'During these days you do nothing. Showering is fine, long showers are not. A long shower can loosen the edge. Shower gel and shampoo run off the film.',
          'Fluid under the film is normal. It is wound fluid with a little ink in it.',
          'The second skin comes off early if the skin underneath turns red or itches, or if the film starts leaking at an edge. Then straight away, not the next day. The details are in [[a2|Second skin on a fresh tattoo]].',
        ] },
        { h: 'Taking it off', c: [
          'In the shower, with lukewarm water. Let it soak through first, then peel slowly and parallel to the skin. Not straight up, not in one pull: peeling fast can injure healing skin. If you would rather not do it yourself, come to the studio. It takes five minutes.',
        ] },
        { h: 'Week 1 to week 2: water only, very little cream', c: [
          'From the day the film comes off, for two weeks:',
          { ul: [
            'Only water on the tattoo. No shower gel, no shampoo.',
            'Once a day, a very thin layer of tattoo aftercare cream from a pharmacy or a specialist shop. Thin means the skin does not shine afterwards.',
            'Do not scratch. It will itch, and this is the phase in which many tattoos get damaged.',
          ] },
          'What you see during this time is not the result. Why is explained in [[a3|When you can judge your tattoo]].',
        ] },
        { h: 'Week 3 to week 4: the skin is still working', c: [
          'The surface has closed. Underneath, healing is not finished. Still no pool, no lake, no sauna, no direct sun on the tattoo, and tight clothing rubs harder on ribs, feet and inner arms than anywhere else.',
          'Sun is one of the biggest strains on a healed tattoo, and its effect adds up over the years. Once healed, the tattoo gets sun protection, every summer.',
        ] },
        { h: 'If you react to plasters, tell us before', c: [
          'Some skin reacts to the adhesive of the film. If you already know you react to plasters or wound dressings, tell us before the appointment. Then we work differently from the start.',
          'Without the film, for the first two to three days after the appointment: no showering, only dab the tattoo with a damp cloth, then a thin layer of tattoo aftercare cream. Details in [[a2|Second skin on a fresh tattoo]].',
        ] },
        { h: 'Follow-up check and touch-up: part of the work, no time limit', c: [
          'Skin holds ink differently. Two people, the same needle, the same depth: after four weeks it does not look the same. That is biology, not a mistake.',
          'That is why a tattoo is finished after it has healed, not in the chair. A follow-up check and, if a spot needs it, a touch-up are part of every tattoo from our studio, at no extra cost and with no time limit, provided the aftercare guidance was followed. Not as a promotion, but as the standard, because otherwise the work is not complete.',
          { img: IMG_HEALED },
        ] },
        { h: 'When to get in touch', c: [
          'If pain increases, redness spreads, there is pus or you develop a fever, have it checked by a doctor promptly. That is not a question of looks, and not something a studio should handle.',
          'If you are unsure whether healing is normal, you can also send us a photo. It takes you two minutes, and we will look at it.',
        ] },
      ],
    },
    faq: {
      de: [
        ['Wie lange bleibt die Second-Skin auf dem Tattoo?', 'Bei uns drei bis fünf Tage im normalen Verlauf. Früher nur dann, wenn die Haut darunter rot wird oder juckt oder wenn der Film an einer Kante undicht wird.'],
        ['Darf ich mit der Second-Skin duschen?', 'Ja. Der Film ist von außen wasserdicht. Lange Duschen können den Rand lösen. Duschgel und Shampoo laufen nicht über den Film.'],
        ['Ist Flüssigkeit unter dem Film ein schlechtes Zeichen?', 'Nein. Das ist Wundwasser mit etwas Farbe darin und gehört zur Heilung.'],
        ['Wie oft creme ich mein Tattoo ein?', 'Einmal täglich, sehr dünn, ab dem Tag, an dem der Film runter ist, für zwei Wochen. Eine Tattoo-Pflegecreme aus der Apotheke oder einem Fachgeschäft reicht. Die Haut soll danach nicht glänzen.'],
        ['Ist Nachstechen bei Usee Tattoo inklusive?', 'Ja, bei jedem Tattoo, ohne Aufpreis und ohne Zeitlimit, wenn die Pflegehinweise befolgt wurden. Haut hält Pigment unterschiedlich, deshalb ist ein Tattoo erst nach der Abheilung fertig. Was sonst schon im Preis steckt, steht im Artikel [[/de/journal/tattoo-preise-berlin/|Was kostet ein Tattoo in Berlin?]]'],
        ['Wann darf ich wieder ins Schwimmbad oder in die Sauna?', 'Frühestens nach vier Wochen. Die Oberfläche schließt sich früher, die Heilung darunter nicht.'],
      ],
      en: [
        ['How long does the second skin stay on a tattoo?', 'With us, three to five days in a normal healing. Earlier only if the skin underneath turns red or itches, or if the film starts leaking at an edge.'],
        ['Can I shower with the second skin on?', 'Yes. The film is waterproof from the outside. Long showers can loosen the edge. Shower gel and shampoo run off the film.'],
        ['Is fluid under the film a bad sign?', 'No. It is wound fluid with a little ink in it, and part of healing.'],
        ['How often do I put cream on my tattoo?', 'Once a day, very thin, from the day the film comes off, for two weeks. A tattoo aftercare cream from a pharmacy or specialist shop is enough. The skin should not shine afterwards.'],
        ['Is a touch-up included at Usee Tattoo?', 'Yes, for every tattoo, at no extra cost and with no time limit, provided the aftercare guidance was followed. Skin holds ink differently, so a tattoo is finished once it has healed. What else the price already includes is in our article [[/en/journal/tattoo-cost-berlin/|How much does a tattoo cost in Berlin?]]'],
        ['When can I go swimming or to the sauna again?', 'After four weeks at the earliest. The surface closes sooner; the healing underneath does not.'],
      ],
    },
  },
  {
    id: 'a2',
    series: 'aftercare',
    slug: { de: 'second-skin-tattoo', en: 'second-skin-tattoo' },
    metaTitle: {
      de: 'Second-Skin nach dem Tattoo: was sie macht | Usee Tattoo Berlin',
      en: 'Second Skin After a Tattoo: What It Does | Usee Tattoo Berlin',
    },
    metaDesc: {
      de: 'Wundwasser unter der Folie ist normal. Rötung an den Rändern nicht. Was die Second-Skin leistet, wie sie abgeht und wann sie früher runter muss.',
      en: 'Fluid under the film is normal. Redness at the edges is not. What the second skin does, how it comes off and when it has to come off early.',
    },
    label: { de: 'Second-Skin', en: 'Second skin' },
    h1: {
      de: 'Second-Skin auf dem frischen Tattoo: was sie macht und was nicht',
      en: "Second skin on a fresh tattoo: what it does and what it doesn't",
    },
    readTime: { de: '5 Min.', en: '5 min' },
    extraLinks: [],
    body: {
      de: [
        { c: [
          'Wenn du das Studio verlässt, klebt ein durchsichtiger Film auf deinem Tattoo. Am Tresen nennen wir ihn Pflaster, im Handel heißt er Second-Skin. Er kommt bei uns auf jedes Tattoo, außer deine Haut reagiert auf den Klebstoff.',
          'Die meisten Fragen der ersten Woche drehen sich um diesen Film: Darf ich damit duschen? Warum ist da Flüssigkeit drunter? Wann kommt er ab? Hier stehen die Antworten, in der Reihenfolge, in der sie auftauchen.',
        ] },
        { h: 'Was die Second-Skin ist', c: [
          'Ein dünner, elastischer Wundfilm aus der Wundversorgung, später in die Tattoo-Arbeit übernommen. Was er in der Regel leistet:',
          { ul: [
            'Er ist atmungsaktiv: Sauerstoff kommt an die Haut, überschüssige Feuchtigkeit geht nach außen.',
            'Er ist von außen wasserdicht: Duschwasser kommt nicht rein.',
            'Er schützt vor Reibung: Kleidung scheuert nicht direkt auf dem frischen Tattoo.',
            'Er hält ein feuchtes Milieu: Das macht Schorfbildung unwahrscheinlicher.',
          ] },
          'Der wichtigste Punkt ist der letzte. Ein Schorf ist eine Kruste, die reißen kann, und jeder Riss kann Farbe mitnehmen. Unter der Second-Skin bildet sich seltener einer. Einzelheiten hängen vom verwendeten Produkt ab.',
        ] },
        { h: 'Was die Second-Skin nicht tut', c: [
          'Sie heilt nicht schneller, als deine Haut heilen kann. Sie ersetzt keine Nachsorge. Und sie funktioniert nur, solange sie dicht ist: Ein Film mit gelöster Kante schützt nicht mehr, er hält nur noch Feuchtigkeit fest, wo sie nicht hingehört.',
        ] },
        { h: 'Drei bis fünf Tage, und warum wir das so machen', c: [
          'Bei uns bleibt die Second-Skin im normalen Verlauf drei bis fünf Tage drauf. Das ist unser Protokoll. Die Spanne hat einen Grund: Stelle und Größe entscheiden. Ein Unterarm liegt ruhig, ein Fuß nicht. Große, schattierte Flächen, besonders mit viel Schwarz, geben mehr Wundwasser ab als eine feine Linie und kommen früher an die Grenze des Films.',
        ] },
        { h: 'Flüssigkeit darunter ist normal', c: [
          'Unter dem Film sammelt sich eine trübe Flüssigkeit, oft in der Farbe des Tattoos. Das ist Wundwasser mit Pigmentresten. Es sieht nach einem Problem aus und ist keines. Ein Problem ist es erst, wenn der Film die Menge nicht mehr hält und an einer Kante austritt. Dann kommt er ab. Nicht nachkleben und nicht mit einem zweiten Pflaster abdichten.',
        ] },
        { h: 'Wann die Second-Skin früher runter muss', c: [
          'Drei Situationen, in allen dreien nimmst du sie sofort ab, nicht am nächsten Tag:',
          { ol: [
            'Rötung oder Juckreiz unter dem Film, meist zuerst an den Rändern. Das kann eine Reaktion auf den Klebstoff sein.',
            'Der Film löst sich an einer Kante oder wird undicht.',
            'Der Schmerz nimmt zu statt ab, die Haut rötet sich stärker oder es kommt Fieber dazu. Dann lass es zeitnah ärztlich abklären.',
          ] },
          'Punkt 1 betrifft nicht viele Menschen. Wer aber schon weiß, dass er auf Pflaster oder Wundauflagen reagiert, hat ein höheres Risiko. Diese Information gehört vor den Termin. Sag es am Tresen, dann arbeiten wir von Anfang an anders.',
        ] },
        { h: 'Ohne Second-Skin: so pflegst du in den ersten Tagen', c: [
          'Wenn du auf den Klebstoff reagierst (Juckreiz, Rötung), nimmst du den Film ab. Dann gilt: In den ersten zwei bis drei Tagen nach dem Termin nicht duschen. Das Tattoo nur mit einem feuchten Tuch reinigen, nicht wischen, sondern tupfen. Danach eine dünne Schicht Tattoo-Pflegecreme.',
        ] },
        { h: 'So nimmst du sie ab', c: [
          'Hier entsteht der meiste vermeidbare Schaden der ganzen Heilung, und er entsteht in zehn Sekunden.',
          { ol: [
            'Unter der Dusche, lauwarmes Wasser.',
            'Den Film erst durchweichen lassen. Nicht am trockenen Film ziehen.',
            'Langsam und parallel zur Hautoberfläche abziehen, nicht senkrecht nach oben.',
            'Danach die Haut nur mit Wasser abspülen, nicht rubbeln.',
          ] },
          'Ein Ruck kann die Haut in der Heilung verletzen. Bei Schmerz, zunehmender Rötung oder Juckreiz beim Abnehmen: aufhören, einweichen lassen und melden. Wer unsicher ist, kommt damit ins Studio.',
        ] },
        { h: 'Und danach', c: [
          'Die weitere Pflege steht in [[a1|Tattoo-Nachsorge: die ersten vier Wochen]]. Kurz: zwei Wochen nur Wasser auf dem Tattoo und einmal täglich eine sehr dünne Schicht Pflegecreme.',
        ] },
      ],
      en: [
        { c: [
          'When you leave the studio, a clear film is stuck over your tattoo. At the counter we call it the plaster; in the shops it is sold as second skin. It goes on every tattoo we do, unless your skin reacts to the adhesive.',
          'Most questions in the first week are about this film: Can I shower with it? Why is there fluid under it? When does it come off? Here are the answers, in the order they come up.',
        ] },
        { h: 'What the second skin is', c: [
          'A thin, elastic wound film from medical wound care, later adopted for tattoo work. What it usually does:',
          { ul: [
            'It is breathable: oxygen reaches the skin, excess moisture escapes.',
            'It is waterproof from the outside: shower water stays out.',
            'It protects against friction: clothing does not rub directly on the fresh tattoo.',
            'It keeps the skin moist: that makes scabbing less likely.',
          ] },
          'The last point matters most. A scab is a crust that can crack, and every crack can take ink with it. Under the second skin, scabs form less often. Details depend on the product used.',
        ] },
        { h: "What the second skin doesn't do", c: [
          'It does not heal faster than your skin can heal. It does not replace aftercare. And it only works while it is sealed: a film with a loose edge no longer protects, it just traps moisture where it does not belong.',
        ] },
        { h: 'Three to five days, and why we do it this way', c: [
          'With us, the second skin stays on for three to five days in a normal healing. That is our protocol. The range has a reason: placement and size decide. A forearm stays still, a foot does not. Large, shaded areas, especially with a lot of black, release more wound fluid than a fine line and reach the limit of the film sooner.',
        ] },
        { h: 'Fluid underneath is normal', c: [
          'A cloudy fluid collects under the film, often in the colour of the tattoo. It is wound fluid with traces of ink. It looks like a problem and is not one. It becomes a problem only when the film can no longer hold it and it leaks at an edge. Then the film comes off. Do not re-stick it and do not seal it with a second plaster.',
        ] },
        { h: 'When the second skin has to come off early', c: [
          'Three situations. In all three, you take it off straight away, not the next day:',
          { ol: [
            'Redness or itching under the film, usually first at the edges. This can be a reaction to the adhesive.',
            'The film lifts at an edge or starts leaking.',
            'Pain increases instead of easing, redness gets stronger, or you develop a fever. Then have it checked by a doctor promptly.',
          ] },
          'Point 1 does not affect many people. But if you already know you react to plasters or wound dressings, your risk is higher. That information belongs before the appointment. Tell us at the counter, and we work differently from the start.',
        ] },
        { h: 'Without the second skin: how to care for the first days', c: [
          'If you react to the adhesive (itching, redness), take the film off. Then: no showering for the first two to three days after the appointment. Clean the tattoo only with a damp cloth. Dab, do not wipe. Then a thin layer of tattoo aftercare cream.',
        ] },
        { h: 'How to take it off', c: [
          'This is where most of the avoidable damage of the entire healing happens, and it happens in ten seconds.',
          { ol: [
            'In the shower, lukewarm water.',
            'Let the film soak through first. Never pull at a dry film.',
            'Peel slowly and parallel to the skin, not straight up.',
            'Afterwards rinse the skin with water only. Do not rub.',
          ] },
          'One sharp pull can injure healing skin. If there is pain, increasing redness or itching while you peel: stop, let it soak and get in touch. If you are unsure, come to the studio.',
        ] },
        { h: 'And after that', c: [
          'Further care is in [[a1|Tattoo aftercare: the first four weeks]]. In short: two weeks of only water on the tattoo, and once a day a very thin layer of aftercare cream.',
        ] },
      ],
    },
    faq: {
      de: [
        ['Was ist eine Second-Skin beim Tattoo?', 'Ein dünner, elastischer Wundfilm aus der Wundversorgung. Er ist atmungsaktiv, von außen wasserdicht und hält ein feuchtes Milieu, das Schorfbildung unwahrscheinlicher macht. Bei uns kommt er auf jedes Tattoo, es sei denn, die Haut reagiert auf den Klebstoff.'],
        ['Warum ist Flüssigkeit unter der Second-Skin?', 'Das ist Wundwasser mit Pigmentresten. Es gehört zur Heilung. Erst wenn der Film die Menge nicht mehr hält und an einer Kante austritt, kommt er ab.'],
        ['Kann ich die Second-Skin nachkleben, wenn sie sich löst?', 'Nein. Ein undichter Film schützt nicht mehr. Dann wird er abgenommen und die normale Pflege beginnt früher.'],
        ['Wie nehme ich die Second-Skin ab, ohne die Haut zu verletzen?', 'Unter der Dusche mit lauwarmem Wasser, erst durchweichen lassen, dann langsam und parallel zur Haut abziehen. Nicht senkrecht und nicht in einem Ruck.'],
        ['Was mache ich bei Juckreiz oder Rötung unter dem Film?', 'Abnehmen, sofort. Das kann eine Reaktion auf den Klebstoff sein. Wer schon weiß, dass er auf Pflaster reagiert, sagt das vor dem Termin.'],
        ['Was mache ich, wenn ich auf die Second-Skin reagiere?', 'Den Film abnehmen. In den ersten zwei bis drei Tagen nach dem Termin nicht duschen. Das Tattoo nur mit einem feuchten Tuch reinigen, nicht wischen, sondern tupfen. Danach eine dünne Schicht Tattoo-Pflegecreme.'],
      ],
      en: [
        ['What is a second skin on a tattoo?', 'A thin, elastic wound film from medical wound care. It is breathable, waterproof from the outside and keeps the skin moist, which makes scabbing less likely. It goes on every tattoo we do, unless the skin reacts to the adhesive.'],
        ['Why is there fluid under the second skin?', 'It is wound fluid with traces of ink, and part of healing. Only when the film can no longer hold it and it leaks at an edge does the film come off.'],
        ['Can I re-stick the second skin if it lifts?', 'No. A leaking film no longer protects. It comes off, and normal aftercare starts earlier.'],
        ['How do I take off the second skin without hurting the skin?', 'In the shower with lukewarm water. Let it soak through, then peel slowly and parallel to the skin. Not straight up and not in one pull.'],
        ['What do I do about itching or redness under the film?', 'Take it off, straight away. This can be a reaction to the adhesive. If you already know you react to plasters, tell us before the appointment.'],
        ['What do I do if I react to the second skin?', 'Take the film off. No showering for the first two to three days after the appointment. Clean the tattoo only with a damp cloth. Dab, do not wipe. Then a thin layer of tattoo aftercare cream.'],
      ],
    },
  },
  {
    id: 'a3',
    series: 'aftercare',
    slug: { de: 'tattoo-beurteilen', en: 'judging-your-tattoo' },
    metaTitle: {
      de: 'Wann du dein Tattoo beurteilen darfst | Usee Tattoo Berlin',
      en: 'When You Can Judge Your Tattoo | Usee Tattoo Berlin',
    },
    metaDesc: {
      de: 'In Woche zwei sieht ein Tattoo häufig schlechter aus als am Tag danach. Der verlässliche Zeitpunkt für ein Urteil ist Woche vier bis sechs. Warum das so ist.',
      en: 'In week two a tattoo often looks worse than the day after. The reliable moment to judge it is week four to six. Here is why.',
    },
    label: { de: 'Heilung', en: 'Healing' },
    h1: {
      de: 'Wann du dein Tattoo beurteilen darfst und wann nicht',
      en: "When you can judge your tattoo and when you can't",
    },
    readTime: { de: '5 Min.', en: '5 min' },
    heroPair: [IMG_FRESH, IMG_HEALED],
    extraLinks: [
      { href: { de: '/de/erstes-tattoo/', en: '/en/erstes-tattoo/' }, text: { de: 'Erstes Tattoo', en: 'First tattoo' } },
    ],
    healedLink: { de: 'Verheilte Tattoos ansehen', en: 'See healed tattoos' },
    healedHref: { de: '/de/verheilte-tattoos/', en: '/en/healed-tattoos/' },
    body: {
      de: [
        { c: [
          'Am Tag nach dem Termin sieht ein Tattoo oft am besten aus. In Woche zwei sieht es häufig am schlechtesten aus. Beides ist nicht das Ergebnis.',
          'Viele Nachrichten, die uns mit „ist da etwas schiefgelaufen“ erreichen, kommen zwischen Tag acht und Tag vierzehn. Meist ist die Antwort dieselbe: Es ist Woche zwei. Deshalb steht hier, was in welcher Woche typisch zu sehen ist, damit du weißt, ob du gerade ein Problem siehst oder eine Phase.',
        ] },
        { h: 'Tag 1 bis Tag 5: das gute Bild', c: [
          'Unter der Second-Skin wirken die Linien meist scharf, das Schwarz tief, die Kontraste hoch. Die Haut ist noch angeschwollen und feucht, und beides lässt Farbe satter erscheinen, als sie abgeheilt sein wird. Das ist Optik, kein Maßstab.',
        ] },
        { h: 'Tag 6 bis Tag 14: die Phase, in der es oft am schlechtesten aussieht', c: [
          'Die Haut über dem Tattoo erneuert sich. Sie schuppt, sie ist trocken, sie wirkt stumpf. Über den Linien liegt häufig eine milchige Schicht, die alles unscharf macht. Im Englischen heißt sie „milk skin“.',
          'Typisch in dieser Woche:',
          { ul: [
            'Farben wirken blass und leicht grau',
            'Konturen wirken weich statt scharf',
            'einzelne Stellen sehen aus, als fehlte Pigment',
            'es juckt',
          ] },
          'Nichts davon ist ein Urteil. Die milchige Schicht ist neue Haut, und sie ist noch nicht durchsichtig.',
          'Gerade jetzt entscheiden kleine Fehler über das Ergebnis: Kratzen, Hautschuppen abziehen oder zu viel Creme können die Heilung beeinträchtigen.',
        ] },
        { h: 'Woche 3 bis Woche 4: es kommt zurück', c: [
          'Die Schuppung endet, die milchige Schicht wird klar, die Kontraste kommen zurück. Nicht auf das Niveau von Tag eins, sondern auf das Niveau, das bleibt. Jetzt siehst du zum ersten Mal etwas, das dem Endergebnis ähnelt.',
        ] },
        { h: 'Woche 4 bis Woche 6: der verlässliche Zeitpunkt', c: [
          'Hier wird beurteilt, nicht früher. Was jetzt zu sehen ist, ist das Tattoo: die Sättigung des Schwarz, die Sauberkeit der Linien, die Übergänge im Grau. Hat eine Stelle Pigment verloren, ist das an dieser Stelle sichtbar und nicht mehr über die ganze Fläche verteilt. Dafür gibt es die Nachkontrolle.',
        ] },
        { h: 'Warum die Nachkontrolle zur Arbeit gehört', c: [
          'Haut hält Pigment unterschiedlich. Zwei Menschen, dieselbe Nadel, dieselbe Tiefe, dieselbe Farbe: Nach fünf Wochen sieht es nicht gleich aus. Der Ellenbogen hält anders als der Unterarm, die Rippe anders als die Schulter.',
          'Deshalb ist ein Tattoo erst nach der Abheilung fertig, nicht auf dem Stuhl. Nachkontrolle und, wenn eine Stelle es braucht, Nachstechen gehören bei jedem Tattoo aus unserem Studio dazu, ohne Aufpreis und ohne Zeitlimit, wenn die Pflegehinweise befolgt wurden. Nicht als Aktion, sondern als Standard.',
        ] },
        { h: 'Was du uns schicken kannst, und wann', c: [
          'Wenn du unsicher bist, schick uns ein Foto. Damit wir etwas erkennen: Tageslicht, kein Blitz, keine Deckenlampe direkt darüber, ein Bild von der ganzen Fläche und eins von der Stelle, die dich stört.',
          'Und wenn der Schmerz nach Tag drei zunimmt, die Schwellung wächst, Ausfluss mit Geruch auftritt oder Fieber dazukommt, ist das keine Frage der Optik. Dann lass es zeitnah ärztlich abklären.',
        ] },
      ],
      en: [
        { c: [
          'The day after the appointment, a tattoo often looks its best. In week two, it often looks its worst. Neither is the result.',
          'Many messages that reach us asking "did something go wrong?" arrive between day eight and day fourteen. The answer is usually the same: it is week two. So here is what is typical in each week, so you know whether you are looking at a problem or a phase.',
        ] },
        { h: 'Day 1 to day 5: the good picture', c: [
          'Under the second skin, lines usually look sharp, black looks deep, contrast looks high. The skin is still swollen and moist, and both make the ink look richer than it will be once healed. That is optics, not a standard.',
        ] },
        { h: 'Day 6 to day 14: the phase when it often looks worst', c: [
          'The skin over the tattoo is renewing itself. It flakes, it is dry, it looks dull. A milky layer often sits over the lines and blurs everything. It is called "milk skin".',
          'Typical this week:',
          { ul: [
            'colours look pale and slightly grey',
            'outlines look soft instead of sharp',
            'some spots look as if ink is missing',
            'it itches',
          ] },
          'None of this is a verdict. The milky layer is new skin, and it is not transparent yet.',
          'This is exactly when small mistakes decide the result: scratching, peeling off flakes or too much cream can disturb the healing.',
        ] },
        { h: 'Week 3 to week 4: it comes back', c: [
          'The flaking ends, the milky layer clears, the contrast returns. Not to the level of day one, but to the level that stays. For the first time you see something close to the final result.',
        ] },
        { h: 'Week 4 to week 6: the reliable moment', c: [
          'This is when you judge it, not earlier. What you see now is the tattoo: the saturation of the black, the cleanness of the lines, the transitions in the grey. If a spot has lost ink, it shows in that spot and is no longer spread across the whole area. That is what the follow-up check is for.',
        ] },
        { h: 'Why the follow-up check is part of the work', c: [
          'Skin holds ink differently. Two people, the same needle, the same depth, the same ink: after five weeks it does not look the same. The elbow holds differently from the forearm, the ribs differently from the shoulder.',
          'That is why a tattoo is finished after it has healed, not in the chair. A follow-up check and, if a spot needs it, a touch-up are part of every tattoo from our studio, at no extra cost and with no time limit, provided the aftercare guidance was followed. Not as a promotion, but as the standard.',
        ] },
        { h: 'What you can send us, and when', c: [
          'If you are unsure, send us a photo. So we can actually see something: daylight, no flash, no ceiling light directly above, one picture of the whole area and one of the spot that bothers you.',
          'And if the pain increases after day three, the swelling grows, there is discharge with a smell or you develop a fever, it is not a question of looks. Then have it checked by a doctor promptly.',
        ] },
      ],
    },
    faq: {
      de: [
        ['Wann ist ein Tattoo vollständig abgeheilt?', 'Die Oberfläche schließt sich nach etwa zwei Wochen, die Heilung darunter braucht vier bis sechs. Beurteilt wird ab Woche vier.'],
        ['Warum sieht mein Tattoo in Woche zwei blass aus?', 'Über den Linien liegt häufig eine Schicht neuer, noch nicht durchsichtiger Haut. Sie macht Farben blass und Konturen weich und klärt sich meist in Woche drei bis vier.'],
        ['Mein Tattoo schuppt. Ist das normal?', 'Ja. Die Haut über dem Tattoo erneuert sich. Schuppen werden nicht abgezogen, sie fallen von selbst ab.'],
        ['Es sieht aus, als fehlt an einer Stelle Farbe. Was jetzt?', 'Vor Woche vier ist das kein verlässliches Urteil. Ab Woche vier schaust du dir die Stelle an und meldest dich für die Nachkontrolle.'],
        ['Kostet das Nachstechen extra?', 'Nein. Nachkontrolle und Nachstechen gehören bei jedem Tattoo zur Arbeit, ohne Aufpreis und ohne Zeitlimit, wenn die Pflegehinweise befolgt wurden. Ein Tattoo ist erst nach der Abheilung fertig.'],
      ],
      en: [
        ['When is a tattoo fully healed?', 'The surface closes after about two weeks; the healing underneath takes four to six. Judge it from week four.'],
        ['Why does my tattoo look pale in week two?', 'A layer of new, not yet transparent skin often sits over the lines. It makes colours pale and outlines soft, and usually clears in week three to four.'],
        ['My tattoo is flaking. Is that normal?', 'Yes. The skin over the tattoo is renewing itself. Do not peel the flakes; they fall off on their own.'],
        ['It looks like ink is missing in one spot. What now?', 'Before week four, that is not a reliable judgement. From week four, look at the spot and get in touch for the follow-up check.'],
        ['Does a touch-up cost extra?', 'No. A follow-up check and a touch-up are part of every tattoo, at no extra cost and with no time limit, provided the aftercare guidance was followed. A tattoo is finished once it has healed.'],
      ],
    },
  },
  {
    // ND-612 Batch 1 / ND-673 (niloo 17.12.2026). Text: Inbox "Usee-Tattoo_ND-673_Journal-Batch1_DEV-Fassung_DE-EN_2026-12-21" (SEO Content).
    id: 'p1',
    series: 'planning',
    slug: { de: "tattoo-preise-berlin", en: "tattoo-cost-berlin" },
    metaTitle: { de: "Was kostet ein Tattoo in Berlin? So entsteht der Preis", en: "How much does a tattoo cost in Berlin? How we price" },
    metaDesc: { de: "Kleine Motive ab 100 €. Alles andere bekommt seinen Festpreis in der Beratung, am Körper gemessen. Was ihn bestimmt und was bei Usee Tattoo schon drinsteckt.", en: "Small pieces from €100. Everything else gets its fixed price in the consultation, measured on your body. What drives it and what Usee Tattoo includes." },
    label: { de: "Preis", en: "Price" },
    h1: { de: "Was kostet ein Tattoo in Berlin?", en: "How much does a tattoo cost in Berlin?" },
    readTime: { de: "8 Min.", en: "8 min" },
    cta: { de: "Beratung buchen", en: "Book a consultation" },
    ctaHref: { de: "/de/consultation/", en: "/en/consultation/" },
    noWhatsApp: true,
    extraLinks: [],
    body: {
      de: [{"c": ["Die meisten Anfragen beginnen gleich, mit einem Foto auf dem Handy und der Frage, was das kostet. Bei Usee Tattoo kommt darauf fast immer eine Gegenfrage: Wo soll es sitzen, und wie groß darf es werden? Das ist kein Ausweichen. Ohne diese zwei Antworten wäre jeder Preis geraten. Hier steht, warum das so ist, wie aus deiner Idee ein fester Preis wird und was in diesem Preis schon steckt."]}, {"h": "Die kurze Antwort", "c": ["Kleine Motive, Fine Line und schlichte Schriftzüge beginnen bei 100 €. Sie passen in einen Walk-in-Termin. Alles, was einen eigenen Entwurf braucht, bekommt seinen festen Preis in der Beratung. Große Projekte werden in Sitzungen geplant. Du kennst den Preis, bevor du einen Termin bestätigst."]}, {"h": "Warum ein Foto allein keinen Preis ergibt", "c": ["Ein Motiv funktioniert nicht überall gleich. Manche Entwürfe brauchen eine Mindestgröße, damit feine Linien genug Raum zueinander haben und das Motiv über die Jahre gut lesbar bleibt. Andere passen erst ab einer bestimmten Größe zur Form des Unterarms oder der Schulter.", "Deshalb fragen wir bei jeder Anfrage zuerst nach Stelle und ungefährer Größe, und alles Weitere zur Größe klären wir in der Beratung. Bei größeren Motiven legt dein Artist die Größe fest. Der Entwurf wird nach der Beratung für genau diese Körperstelle und ihre Form gezeichnet, und jedes Element ist darauf abgestimmt. Bei Realism oder einem konzeptionellen Motiv lässt sich die Größe am Termin deshalb nicht einfach ändern, ohne dass Anatomie und Bildwirkung leiden. Wenn du dein Motiv größer oder kleiner möchtest, sag es in der Beratung, dann wird dafür entworfen.", "Bei Walk-ins und kleinen Motiven bis etwa 10 bis 15 cm, etwa Fine Line, Ornamental oder kleinen schattierten Motiven, drucken wir oft mehrere Größen aus, und du wählst direkt auf deiner Haut. Für eine verlässliche Einschätzung reicht hier oft schon ein Foto mit Stelle und Größe."]}, {"h": "Was den Preis bewegt", "c": ["**Größe und Detail.** Je mehr Schattierung und je feiner die Übergänge, desto mehr Arbeitszeit. Realism verlangt, Licht, Kontrast und weiche Übergänge bis in den kleinsten Schatten zu beherrschen. Micro Realism verlangt etwas anderes: zu entscheiden, welche Details wegfallen dürfen, damit das Motiv in kleiner Größe trotzdem wie das Original wirkt und nach der Heilung so bleibt. Klein heißt hier nicht weniger Können.", "**Die Körperstelle.** An empfindlichen Stellen braucht es mehr Pausen, und gearbeitet wird langsamer. Am Hals oder an der Flanke ist die Haut weicher und beweglicher. Dort braucht eine saubere Linie mehr Zeit.", "**Cover-ups.** Ein Motiv, das ein altes Tattoo abdecken soll, wird meist größer und dichter als das alte und braucht mehr Planung. Cover-ups planen wir deshalb wie große Projekte, in Sitzungen. Was ein Cover-up möglich macht und wo seine Grenzen liegen, steht im Artikel [[/de/journal/cover-up-tattoo/|Cover-up Tattoo]].", "**Farbe oder Black & Grey.** Bei großen Projekten hinkt dieser Vergleich, weil beide nach Sitzungen abgerechnet werden. Unterscheiden kann sich höchstens die Zahl der Sitzungen. Bei kleinen bis sehr kleinen Motiven kostet Farbe meist mehr als Fine Line oder Micro Realism in Black & Grey, und das hat handwerkliche Gründe. Farbe wird in die Haut gepackt, in mehreren langsamen Durchgängen, bis die Fläche ohne Lücken gleichmäßig gesättigt ist. Black & Grey baut Verläufe mit verdünntem Schwarz auf und kommt auf derselben Stelle meist mit weniger Durchgängen aus. Jeder Farbton ist ein eigener Arbeitsschritt, und Übergänge werden oft aus zwei Tönen gemischt. Helle Farben bleiben nur lesbar, wenn eine dunkle Kontur oder ein dunkler Schatten sie hält, deshalb besteht ein kleines Farbmotiv oft aus zwei Ebenen. Jeder weitere Durchgang reizt die Haut, und auf kleiner Fläche bleibt dafür wenig Spielraum. Bei einem kleinen Motiv fallen all diese Schritte auf wenige Quadratzentimeter. Wie gut ein Farbton sichtbar bleibt, hängt auch von deinem Hautton und seinem Unterton ab. Das schauen wir uns in der Beratung an deiner Haut an."]}, {"h": "Wie der feste Preis entsteht", "c": ["In der Beratung, mit dem Artist, der dein Tattoo sticht. Im Studio in Charlottenburg oder per Video.", {"ol": ["Deine Idee, deine Referenzen und was das Motiv für dich tragen soll.", "Stelle und Größe, am Körper gemessen.", "Der Entwurf. Auch eine fertige Vorlage wird für deinen Körper neu gezeichnet. Was auf einem Bildschirm gut aussieht, ist nicht immer stechbar und nicht immer schön, wenn es verheilt ist.", "Am Ende stehen das Konzept, der feste Preis und bei großen Projekten die Zahl der Sitzungen. Wenn du möchtest, auch gleich die Termine."]}, "Manchmal sagt ein Artist in der Beratung auch, dass ein Stil nicht seiner ist, und empfiehlt einen anderen Weg. Das gehört zu einem Gespräch, nach dem du sicher entscheiden sollst."]}, {"h": "Wenn sich die Idee danach ändert", "c": ["Große Projekte werden in Sitzungen geplant. Änderungen innerhalb dieser Sitzungen ändern den Preis nicht. Wächst das Projekt, etwa vom Unterarm bis zum Oberarm, wird der neue Teil gemeinsam neu geplant. Oft wird zuerst der vereinbarte Teil fertig gestochen. Der Entwurf ist von Anfang an so angelegt, dass er weitergehen kann.", "Bei einem einzelnen Motiv mit festem Preis ändert sich der Preis, wenn neue Elemente dazukommen oder aus Micro Realism ein größeres Realism-Motiv wird. Den neuen kennst du, bevor gestochen wird."]}, {"h": "Was im Preis steckt", "c": ["**Die Beratung und der Entwurf.** Sie stehen nicht auf der Rechnung, weil ein Tattoo ohne dieses Gespräch auf Vermutungen gebaut wäre. Am Tattoo-Tag sollst du mit einer fertigen Entscheidung ins Studio kommen.", "**Änderungen am Entwurf bis zum Termin.** Der Entwurf wird mit dir weiterentwickelt, bis er sich richtig anfühlt.", "**Die Platzierung, bis sie stimmt.** Dein Artist legt das Motiv an deinem Körper an und verschiebt, dreht oder passt es an, bis es mit der Form der Stelle mitgeht und du es genau dort sehen willst.", "**Second-Skin.** Eine dünne, transparente Folie schützt die frische Haut. Drei bis fünf Tage lang musst du dich um das Tattoo praktisch nicht kümmern, das übernimmt die Folie. Löst sie sich früher, ist das kein Risiko. Du nimmst sie ab und bekommst im Studio eine neue. Bei großen Projekten kommst du dafür am besten vorbei, weil sich eine große Folie allein schwer wechseln lässt. Bei kleinen Motiven kannst du auch eine zum Mitnehmen bekommen. Kannst du nicht ins Studio kommen, melde dich bei uns, und wir erklären dir, wie du das Tattoo ohne Folie schützt. Dafür gibt es gute Alternativen, die Pflege ist dann nur etwas aufwendiger. Mehr dazu im Artikel [[/de/journal/second-skin-tattoo/|Second-Skin auf dem frischen Tattoo]].", "**Die Nachkontrolle nach der Heilung.** Jede Haut heilt anders, und wie sie die Farbe angenommen hat, zeigt sich erst danach. Nicht jedes Tattoo braucht ein Nachstechen. Braucht eine Stelle es, ist es bei jedem Tattoo aus dem Studio ohne Aufpreis, wenn die Pflegehinweise befolgt wurden."]}, {"h": "Die Heilung: was in deiner Haut passiert", "c": ["Ein Tattoo ist eine kontrollierte Wunde. Die ersten Tage ist die Stelle warm, leicht geschwollen und gibt etwas klare Flüssigkeit mit Farbresten ab. Das ist normal. In den ersten Wochen schält sich die oberste Hautschicht, und die Stelle juckt. Kratzen oder Abziehen kann Farbe mitnehmen, weil Schorf und lose Haut Pigment enthalten können.", "Die äußere Hautschicht ist meist nach zwei bis drei Wochen geschlossen. Darunter arbeitet die Haut noch Monate weiter. Bei kleinen Motiven sehen wir uns das Ergebnis nach etwa vier bis fünf Wochen an, bei großen nach etwa ein bis zwei Monaten. Bei großen Projekten wie Sleeve, Bein oder Rücken kommst du ohnehin regelmäßig ins Studio, bis das Projekt fertig ist.", "Sonne, Reibung, Kratzen im Schlaf, bestimmte Medikamente oder eine Erkrankung wie Diabetes können die Heilung beeinflussen. Deshalb sehen wir uns jedes Tattoo nach der Heilung noch einmal an.", "Bis die Haut ganz verheilt ist, bleibst du aus Badewanne, Schwimmbad und Sauna heraus. Duschen ist in Ordnung. Direkte Sonne über mehrere Monate meiden, Kleidung schützt am besten. Nimmst du regelmäßig Medikamente oder hast du Diabetes, sprich vorher mit deiner Ärztin oder deinem Arzt und sag es uns in der Beratung. Weiterlesen: [[/de/journal/tattoo-nachsorge/|Tattoo-Nachsorge, die ersten vier Wochen]]."]}, {"h": "Die Anzahlung", "c": ["Fällig wird sie erst mit dem Tattoo-Termin.", "Die Anzahlung reserviert deinen Termin und die Zeit, die dein Artist schon vorher in deinen Entwurf steckt; sie wird mit dem Endpreis verrechnet. Musst du verschieben, sag rechtzeitig Bescheid. Bei einer Absage kann sie als Guthaben für ein anderes Projekt bleiben; bei kurzfristiger Absage oder Nichterscheinen wird sie nicht erstattet. Die Details bespricht dein Artist mit dir in der Beratung."]}, {"h": "Walk-in oder Beratung?", "c": ["Walk-in passt für kleine Motive bis etwa fünf Zentimeter, Fine Line oder etwas Größeres ohne aufwendigen Entwurf, also Motive, die in rund zwei Stunden fertig sind. Auch dann sprichst du vorher kurz mit dem Artist, und der Preis steht fest, bevor gestochen wird. Montag bis Samstag, 11 bis 19 Uhr, je nach Auslastung. Mehr dazu: [[/de/walk-in/|Walk-in Tattoo Berlin]].", "Die Beratung ist der bessere Weg, wenn dein Motiv einen eigenen Entwurf braucht, mehrere kleine Motive zusammengehören, es Realism, Micro Realism, Maori, Conceptual oder ein Cover-up ist, oder wenn du den Artist vorher kennenlernen möchtest. Wer viele Stunden mit jemandem verbringt, soll dort jede Änderung aussprechen können, auch die Position des Stencils."]}, {"h": "Du kommst aus einer anderen Stadt oder aus dem Ausland?", "c": ["Die Beratung läuft auch online, direkt mit deinem Artist. Ihr lernt euch kennen, findet die Idee, und der Entwurf entsteht im Austausch. Du bekommst ihn zugeschickt und kannst Änderungen sagen. Gib dir danach Zeit, um zu sehen, ob das Motiv zu dir passt. Die Termine planen wir dann um deine Reise herum, damit das Tattoo in deine Tage in Berlin passt."]}, {"h": "Große Projekte: Sleeves, Beine und Rückenmotive", "c": ["Sie entstehen über mehrere Sitzungen. Eine Sitzung umfasst etwa sechs Stunden reine Arbeitszeit, manchmal etwas mehr, aber nur bis zu einer Grenze, weil der Körper danach Erholung braucht. Pausen gehören dazu und gehen nicht von dieser Zeit ab.", "Meist planen wir zwei Sitzungen direkt hintereinander und danach eine Pause, in der die Haut heilt, sofern dein Körper das gut mitmacht. Wenn du anreist oder ein langes Projekt hast, sind auch mehrere Tage am Stück möglich, es waren auch schon vier Tage hintereinander. Zwölf bis achtzehn Stunden an einem Tag planen wir nie, weil der Körper danach reagiert.", "Wie viel in eine Sitzung passt, hängt von der Körperstelle und deinem Hauttyp ab, davon, wie viel Farbe und Nadelarbeit die Haut an diesem Tag aufnimmt, und davon, wie müde du bist. Merkt dein Artist, dass es reicht, wird die Sitzung kürzer. Bezahlt wird Sitzung für Sitzung. Wie viele Sitzungen dein Projekt braucht, sagt dir dein Artist in der Beratung."]}, {"h": "Dein nächster Schritt", "c": ["Du hast eine Idee, aber noch keinen Preis? Bring sie in die Beratung, auch als Foto, Skizze oder nur als Stelle und Gefühl. Du gehst mit einer Live-Skizze, einem festen Preis und, wenn du willst, deinen Terminen."]}],
      en: [{"c": ["Most enquiries start the same way, with a photo on a phone and the question of what it costs. At Usee Tattoo the reply is almost always a question back: where should it sit, and how big can it be? That isn't a dodge. Without those two answers any price would be a guess. Here is why, how your idea becomes a fixed price, and what that price already includes."]}, {"h": "The short answer", "c": ["Small pieces, fine line and simple lettering start at €100. They fit into a walk-in slot. Anything that needs its own design gets its fixed price in the consultation. Large projects are planned in sessions. You know the price before you confirm an appointment."]}, {"h": "Why a photo alone doesn't give you a price", "c": ["A design doesn't work the same everywhere. Some need a minimum size so fine lines have enough room between them and the piece stays easy to read over the years. Others only suit the shape of a forearm or shoulder from a certain size.", "So with every enquiry we first ask about placement and rough size, and everything else about size is settled in the consultation. For larger pieces your artist sets the size. After the consultation the design is drawn for that exact placement and its shape, and every element is matched to it. With realism or a conceptual piece, the size can't simply change on the day without the anatomy and the image suffering. If you want your piece bigger or smaller, say so in the consultation and it will be designed for that.", "For walk-ins and small pieces up to about 10 to 15 cm, such as fine line, ornamental or small shaded pieces, we often print several sizes and you choose on your own skin. Here a photo with placement and size is often enough for a reliable estimate."]}, {"h": "What moves the price", "c": ["**Size and detail.** More shading and softer transitions mean more working time. Realism asks for control of light, contrast and soft transitions down to the smallest shadow. Micro realism asks for something else: deciding which details can go so the piece still reads like the original at a small size, and stays that way after healing. Small doesn't mean less skill.", "**Placement.** Sensitive areas need more breaks and slower work. On the neck or the flank the skin is softer and moves more, so a clean line takes longer.", "**Cover-ups.** A design that has to cover an old tattoo usually ends up larger and denser than the old one and needs more planning. That's why we plan cover-ups like large projects, in sessions. What makes a cover-up possible and where its limits are is in our article [[/en/journal/cover-up-tattoo-guide/|Cover-up tattoo]].", "**Colour or black and grey.** For large projects the comparison doesn't hold, because both are charged per session. At most the number of sessions differs. For small to very small pieces, colour usually costs more than fine line or micro realism in black and grey, and the reasons are technical. Colour is packed into the skin in several slow passes until the area is evenly saturated with no gaps. Black and grey builds gradients with diluted black and usually needs fewer passes over the same spot. Every colour is its own step, and transitions are often mixed from two tones. Light colours only stay readable when a dark outline or shadow holds them, so a small colour piece often has two layers. Each extra pass irritates the skin more, and on a small area there is little room for that. On a small piece, all of these steps land on a few square centimetres. How well a colour stays visible also depends on your skin tone and undertone, and we look at that on your skin in the consultation."]}, {"h": "How the fixed price comes together", "c": ["In the consultation, with the artist who will tattoo you. At the studio in Charlottenburg or by video.", {"ol": ["Your idea, your references and what the piece should carry for you.", "Placement and size, measured on your body.", "The design. Even a finished reference is redrawn for your body. What looks good on a screen isn't always tattooable, and isn't always beautiful once healed.", "At the end you have the concept, the fixed price and, for large projects, the number of sessions. If you like, the dates as well."]}, "Sometimes an artist will tell you in the consultation that a style isn't theirs and suggest another route. That belongs to a conversation after which you should be able to decide with confidence."]}, {"h": "If the idea changes afterwards", "c": ["Large projects are planned in sessions. Changes within those sessions don't change the price. If the project grows, say from the forearm up to the upper arm, the new part is planned again together. Often the agreed part is finished first. The design is set up from the start so it can continue.", "For a single piece with a fixed price, the price changes if new elements are added or a micro realism piece becomes a larger realism piece. You know the new one before we start."]}, {"h": "What the price includes", "c": ["**The consultation and the design.** They aren't on the invoice, because a tattoo without that conversation would be built on guesses. On the day, you should walk in with your decision already made.", "**Changes to the design up to the appointment.** The design is developed with you until it feels right.", "**Placement until it's right.** Your artist lays the design on your body and moves, turns or adjusts it until it follows the shape of that spot and you want to see it exactly there.", "**Second skin.** A thin, clear film protects the fresh skin. For three to five days you barely have to think about the tattoo, the film does that work. If it comes off early, that's no risk. You take it off and get a new one at the studio. With large projects it's best to come in for that, because a large film is hard to change on your own. For small pieces you can also take one home. If you can't come in, get in touch and we'll explain how to protect the tattoo without the film. There are good alternatives, the aftercare is just a bit more work. More in our article [[/en/journal/second-skin-tattoo/|Second skin on a fresh tattoo]].", "**The check after healing.** Every skin heals differently, and how it has taken the ink only shows afterwards. Not every tattoo needs a touch-up. If a spot needs one, it's included at no extra cost for every tattoo from the studio, as long as the aftercare instructions were followed."]}, {"h": "Healing: what happens in your skin", "c": ["A tattoo is a controlled wound. For the first days the area is warm, slightly swollen and releases some clear fluid with traces of ink. That's normal. In the first weeks the top layer of skin peels and the area itches. Scratching or picking can take ink with it, because scabs and loose skin can contain pigment.", "The outer layer of skin is usually closed after two to three weeks. Underneath, the skin keeps working for months. For small pieces we look at the result after about four to five weeks, for large ones after about one to two months. With large projects like a sleeve, a leg or a back piece you come to the studio regularly anyway until the project is finished.", "Sun, friction, scratching in your sleep, certain medications or a condition like diabetes can affect how it heals. That's why we look at every tattoo again once it has healed.", "Until the skin has fully healed, stay out of baths, pools and saunas. Showering is fine. Avoid direct sun for several months, clothing protects best. If you take medication regularly or have diabetes, talk to your doctor beforehand and tell us in the consultation. Read on: [[/en/journal/tattoo-aftercare/|Tattoo aftercare, the first four weeks]]."]}, {"h": "The deposit", "c": ["It's only due once you book the tattoo appointment.", "Your deposit reserves your appointment and the time your artist puts into your design beforehand; it is deducted from the final price. If you need to reschedule, let us know in good time. If you cancel, it can stay as credit for another project; if you cancel at short notice or don't show up, it is not refunded. Your artist will go through the details with you in the consultation."]}, {"h": "Walk-in or consultation?", "c": ["Walk-in suits small pieces up to about five centimetres, fine line or something a little larger without an elaborate design, so pieces that are done in about two hours. Even then you talk to the artist briefly first, and the price is set before we start. Monday to Saturday, 11:00 to 19:00, depending on the day. More: [[/en/walk-in/|Walk-in tattoo Berlin]].", "A consultation is the better route if your piece needs its own design, if several small pieces belong together, if it's realism, micro realism, Maori, conceptual or a cover-up, or if you'd like to meet the artist first. When you spend many hours with someone, you should be able to say any change out loud, including where the stencil sits."]}, {"h": "Coming from another city or abroad?", "c": ["The consultation also works online, directly with your artist. You get to know each other, find the idea, and the design develops in conversation. It's sent to you and you can ask for changes. Give yourself time afterwards to see whether the piece suits you. We then plan the sessions around your trip so the tattoo fits into your days in Berlin."]}, {"h": "Large projects: sleeves, legs and back pieces", "c": ["They're built over several sessions. A session is about six hours of actual tattooing, sometimes a little more, but only up to a limit, because the body needs to recover after that. Breaks are part of it and don't come off that time.", "Usually we plan two sessions back to back and then a break while the skin heals, as long as your body handles it well. If you're travelling in or have a long project, several days in a row are possible too, we've done four days back to back. We never plan twelve to eighteen hours in one day, because the body reacts afterwards.", "How much fits into a session depends on the placement and your skin type, on how much ink and needlework the skin takes that day, and on how tired you are. When your artist sees it's enough, the session gets shorter. You pay session by session. Your artist tells you in the consultation how many sessions your project needs."]}, {"h": "Your next step", "c": ["You have an idea but no price yet? Bring it to the consultation, as a photo, a sketch or just a placement and a feeling. You leave with a live sketch, a fixed price and, if you want, your dates."]}],
    },
    faq: {
      de: [["Was kostet die Beratung?", "Sie steht nicht auf der Rechnung, weder im Studio noch online. Abgerechnet wird ab dem Tattoo-Termin, mit einem Preis, der vorher feststeht."], ["Kann sich der Preis am Tag selbst ändern?", "Nicht für den vereinbarten Entwurf. Nur wenn du selbst etwas hinzufügen oder vergrößern möchtest. Dann erfährst du den neuen Preis, bevor gestochen wird."], ["Kann ich den Preis per Nachricht erfragen?", "Für kleine Motive ja: Schick ein Foto, die Stelle und die ungefähre Größe. Für größere Motive entsteht der Preis mit dem Entwurf in der Beratung."], ["Ist ein kleines Farbtattoo teurer als eins in Black & Grey?", "Meist ja, weil Farbe in mehreren Durchgängen gepackt wird und jeder Farbton ein eigener Arbeitsschritt ist. Bei großen Projekten rechnen beide nach Sitzungen ab."], ["Ich habe eine fertige Vorlage, auch aus einer KI. Wird sie trotzdem neu gezeichnet?", "Ja. Dein Artist passt sie an deinen Körper an und korrigiert, was nach der Heilung nicht mehr funktionieren würde. Das gehört zum Tattoo und kostet nichts zusätzlich."], ["Wie viele Sitzungen braucht ein Sleeve?", "Das hängt von Größe und Detail ab. Die Zahl nennt dir dein Artist in der Beratung."], ["Kostet Nachstechen extra?", "Nein. Nicht jedes Tattoo braucht eins. Braucht deines es nach der Heilung, ist es bei jedem Tattoo aus dem Studio inklusive, wenn die Pflegehinweise befolgt wurden."], ["Kann ich meinen Termin verschieben?", "Ja. Sag rechtzeitig Bescheid, dann bleibt die Anzahlung für deinen neuen Termin erhalten. Die Details bespricht dein Artist mit dir in der Beratung."], ["Bekomme ich Pflegeprodukte?", "Du bekommst Second-Skin und eine Pflegeanleitung. Löst sich die Folie früher, bekommst du im Studio eine neue. Eine Creme geben wir derzeit nicht mit."]],
      en: [["What does the consultation cost?", "It isn't on the invoice, at the studio or online. Billing starts with the tattoo appointment, at a price that's fixed beforehand."], ["Can the price change on the day?", "Not for the agreed design. Only if you want to add something or go bigger yourself, and then you hear the new price before we start."], ["Can I ask for a price by message?", "For small pieces, yes: send a photo, the placement and the rough size. For larger pieces the price comes with the design in the consultation."], ["Is a small colour tattoo more expensive than black and grey?", "Usually yes, because colour is packed in several passes and each colour is its own step. For large projects both are charged per session."], ["I have a finished reference, maybe from AI. Will it still be redrawn?", "Yes. Your artist adapts it to your body and corrects what wouldn't work once healed. That's part of the tattoo and costs nothing extra."], ["How many sessions does a sleeve take?", "That depends on size and detail. Your artist gives you the number in the consultation."], ["Does a touch-up cost extra?", "No. Not every tattoo needs one. If yours needs a touch-up after healing, it's included for every tattoo from the studio, as long as the aftercare instructions were followed."], ["Can I move my appointment?", "Yes. Let us know in good time and the deposit stays with your new date. Your artist goes through the details with you in the consultation."], ["Do I get aftercare products?", "You get second skin and aftercare instructions. If the film comes off early, you get a new one at the studio. We don't currently hand out a cream."]],
    },
  },
  {
    // ND-612 Batch 1 / ND-673 (niloo 17.12.2026). Text: Inbox "Usee-Tattoo_ND-673_Journal-Batch1_DEV-Fassung_DE-EN_2026-12-21" (SEO Content).
    id: 'p2',
    series: 'planning',
    slug: { de: "portraet-tattoo-vorlage", en: "portrait-tattoo-reference-photo" },
    metaTitle: { de: "Porträt-Tattoo: Welches Foto eignet sich als Vorlage?", en: "Portrait tattoo: which photo works as a reference?" },
    metaDesc: { de: "Ein Porträt wird nur so genau wie sein Foto. Woran du an Licht, Schärfe und Blickwinkel erkennst, ob dein Foto ein Tattoo tragen kann.", en: "A portrait is only as accurate as its photo. How light, focus and angle tell you whether your photo can carry a tattoo." },
    label: { de: "Porträt", en: "Portrait" },
    h1: { de: "Porträt-Tattoo: Das Gesicht entscheidet sich am Foto.", en: "Portrait tattoo: the face is decided by the photo." },
    readTime: { de: "6 Min.", en: "6 min" },
    cta: { de: "Beratung buchen", en: "Book a consultation" },
    ctaHref: { de: "/de/consultation/", en: "/en/consultation/" },
    noWhatsApp: true,
    extraLinks: [],
    body: {
      de: [{"h": "„Sieht es am Ende wirklich aus wie sie?“", "c": ["Du hast das Foto schon ausgesucht. Vielleicht ist es das einzige, auf dem deine Großmutter lacht, oder das, auf dem dein Vater noch so aussieht, wie du ihn in Erinnerung hast. Und mit dem Foto kommt die Frage, die fast jede Porträt-Anfrage begleitet: Zeigt das Tattoo am Ende die Person, oder nur jemanden, der ihr ähnlich sieht?", "Die Antwort fällt früher, als die meisten denken, nämlich schon bei der Wahl des Fotos."]}, {"h": "Warum ein Porträt ähnlich wird", "c": ["Ähnlichkeit entsteht aus Verhältnissen, lange bevor es um Details geht: der Abstand der Augen, die Länge der Nase zur Höhe des Gesichts, die Breite des Mundes im Verhältnis zu den Augen. Ein fein ausgearbeitetes Auge rettet kein Gesicht, dessen Proportionen nicht stimmen.", "Wir lesen ein Gesicht über seine Flächen und das Licht darauf, also über Stirn, Wangenknochen, Nasenrücken und Kieferlinie, kaum über Umrisslinien. Auf der Haut muss die Schattierung deshalb die Anatomie des Gesichts genau treffen, damit die Form nicht verloren geht, an den Wangen, an den Lippen und in der Form der Augen. Weiche Übergänge halten das Volumen. Harte Linien statt Tonwerten lesen sich als Falten und lassen ein Gesicht älter wirken.", "Die Augen tragen besonders viel. Wie das Oberlid über der Iris liegt und wie viel Iris es verdeckt, prägt den Blick. Zusammen mit dem Bereich um Augen und Brauen trägt er einen großen Teil des Ausdrucks.", "Damit die Form über Jahre hält, braucht es neben der hellen Haut ein echtes, tiefes Schwarz, das Black & Grey seine Tiefe gibt. Und es braucht genug Fläche, damit Augen und Mund auch in zehn Jahren klar lesbar sind.", "Aus all dem folgt, was ein Foto leisten muss."]}, {"h": "Woran du eine tragfähige Vorlage erkennst", "c": [{"ul": ["**Licht von der Seite.** Weiches, seitliches Licht, etwa neben einem Fenster, zeichnet Wangenknochen, Augenhöhlen und Nase. Frontaler Blitz oder Mittagssonne macht ein Gesicht flach, und was flach ist, lässt sich nicht schattieren.", "**Scharf, wo es zählt.** Augen und Mund müssen scharf sein und dürfen nicht im Schatten liegen, weil dort der Ausdruck sitzt. Vergrößere das Foto auf deinem Handy und schau, ob die Wimpern Linien bleiben oder zu Flecken werden.", "**Die Originaldatei.** Jede Weiterleitung über einen Messenger und jeder Screenshot kostet Auflösung. Frag nach der Originaldatei. Ein Papierfoto scannst du, statt es abzufotografieren.", "**Ohne Filter.** Weichzeichner und Beauty-Modus löschen genau die Strukturen, aus denen später Schatten werden.", "**Das Gesicht füllt das Bild.** Kinn und Stirn sind ganz zu sehen. Ein Gesicht aus einem Gruppenfoto herauszuschneiden heißt meistens, zu wenige Pixel für zu viele Details zu haben. Ein Selfie aus kurzer Distanz verzerrt die Proportionen, ein Foto mit etwas Abstand ist besser.", "**Der Ausdruck, den du kennst.** Technisch perfekt reicht nicht. Wähle den Blick, an dem du die Person erkennst, auch wenn ein anderes Foto schöner ist. Zwei oder drei Fotos zur Auswahl sind besser als eines."]}]}, {"h": "Wenn es nur dieses eine Foto gibt", "c": ["Oft ist das wichtigste Foto auch das einzige, und selten das schärfste. Dann geht es um die Frage, welche Größe und welche Stelle dieses Foto tragen kann. Eine schwächere Vorlage kann ein größeres Format brauchen, eine andere Stelle oder bewusst weniger Detail. Das klärt sich in der Beratung, bevor ein Preis feststeht."]}, {"h": "Die zweite Vorlage ist dein Körper", "c": ["Ein Gesicht hat Proportionen, dein Unterarm auch. Wo ein Porträt sitzt, entscheidet mit, ob die Züge zur Geltung kommen oder sich über eine Rundung verziehen. Deshalb werden Größe, Platzierung und Stil direkt an deiner Anatomie geprüft. Die Größe legt dein Artist nach der Beratung für genau diese Stelle fest, weil sich ein Gesicht am Termin nicht einfach größer oder kleiner stechen lässt, ohne dass die Proportionen leiden. Und deshalb ist die Technik bei Porträts immer Realistic, unabhängig von der Größe."]}, {"h": "Wer dein Porträt sticht", "c": ["Porträts sticht bei Usee Tattoo Josef. Er arbeitet über eine exakte Proportionsanalyse der Vorlage und mit einer Schattierung, die Gesichtszüge auch nach Jahren klar erkennbar hält. Vor dem Termin bespricht er mit dir, welches Referenzfoto die beste Grundlage bietet und wo am Körper das Gesicht am besten zur Geltung kommt. Die Entscheidung über die Vorlage triffst du also nicht allein.", "Mehr zu [[/de/artists/josef/|Josef]] und [[/de/styles/portraits/|seinen Porträts]]."]}, {"h": "Dein nächster Schritt", "c": ["Bring die Fotos mit, die du hast, auch wenn du unsicher bist, ob sie reichen. In der Beratung, im Studio oder online, siehst du in einer Live-Skizze, wie das Gesicht auf deiner Haut sitzen würde. Du gehst mit einer klaren Richtung, der passenden Größe und einem Preisrahmen. Die Beratung kostet nichts, weil ein Entwurf ohne dieses Gespräch keine Grundlage hätte."]}],
      en: [{"h": "\"Will it really look like her?\"", "c": ["You've already picked the photo. Maybe it's the only one where your grandmother is laughing, or the one where your father still looks the way you remember him. And with the photo comes the question behind almost every portrait enquiry: will the tattoo show that person, or just someone who looks a bit like them?", "The answer comes earlier than most people think, when the photo is chosen."]}, {"h": "Why a portrait looks like the person", "c": ["Likeness comes from proportions long before details: the distance between the eyes, the length of the nose against the height of the face, the width of the mouth in relation to the eyes. A beautifully rendered eye can't save a face whose proportions are off.", "We read a face through its planes and the light on them, the forehead, the cheekbones, the bridge of the nose and the jawline, much more than through outlines. On skin that means the shading has to follow the anatomy of the face exactly so the form isn't lost, in the cheeks, the lips and the shape of the eyes. Soft transitions hold the volume. Hard lines instead of tonal values read as wrinkles and make a face look older.", "The eyes carry a lot. How the upper lid sits over the iris and how much of it it covers shapes the look, and together with the area around the eyes and brows it carries much of the expression.", "For the form to last, the pale skin needs a real, deep black next to it, which gives black and grey its depth. It also needs enough space for the eyes and mouth to read clearly in ten years.", "All of that decides what a photo has to deliver."]}, {"h": "How to tell a reference that works", "c": [{"ul": ["**Light from the side.** Soft side light, next to a window for example, draws out cheekbones, eye sockets and nose. Direct flash or midday sun flattens a face, and what's flat can't be shaded.", "**Sharp where it counts.** The eyes and mouth need to be in focus and out of shadow, because that's where the expression is. Zoom in on your phone and check whether the lashes stay lines or turn into smudges.", "**The original file.** Every forward through a messenger and every screenshot costs resolution. Ask for the original file. Scan a paper photo rather than photographing it.", "**No filters.** Soft focus and beauty modes erase exactly the structure that later becomes shading.", "**The face fills the frame.** Chin and forehead fully visible. Cropping a face out of a group photo usually means too few pixels for too much detail. A selfie from close up distorts the proportions, a photo from a little further away is better.", "**The expression you know.** Technically perfect isn't enough. Choose the look you recognise them by, even if another photo is prettier. Two or three photos to choose from are better than one."]}]}, {"h": "If there's only this one photo", "c": ["Often the most important photo is also the only one, and rarely the sharpest. Then the question is which size and which placement that photo can carry. A weaker reference may need a larger format, a different spot or deliberately less detail. That's settled in the consultation, before a price is set."]}, {"h": "Your body is the second reference", "c": ["A face has proportions, and so does your forearm. Where a portrait sits decides whether the features come through or get pulled over a curve. That's why size, placement and style are checked directly against your anatomy. Your artist sets the size for that exact spot after the consultation, because a face can't simply be tattooed bigger or smaller on the day without the proportions suffering. And that's why portraits are always done in realism, whatever the size."]}, {"h": "Who tattoos your portrait", "c": ["At Usee Tattoo, portraits are done by Josef. He works from an exact proportion analysis of the reference and with shading that keeps the features clearly recognisable after years. Before the appointment he goes through with you which photo gives the best basis and where on the body the face will work best. So you don't make the decision about the reference alone.", "More about [[/en/artists/josef/|Josef]] and [[/en/styles/portraits/|his portraits]]."]}, {"h": "Your next step", "c": ["Bring the photos you have, even if you're not sure they're good enough. In the consultation, at the studio or online, you see in a live sketch how the face would sit on your skin. You leave with a clear direction, the right size and a price range. The consultation costs nothing, because a design without that conversation would have no basis."]}],
    },
    faq: {
      de: [["Kann ich ein altes Papierfoto verwenden?", "Ja. Scanne es mit möglichst hoher Auflösung, statt es mit dem Handy abzufotografieren. So bleiben Spiegelungen und Verzerrungen weg."], ["Wie groß muss ein Porträt-Tattoo sein?", "So groß, dass Augen und Mund auch in zehn Jahren noch lesbar sind. Wie groß das bei deinem Foto und deiner Stelle ist, sagt dir Josef in der Beratung. Größe und Stelle wirken sich so stark auf das Ergebnis aus wie die Technik selbst."], ["Muss ich für die Beratung nach Berlin kommen?", "Nein. Die Online-Beratung deckt dasselbe ab wie die persönliche. Deine Fotos schickst du vorab, die Skizze entsteht im Call."]],
      en: [["Can I use an old paper photo?", "Yes. Scan it at the highest resolution you can rather than photographing it with your phone. That keeps reflections and distortion out."], ["How big does a portrait tattoo need to be?", "Big enough for the eyes and mouth to still read in ten years. Josef tells you in the consultation what that means for your photo and your placement. Size and placement affect the result as much as the technique itself."], ["Do I have to come to Berlin for the consultation?", "No. The online consultation covers the same as the one in person. You send your photos in advance and the sketch happens on the call."]],
    },
  },
  {
    // ND-612 Batch 1 / ND-673 (niloo 17.12.2026). Text: Inbox "Usee-Tattoo_ND-673_Journal-Batch1_DEV-Fassung_DE-EN_2026-12-21" (SEO Content).
    id: 'p3',
    series: 'planning',
    slug: { de: "cover-up-tattoo", en: "cover-up-tattoo-guide" },
    metaTitle: { de: "Cover-up Tattoo: Lässt sich mein altes Tattoo überdecken?", en: "Cover-up tattoo: can my old tattoo be covered?" },
    metaDesc: { de: "Wann ein altes Tattoo überdeckt werden kann, wann Laser der bessere erste Schritt ist und was mit Narben geht. So prüft Usee Tattoo, bevor du etwas buchst.", en: "When an old tattoo can be covered, when laser is the better first step and what's possible with scars. How Usee Tattoo checks before you book anything." },
    label: { de: "Cover-up", en: "Cover-up" },
    h1: { de: "Cover-up: Was gehört an diese Stelle, wenn es das alte Tattoo nicht gäbe?", en: "Cover-up: what belongs on this spot if the old tattoo weren't there?" },
    readTime: { de: "7 Min.", en: "7 min" },
    cta: { de: "Fotos senden", en: "Send photos" },
    ctaHref: { de: "/de/cover-up/", en: "/en/cover-up/" },
    noWhatsApp: true,
    extraLinks: [],
    body: {
      de: [{"h": "Das Tattoo, das du versteckst", "c": ["Vielleicht trägst du im Juli lange Ärmel, klebst vor einem Vorstellungsgespräch ein Pflaster darüber, oder es ist ein Schriftzug, der nicht mehr zu deinem Leben passt. Wer nach „Cover-up“ sucht, will meistens, dass etwas verschwindet.", "Die Antwort beginnt mit einer Korrektur. Ein Cover-up lässt nichts verschwinden. Nur Laser kann Pigmente tatsächlich auflösen. Beim Cover-up bleibt die alte Farbe in der Haut, und das neue Motiv wird um sie herum gebaut."]}, {"h": "Die erste Frage bei Usee Tattoo", "c": ["Die naheliegende Frage wäre, wie wir das alte Tattoo verstecken. Wir stellen eine andere: Wenn dieses Tattoo nicht existieren würde, was wäre das beste Motiv für genau diese Stelle deines Körpers? Von dieser Antwort aus arbeiten wir rückwärts, im Rahmen dessen, was bereits auf deiner Haut ist.", "Unser Ziel ist ein schöneres, sauber gearbeitetes neues Stück, das für sich steht. Das alte Tattoo wird darin zu Struktur oder Schatten. Ein gelungenes Cover-up besteht für sich allein als Tattoo."]}, {"h": "Wann ein Cover-up geht", "c": ["Ein Cover-up geht, wenn genug Fläche da ist, damit dein Artist ein neues Motiv entwerfen kann, das das alte wirklich aufnimmt. Deshalb ist das neue Motiv meist größer als das alte, oft deutlich.", "Das alte Tattoo darf nicht zu dunkel oder zu gesättigt sein. Große schwarze Flächen, dichte Muster oder ein früheres Cover-up mit mehreren Farbschichten lassen sich ohne Vorbereitung kaum überdecken. Helle Wunschmotive auf dunklem Untergrund funktionieren ohne Laser nicht, also zarte Blüten, Pastelltöne oder helle Realistik.", "Sehr dicke oder verlaufene Linien und alte Schriftzüge mit kräftiger Kontur scheinen häufig durch. Nach unserer Erfahrung sind auch flächig schattierte realistische Motive, die die ganze Fläche füllen, schwer und manchmal gar nicht abzudecken.", "Die neue Form richtet sich außerdem nach der Anatomie der Stelle und ihrer Bewegung, die Fläche des alten Tattoos ist nur der Ausgangspunkt. Und nicht jeder Stil kann überdecken. Welcher passt, richtet sich nach dem, was schon da ist."]}, {"h": "Wenn ein Cover-up nicht der richtige Weg ist", "c": ["Dann machen wir kein Cover-up und sagen dir das ehrlich, bevor du etwas buchst. Oft ist Aufhellen per Laser der erste Schritt. Für ein Cover-up reichen dafür meist einige Sitzungen, weit weniger als für eine vollständige Entfernung. Zwischen den Laser-Sitzungen liegen in der Regel mehrere Wochen, und vor dem Cover-up muss die Haut vollständig verheilt sein. Manchmal ist auch eine Neugestaltung, die das alte Motiv erweitert, der bessere Weg.", "Wie das neue Motiv das alte trägt, zeigt sich vollständig erst, wenn die Haut verheilt ist. Deshalb gehört die Nachkontrolle von Anfang an zum Plan, bei großen Arbeiten nach etwa ein bis zwei Monaten. Braucht eine Stelle dann noch Farbe, stechen wir nach."]}, {"h": "Narben, Dehnungsstreifen und Narben aus einer schweren Zeit", "c": ["Narben nach einem Unfall oder einer Operation, Dehnungsstreifen, Narben am Arm aus einer schweren Zeit: Ein Tattoo kann diese Stellen neu gestalten. Die Struktur der Narbe wird dabei ins Motiv eingebaut, so als wäre sie ein Teil davon. Viele, die ihre Narben lange verdeckt haben, erzählen uns danach, dass sie sich mit der Stelle wieder wohlfühlen und sie wieder zeigen.", "Damit das gelingt, muss die Narbe ausgereift sein. Das heißt: flach, blass, schmerzfrei, und sie juckt nicht mehr. Das dauert meist sechs bis zwölf Monate, manchmal länger. Noch gerötete, wulstige oder aktive Narben tätowieren wir nicht. Neigt deine Haut zu wulstigen Narben oder ist etwas unklar, klärt zuerst eine Hautärztin oder ein Hautarzt, ob tätowiert werden kann. Auch Muttermale oder Hautveränderungen nahe der Narbe sollte vorher eine Ärztin oder ein Arzt ansehen, weil sie unter einem Tattoo schwerer zu beobachten sind.", "Narbenhaut bleibt Narbenhaut. Sie nimmt Farbe ungleichmäßiger auf als gesunde Haut, Linien können leicht verlaufen, und das Stechen ist oft empfindlicher. Ein Nachstech-Termin gehört deshalb zur Planung. Kräftige, organische Formen halten auf Narbengewebe besser als sehr feine Linien.", "Dehnungsstreifen tätowieren wir, wenn sie weiß oder silbrig geworden sind. Rote oder violette Streifen sind noch aktiv. Wenn sich Gewicht oder Körper gerade noch verändern, etwa nach einer Schwangerschaft, warten wir, bis die Haut zur Ruhe gekommen ist.", "Die Beratung zu Narben findet privat statt. Niemand muss uns erklären, woher die Narben kommen. Wir schauen uns die Haut an und sagen dir, was möglich ist.", "Wenn dich gerade etwas belastet, kannst du jederzeit mit jemandem sprechen. Die TelefonSeelsorge ist rund um die Uhr erreichbar, anonym und kostenfrei: 0800 111 0 111, 0800 111 0 222 oder 116 123, auch per Chat auf telefonseelsorge.de. In akuter Gefahr wähle 112."]}, {"h": "Was ein Cover-up kostet", "c": ["Der Preis richtet sich nach der Größe des alten Tattoos, der Komplexität des neuen Designs und der Anzahl der Sitzungen. Eine Zahl vor dem Foto wäre geraten. Nach der Einschätzung bekommst du eine ehrliche Antwort zum Weg, und in der Beratung einen Entwurf und einen Festpreis, bevor du dich entscheidest. Welcher Artist dein Cover-up übernimmt, bestimmt der Stil, den das neue Motiv braucht. Wie der Preis bei Usee Tattoo entsteht, steht im Artikel [[/de/journal/tattoo-preise-berlin/|Was kostet ein Tattoo in Berlin?]]."]}, {"h": "Dein nächster Schritt: ein Foto bei Tageslicht", "c": ["Am schnellsten kommst du mit einem Foto zu einer echten Antwort, noch vor jedem Termin. Fotografiere dein Tattoo bei Tageslicht, gerade von vorn, und schreib dazu, wie groß es ungefähr ist, wie alt es ist und ob es schon gelasert wurde. Bis zu drei Bilder lädst du direkt auf der Cover-up-Seite hoch.", "Wir sehen uns an, wie viel Fläche da ist, wie dunkel und dicht das alte Tattoo ist und wie es sitzt, und sagen dir, welcher Weg realistisch ist: direktes Cover-up, Neugestaltung, Aufhellen oder eine Kombination."]}],
      en: [{"h": "The tattoo you keep hidden", "c": ["Maybe you wear long sleeves in July, put a plaster over it before a job interview, or it's a name that no longer fits your life. Anyone searching for \"cover-up\" usually wants something to disappear.", "The answer starts with a correction. A cover-up doesn't make anything disappear. Only laser can actually break down pigment. With a cover-up the old ink stays in the skin, and the new design is built around it."]}, {"h": "The first question at Usee Tattoo", "c": ["The obvious question would be how to hide the old tattoo. We ask a different one: if this tattoo didn't exist, what would be the best design for this exact spot on your body? We work backwards from that answer, within what's already on your skin.", "What we're after is a better, cleanly worked new piece that stands on its own. The old tattoo becomes structure or shadow inside it. A cover-up that works stands on its own as a tattoo."]}, {"h": "When a cover-up works", "c": ["A cover-up works when there's enough space for your artist to design a new piece that genuinely takes in the old one. That's why the new design is usually larger than the old one, often much larger.", "The old tattoo mustn't be too dark or too saturated. Large black areas, dense patterns or an earlier cover-up with several layers of colour are hard to cover without preparation. Light designs over a dark base don't work without laser, so delicate flowers, pastel tones or light realism.", "Very thick or blurred lines and old lettering with heavy outlines often show through. In our experience, fully shaded realistic pieces that fill the whole area are also hard and sometimes impossible to cover.", "The new shape also follows the anatomy of that spot and how it moves, the area of the old tattoo is only the starting point. And not every style can cover. Which one fits depends on what's already there."]}, {"h": "When a cover-up isn't the right route", "c": ["Then we don't do a cover-up, and we tell you honestly before you book anything. Often laser lightening is the first step. For a cover-up a few sessions are usually enough, far fewer than for full removal. There are usually several weeks between laser sessions, and the skin has to be fully healed before the cover-up. Sometimes a redesign that extends the old piece is the better route.", "How well the new piece carries the old one only shows fully once the skin has healed. That's why the check is part of the plan from the start, for large pieces after about one to two months. If a spot still needs ink then, we touch it up."]}, {"h": "Scars, stretch marks and scars from a hard time", "c": ["Scars from an accident or surgery, stretch marks, scars on the arm from a hard time: a tattoo can give these places a new design. The structure of the scar is built into the design as if it were part of it. Many people who kept their scars covered for a long time tell us afterwards that they feel at ease with that place again and show it.", "For that to work, the scar has to be mature. That means flat, pale, painless and no longer itchy. It usually takes six to twelve months, sometimes longer. We don't tattoo scars that are still red, raised or active. If your skin tends to form raised scars, or anything is unclear, a dermatologist checks first whether it can be tattooed. Moles or skin changes near the scar should also be seen by a doctor first, because they're harder to monitor under a tattoo.", "Scar tissue stays scar tissue. It takes ink less evenly than healthy skin, lines can spread slightly, and it's often more sensitive to tattoo. A touch-up appointment is part of the plan. Bold, organic shapes hold better on scar tissue than very fine lines.", "We tattoo stretch marks once they've turned white or silvery. Red or purple marks are still active. If your weight or body is still changing, after a pregnancy for example, we wait until the skin has settled.", "The consultation about scars is private. Nobody has to explain where their scars come from. We look at the skin and tell you what's possible.", "If something is weighing on you right now, you can talk to someone at any time. In Germany, TelefonSeelsorge is available around the clock, anonymous and free: 0800 111 0 111, 0800 111 0 222 or 116 123, also by chat at telefonseelsorge.de. In an emergency, call 112."]}, {"h": "What a cover-up costs", "c": ["The price depends on the size of the old tattoo, the complexity of the new design and the number of sessions. A number before seeing a photo would be a guess. After the assessment you get an honest answer about the route, and in the consultation a design and a fixed price before you decide. Which artist takes on your cover-up depends on the style the new design needs. How prices work at Usee Tattoo is in [[/en/journal/tattoo-cost-berlin/|How much does a tattoo cost in Berlin?]]."]}, {"h": "Your next step: a photo in daylight", "c": ["A photo gets you to a real answer fastest, before any appointment. Photograph your tattoo in daylight, straight on, and add how big it roughly is, how old it is and whether it's been lasered. You can upload up to three images directly on the cover-up page.", "We look at how much space there is, how dark and dense the old tattoo is and how it sits, and tell you which route is realistic: a direct cover-up, a redesign, lightening or a combination."]}],
    },
    faq: {
      de: [["Tut ein Cover-up mehr weh?", "Das hängt von der Stelle, der Empfindlichkeit deiner Haut und der Sitzungsdauer ab. Es ist nicht für jeden gleich."], ["Mein Tattoo ist noch recht neu. Wie lange soll ich warten?", "Bis die Haut vollständig verheilt ist. Wie lange das dauert, hängt von Hauttyp, Größe und Heilungsverlauf ab. Wir bewerten das in der Beratung. Was in den ersten Wochen passiert, steht in [[/de/journal/tattoo-nachsorge/|Tattoo-Nachsorge, die ersten vier Wochen]]."], ["Kann ein altes Cover-up noch einmal überdeckt werden?", "Manchmal. Ein früheres Cover-up hat oft mehrere Farbschichten, dann ist Aufhellen per Laser meist der erste Schritt. Das braucht eine eigene Einschätzung, am besten mit Fotos."], ["Wie lange muss eine Narbe alt sein?", "Sie muss flach, blass und schmerzfrei sein. Das dauert meist sechs bis zwölf Monate, manchmal länger. Wir prüfen das zuerst am Foto und dann an der Haut."]],
      en: [["Does a cover-up hurt more?", "That depends on the placement, how sensitive your skin is and how long the session runs. It isn't the same for everyone."], ["My tattoo is fairly new. How long should I wait?", "Until the skin has fully healed. How long that takes depends on skin type, size and how healing goes. We assess that in the consultation. What happens in the first weeks is in [[/en/journal/tattoo-aftercare/|Tattoo aftercare, the first four weeks]]."], ["Can an old cover-up be covered again?", "Sometimes. An earlier cover-up often has several layers of colour, and then laser lightening is usually the first step. It needs its own assessment, ideally with photos."], ["How old does a scar need to be?", "It needs to be flat, pale and painless. That usually takes six to twelve months, sometimes longer. We check it first from a photo and then on the skin."]],
    },
  },
];

export const tattooJournal = allTattooJournal.filter((a) => a.published !== false);
export const tattooJournalById = Object.fromEntries(tattooJournal.map((a) => [a.id, a]));
export const tattooArticlePath = (a, lang) => `/${lang}/journal/${a.slug[lang]}/`;
