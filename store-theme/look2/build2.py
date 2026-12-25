"""New look (Hossam Dec 25) on top of the live YouCan code boxes: hero with the car drawing, make logos right under it, no drop-down picker."""
import re
D = '/home/user/work/look2/'
rd = lambda f: open(f, encoding='utf8').read()
idx = rd('/home/user/work/newsite/index.html')
svg = re.search(r'<svg viewBox="0 0 900 400".*?</svg>', idx, re.S)[0]
svg = re.sub(r'\s*\n\s*', '', svg)
assert "'" not in svg
js, head = rd(D + 'live_foot.txt'), rd(D + 'live_head.txt')


def R(s, a, b):
    assert s.count(a) == 1, (s.count(a), a[:80])
    return s.replace(a, b)


i = js.index("    var makes = $$('.category-item', secs[0])")
j = js.index("  // make pages: headings")
js = js[:i] + rd(D + 'hero.js').replace('SVGHERE', "'" + svg + "'") + js[j:]
js = R(js, 'اختار الموديل</h2>', 'اختار عربيتك</h2>')
head = R(head, '</style>', rd(D + 'new.css').strip() + '\n</style>')
head = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&amp;display=swap">\n' + head
open(D + 'new_head.txt', 'w', encoding='utf8').write(head)
open(D + 'new_foot.txt', 'w', encoding='utf8').write(js)
open(D + 'nf.js', 'w', encoding='utf8').write(re.sub(r'</?script[^>]*>', '', js))
print(len(head), len(js))
