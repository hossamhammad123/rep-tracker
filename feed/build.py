import re,json,html,hashlib,urllib.request,concurrent.futures as cf,csv
def get(u):
    for i in range(3):
        try:
            return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=40).read().decode('utf-8','replace')
        except Exception as e: err=e
    raise err
sm=get('https://egyfilter.com/sitemap/products_01.xml')
urls=[u for u in re.findall(r'<loc>([^<]+)',sm) if '/products/' in u]
def one(u):
    try:
        s=get(u); p=None
        for b in re.findall(r'<script[^>]*ld\+json[^>]*>(.*?)</script>',s,re.S):
            j=json.loads(b,strict=False)
            if j.get('@type')=='Product': p=j
        def meta(a):
            m=re.search(r'<meta[^>]+%s"\s+content="([^"]*)"'%a,s); return html.unescape(m.group(1)).strip() if m else ''
        o=p['offers']
        img=p.get('image') or meta('property="og:image')
        if isinstance(img,list): img=img[0]
        title=meta('property="og:title').replace(' | EGY FILTER','')
        parts=[x.strip() for x in title.split(' - ')]
        cat=str(p.get('category') or '')
        brand=parts[-2] if len(parts)>=3 else (cat if cat in ('AZAB','HIGH TECH','NATFIL','D-NAO') else '')
        return dict(id=hashlib.md5(u.encode()).hexdigest()[:20],title=title[:150],
          description=(meta('name="description') or title),link=u,image_link=img,
          availability='in_stock' if 'InStock' in o.get('availability','') else 'out_of_stock',
          price='%.2f EGP'%float(o['price']),brand=brand,condition='new',identifier_exists='no')
    except Exception as e:
        return {'err':u+' '+repr(e)}
with cf.ThreadPoolExecutor(6) as ex: R=list(ex.map(one,urls))
ok=[r for r in R if 'err' not in r]
print(len(urls),len(ok),[r['err'] for r in R if 'err' in r][:5])
bad=[r for r in ok if not r['image_link'] or float(r['price'].split()[0])<=0 or not r['title']]
print('bad',len(bad))
ok=[r for r in ok if r not in bad]
with open('/tmp/feed/products.tsv','w',newline='') as f:
    w=csv.DictWriter(f,fieldnames=list(ok[0]),delimiter='\t'); w.writeheader()
    for r in ok: w.writerow({k:re.sub(r'[\t\r\n]+',' ',v) for k,v in r.items()})
import collections
print('rows',len(ok),collections.Counter(r['brand'] for r in ok).most_common(15))
print('avail',collections.Counter(r['availability'] for r in ok))
print('original-word',sum(1 for r in ok if re.search('أصلي|اصلي',r['title']+r['description'])))
print('dup img',collections.Counter(r['image_link'] for r in ok).most_common(3))
print('dup title',sum(c-1 for c in collections.Counter(r['title'] for r in ok).values() if c>1))
