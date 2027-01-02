import json,base64,re,io,os,shutil
from PIL import Image
S='/tmp/pf/site/';O='/tmp/pf/pub/';shutil.rmtree(O,1);os.makedirs(O+'img');shutil.copytree(S+'data',O+'data');shutil.copy(S+'index.html',O);shutil.copy(S+'logo.png',O)
h=open(S+'index.html').read();G=sum((x[1] for x in json.loads(re.search(r'const SYSTEMS=(\[.*?\]);\n',h)[1].replace("'",'"'))),[])
P=json.load(open(S+'data/parts.json'));assert {p['g'] for p in P}==set(G),{p['g'] for p in P}^set(G)
u=lambda f:'data:image/webp;base64,'+base64.b64encode(open(S+f,'rb').read()).decode()
def th(f,w):
    m=Image.open(S+f).convert('RGB');m.thumbnail((w,w));b=io.BytesIO();m.save(b,'WEBP',quality=80);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
pk={g:{} for g in G};t={}
for p in P:
    if p['im']:pk[p['g']][p['im']]=u(p['im']);t.setdefault(str(G.index(p['g'])),th(p['im'],280))
for n in range(1,16):
    for d in json.load(open(S+'data/m%d.json'%n)):
        for f in re.findall(r'href="(d/[^"]+)"',d['h']):pk[d['g'][0]].setdefault(f,u(f))
W=lambda k,v:json.dump(v,open(O+'img/%s.json'%k,'w'))
for g in G:
    if pk[g]:W(G.index(g),pk[g])
W('t',t);W('c',{str(m['n']):u(m['im']) for m in json.load(open('/tmp/pf/mods.json'))})
