"""Convert the SEO Content article packages (Word, DE + EN) into the site's journal data format.
Usage: python3 -I convert_articles.py <dir with a1..a4.docx> <out.js>
The wording is copied as is; only the link markers "(Link: /path/)" become real links."""
import sys, re, json, docx
from docx.oxml.ns import qn
SRC, OUT = sys.argv[1], sys.argv[2]

JOURNAL_IDS = {  # journal paths -> article id (so a link follows the slug and is skipped while its target is unpublished)
 '/de/journal/tattoo-nachsorge/':'a1','/en/journal/tattoo-aftercare/':'a1',
 '/de/journal/second-skin-tattoo/':'a2','/en/journal/second-skin-tattoo/':'a2',
 '/de/journal/tattoo-beurteilen/':'a3','/en/journal/judging-your-tattoo/':'a3',
 '/de/journal/tattoo-preise-berlin/':'p1','/en/journal/tattoo-cost-berlin/':'p1',
 '/de/journal/cover-up-tattoo/':'c1','/en/journal/cover-up-tattoo-guide/':'c1',
 '/de/journal/portraet-tattoo-vorlage/':'r1','/en/journal/portrait-tattoo-reference-photo/':'r1',
 '/de/journal/tattoo-grau-statt-schwarz/':'g1','/en/journal/black-and-grey-tattoo-healed/':'g1',
}
# Anchor text of every inline link, in document order (the Word files mark only the target).
ANCHORS = {
 ('a1','de'): ['Was kostet ein Tattoo in Berlin?', 'Tattoo-Nachsorge, die ersten vier Wochen'],
 ('a1','en'): ['How much does a tattoo cost in Berlin?', 'Tattoo aftercare, the first four weeks'],
 ('a2','de'): ['Josef', 'seinen Porträts'],
 ('a2','en'): ['Josef', 'his portraits'],
 ('a3','de'): ['Cover-up Tattoo', 'Second-Skin auf dem frischen Tattoo', 'Tattoo-Nachsorge, die ersten vier Wochen', 'Walk-in Tattoo Berlin'],
 ('a3','en'): ['Cover-up tattoo', 'Second skin on a fresh tattoo', 'Tattoo aftercare, the first four weeks', 'Walk-in tattoo Berlin'],
 ('a4','de'): ['Wann du dein Tattoo beurteilen darfst', 'Black & Grey', 'Tattoo-Nachsorge'],
 ('a4','en'): ['When you can judge your tattoo', 'black and grey', 'Tattoo aftercare'],
}
IMG = {
 'coverup3': {'src':'/images/coverup/coverup_3.webp','w':667,'h':1000},
 'consult': {'src':'/images/consultation/Consultation.webp','w':1120,'h':1400},
 'healed': {'src':'/images/journal/tattoo-abgeheilt.webp','w':1200,'h':1500},
 'fresh': {'src':'/images/journal/tattoo-frisch.webp','w':1200,'h':1500},
 'exp2': {'src':'/images/experience/Tattoo_Experience_2.webp','w':768,'h':1024},
 'walkin': {'src':'/images/walkin/Hero.webp','w':750,'h':1000},
 'bg6': {'src':'/images/TattooStyle/BlackGrey/BlackGrey_6.webp','w':933,'h':1400},
}
def img(key, de, en): return dict(IMG[key], alt={'de':de,'en':en})
# Per article: id, label, flags and images exactly as the package's "Bilder / Images" section says.
META = {
 'a1': dict(id='c1', series='guide', label={'de':'Cover-up','en':'Cover-up'},
   heroFig=img('coverup3','Adler in Black & Grey auf dem Unterarm, tätowiert bei Usee Tattoo Berlin','Black and grey eagle on a forearm, tattooed at Usee Tattoo Berlin'),
   inline=[('Die erste Frage bei Usee Tattoo','The first question at Usee Tattoo',None,img('consult','Artist zeichnet ein neues Motiv auf dem Tablet','Artist drawing a new design on a tablet'))]),
 'a2': dict(id='r1', series='guide', label={'de':'Porträt','en':'Portrait'},
   inline=[('Warum ein Porträt ähnlich wird','Why a portrait looks like the person',None,img('healed','Abgeheiltes Frauenporträt in Black & Grey auf dem Unterarm','Healed black and grey portrait of a woman on a forearm')),
           ('Dein nächster Schritt','Your next step',None,img('consult','Artist zeichnet ein Tattoo-Motiv auf dem Tablet','Artist drawing a tattoo design on a tablet'))]),
 'a3': dict(id='p1', series='guide', label={'de':'Preis','en':'Price'}, noWhatsApp=True, proofLine=True,
   heroFig=img('consult','Artist zeichnet ein Tattoo-Motiv auf dem Tablet, Beratung bei Usee Tattoo Berlin','Artist drawing a tattoo design on a tablet, consultation at Usee Tattoo Berlin'),
   inline=[('Was im Preis steckt','What the price includes',('Die Platzierung, bis sie stimmt.','Placement until it\'s right.'),img('exp2','Artist prüft die Platzierung auf einem Unterarm','Artist checking the placement on a client\'s forearm')),
           ('Walk-in oder Beratung?','Walk-in or consultation?',None,img('walkin','Kleine Fine-Line-Rose neben einem Lineal, etwa drei Zentimeter hoch','Small fine line rose next to a ruler, about three centimetres high'))]),
 'a4': dict(id='g1', series='guide', label=None,
   heroPair=[img('fresh','Black & Grey Frauenporträt auf dem Unterarm, am Tag des Termins','Black and grey portrait of a woman on a forearm, on the day it was done'),
             img('healed','Dasselbe Frauenporträt auf dem Unterarm, verheilt','The same portrait on the forearm, healed')],
   inline=[('Wenn Grau von Anfang an der Plan ist','When grey is the plan from the start',None,img('bg6','Adler in Black & Grey auf dem Unterarm, Federn aus feinen Grautönen','Black and grey eagle on a forearm, feathers built from fine grey tones'))]),
}
FAQ_HEADS = {'Häufige Fragen', 'FAQ'}
LINK = re.compile(r'\s*\((?:Link|link): ([^)]+)\)')

