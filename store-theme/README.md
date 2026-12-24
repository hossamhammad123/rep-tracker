# egyfilter.com store look

Custom code for the YouCan store (Classic legacy theme).

- `style.css`, `script.js`: sources. `python3 -I build.py . .` writes `header.html` and `footer.html`.
- Install: YouCan admin > Settings > Online (Old theme) > CSS/JavaScript configs. Paste `header.html` in "Additional header code" and `footer.html` in "Additional footer code", then Save.
- Undo: empty both boxes and Save (they were empty before 2026-12-24).
- `script.js` runs before the theme's Vue app mounts: add plain HTML inside `#app`, handle clicks on `document`.
