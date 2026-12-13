import re,pathlib,subprocess,json,concurrent.futures as cf,collections
U=collections.defaultdict(set)
for p in pathlib.Path('src').rglob('*'):
    if p.suffix not in('.ts','.tsx'): continue
    for m in re.finditer(r"https?://[^\s'\"`<>)\\]+",p.read_text()):
        u=m.group(0).rstrip('.,;')
        if 'busssola.com' in u or '${' in u or 'schema.org' in u or 'w3.org' in u or 'localhost' in u: continue
        U[u].add(str(p))
def chk(u):
    c='000'
    for a in (['--http1.1'],[]):
        r=subprocess.run(['curl','-sL','-m','30',*a,'-A','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36','-H','Accept-Language: it','-o','/dev/null','-w','%{http_code} %{url_effective}',u],capture_output=True,text=True)
        c,_,e=r.stdout.partition(' ')
        if c=='200': return u,c,e
    return u,c,e
R=[]
with cf.ThreadPoolExecutor(12) as ex:
    for u,c,e in ex.map(chk,U): R.append((c,u,sorted(U[u]),e))
json.dump(R,open('/tmp/busssola-urls.json','w'))
print(len(R),collections.Counter(r[0] for r in R))
for c,u,f,e in sorted(R):
    if c!='200': print(c,u,'|',len(f),','.join(x.split('/')[-1] for x in f)[:110])
