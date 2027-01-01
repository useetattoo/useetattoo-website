"""Check: every word of the Word text (DE + EN) is in the converted data, in order, and nothing else."""
import sys, re, json, docx
src, js = sys.argv[1], sys.argv[2]
data = json.loads(open(js, encoding='utf-8').read().split('export const packageArticles = ',1)[1].rstrip().rstrip(';'))
by = {a['id']: a for a in data}
ids = {'1':'c1','2':'r1','3':'p1','4':'g1'}
norm = lambda s: re.sub(r'\s+', ' ', s).strip()
ok = True
for n, aid in ids.items():
    d = docx.Document(f'{src}/a{n}.docx'); a = by[aid]
    for lang, head in (('de','Text DE'),('en','Text EN')):
        mode=False; src_txt=[]
        for p in d.paragraphs:
            if p.style.name=='Heading 2': mode = p.text.strip()==head; continue
            if mode and p.text.strip(): src_txt.append(p.text)
        source = norm(' '.join(src_txt))
        source = re.sub(r'\s*\((?:Link|link): [^)]+\)', '', source)          # link targets are not visible text
        out=[a['h1'][lang]]
        for b in a['body'][lang]:
            if b.get('h'): out.append(b['h'])
            for c in b['c']:
                if isinstance(c,str): out.append(c)
                elif 'img' in c: pass
                else: out += c.get('ul') or c.get('ol')
        out.append('['+a['cta'][lang]+']')
        out.append(a['faqTitle'][lang])
        for q,ans in a['faq'][lang]: out.append(q+' '+ans)
        conv = norm(' '.join(out)); conv = conv.replace('**','')
        conv = re.sub(r'\[\[[^|\]]+\|([^\]]+)\]\]', r'\1', conv)
        # the button line sits before the FAQ heading in the source too
        same = conv == source
        if not same:
            ok = False
            i = next((k for k in range(min(len(conv),len(source))) if conv[k]!=source[k]), min(len(conv),len(source)))
            print(aid, lang, 'DIFF at', i, '\n  src :', source[max(0,i-60):i+80], '\n  conv:', conv[max(0,i-60):i+80])
        else: print(aid, lang, 'identical,', len(source.split()), 'words')
print('ALL IDENTICAL' if ok else 'DIFFERENCES FOUND')