def numfmt(d, p):
    numPr = p._p.pPr.numPr if p._p.pPr is not None else None
    if numPr is None: return None
    np_ = d.part.numbering_part._element
    num = [x for x in np_.findall(qn('w:num')) if x.get(qn('w:numId')) == str(numPr.numId.val)][0]
    absid = num.find(qn('w:abstractNumId')).get(qn('w:val'))
    ab = [x for x in np_.findall(qn('w:abstractNum')) if x.get(qn('w:abstractNumId')) == absid][0]
    ilvl = numPr.ilvl.val if numPr.ilvl is not None else 0
    lvl = [x for x in ab.findall(qn('w:lvl')) if x.get(qn('w:ilvl')) == str(ilvl)][0]
    return 'ol' if lvl.find(qn('w:numFmt')).get(qn('w:val')) == 'decimal' else 'ul'

def lines_of(p):
    """Paragraph -> list of lines; each line = list of (text, bold). A soft line break starts a new line."""
    lines = [[]]
    for r in p._p.iter(qn('w:r')):
        bold = bool(docx.text.run.Run(r, p).bold)
        for ch in r:
            if ch.tag == qn('w:t') and ch.text: lines[-1].append((ch.text, bold))
            elif ch.tag in (qn('w:br'), qn('w:cr')): lines.append([])
            elif ch.tag == qn('w:tab'): lines[-1].append((' ', bold))
    return [l for l in lines if ''.join(t for t, _ in l).strip()]

def plain(line): return ''.join(t for t, _ in line).strip()
def marked(line):
    """Line with **bold** markers; merges neighbouring bold runs."""
    out, i = '', 0
    merged = []
    for t, b in line:
        if merged and merged[-1][1] == b: merged[-1] = (merged[-1][0] + t, b)
        else: merged.append((t, b))
    for t, b in merged:
        if b and t.strip():
            lead = t[:len(t) - len(t.lstrip())]; trail = t[len(t.rstrip()):]
            out += f'{lead}**{t.strip()}**{trail}'
        else: out += t
    return out.strip()

problems = []
def linkify(text, key, counter):
    def rep(m):
        target = m.group(1).strip()
        anchors = ANCHORS[key]
        if counter[0] >= len(anchors): problems.append(f'{key}: more links than anchors at {target}'); return m.group(0)
        a = anchors[counter[0]]; counter[0] += 1
        before = text[:m.start()]
        if not before.endswith(a): problems.append(f'{key}: anchor {a!r} not before {target}: …{before[-50:]!r}')
        return '\x00' + json.dumps([a, JOURNAL_IDS.get(target, target)])
    # walk markers left to right, replacing "anchor (Link: x)" with [[target|anchor]]
    out = text
    while True:
        m = LINK.search(out)
        if not m: break
        target = m.group(1).strip(); anchors = ANCHORS[key]
        if counter[0] >= len(anchors): problems.append(f'{key}: more links than anchors at {target}'); break
        a = anchors[counter[0]]; counter[0] += 1
        before = out[:m.start()]
        if not before.endswith(a):
            problems.append(f'{key}: anchor {a!r} not before {target}: …{before[-50:]!r}'); break
        out = before[:len(before) - len(a)] + f'[[{JOURNAL_IDS.get(target, target)}|{a}]]' + out[m.end():]
    return out

def page_data(d):
    t = d.tables[0]; rows = {r.cells[0].text.strip(): (r.cells[1].text.strip(), r.cells[2].text.strip()) for r in t.rows}
    return rows

