// EGY FILTER for Windows: the sales app on the left, WhatsApp Web (the official page, untouched) and other tabs on the right.
// Nothing is sent by the program. It only opens the chat with the text ready, and the person presses send.
const { app, BaseWindow, WebContentsView, Tray, ipcMain, shell, Menu, session, screen, Notification, nativeImage, clipboard } = require('electron');
const path = require('path'), fs = require('fs');

const HOME = process.env.EGY_HOME || 'https://hossamhammad123.github.io/rep-tracker/app.html';
const WA = process.env.EGY_WA || 'https://web.whatsapp.com/';
const APP_ORG = new URL(HOME).origin, WA_ORG = new URL(WA).origin;
const ICON = path.join(__dirname, process.platform === 'win32' ? 'icon.ico' : 'icon.png');
const DIV = 6, STRIP = 44, FOLD = 48, WA_CSS = 760;   // WhatsApp Web needs about 760 px, so a narrower panel is shown smaller instead of cut

if (!app.requestSingleInstanceLock()) app.quit();
if (app.isPackaged) app.setAppUserModelId('com.egyfilter.desktop');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('enable-features', 'WinrtGeolocationImplementation');
app.userAgentFallback = app.userAgentFallback.replace(/ (Electron|egy-filter-desktop|EGY FILTER|EGYFILTER)\/\S+/g, '');

const stFile = () => path.join(app.getPath('userData'), 'layout.json');
let st = { r: 0.4, hidden: false, b: null, max: true };
const save = () => { try { fs.writeFileSync(stFile(), JSON.stringify(st)); } catch (e) { } };

let win, ui, main, tray, tabs = [], cur = 'wa', drag = false, files = [], seq = 0, quit = false;
const prefs = (partition, preload) => ({ partition, contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false, backgroundThrottling: false, ...(preload ? { preload: path.join(__dirname, preload) } : {}) });
const tab = id => tabs.find(t => t.id === id);
const org = u => { try { return new URL(u).origin; } catch (e) { return ''; } };

// a WhatsApp address of any kind -> the same chat in WhatsApp Web. '' = not a chat
function toWa(u) {
  let x; try { x = new URL(u); } catch (e) { return ''; }
  const h = x.hostname, q = new URLSearchParams();
  let ph = '', chat = false;
  if (x.protocol === 'whatsapp:') chat = true;
  else if (h === 'wa.me') { ph = x.pathname.slice(1); chat = ph === '' || /^\d{6,15}$/.test(ph); }
  else if ((h === 'api.whatsapp.com' || h === 'web.whatsapp.com' || x.origin === WA_ORG) && /^\/send\/?$/.test(x.pathname)) chat = true;
  if (!chat) return '';
  ph = (ph || x.searchParams.get('phone') || '').replace(/\D/g, ''); const tx = x.searchParams.get('text') || '';
  if (ph) q.set('phone', ph); if (tx) q.set('text', tx);
  return WA + 'send?' + q.toString().replace(/\+/g, '%20');
}

function layout() {
  if (!win || win.isDestroyed()) return;
  const { width: W, height: H } = win.getContentBounds(); if (W < 50 || H < 50) return;
  const p = st.hidden ? FOLD : Math.round(Math.min(Math.max(W * st.r, 420), Math.max(420, W - 520))), x = W - p;
  ui.setBounds({ x: 0, y: 0, width: W, height: H });
  main.setBounds({ x: 0, y: 0, width: Math.max(1, x - (st.hidden ? 0 : DIV)), height: H });
  for (const t of tabs) {
    const on = t.id === cur && !st.hidden; t.v.setVisible(on);
    t.v.setBounds({ x, y: STRIP, width: p, height: Math.max(1, H - STRIP) });
    if (t.id === 'wa') { const z = Math.min(1, Math.max(0.55, p / WA_CSS)); if (Math.abs(z - (t.z || 0)) > 0.005) { t.z = z; t.v.webContents.setZoomFactor(z); } }
  }
  paint(p, W);
}
function paint(p, W) { if (ui && !ui.webContents.isDestroyed()) { if (p != null) paint.g = { p, W }; ui.webContents.send('st', { ...paint.g, hidden: st.hidden, cur, tabs: tabs.map(t => ({ id: t.id, n: t.n, b: t.b || 0, l: !!t.l })), files: files.slice(-3) }); } }

