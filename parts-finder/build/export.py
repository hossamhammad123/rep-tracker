import sys,os,re,json
os.chdir('/tmp/mb/b');sys.path.insert(0,'.');sys.argv=['split.py','none']
src=open('split.py').read();exec(src[:src.index("def doc(body)")])
from PIL import Image
OUT='/tmp/pf/site/'
def cap(n):
    L=[];old=globals()['pan']
    def pn(t,x,c=''):L.append((t,x));return old(t,x,c)
    globals()['pan']=pn;drawings(n);extra(n);globals()['pan']=old;return L
W={'مسار السير':'السير والشدّاد والكاتينة','الحساسات،':'الحساسات','المارش والدينامو':'الكهربا|بلوف الموتور وخراطيم الهوا','البوجيهات':'البوجيهات والمباين','الكاتينة':'السير والشدّاد والكاتينة','التبريد':'التبريد|دورة المياه والخراطيم','الجوانات':'الجوانات','القواعد والكردان':'القواعد والجلب والكاوتش|البلي والكبالن والكردان','البنزين وخراطيم':'البنزين|البلي والكبالن والكردان|الفرامل','الأويل سيل':'الأويل سيل','الطنابير':'الفرامل','المساعدين':'المساعدين والبطاحات','المحور الأمامي':'الدركسيون والبارات وتيش الميزان','المقصات':'المقصات','الجلب':'القواعد والجلب والكاوتش','الموتور من الجنب: الزيت':'طلمبة الزيت وبكرة الكرنك وتروس الكامات','سحب الهوا':'الرشاشات والهوا','الموتور من جوّه':'الموتور من جوّه','الكاليبرات':'الكاليبرات والماستر والباكم','السوست':'السوست وطلمبة الباور','الدبرياج':'الدبرياج والفتيس','الفتيس':'الدبرياج والفتيس','خط الشكمان':'الشكمان','الكهربا':'الكونتاكت والمفاتيح والمسّاحات|الكهربا','البودي':'الأبواب والكبوت والشنطة|الكشافات والمرايات','الفريون':'التكييف|مواسير التكييف','العربية من':'اللمبات','الكشاف':'اللمبات','الفانوس':'اللمبات','جوّه العربية':'اللمبات','الموتور من الجنب: كام':'الحساسات'}
used={};sizes={}
def img(src,kind,w):
    k=(src);
    if k in used:return used[k]
    nm=kind+'/'+re.sub(r'[^a-z0-9]+','-',src.split('img/')[-1].rsplit('.',1)[0].lower())+'.webp'
    m=Image.open(src).convert('RGB')
    if m.width>w:m=m.resize((w,round(m.height*w/m.width)),3)
    m.save(OUT+nm,quality=80);used[k]=nm;return nm
parts=[];seen=set()
def num(s):
    return [x for x in s.split('|') if x and not x.startswith('—')]
for p in P:
    o=num(p['oem']);sp=p['spec'] or ''
    if re.search('لتر',p['oem']):sp=(sp+'، ' if sp else '')+p['oem'].rstrip('*');o=[]
    im=p['im'] and 'img/%s.jpg'%(p['im'] if '/' in p['im'] else 'b/'+p['im'])
    parts.append(dict(w=sorted(p['who']),g=p['g'],n=p['name'],s=sp,im=img(im,'p',520) if im else '',o=[x.rstrip('*') for x in o],c=int(p['oem'].endswith('*') or any(x.endswith('*') for x in o)),a=[[a,b] for a,b in p['al']]))
fl={}
for n in M:
    for g,nm,mb,v,k,q,oe,al in fluids.rows(n):
        key=(g,nm,mb,v,k,q,oe,str(al));fl.setdefault(key,[[],al])[0].append(n)
for (g,nm,mb,v,k,q,oe,_),(w,al) in fl.items():
    t=lambda s:s.rstrip('*')
    parts.append(dict(w=w,g='الزيوت والسوائل',n=t(nm),s='، '.join(x for x in((('المواصفة '+t(mb)) if mb and mb!='—' else ''),('اللزوجة '+t(v)) if v and v!='—' else '',('الكمية '+t(q)) if q and q!='—' else '',t(k)) if x),im='',o=[x.rstrip('*') for x in num(oe)],c=int(any(x.endswith('*') for x in(nm,mb,v,q,oe))),a=[[a,b] for a,b in al]))
for i,p in enumerate(parts):
    p['i']=i
    assert '<' not in json.dumps(p,ensure_ascii=False),p
ST=[p for p in parts if p['g']=='الفلاتر' and p['n']=='فلتر الهوا' and p['w']==[7]];assert len(ST)==1
ST[0]['shop']=['https://egyfilter.com/products/fltr-hoa-mrsyds-w204-2012-2015-motor-274-azab',410,'AZAB']
open(OUT+'data/parts.json','w').write('[\n'+',\n'.join(json.dumps(p,ensure_ascii=False,separators=(',',':')) for p in parts)+'\n]')
D=[];miss=set();ids=set()
for n in M:
    r=[];done=set()
    for t,x in cap(n):
        if 'شكله من فوق' in t or t in done:continue
        done.add(t)
        ks=[k for k in W if t.startswith(k)]
        if not ks:miss.add(t);continue
        m=re.search(r'<svg class="dr".*</svg>',x,re.S);s=m[0];
        if 'acl' in x:s+=re.search(r'<div class="acl">.*?</div>',x,re.S)[0]
        s=re.sub(r'(href|src)="(img/[^"]+)"',lambda q:'%s="%s"'%(q[1],img(q[2],'d',1500)),s);ids|=set(re.findall(r'url\(#[^)]+\)| id="[^"]+"',s))
        r.append(dict(t=t,g=W[max(ks,key=len)].split('|'),h=s))
    json.dump(r,open(OUT+'data/m%d.json'%n,'w'),ensure_ascii=False)
mods=[]
for n,m in M.items():
    mods.append(dict(n=n,t=m[0],e=m[1],k=m[2],ch=re.findall(r'204\.\d{3}',m[3]+' '+m[4]),y=m[5],hp=m[6],l=m[7],cy=m[8],im=img('img/cars/%02d.jpg'%n,'c',760)))
json.dump(mods,open('/tmp/pf/mods.json','w'),ensure_ascii=False)
print(len(parts),'miss',miss,'ids',list(ids)[:10]);print({g for p in parts for g in[p['g']]}-set(new.ORDER))
print(parts[0],parts[-3])
