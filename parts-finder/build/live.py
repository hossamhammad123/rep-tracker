# public version for egyfilter.com: only parts with a picture; same-type picture is labelled; fluids get our own drawn bottle
import json,base64,re,collections,shutil,os,html
import sys
CRED=[(0,'M 93 (Wikimedia Commons, CC BY-SA 3.0 DE)'),(0,'nakhon100 (Flickr, CC BY 2.0)'),(0,'RL GNZLZ (Flickr, CC BY-SA 2.0)'),(0,'Navigator84 (Wikimedia Commons, CC BY-SA 3.0)'),(0,'OSX (Wikimedia Commons, public domain)')]
O='/tmp/pf/live/';shutil.rmtree(O,1);shutil.copytree('/tmp/pf/pub',O)
P=json.load(open(O+'data/parts.json'));FL='الزيوت والسوائل'
h=open(O+'index.html').read();G=sum((x[1] for x in json.loads(re.search(r'const SYSTEMS=(\[.*?\]);\n',h)[1].replace("'",'"'))),[])
have={}
for p in P:
    if p['im']:have.setdefault((p['g'],p['n']),p['im'])
def bottle(p):
    t=p['n']+' '+p['s'];w=re.search(r'\d+W-\d+|DOT \d|R-134a|PAG \d+|95',t)
    l=w[0] if w else ('G48' if 'G48' in t else '')
    water='مياه' in p['n'];gas='الفريون' in p['n'];petrol=p['n']=='البنزين'
    c='#2f6fb5' if water else '#6b7a90' if gas else '#b8422f' if petrol else '#10264c'
    if gas: body='<rect x="120" y="70" width="160" height="210" rx="60" fill="%s"/><rect x="180" y="40" width="40" height="34" rx="6" fill="#efb62f"/>'%c
    elif water: body='<path d="M110 96q0-22 22-22h100l58 44v142q0 20-20 20H130q-20 0-20-20z" fill="%s"/><path d="M196 104h46l22 20v34h-68z" fill="#fff"/><rect x="128" y="44" width="52" height="30" rx="5" fill="#efb62f"/>'%c
    else: body='<path d="M110 108q0-22 22-22h56l72-40 24 12v202q0 20-20 20H130q-20 0-20-20z" fill="%s"/><path d="M214 104l42-24v76h-42z" fill="#fff"/><rect x="128" y="54" width="48" height="32" rx="5" fill="#efb62f"/>'%c
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320">{body}'+(f'<rect x="120" y="186" width="160" height="56" fill="#fff"/><text x="200" y="225" text-anchor="middle" font-family="Arial" font-size="32" font-weight="700" fill="#10264c">{l}</text>' if l else '')+'</svg>'
    return 'data:image/svg+xml;base64,'+base64.b64encode(s.encode()).decode()
out=[];add={};c=collections.Counter()
for p in P:
    if not p['im']:
        if p['g']==FL: p['im']='o/%d'%p['i'];add[p['im']]=bottle(p);c['fluid']+=1
        elif p['o'] and (p['g'],p['n']) in have: p['im']=have[p['g'],p['n']];p['sim']=1;c['sim']+=1
        else: c['out']+=1;continue
    p['i']=len(out);out.append(p)
json.dump(out,open(O+'data/parts.json','w'),ensure_ascii=False,separators=(',',':'))
k=G.index(FL);json.dump(add,open(O+f'img/{k}.json','w'))
t=json.load(open(O+'img/t.json'));t[str(k)]=next(iter(add.values()));json.dump(t,open(O+'img/t.json','w'))
def r(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a);h=h.replace(a,b)
h=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="description" content="اعرف قطعة غيار عربيتك: صورتها ومكانها ورقم القطعة والبدايل.">',h)
r('<title>اعرف قطعة غيارك</title>','<title>اعرف قطعة غيارك | EGY FILTER</title>')
r('<img src="logo.png" alt="EGY FILTER">','<a href="https://egyfilter.com/" style="display:flex;align-items:center;min-height:44px"><img src="logo.png" alt="EGY FILTER، الصفحة الرئيسية"></a>')
cr=html.escape(re.sub('<[^>]+>','',' · '.join(x[1] for x in CRED)))
r('نسخة تجربة على مرسيدس C-Class W204 بنزين بس.','متاح دلوقتي مرسيدس <bdi>C-Class W204</bdi> بنزين، وباقي العربيات بتتضاف.')
r('برقم الشاسيه.</p></div></footer>',f'برقم الشاسيه.</p><details style="margin-top:8px"><summary style="min-height:44px;line-height:44px;cursor:pointer">مصادر الصور</summary><p>الرسومات للتوضيح والأماكن تقريبية. صور القطع ملك أصحابها. صور العربيات: {cr}. اتشالت الخلفية واللوح.</p></details></div></footer>')
r('مش من الموديلات اللي في التجربة.','مش من الموديلات المتاحة دلوقتي.');r('التجربة فيها 15 موديل بنزين سيدان.','المتاح دلوقتي 15 موديل بنزين سيدان.')
r('<div><h2>${mix(p.n)}</h2>${p.s?','<div>${p.sim?\'<p class="hint" style="margin:0 0 6px">الصورة لقطعة من نفس النوع، والشكل ممكن يختلف. اعتمد على الرقم.</p>\':\'\'}<h2>${mix(p.n)}</h2>${p.s?')
r('فلترXX','',0)
r("target=\"_blank\" rel=\"noopener\">اطلبه من الموقع","XX>اطلبه من الموقع");h=h.replace(' XX>','>')
r("const WA='","const BASE=window.EF_PARTS||'',WA='")
r('fetch(`img/','fetch(`${BASE}img/');r('fetch(`data/m','fetch(`${BASE}data/m');r("fetch('data/parts","fetch(BASE+'data/parts")
open(O+'index.html','w').write(h)
print(c,len(out),{p['g'] for p in P}-{p['g'] for p in out})