function menuFor(wc) {
  wc.on('context-menu', (e, p) => {
    const m = [];
    if (p.isEditable) m.push({ label: 'قص', role: 'cut', enabled: p.editFlags.canCut }, { label: 'نسخ', role: 'copy', enabled: p.editFlags.canCopy }, { label: 'لصق', role: 'paste', enabled: p.editFlags.canPaste }, { label: 'تحديد الكل', role: 'selectAll' });
    else if (p.selectionText) m.push({ label: 'نسخ', role: 'copy' });
    if (p.linkURL && /^https?:/.test(p.linkURL)) m.push({ label: 'نسخ اللينك', click: () => clipboard.writeText(p.linkURL) });
    if (p.mediaType === 'image') m.push({ label: 'نسخ الصورة', click: () => wc.copyImageAt(p.x, p.y) });
    if (m.length) Menu.buildFromTemplate(m).popup();
  });
  wc.on('will-prevent-unload', e => e.preventDefault());   // a half typed message must not keep the next chat from opening
  wc.on('render-process-gone', (e, d) => { if (d.reason !== 'clean-exit') setTimeout(() => { if (!wc.isDestroyed()) wc.reload(); }, 1500); });
  wc.on('did-fail-load', (e, code, d, url, isMain) => { if (isMain && code !== -3) setTimeout(() => { if (!wc.isDestroyed()) wc.loadURL(url).catch(() => { }); }, 6000); });   // no internet: tries again
}
function outside(url) { const w = toWa(url); if (w) { openWa(w); return true; } if (/^(https?|tel|mailto):/i.test(url)) { shell.openExternal(url); return true; } return false; }
const inside = url => !url || url === 'about:blank' || url.startsWith('blob:') || org(url) === APP_ORG || /^https:\/\/(accounts\.google\.com|[a-z0-9-]+\.firebaseapp\.com)$/.test(org(url));

