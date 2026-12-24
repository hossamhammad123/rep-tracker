"""Build header.html / footer.html for YouCan: Settings > Online (Old theme) > CSS/JavaScript configs."""
import re, io, base64, sys
from PIL import Image

src, out = sys.argv[1], sys.argv[2]


def logo(f):
    i = Image.open(f'{src}/{f}').convert('RGBA')
    i.thumbnail((260, 120))
    b = io.BytesIO()
    i.save(b, 'WEBP', quality=88)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()


css = open(f'{src}/style.css').read()
js = open(f'{src}/script.js').read()
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
css = re.sub(r'\s*\n\s*', '\n', css).strip()
head = ("<script>document.documentElement.classList.add('ef')</script>\n<style>\n:root{--lw:url(%s);--lg:url(%s)}\n%s\n</style>\n"
        % (logo('logo-white.png'), logo('logo.png'), css))
open(f'{out}/header.html', 'w').write(head)
open(f'{out}/footer.html', 'w').write('<script>\n' + js.strip() + '\n</script>\n')
print(len(head), len(js))