def convert(n):
    d = docx.Document(f'{SRC}/a{n}.docx'); key = f'a{n}'; meta = META[key]; rows = page_data(d)
    slug = {l: rows['URL / slug'][i].strip('/').split('/')[-1] for i, l in enumerate(('de', 'en'))}
    art = dict(id=meta['id'], series=meta['series'], slug=slug,
               metaTitle={'de': rows['Title'][0], 'en': rows['Title'][1]},
               metaDesc={'de': rows['Description'][0], 'en': rows['Description'][1]},
               label=meta['label'] or {'de': rows['Label'][0], 'en': rows['Label'][1]},
               h1={'de': rows['H1'][0], 'en': rows['H1'][1]},
               readTime={'de': rows['Lesezeit'][0], 'en': rows['Lesezeit'][1]})
    for k in ('heroFig', 'heroPair', 'noWhatsApp', 'proofLine'):
        if k in meta: art[k] = meta[k]
    cta_row = rows['CTA']
    art['cta'] = {}; art['ctaHref'] = {}; art['extraLinks'] = []
    art['body'] = {}; art['faq'] = {}; art['faqTitle'] = {}
    mode = None
    for lang in ('de', 'en'):
        blocks = []; faq = []; cur = None; in_faq = False; counter = [0]; lk = (key, lang); started = False
        mode = None
        for p in d.paragraphs:
            st = p.style.name; txt = p.text.strip()
            if st == 'Heading 2':
                mode = 'de' if txt == 'Text DE' else 'en' if txt == 'Text EN' else None; continue
            if mode != lang or not txt: continue
            if st == 'Heading 1':
                if txt != art['h1'][lang]: problems.append(f'{lk}: H1 in text differs from page data: {txt!r}')
                continue
            if st.startswith('Heading'):
                if txt in FAQ_HEADS: in_faq = True; art['faqTitle'][lang] = txt; continue
                cur = {'h': txt, 'c': []}; blocks.append(cur); continue
            if cur is None: cur = {'c': []}; blocks.append(cur)
            kind = numfmt(d, p)
            for line in lines_of(p):
                raw = plain(line)
                mcta = re.fullmatch(r'\[([^\]]+)\]\s*\((?:Link|link): ([^)]+)\)', raw)
                if mcta:
                    art['cta'][lang] = mcta.group(1); art['ctaHref'][lang] = mcta.group(2).strip(); continue
                if in_faq:
                    q = ''.join(t for t, b in line if b).strip(); a = ''.join(t for t, b in line if not b).strip()
                    if not q or not a or not plain(line).startswith(q): problems.append(f'{lk}: FAQ line not question+answer: {raw[:60]!r}')
                    faq.append([q, linkify(a, lk, counter)]); continue
                text = linkify(marked(line), lk, counter)
                if kind:
                    if cur['c'] and isinstance(cur['c'][-1], dict) and kind in cur['c'][-1]: cur['c'][-1][kind].append(text)
                    else: cur['c'].append({kind: [text]})
                else: cur['c'].append(text)
        if counter[0] != len(ANCHORS[lk]): problems.append(f'{lk}: used {counter[0]} of {len(ANCHORS[lk])} anchors')
        # inline images
        for de_h, en_h, after, im in meta.get('inline', []):
            h = de_h if lang == 'de' else en_h
            blk = [b for b in blocks if b.get('h') == h]
            if not blk: problems.append(f'{lk}: image section not found: {h!r}'); continue
            c = blk[0]['c']; pos = 1
            if after:
                lead = after[0] if lang == 'de' else after[1]
                hits = [i for i, x in enumerate(c) if isinstance(x, str) and x.startswith('**' + lead)]
                if not hits: problems.append(f'{lk}: image paragraph not found: {lead!r}')
                else: pos = hits[0] + 1
            c.insert(min(pos, len(c)), {'img': im})
        art['body'][lang] = blocks; art['faq'][lang] = faq
        # cross-check the button against the page data row
        want = cta_row[0 if lang == 'de' else 1]
        if f"{art['cta'].get(lang)} → {art['ctaHref'].get(lang)}" != want: problems.append(f'{lk}: CTA {art["cta"].get(lang)!r} {art["ctaHref"].get(lang)!r} != page data {want!r}')
    return art

arts = [convert(n) for n in '3124']  # price first, then cover-up, portrait, black & grey
head = '''// Tattoo Journal: article packages from SEO Content, "final 2026-12-28" (Word files, DE + EN):
//   p1 Was kostet ein Tattoo in Berlin · c1 Cover-up Tattoo · r1 Porträt-Tattoo Vorlage · g1 Grau statt Schwarz
// GENERATED from the Word files (conversion script kept with the project notes). The wording is
// copied 1:1: DO NOT edit it here; send text changes back to SEO Content and convert again.
// Format: see the notes at the top of tattooJournal.js. Links: [[id|anchor]] = another journal
// article (dropped to plain text while that article is not published), [[/de/path/|anchor]] = site page.
// Images and their alt texts are the ones named in each package ("Bilder / Images").
export const packageArticles = '''
open(OUT, 'w', encoding='utf-8').write(head + json.dumps(arts, ensure_ascii=False, indent=2) + ';\n')
for a in arts:
    print(a['id'], a['slug'], '| blocks de/en', len(a['body']['de']), len(a['body']['en']), '| faq', len(a['faq']['de']), len(a['faq']['en']), '| cta', a['cta'], a['ctaHref'])
print('PROBLEMS:', problems or 'none')