// Google sign-in is done in the person's own browser; the page there hands the answer back as egyfilter://auth#...
const authHash = argv => { const u = (argv || []).find(a => /^egyfilter:\/\/auth\/?#/.test(a)); if (!u) return ''; const h = u.slice(u.indexOf('#') + 1).split('&').filter(x => /^(id_token|error|authuser|prompt|hd)=[\w\-.%~+]*$/.test(x)).join('&'); return h ? '#' + h : ''; };
function authBack(argv) { const h = authHash(argv); if (!h || !main) return; if (org(main.webContents.getURL()) === APP_ORG) main.webContents.executeJavaScript('location.hash=' + JSON.stringify(h)).catch(() => { }); else main.webContents.loadURL(HOME + h).catch(() => { }); }
const show = () => { if (!win) return; if (win.isMinimized()) win.restore(); win.show(); win.focus(); layout(); };

function openers(wc, part) {
  wc.setWindowOpenHandler(({ url }) => {
    if (part === 'app' ? inside(url) : false) return { action: 'allow', overrideBrowserWindowOptions: { width: 1000, height: 800, autoHideMenuBar: true, title: 'EGY FILTER', icon: ICON, webPreferences: prefs('persist:app') } };
    if (part === 'web') { const w = toWa(url); if (w) openWa(w); else if (/^https?:/.test(url)) newTab(url); }
    else outside(url);
    return { action: 'deny' };
  });
  wc.on('will-navigate', e => { if (/^(whatsapp|tel|mailto):/i.test(e.url)) { e.preventDefault(); outside(e.url); } });
  wc.on('did-create-window', w => { menuFor(w.webContents); openers(w.webContents, part); });
}

function openWa(url) {
  const t = tab('wa'); st.hidden = false; cur = 'wa'; t.l = true; layout();
  t.v.webContents.loadURL(url).catch(() => { }).finally(() => { t.l = false; paint(); });
  t.v.webContents.focus();
}
function newTab(url) {
  const id = 't' + (++seq), v = new WebContentsView({ webPreferences: prefs('persist:web', url ? '' : 'preload-ui.js') }), t = { id, v, n: 'تاب جديد' };
  tabs.push(t); win.contentView.addChildView(v); wire(t, 'web'); st.hidden = false; cur = id;
  if (url) v.webContents.loadURL(url).catch(() => { }); else v.webContents.loadFile(path.join(__dirname, 'newtab.html'));
  layout(); v.webContents.focus(); return id;
}
function closeTab(id) { const t = tab(id); if (!t || id === 'wa') return; tabs = tabs.filter(x => x !== t); if (cur === id) cur = 'wa'; win.contentView.removeChildView(t.v); t.v.webContents.close(); layout(); }
function wire(t, part) {
  const wc = t.v.webContents; menuFor(wc); openers(wc, part);
  wc.on('page-title-updated', (e, n) => { if (t.id === 'wa') { const m = /^\((\d+)\)/.exec(n), b = m ? +m[1] : 0; if (b !== t.b) { t.b = b; try { win.setOverlayIcon(b ? dot() : null, b ? b + ' رسالة' : ''); } catch (x) { } } } else t.n = n || 'تاب جديد'; paint(); });
  wc.on('did-start-loading', () => { if (!t.l) { t.l = true; paint(); } }); wc.on('did-stop-loading', () => { t.l = false; if (t.z) wc.setZoomFactor(t.z); paint(); });
}
const dot = () => { const n = 16, b = Buffer.alloc(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if ((x - 7.5) ** 2 + (y - 7.5) ** 2 < 56) b.set([75, 163, 37, 255], (y * n + x) * 4); return nativeImage.createFromBitmap(b, { width: n, height: n }); };

function sess(part, ok) {
  const s = session.fromPartition(part), P = new Set(['notifications', 'media', 'geolocation', 'clipboard-read', 'clipboard-sanitized-write', 'fullscreen', 'pointerLock', 'speaker-selection', 'persistent-storage', 'storage-access', 'top-level-storage-access']);
  s.setPermissionRequestHandler((wc, p, cb, d) => cb(P.has(p) && ok(org(d.requestingUrl || wc.getURL()))));
  s.setPermissionCheckHandler((wc, p, o) => P.has(p) && ok(org(o)));
  s.on('will-download', (e, it) => {   // straight to Downloads, then it can be dragged from the strip into the chat
    const dir = app.getPath('downloads'), n = path.parse(it.getFilename()); let f = path.join(dir, it.getFilename()); for (let i = 1; fs.existsSync(f); i++) f = path.join(dir, `${n.name} (${i})${n.ext}`);
    it.setSavePath(f); it.once('done', (x, s2) => { if (s2 === 'completed') { files.push({ f, n: path.basename(f) }); paint(); } });
  });
}

function start() {
  try { st = { ...st, ...JSON.parse(fs.readFileSync(stFile(), 'utf8')) }; } catch (e) { }
  const isApp = o => o === APP_ORG || /\.firebaseapp\.com$/.test(o) || o === 'https://accounts.google.com';
  sess('persist:app', isApp); sess('persist:wa', o => o === WA_ORG); sess('persist:web', () => false);
  const area = screen.getPrimaryDisplay().workArea, b = st.b && st.b.width > 700 ? st.b : { width: Math.min(1500, area.width), height: Math.min(900, area.height) };
  win = new BaseWindow({ ...b, minWidth: 980, minHeight: 560, title: 'EGY FILTER', icon: ICON, backgroundColor: '#14213D', autoHideMenuBar: true, show: false });
  ui = new WebContentsView({ webPreferences: prefs('ui', 'preload-ui.js') }); ui.setBackgroundColor('#00000000');
  main = new WebContentsView({ webPreferences: prefs('persist:app', 'preload-app.js') });
  const w = { id: 'wa', v: new WebContentsView({ webPreferences: prefs('persist:wa') }), n: 'واتساب' }; tabs = [w];
  for (const v of [ui, main, w.v]) win.contentView.addChildView(v);
  menuFor(main.webContents); openers(main.webContents, 'app'); wire(w, 'wa');
  main.webContents.on('will-navigate', e => { if (/^https?:/.test(e.url) && !inside(e.url)) { e.preventDefault(); outside(e.url); } });
  ui.webContents.loadFile(path.join(__dirname, 'ui.html')); ui.webContents.on('did-finish-load', layout);
  main.webContents.loadURL(HOME + authHash(process.argv)).catch(() => { }); w.v.webContents.loadURL(WA).catch(() => { });
  win.on('resize', layout); win.on('maximize', layout); win.on('unmaximize', layout);
  win.on('close', e => { st.max = win.isMaximized(); if (!st.max && !win.isMinimized()) st.b = win.getBounds(); save();
    if (quit || !tray) return; e.preventDefault(); win.hide();   // stays beside the clock, so the notifications keep coming
    if (!st.told) { st.told = true; save(); if (Notification.isSupported()) { const n = new Notification({ title: 'EGY FILTER لسه شغال', body: 'هتلاقيه جنب الساعة. عشان تقفله خالص دوس عليه كليك يمين واختار «اقفل البرنامج».', icon: path.join(__dirname, 'icon.png') }); n.on('click', show); n.show(); } } });
  win.on('closed', () => { win = null; app.quit(); });
  const each = f => { const v = [main, ...tabs.map(t => t.v), ui].find(x => x.webContents.isFocused()) || main; f(v.webContents); };
  Menu.setApplicationMenu(Menu.buildFromTemplate([{ label: 'EGY FILTER', submenu: [
    { label: 'حدّث التطبيق', accelerator: 'CmdOrCtrl+R', click: () => main.webContents.reload() }, { label: 'حدّث واتساب', accelerator: 'CmdOrCtrl+Shift+R', click: () => tab('wa').v.webContents.reload() },
    { label: 'اخفي أو اظهر واتساب', accelerator: 'CmdOrCtrl+B', click: () => { st.hidden = !st.hidden; layout(); save(); } }, { type: 'separator' },
    { label: 'كبّر التطبيق', accelerator: 'CmdOrCtrl+=', click: () => main.webContents.setZoomLevel(Math.min(3, main.webContents.getZoomLevel() + .5)) }, { label: 'صغّر التطبيق', accelerator: 'CmdOrCtrl+-', click: () => main.webContents.setZoomLevel(Math.max(-3, main.webContents.getZoomLevel() - .5)) }, { label: 'الحجم العادي', accelerator: 'CmdOrCtrl+0', click: () => main.webContents.setZoomLevel(0) },
    { type: 'separator' }, { label: 'اطبع', accelerator: 'CmdOrCtrl+P', click: () => each(c => c.print()) }, { label: 'اقفل البرنامج', role: 'quit' }] },
  { label: 'تعديل', submenu: [{ label: 'تراجع', role: 'undo' }, { label: 'قص', role: 'cut' }, { label: 'نسخ', role: 'copy' }, { label: 'لصق', role: 'paste' }, { label: 'تحديد الكل', role: 'selectAll' }] }]));
  try { tray = new Tray(nativeImage.createFromPath(path.join(__dirname, process.platform === 'win32' ? 'icon.ico' : 'icon-drag.png'))); tray.setToolTip('EGY FILTER'); tray.on('click', show); tray.setContextMenu(Menu.buildFromTemplate([{ label: 'افتح EGY FILTER', click: show }, { label: 'اقفل البرنامج', click: () => app.quit() }])); } catch (e) { tray = null; }
  if (st.max) win.maximize(); win.show(); layout();
}

const fromUi = e => /^file:/.test(e.senderFrame?.url || '');
ipcMain.on('ui', (e, m) => {
  if (!fromUi(e) || !m) return;
  if (m.k === 'tab') { cur = m.id; st.hidden = false; layout(); tab(cur)?.v.webContents.focus(); }
  else if (m.k === 'fold') { st.hidden = !st.hidden; layout(); save(); }
  else if (m.k === 'new') newTab(); else if (m.k === 'close') closeTab(m.id);
  else if (m.k === 'reload') (tab(cur) || tab('wa')).v.webContents.reload();
  else if (m.k === 'go') { const t = tabs.find(x => x.v.webContents === e.sender); let u = String(m.u || '').trim(); if (!t || !u) return; if (!/^https?:\/\//i.test(u)) u = /^[^\s.]+(\.[^\s.]+)+(\/\S*)?$/.test(u) ? 'https://' + u : 'https://www.google.com/search?q=' + encodeURIComponent(u); if (toWa(u) || org(u) === WA_ORG) { closeTab(t.id); cur = 'wa'; layout(); } else { closeTab(t.id); newTab(u); } }
  else if (m.k === 'drag') { drag = !!m.on; if (!drag) save(); }
  else if (m.k === 'mid') { st.r = .4; layout(); save(); }
  else if (m.k === 'move' && drag) { const W = win.getContentBounds().width; st.r = Math.min(.65, Math.max(.2, (W - m.x) / W)); layout(); }
  else if (m.k === 'file') shell.showItemInFolder(m.f); else if (m.k === 'nofile') { files = []; paint(); }
  else if (m.k === 'out' && files.some(x => x.f === m.f)) e.sender.startDrag({ file: m.f, icon: path.join(__dirname, 'icon-drag.png') });
});
// from the sales app only: open this chat with this text
ipcMain.on('wa', (e, ph, tx) => { if (!appCall(e)) return; const q = String(ph || '').replace(/\D/g, ''); if (q) openWa(WA + 'send?phone=' + q + (tx ? '&text=' + encodeURIComponent(String(tx).slice(0, 20000)) : '')); });

const appCall = e => org(e.senderFrame?.url) === APP_ORG;
ipcMain.on('auth', (e, u) => { if (appCall(e) && String(u).startsWith('https://accounts.google.com/o/oauth2/')) shell.openExternal(String(u)); });
ipcMain.on('show', e => { if (appCall(e)) show(); });

app.on('second-instance', (e, argv) => { show(); authBack(argv); });
app.on('before-quit', () => { quit = true; });
app.on('window-all-closed', () => app.quit());
if (app.isPackaged) app.setAsDefaultProtocolClient('egyfilter');
app.whenReady().then(start);
if (process.env.EGY_TEST) module.exports = { authBack, get: () => ({ tray, win, ui, main, tabs, cur, st, files }), toWa };
