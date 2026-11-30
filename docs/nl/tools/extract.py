"""Term extract for one High School block: decisions, terms that occur in the block, and all pilot choices (Account B additions)."""
import re,glob,sys,json
block, out = sys.argv[1], sys.argv[2]
text=" ".join(open(f,encoding='utf-8').read() for f in glob.glob(f'content/year-0/{block}/*.mdx')).lower()
t=open('docs/nl/TERMEN.md',encoding='utf-8').read()
dec=t[t.index('## Decisions'):t.index('**Notes on the data**')]
forms={}
for f in glob.glob('data/glossary/*.json'):
    for e in json.load(open(f)):
        forms.setdefault(e['id'],set()).update([e.get('term','')]+e.get('forms',[]))
rows=[]; seen=set()
for l in t[t.index('## Main list'):t.index('## Account A additions')].split('\n'):
    if not l.startswith('| ') or l.startswith('| English'): continue
    m=re.search(r'`([^`]+)`',l)
    if not m or m.group(1) in seen: continue
    i=m.group(1)
    fs=[x.lower() for x in forms.get(i,[]) if x] + [l.split(' | ')[0][2:].lower()]
    if any(re.search(r'\b'+re.escape(x)+r'\b', text) for x in fs if len(x)>2):
        rows.append(l); seen.add(i)
adds=t[t.index('## Account B additions'):]
open(out,'w',encoding='utf-8').write(f"# Terms for High School {block} (extract of docs/nl/TERMEN.md)\n\n"+dec+f"\n## Terms that occur in {block}\n\n| English | Nederlands | Note | id |\n|---|---|---|---|\n"+"\n".join(rows)+"\n\n"+adds.replace('## Account B additions','## Terms already chosen in earlier Dutch pages (use the same)')+"\n")
print(len(rows),'terms')
