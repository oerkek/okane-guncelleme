/* OkanE File Manager — web arayüzü.
 * Bu dosya uzaktan güncellenebilir; yerel (Java) tarafa window.Native üzerinden erişir. */
'use strict';

const N = window.Native;
/** The version of THIS arayüz; filled in by the publishing step (built-in copies keep the marker). */
const UI_SELF = parseInt('@@UI_VERSION@@', 10) || 0;
const runningUi = () => UI_SELF || (S.info && S.info.bundledUiVersion) || 0;
const $ = (s, r = document) => r.querySelector(s);

// ------------------------------------------------------------------ bridge
let _seq = 0;
const _pending = {};
window.__nativeCb = (id, s) => {
  const f = _pending[id];
  if (!f) return;
  delete _pending[id];
  let d;
  try { d = JSON.parse(s); } catch (e) { d = { ok: false, error: 'Yanıt okunamadı' }; }
  f(d);
};
const call = (m, ...a) => new Promise(res => { const id = 'c' + (++_seq); _pending[id] = res; N[m](id, ...a); });
const _ls = {};
window.__nativeEvent = (n, s) => { let d = {}; try { d = JSON.parse(s); } catch (e) {} (_ls[n] || []).forEach(f => f(d)); };
const on = (n, f) => (_ls[n] = _ls[n] || []).push(f);

// ------------------------------------------------------------------ icons
const IC = {
  copy: '<rect x="8" y="8" width="12" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-7A2.5 2.5 0 0 0 4 5.5v8A2.5 2.5 0 0 0 6.5 16H8"/>',
  folder: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4.5h6V7"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-9 9"/>',
  video: '<rect x="3" y="5" width="13" height="14" rx="2.5"/><path d="m16 10 5-3v10l-5-3"/>',
  audio: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  apk: '<path d="M7 9h10v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2zM7 9a5 5 0 0 1 10 0M9 4 8 2.5M15 4l1-1.5"/><circle cx="10" cy="6.5" r=".4"/><circle cx="14" cy="6.5" r=".4"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
  more: '<circle cx="12" cy="5.5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="18.5" r="1.3"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  move: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/><path d="M9 13.5h6m-2.5-2.5 2.5 2.5-2.5 2.5"/>',
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',
  open: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
  restore: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.9-3.5M4 4v4h4M4 13a8 8 0 0 0 14.9 3.5M20 20v-4h-4"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  drive: '<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M5 13 7.5 5h9L19 13M7 16.5h.01"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  sort: '<path d="M7 4v16M4 7l3-3 3 3M17 20V4M14 17l3 3 3-3"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  keep: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/>',
  usb: '<path d="M9 2h6v6H9zM7 8h10v8a5 5 0 0 1-10 0z"/><path d="M10.5 4.5h.01M13.5 4.5h.01M12 13v4"/>',
  sd: '<path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M10 3v4M13 3v4"/>',
  cloud: '<path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z"/><path d="M12 11v6m-2.5-2.5L12 17l2.5-2.5"/>',
};
const ic = (n, cls = '') => `<svg viewBox="0 0 24 24" class="${cls}">${IC[n] || ''}</svg>`;

// ------------------------------------------------------------------ utils
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function fmtSize(b) {
  if (!b) return '0 B';
  const u = ['B', 'KB', 'MB', 'GB', 'TB'];
  let i = Math.min(u.length - 1, Math.floor(Math.log(b) / Math.log(1024)));
  const v = b / Math.pow(1024, i);
  return (v >= 100 || i === 0 ? Math.round(v) : v.toFixed(1)).toString().replace('.', ',') + ' ' + u[i];
}
function fmtDate(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
const isPC = () => S.info && S.info.platform === 'windows';
const fmtNum = n => Number(n || 0).toLocaleString('tr-TR');
const extOf = n => { const i = n.lastIndexOf('.'); return i > 0 ? n.slice(i + 1).toLowerCase() : ''; };
const CATS = {
  image: { label: 'Fotoğraf', ext: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'heic', 'heif', 'bmp', 'dng', 'raw', 'svg'] },
  video: { label: 'Video', ext: ['mp4', 'mkv', 'mov', 'avi', '3gp', 'webm', 'm4v', 'wmv', 'flv', 'ts'] },
  audio: { label: 'Müzik', ext: ['mp3', 'm4a', 'aac', 'wav', 'flac', 'ogg', 'opus', 'amr', 'wma', 'mid'] },
  doc: { label: 'Belge', ext: ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'odt', 'ods', 'csv', 'rtf', 'epub', 'md', 'json', 'xml', 'html'] },
  apk: { label: 'APK', ext: ['apk', 'xapk', 'apks', 'apkm'] },
  archive: { label: 'Arşiv', ext: ['zip', 'rar', '7z', 'tar', 'gz', 'bz2', 'xz', 'tgz'] },
};
function catOf(name) {
  const e = extOf(name);
  for (const k in CATS) if (CATS[k].ext.includes(e)) return k;
  return 'other';
}
const CAT_ICON = { image: 'image', video: 'video', audio: 'audio', doc: 'doc', apk: 'apk', archive: 'archive', other: 'file' };
const hasThumb = c => c === 'image' || c === 'video' || c === 'apk';
function thumbHtml(path, name, small, isDir) {
  const c = isDir ? 'dir' : catOf(name);
  const icon = isDir ? ic('folder') : ic(CAT_ICON[c]);
  const img = !isDir && hasThumb(c)
    ? `<img loading="lazy" src="/__thumb?p=${encodeURIComponent(path)}" onerror="this.remove()">` : '';
  return `<div class="thumb ${small ? 'sm' : ''} c-${c}"><span class="ti">${icon}</span>${img}</div>`;
}
function rootLabel(p) {
  for (const r of S.roots) {
    if (p === r.path) return r.name;
    if (p.startsWith(r.path + '/')) return r.name + p.slice(r.path.length);
  }
  return p;
}
const dirOf = p => p.slice(0, p.lastIndexOf('/'));
const baseOf = p => p.slice(p.lastIndexOf('/') + 1);

let _tt;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(_tt);
  _tt = setTimeout(() => t.classList.remove('show'), 2600);
}

// ------------------------------------------------------------------ state
const S = {
  tab: 'dups',
  perm: false,
  roots: [],
  info: {},
  scan: {
    status: 'idle', progress: null, result: null,
    opts: { roots: null, cat: 'all', minSize: 1, hidden: false, similar: true, tol: 0.001 },
    kind: 'all',
    sel: new Set(), filter: 'all', sort: 'wasted', shown: 30,
  },
  files: { path: null, data: null, sel: new Set(), sort: 'name', desc: false, hidden: false, loading: false },
  clean: 'dups',
  look: { open: false, ref: null, status: 'idle', results: [], sel: new Set(), level: 'normal', scope: 'shots', sort: 'score', roots: null, tab: 'dups' },
  types: { status: 'idle', opts: { roots: null, hidden: false }, progress: null, result: null, cat: null, sort: 'size', desc: true, grid: true, sel: new Set(), shown: 60 },
  empty: { status: 'idle', opts: { roots: null, hidden: false, ignoreJunk: true }, progress: null, result: null, sel: new Set() },
  trash: { data: null, sel: new Set() },
  lastDest: null,
  update: null,
};

function loadPrefs() {
  try {
    const o = JSON.parse(N.getPref('scanOpts', '{}'));
    Object.assign(S.scan.opts, o);
    S.files.sort = N.getPref('fileSort', 'name');
    S.files.desc = N.getPref('fileDesc', '0') === '1';
    S.files.hidden = N.getPref('showHidden', '0') === '1';
    S.lastDest = N.getPref('lastDest', '') || null;
  } catch (e) {}
}
const savePref = (k, v) => { try { N.setPref(k, v); } catch (e) {} };

// ------------------------------------------------------------------ render root
function setTab(t) {
  if (S.look.open && S.look.status !== 'running') S.look.open = false;
  if (S.tab === t) { render(); return; }
  S.tab = t;
  if (t === 'files' && !S.files.data) openDir(S.files.path || (S.roots[0] && S.roots[0].path));
  if (t === 'trash') loadTrash();
  render();
  $('#view').scrollTop = 0;
}

function render() {
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === S.tab));
  const v = $('#view');
  $('#topActions').innerHTML = '';
  if (!S.perm && S.tab !== 'settings') v.innerHTML = permView();
  else if (S.look.open && S.tab === S.look.tab) v.innerHTML = lookView();
  else if (S.tab === 'dups') v.innerHTML = dupsView();
  else if (S.tab === 'files') v.innerHTML = filesView();
  else if (S.tab === 'trash') v.innerHTML = trashView();
  else v.innerHTML = settingsView();
  renderTopActions();
  renderSelbar();
  renderBanner();
  observeMore();
  observeTypesMore();
}

function renderTopActions() {
  let h = '';
  if (S.look.open && S.tab === S.look.tab) { $('#topActions').innerHTML = ''; return; }
  if (S.perm && S.tab === 'dups' && S.clean === 'types' && S.types.status === 'done') h = `<button class="icon-btn" data-act="tRescan">${ic('refresh')}</button>`;
  else if (S.perm && S.tab === 'dups' && S.clean === 'empty' && S.empty.status === 'done') h = `<button class="icon-btn" data-act="emptyRescan">${ic('refresh')}</button>`;
  else if (S.perm && S.tab === 'dups' && S.clean === 'dups' && S.scan.status === 'done') h = `<button class="icon-btn" data-act="rescan" title="Yeniden tara">${ic('refresh')}</button>`;
  if (S.perm && S.tab === 'files') h = `<button class="icon-btn" data-act="newFolder">${ic('plus')}</button><button class="icon-btn" data-act="refreshDir">${ic('refresh')}</button>`;
  if (S.perm && S.tab === 'trash') h = `<button class="icon-btn" data-act="refreshTrash">${ic('refresh')}</button>`;
  $('#topActions').innerHTML = h;
}

function renderBanner() {
  const u = S.update;
  let h = '';
  if (u && u.updated) h = `<div class="banner">${ic('spark')}<span>Yeni arayüz (v${u.remoteVersion}) hazır.</span><button class="btn primary" data-act="reloadUi">Yenile</button></div>`;
  else if (u && u.apk && u.apk.url && !isPC()) h = `<div class="banner">${ic('cloud')}<span>Uygulamanın yeni sürümü var${u.apk.versionName ? ' (' + esc(u.apk.versionName) + ')' : ''}.</span><button class="btn primary" data-act="getApk">İndir</button></div>`;
  $('#banner').innerHTML = h;
}

function permView() {
  return `<div class="card hero">
    <div class="big-ic">${ic('shield')}</div>
    <h2>Dosya erişim izni gerekli</h2>
    <p>İkiz dosyaları bulmak, taşımak ve silmek için OkanE'nin telefonunuzdaki dosyalara erişmesi gerekiyor.
    Açılan ekranda <b>“Tüm dosyalara erişime izin ver”</b> seçeneğini açın.</p>
    <div class="sp"></div>
    <button class="btn primary block" data-act="grant">${ic('shield')} İzin ver</button>
  </div>`;
}

// ------------------------------------------------------------------ duplicates tab
function cleanSeg() {
  const b = (v, i, l) => `<button class="${S.clean === v ? 'on' : ''}" data-act="seg" data-v="${v}">${ic(i)}${l}</button>`;
  return `<div class="seg">${b('dups', 'copy', 'İkizler')}${b('types', 'image', 'Dosya türleri')}${b('empty', 'folder', 'Boş klasör')}</div>`;
}

function dupsView() {
  if (S.clean === 'empty') return cleanSeg() + emptyView();
  if (S.clean === 'types') return cleanSeg() + typesView();
  return cleanSeg() + dupsInner();
}

function dupsInner() {
  const sc = S.scan;
  if (sc.status === 'running') return scanningView();
  if (sc.status === 'done' && sc.result) return resultsView();
  return scanSetupView();
}

function scanSetupView() {
  const o = S.scan.opts;
  const sel = o.roots || S.roots.map(r => r.path);
  const roots = S.roots.map((r, i) => {
    const on = sel.includes(r.path);
    const used = r.total ? (r.total - r.free) / r.total : 0;
    return `<div class="root-opt ${on ? 'on' : ''}" data-act="toggleRoot" data-i="${i}">
      <span class="chk ${on ? 'on' : ''}" style="${on ? 'background:var(--acc);border-color:var(--acc)' : ''}">${ic('check')}</span>
      <div class="grow"><div class="row"><b class="grow">${esc(r.name)}</b><span class="small muted">${fmtSize(r.free)} boş</span></div>
      <div class="bar" style="margin-top:7px"><div style="width:${Math.round(used * 100)}%"></div></div></div></div>`;
  }).join('');
  const catChips = [['all', 'Tümü', 'copy'], ...Object.keys(CATS).map(k => [k, CATS[k].label, CAT_ICON[k]])]
    .map(([k, l, i]) => `<button class="chip ${o.cat === k ? 'on' : ''}" data-act="optCat" data-v="${k}">${ic(i)}${l}</button>`).join('');
  const sizes = [[1, 'Tümü'], [102400, '100 KB+'], [1048576, '1 MB+'], [10485760, '10 MB+'], [104857600, '100 MB+']]
    .map(([v, l]) => `<button class="chip ${o.minSize === v ? 'on' : ''}" data-act="optSize" data-v="${v}">${l}</button>`).join('');
  return `<div class="card hero">
      <div class="big-ic">${ic('copy')}</div>
      <h2>İkiz dosyaları bul</h2>
      <p>İçeriği birebir aynı dosyaları bulur. İsterseniz adı ve boyutu çok benzeyen kopyaları da ayrıca “benzer” olarak gösterir.</p>
    </div>
    <div class="card">
      <h3>Nerede aransın?</h3>${roots || '<div class="muted small">Depolama bulunamadı</div>'}
      <div class="label">Dosya türü</div><div class="chips">${catChips}</div>
      <div class="label">En küçük dosya boyutu</div><div class="chips">${sizes}</div>
      <div class="sp"></div>
      <div class="switch" data-act="optHidden"><div><div>Gizli dosyaları da tara</div><div class="small muted">Adı nokta ile başlayan klasör ve dosyalar</div></div><div class="tg ${o.hidden ? 'on' : ''}"></div></div>
      <div class="switch" data-act="optSimilar"><div><div>Benzer dosyaları da bul</div><div class="small muted">Boyutu neredeyse aynı ve adı kopya eki taşıyanlar (ör. video.mp4 ile video_1.mp4 ya da foto (1).jpg). Fotoğraf ve videolarda görüntü de karşılaştırılır</div></div><div class="tg ${o.similar !== false ? 'on' : ''}"></div></div>
      ${o.similar !== false ? `<div class="label">İzin verilen boyut farkı</div><div class="chips">${[[0, 'Tam aynı'], [0.001, '%0,1'], [0.01, '%1'], [0.05, '%5']].map(([v, l]) => `<button class="chip ${(o.tol ?? 0.001) === v ? 'on' : ''}" data-act="optTol" data-v="${v}">${l}</button>`).join('')}</div>` : ''}
      <div class="sp"></div>
      <button class="btn primary block" data-act="startScan" ${sel.length ? '' : 'disabled'}>${ic('search')} Taramayı başlat</button>
    </div>`;
}

function scanningView() {
  const p = S.scan.progress || { phase: 'walk' };
  const phases = { walk: 'Dosyalar listeleniyor…', quick: 'Hızlı karşılaştırma…', full: 'İçerikler doğrulanıyor…', names: 'Benzer adlar karşılaştırılıyor…', visual: 'Görüntüler karşılaştırılıyor…' };
  let pct = null, big = fmtNum(p.files || 0), sub = 'dosya bulundu';
  if (p.phase === 'quick' && p.total) { pct = p.done / p.total; big = Math.round(pct * 100) + '%'; sub = `${fmtNum(p.done)} / ${fmtNum(p.total)} aday`; }
  if (p.phase === 'visual' && p.total) { pct = p.done / p.total; big = Math.round(pct * 100) + '%'; sub = `${fmtNum(p.done)} / ${fmtNum(p.total)} görüntü`; }
  if (p.phase === 'full' && p.totalBytes) { pct = p.bytes / p.totalBytes; big = Math.round(pct * 100) + '%'; sub = `${fmtSize(p.bytes)} / ${fmtSize(p.totalBytes)}`; }
  const C = 2 * Math.PI * 64;
  const ring = pct == null
    ? `<circle cx="75" cy="75" r="64" stroke="#26315A" stroke-width="10"/><circle class="spin" cx="75" cy="75" r="64" stroke="url(#gr)" stroke-width="10" stroke-dasharray="${C * 0.25} ${C}" />`
    : `<circle cx="75" cy="75" r="64" stroke="#26315A" stroke-width="10"/><circle cx="75" cy="75" r="64" stroke="url(#gr)" stroke-width="10" stroke-dasharray="${C * pct} ${C}"/>`;
  const steps = S.scan.opts.similar !== false ? 4 : 3;
  const step = { walk: 1, quick: 2, full: 3, names: 4, visual: 4 }[p.phase] || 1;
  return `<div class="card hero" id="scanCard">
    <div class="progress-ring"><svg viewBox="0 0 150 150"><defs><linearGradient id="gr"><stop offset="0" stop-color="#6D72F6"/><stop offset="1" stop-color="#4F8CFF"/></linearGradient></defs>${ring}</svg>
      <div class="t"><div><b>${big}</b><span>${sub}</span></div></div></div>
    <h2>${phases[p.phase] || 'Taranıyor…'}</h2>
    <p>Adım ${step} / ${steps} · ${fmtNum(p.files || 0)} dosya incelendi</p>
    <div class="cur-path">&lrm;${esc(p.current ? rootLabel(p.current) : '')}</div>
    <div class="sp"></div>
    <button class="btn danger block" data-act="cancelScan">${ic('x')} Taramayı durdur</button>
  </div>`;
}

function visibleGroups() {
  const sc = S.scan;
  let g = sc.result.groups.map((x, i) => (x._i = i, x));
  if (sc.filter !== 'all') g = g.filter(x => catOf(x.files[0].name) === sc.filter);
  if (sc.kind === 'exact') g = g.filter(x => !x.similar);
  if (sc.kind === 'similar') g = g.filter(x => x.similar);
  if (sc.sort === 'count') g = g.slice().sort((a, b) => b.files.length - a.files.length || b.wasted - a.wasted);
  else if (sc.sort === 'name') g = g.slice().sort((a, b) => a.files[0].name.localeCompare(b.files[0].name, 'tr'));
  else if (sc.sort === 'size') g = g.slice().sort((a, b) => b.size - a.size);
  else if (sc.sort === 'small') g = g.slice().sort((a, b) => a.size - b.size);
  return g;
}

function scanFilterNote(r) {
  const w = r.scannedWith;
  if (!w) return '';
  const narrowed = w.cat !== 'all' || w.minSize > 1;
  if (!narrowed && w.hidden) return '';
  const scope = w.cat !== 'all' ? `yalnızca <b>${CATS[w.cat].label}</b> dosyalarına` : 'tüm dosyalara';
  const extra = [];
  if (w.minSize > 1) extra.push(`${fmtSize(w.minSize)} ve üstü`);
  if (!w.hidden) extra.push('gizli dosyalar hariç');
  return `<div class="g-note" style="margin:0 0 10px">${ic('info')}<span>Bu taramada ${scope} bakıldı${extra.length ? ` (${extra.join(', ')})` : ''}.${narrowed ? ' Diğer dosyalar karşılaştırılmadı; hepsi için türü ve boyutu “Tümü” seçip yeniden tarayın.' : ''}</span></div>`;
}

function resultsView() {
  const sc = S.scan, r = sc.result;
  if (!r.groups.length && r.cleaned) {
    return `<div class="card hero"><div class="big-ic" style="background:linear-gradient(140deg,#10B981,#34D399)">${ic('check')}</div>
      <h2>Temizlik tamam!</h2><p>Tüm ikiz dosyalar temizlendi. <b>${fmtSize(r.cleaned)}</b> alan boşaltıldı.<br>Dosyalar ${S.info.trashDays || 30} gün boyunca çöp kutusunda bekler.</p>
      <div class="sp"></div><button class="btn primary block" data-act="rescan">${ic('refresh')} Yeniden tara</button></div>`;
  }
  if (!r.groups.length) {
    return `<div class="card hero"><div class="big-ic" style="background:linear-gradient(140deg,#10B981,#34D399)">${ic('check')}</div>
      <h2>Hiç ikiz dosya yok</h2><p>${fmtNum(r.filesScanned)} dosya tarandı, birebir aynı dosya bulunamadı.</p>${scanFilterNote(r)}
      <div class="sp"></div><button class="btn primary block" data-act="rescan">${ic('refresh')} Yeniden tara</button></div>`;
  }
  const counts = {};
  r.groups.forEach(g => { const c = catOf(g.files[0].name); counts[c] = (counts[c] || 0) + 1; });
  const chips = [['all', 'Tümü', r.groups.length], ...Object.keys(CATS).filter(k => counts[k]).map(k => [k, CATS[k].label, counts[k]]),
    ...(counts.other ? [['other', 'Diğer', counts.other]] : [])]
    .map(([k, l, n]) => `<button class="chip ${sc.filter === k ? 'on' : ''}" data-act="filter" data-v="${k}">${l} <b>${n}</b></button>`).join('');
  const nSim = r.groups.filter(g => g.similar).length;
  const kindChips = nSim ? `<div class="chips" style="margin:8px 0 2px">${[['all', 'Hepsi', r.groups.length], ['exact', 'Birebir aynı', r.groups.length - nSim], ['similar', 'Benzer', nSim]]
    .map(([k, l, n]) => `<button class="chip ${sc.kind === k ? 'on' : ''}" data-act="kindFilter" data-v="${k}">${k === 'similar' ? ic('info') : k === 'exact' ? ic('check') : ''}${l} <b>${n}</b></button>`).join('')}</div>` : '';
  const groups = visibleGroups();
  const shown = groups.slice(0, sc.shown).map(groupHtml).join('');
  return `<div class="card hero" style="padding:18px 14px 14px">
      <div class="muted small">Boşa kullanılan alan</div>
      <div class="wasted">${fmtSize(r.wastedBytes)}</div>
      <div class="stats">
        <div class="stat"><b>${fmtNum(r.groups.length)}</b><span>ikiz grubu</span></div>
        <div class="stat"><b>${fmtNum(r.duplicateFiles)}</b><span>fazla kopya</span></div>
        <div class="stat"><b>${fmtNum(r.filesScanned)}</b><span>dosya tarandı</span></div>
      </div>
      <div class="sp"></div>
      <div class="row"><button class="btn primary grow" data-act="smart">${ic('spark')} Akıllı seç</button>
      <button class="btn grow" data-act="clearSel">Seçimi temizle</button></div>
    </div>
    ${scanFilterNote(r)}<div class="chips scroll">${chips}</div>${kindChips}
    <div class="toolbar">
      <select class="field" id="sortSel">
        <option value="wasted" ${sc.sort === 'wasted' ? 'selected' : ''}>En çok yer kaplayan</option>
        <option value="count" ${sc.sort === 'count' ? 'selected' : ''}>En çok kopyası olan</option>
        <option value="size" ${sc.sort === 'size' ? 'selected' : ''}>Boyut: büyükten küçüğe</option>
        <option value="small" ${sc.sort === 'small' ? 'selected' : ''}>Boyut: küçükten büyüğe</option>
        <option value="name" ${sc.sort === 'name' ? 'selected' : ''}>Ada göre</option>
      </select>
    </div>
    <div id="groups">${shown}</div>
    ${groups.length > sc.shown ? `<div class="load-more" id="loadMore">${fmtNum(groups.length - sc.shown)} grup daha yükleniyor…</div>` : ''}`;
}

function groupHtml(g) {
  const f0 = g.files[0];
  const oldest = pickKeep(g.files, 'oldest');
  const nSel = g.files.filter(f => S.scan.sel.has(f.path)).length;
  const rows = g.files.map((f, j) => {
    const sel = S.scan.sel.has(f.path);
    return `<div class="frow ${sel ? 'sel' : ''}" data-act="togFile" data-g="${g._i}" data-f="${j}">
      <span class="chk">${ic('check')}</span>
      <div data-act="viewDup" data-g="${g._i}" data-f="${j}" class="tap-view">${thumbHtml(f.path, f.name, true)}</div>
      <div class="grow">
        <div class="fname ell">${esc(f.name)}</div>
        <div class="fpath ell">${esc(rootLabel(f.parent))}</div>
        <div class="fsub">${g.similar ? `<b style="color:var(--text)">${fmtSize(f.size)}</b> · ` : ''}${fmtDate(f.modified)}${f === oldest ? ' <span class="badge">en eski</span>' : ''}${g.realExts && !rightExt(g, f) ? ' <span class="badge warn">yanlış uzantı</span>' : ''}${sel ? ' <span class="badge del">silinecek</span>' : ''}</div>
      </div>
      <button class="more" data-act="fileMenu" data-g="${g._i}" data-f="${j}">${ic('more')}</button>
    </div>`;
  }).join('');
  return `<div class="group" id="g${g._i}">
    <div class="g-head">
      <div data-act="viewDup" data-g="${g._i}" data-f="0" class="tap-view">${thumbHtml(f0.path, f0.name)}</div>
      <div class="grow"><div class="ttl ell">${esc(f0.name)}</div>
      <div class="sub">${g.similar ? '<span class="badge warn">benzer</span> ' : ''}${g.files.length} ${g.similar ? 'dosya' : 'kopya'} · ${fmtSize(g.size)} · <span style="color:#FF8DA1">${fmtSize(g.wasted)} fazla</span>${nSel ? ` · ${nSel} seçili` : ''}</div></div>
      <button class="more" data-act="groupMenu" data-g="${g._i}">${ic('more')}</button>
    </div>${g.extMismatch ? `<div class="g-note">${ic('info')}<span>İçerikleri birebir aynı ama uzantıları farklı (${g.extMismatch.map(e => e.toUpperCase()).join(', ')}). ${g.realType ? `Gerçek içerik: <b>${g.realType}</b>. Yanlış uzantılı dosya bozuk ya da yanlış adlandırılmış bir kopya; doğru uzantılı olanı tutun.` : 'Dosyalardan biri yanlış adlandırılmış olabilir; silmeden önce açıp bakın.'}</span></div>` : ''}${g.similar ? `<div class="g-note">${ic('info')}<span>${g.visual ? 'Adı, boyutu ve görüntüsü çok benziyor' : 'Adı ve boyutu çok benziyor'} ama içeriği birebir aynı değil. Silmeden önce açıp bakın.</span></div>` : ''}${rows}</div>`;
}

function refreshGroup(i) {
  const el = document.getElementById('g' + i);
  const g = S.scan.result.groups[i];
  if (!el || !g) return;
  g._i = i;
  el.outerHTML = groupHtml(g);
}

let _io;
function observeMore() {
  if (_io) _io.disconnect();
  const lm = $('#loadMore');
  if (!lm || !('IntersectionObserver' in window)) return;
  _io = new IntersectionObserver(es => {
    if (!es.some(e => e.isIntersecting)) return;
    const sc = S.scan;
    const groups = visibleGroups();
    const more = groups.slice(sc.shown, sc.shown + 30).map(groupHtml).join('');
    sc.shown += 30;
    $('#groups').insertAdjacentHTML('beforeend', more);
    if (groups.length <= sc.shown) { lm.remove(); _io.disconnect(); }
    else lm.textContent = `${fmtNum(groups.length - sc.shown)} grup daha yükleniyor…`;
  }, { root: $('#view'), rootMargin: '600px' });
  _io.observe(lm);
}

async function startScan() {
  const o = S.scan.opts;
  const roots = o.roots || S.roots.map(r => r.path);
  const opts = { roots, minSize: o.minSize, hidden: o.hidden, extensions: o.cat === 'all' ? [] : CATS[o.cat].ext };
  savePref('scanOpts', JSON.stringify(o));
  S.scan.status = 'running';
  S.scan.progress = { phase: 'walk', files: 0 };
  S.scan.sel.clear();
  render();
  const r = await call('startScan', JSON.stringify(opts));
  if (r.cancelled) { S.scan.status = S.scan.result ? 'done' : 'idle'; toast('Tarama durduruldu'); render(); return; }
  if (!r.ok) { S.scan.status = 'idle'; toast(r.error || 'Tarama başarısız'); render(); return; }
  if (o.similar !== false) {
    scanCancelled = false;
    S.scan.progress = { phase: 'names', files: 0 };
    if ($('#scanCard')) $('#scanCard').outerHTML = scanningView();
    const all = await scanAllFiles({ roots, hidden: o.hidden }, p => {
      S.scan.progress = { phase: 'names', files: p.files, current: p.current };
      if ($('#scanCard')) $('#scanCard').outerHTML = scanningView();
    }, () => scanCancelled);
    if (all.cancelled) { S.scan.status = S.scan.result ? 'done' : 'idle'; toast('Tarama durduruldu'); render(); return; }
    const extSet = new Set(opts.extensions);
    const cand = all.files.filter(f => f.size >= Math.max(1, o.minSize) && (!extSet.size || extSet.has(extOf(f.name))));
    let sim = findSimilarGroups(cand, r.groups, o.tol ?? 0.001);
    const nVis = sim.filter(g => ['image', 'video'].includes(catOf(g.files[0].name))).reduce((t, g) => t + g.files.length, 0);
    if (nVis) {
      S.scan.progress = { phase: 'visual', files: all.files.length, done: 0, total: nVis };
      if ($('#scanCard')) $('#scanCard').outerHTML = scanningView();
      sim = await verifyVisual(sim, d => {
        S.scan.progress = { phase: 'visual', files: all.files.length, done: d, total: nVis };
        if ($('#scanCard')) $('#scanCard').outerHTML = scanningView();
      });
    }
    r.groups = r.groups.concat(sim).sort((a, b) => b.wasted - a.wasted);
    r.similarGroups = sim.length;
    r.wastedBytes = r.groups.reduce((t, g) => t + g.wasted, 0);
    r.duplicateFiles = r.groups.reduce((t, g) => t + g.files.length - 1, 0);
  }
  await annotateMismatch(r.groups);
  r.scannedWith = { cat: o.cat, minSize: o.minSize, hidden: o.hidden, similar: o.similar !== false };
  S.scan.result = r;
  S.scan.kind = 'all';
  S.scan.status = 'done';
  S.scan.filter = 'all';
  S.scan.shown = 30;
  render();
  $('#view').scrollTop = 0;
  const nSim = r.similarGroups || 0, nEx = r.groups.length - nSim;
  toast(r.groups.length ? `${fmtNum(nEx)} birebir aynı, ${fmtNum(nSim)} benzer grup bulundu` : 'İkiz dosya bulunamadı');
}

on('scanProgress', p => {
  if (S.scan.status !== 'running') return;
  S.scan.progress = p;
  if (S.tab === 'dups' && $('#scanCard')) $('#scanCard').outerHTML = scanningView();
});

// ------------------------------------------------------------------ real file type (by content)
const EXT_ALIAS = { jpeg: 'jpg', jfif: 'jpg', jpe: 'jpg', tif: 'tiff', htm: 'html', mpeg: 'mpg', m4v: 'mp4' };
const normExt = n => { const e = extOf(n); return EXT_ALIAS[e] || e; };

/** Reads a file's first bytes and says what it really is. */
function sniffType(b) {
  const s = (i, n) => String.fromCharCode(...b.slice(i, i + n));
  if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return { label: 'JPEG fotoğraf', exts: ['jpg'] };
  if (s(0, 4) === '\x89PNG') return { label: 'PNG resim', exts: ['png'] };
  if (s(0, 4) === 'GIF8') return { label: 'GIF resim', exts: ['gif'] };
  if (s(0, 4) === 'RIFF' && s(8, 4) === 'WEBP') return { label: 'WebP resim', exts: ['webp'] };
  if (s(0, 4) === 'RIFF' && s(8, 4) === 'AVI ') return { label: 'AVI video', exts: ['avi'] };
  if (s(0, 4) === 'RIFF' && s(8, 4) === 'WAVE') return { label: 'WAV ses', exts: ['wav'] };
  if (s(0, 4) === '%PDF') return { label: 'PDF belge', exts: ['pdf'] };
  if (s(4, 4) === 'ftyp') {
    const br = s(8, 4);
    if (/heic|heix|mif1|msf1|hevc/.test(br)) return { label: 'HEIC fotoğraf', exts: ['heic', 'heif'] };
    if (br === 'qt  ') return { label: 'MOV video', exts: ['mov', 'mp4'] };
    if (/M4A |M4B /.test(br)) return { label: 'M4A ses', exts: ['m4a', 'mp4'] };
    if (/3gp|3g2/.test(br)) return { label: '3GP video', exts: ['3gp', 'mp4'] };
    return { label: 'MP4 video', exts: ['mp4', 'mov', '3gp'] };
  }
  if (b[0] === 0x1A && b[1] === 0x45 && b[2] === 0xDF && b[3] === 0xA3) return { label: 'MKV/WebM video', exts: ['mkv', 'webm'] };
  if (s(0, 3) === 'ID3' || (b[0] === 0xFF && (b[1] & 0xE0) === 0xE0)) return { label: 'MP3 ses', exts: ['mp3'] };
  if (s(0, 4) === 'PK\x03\x04') return null; // zip, docx, apk… share one signature: cannot tell
  return null;
}

/** Exact groups whose files carry different extensions: find what the content really is. */
async function annotateMismatch(groups) {
  if (!canStream()) return;
  for (const g of groups) {
    if (g.similar) continue;
    const exts = new Set(g.files.map(f => normExt(f.name)));
    if (exts.size < 2) continue;
    g.extMismatch = [...exts];
    try {
      const r = await fetch(fileUrl(g.files[0].path), { headers: { Range: 'bytes=0-31' } });
      const t = sniffType(new Uint8Array(await r.arrayBuffer()));
      if (t) { g.realType = t.label; g.realExts = t.exts; }
    } catch (e) {}
  }
}

const rightExt = (g, f) => !g.realExts || g.realExts.includes(normExt(f.name));

/** 1 if the name looks like a copy ("x (1).jpg", "x_1.jpg", "x - Kopya.jpg"), else 0. */
function copyMark(name) {
  const b = name.toLowerCase().replace(/\.[^.]+$/, '');
  return /(\s?\(\d{1,3}\)|[\s_\-]+\d{1,2}|[\s_\-]*(copy|kopya|kopyası|kopyasi)(\s?\(?\d{1,3}\)?)?)$/.test(b) ? 1 : 0;
}

/** Pick the file to keep: by date, and on a tie the one that does not look like a copy. */
function pickKeep(files, mode) {
  return files.reduce((a, b) => {
    const d = mode === 'newest' ? b.modified - a.modified : a.modified - b.modified;
    if (Math.abs(d) > 2000) return d > 0 ? b : a;
    const ca = copyMark(a.name), cb = copyMark(b.name);
    if (ca !== cb) return cb < ca ? b : a;
    return b.name.length < a.name.length ? b : a;
  });
}

function smartSelect(mode) {
  const sc = S.scan;
  sc.sel.clear();
  const groups = sc.filter === 'all' ? sc.result.groups : visibleGroups();
  for (const g of groups) {
    let keep;
    if (mode === 'oldest') keep = pickKeep(g.files, 'oldest');
    else if (mode === 'newest') keep = pickKeep(g.files, 'newest');
    else if (mode === 'short') keep = g.files.reduce((a, b) => (b.path.length < a.path.length ? b : a));
    else if (mode === 'camera') keep = g.files.find(f => /\/(DCIM|Camera|Pictures)\//i.test(f.path)) || g.files.reduce((a, b) => (b.modified < a.modified ? b : a));
    if (!rightExt(g, keep)) {
      const ok = g.files.filter(f => rightExt(g, f));
      if (ok.length) keep = pickKeep(ok, mode === 'newest' ? 'newest' : 'oldest');
    }
    for (const f of g.files) if (f !== keep) sc.sel.add(f.path);
  }
  render();
  toast(`${fmtNum(sc.sel.size)} kopya seçildi, her gruptan biri korunuyor`);
}

/** Removes/updates files in scan results after an operation. */
function applyToResults(removed, renamed) {
  const rm = new Set(removed || []);
  const rn = renamed || {};
  if (S.look.results) {
    S.look.results = S.look.results.filter(f => !rm.has(f.path)).map(f => rn[f.path] ? Object.assign({}, f, { path: rn[f.path], name: baseOf(rn[f.path]), parent: dirOf(rn[f.path]) }) : f);
    if (S.look.ref && rn[S.look.ref.path]) S.look.ref = Object.assign({}, S.look.ref, { path: rn[S.look.ref.path], name: baseOf(rn[S.look.ref.path]) });
    if (S.look.ref && rm.has(S.look.ref.path)) S.look.refGone = true;
    rm.forEach(p => S.look.sel.delete(p));
    Object.keys(rn).forEach(p => S.look.sel.delete(p));
  }
  const T = S.types.result;
  if (T) {
    T.files = T.files.filter(f => !rm.has(f.path)).map(f => {
      const to = rn[f.path];
      if (!to) return f;
      S.types.sel.delete(f.path);
      return Object.assign({}, f, { path: to, name: baseOf(to), parent: dirOf(to) });
    });
    rm.forEach(p => S.types.sel.delete(p));
  }
  const r = S.scan.result;
  if (!r) return;
  r.groups.forEach(g => g.files.forEach(f => { if (rm.has(f.path)) r.cleaned = (r.cleaned || 0) + f.size; }));
  r.groups = r.groups.map(g => {
    g.files = g.files.filter(f => !rm.has(f.path)).map(f => {
      const to = rn[f.path];
      if (to) { S.scan.sel.delete(f.path); return Object.assign({}, f, { path: to, name: baseOf(to), parent: dirOf(to) }); }
      return f;
    });
    g.wasted = g.similar ? g.files.reduce((t, f) => t + f.size, 0) - Math.max(0, ...g.files.map(f => f.size)) : g.size * Math.max(0, g.files.length - 1);
    return g;
  }).filter(g => g.files.length > 1);
  rm.forEach(p => S.scan.sel.delete(p));
  r.wastedBytes = r.groups.reduce((s, g) => s + g.wasted, 0);
  r.duplicateFiles = r.groups.reduce((s, g) => s + g.files.length - 1, 0);
}

// ------------------------------------------------------------------ files tab
async function openDir(path, keepSel) {
  if (!path) return;
  S.files.path = path;
  S.files.loading = true;
  if (!keepSel) S.files.sel.clear();
  const d = await call('listDir', path);
  S.files.loading = false;
  if (d.ok === false) { toast(d.error || 'Klasör açılamadı'); return; }
  S.files.data = d;
  if (S.tab === 'files') { render(); if (!keepSel) $('#view').scrollTop = 0; }
}

function sortedItems() {
  const f = S.files;
  let items = (f.data && f.data.items) || [];
  if (!f.hidden) items = items.filter(x => !x.name.startsWith('.'));
  const byName = (a, b) => a.name.localeCompare(b.name, 'tr', { sensitivity: 'base', numeric: true });
  const base = {
    name: byName,
    date: (a, b) => a.modified - b.modified,
    size: (a, b) => a.size - b.size,
  }[f.sort] || byName;
  const k = f.desc ? -1 : 1;
  return items.slice().sort((a, b) => (b.dir - a.dir) || (a.dir && b.dir && f.sort === 'size' ? byName(a, b) : (k * base(a, b) || byName(a, b))));
}

function filesView() {
  const f = S.files;
  if (!f.data) return `<div class="empty">${ic('folder')}<div>Yükleniyor…</div></div>`;
  const root = S.roots.find(r => f.path === r.path || f.path.startsWith(r.path + '/')) || S.roots[0];
  const rootSw = S.roots.length > 1 ? `<div class="chips scroll" style="margin-bottom:8px">${S.roots.map((r, i) =>
    `<button class="chip ${root === r ? 'on' : ''}" data-act="goRoot" data-i="${i}">${ic(rootIcon(r))}${esc(r.name)}</button>`).join('')}</div>` : '';
  const parts = [];
  if (root) {
    parts.push([root.name, root.path]);
    const rest = f.path.slice(root.path.length).split('/').filter(Boolean);
    let acc = root.path;
    rest.forEach(p => { acc += '/' + p; parts.push([p, acc]); });
  }
  const crumbs = parts.map(([n, p], i) => `${i ? ic('chev') : ''}<button data-act="crumb" data-p="${i}">${esc(n)}</button>`).join('');
  const items = sortedItems();
  const selMode = f.sel.size > 0;
  const rows = items.map((x, i) => {
    const sel = f.sel.has(x.path);
    const sub = x.dir ? `${fmtNum(x.count)} öğe` : `${fmtSize(x.size)} · ${fmtDate(x.modified)}`;
    return `<div class="frow ${sel ? 'sel' : ''}" data-act="item" data-i="${i}">
      ${selMode ? `<span class="chk">${ic('check')}</span>` : ''}
      <div>${thumbHtml(x.path, x.name, true, x.dir)}</div>
      <div class="grow"><div class="fname ell">${esc(x.name)}</div><div class="fsub">${sub}</div></div>
      <button class="more" data-act="itemMenu" data-i="${i}">${ic('more')}</button></div>`;
  }).join('');
  const sortChip = (k, l) => `<button class="chip ${f.sort === k ? 'on' : ''}" data-act="sortBy" data-v="${k}">${l}${f.sort === k ? ic(f.desc ? 'down' : 'up') : ''}</button>`;
  return `${rootSw}<div class="crumbs" id="crumbs">${crumbs}</div>
    <div class="toolbar">
      ${sortChip('name', 'Ad')}${sortChip('size', 'Boyut')}${sortChip('date', 'Tarih')}
      <span class="grow"></span>
      <button class="chip ${f.hidden ? 'on' : ''}" data-act="toggleHidden">${ic('eye')}Gizli</button>
    </div>
    <div class="small muted" style="margin:-4px 2px 8px">${fmtNum(items.length)} öğe${f.sort === 'size' ? ' · ' + (f.desc ? 'en büyük üstte' : 'en küçük üstte') : ''}</div>
    ${items.length ? `<div class="files-list">${rows}</div>` : `<div class="empty">${ic('folder')}<div>${f.data.error ? esc(f.data.error) : 'Bu klasör boş'}</div></div>`}`;
}

// ------------------------------------------------------------------ trash tab
async function loadTrash() {
  const d = await call('trashList');
  S.trash.data = d;
  const ids = new Set((d.items || []).map(x => x.id));
  [...S.trash.sel].forEach(id => ids.has(id) || S.trash.sel.delete(id));
  updateTrashDot();
  if (S.tab === 'trash') render();
}

function updateTrashDot() {
  const n = S.trash.data && S.trash.data.items ? S.trash.data.items.length : 0;
  const b = document.querySelector('#tabs [data-tab="trash"]');
  let dot = b.querySelector('.dot');
  if (n && !dot) { dot = document.createElement('span'); dot.className = 'dot'; b.appendChild(dot); }
  if (dot) { if (n) dot.textContent = n > 99 ? '99+' : n; else dot.remove(); }
}

function trashView() {
  const d = S.trash.data;
  if (!d) return `<div class="empty">${ic('trash')}<div>Yükleniyor…</div></div>`;
  const items = (d.items || []).slice().sort((a, b) => b.deletedAt - a.deletedAt);
  if (!items.length) return `<div class="card hero"><div class="big-ic" style="background:linear-gradient(140deg,#334155,#475569)">${ic('trash')}</div>
    <h2>Çöp kutusu boş</h2><p>Sildiğiniz dosyalar burada ${d.retentionDays} gün saklanır, sonra kalıcı olarak silinir.</p></div>`;
  const now = Date.now();
  const rows = items.map(x => {
    const left = Math.max(0, Math.ceil((x.deletedAt + d.retentionDays * 86400000 - now) / 86400000));
    const sel = S.trash.sel.has(x.id);
    return `<div class="frow ${sel ? 'sel' : ''}" data-act="trashItem" data-id="${esc(x.id)}">
      <span class="chk">${ic('check')}</span>
      <div data-act="viewTrash" data-id="${esc(x.id)}" class="tap-view">${thumbHtml(x.trashPath, x.name, true, x.dir)}</div>
      <div class="grow"><div class="fname ell">${esc(x.name)}</div>
      <div class="fpath ell">${esc(rootLabel(dirOf(x.original)))}</div>
      <div class="fsub">${fmtSize(x.size)} · ${fmtDate(x.deletedAt)} · <span style="color:${left <= 3 ? '#FF8DA1' : 'inherit'}">${left} gün kaldı</span></div></div>
      <button class="more" data-act="trashMenu" data-id="${esc(x.id)}">${ic('more')}</button></div>`;
  }).join('');
  return `<div class="card" style="padding:14px">
      <div class="row"><div class="grow"><b>${fmtNum(items.length)} öğe · ${fmtSize(d.totalSize)}</b>
      <div class="small muted">Öğeler ${d.retentionDays} gün sonra kalıcı olarak silinir.</div></div></div>
      <div class="sp"></div>
      <div class="row"><button class="btn grow" data-act="trashSelAll">Tümünü seç</button>
      <button class="btn danger grow" data-act="emptyTrash">${ic('trash')} Boşalt</button></div>
    </div>
    <div class="files-list trash-list">${rows}</div>`;
}

// ------------------------------------------------------------------ settings tab
function settingsView() {
  const i = S.info;
  const u = S.updateMsg;
  const days = [7, 15, 30, 60, 90].map(n => `<button class="chip ${i.trashDays === n ? 'on' : ''}" data-act="trashDays" data-v="${n}">${n} gün</button>`).join('');
  const roots = S.roots.map(r => {
    const used = r.total - r.free;
    return `<div style="margin:6px 0 12px"><div class="row small">${ic(rootIcon(r))}<b class="grow">${esc(r.name)}</b><span class="muted">${fmtSize(used)} / ${fmtSize(r.total)}</span></div>
    <div class="bar" style="margin-top:6px"><div style="width:${r.total ? Math.round(used / r.total * 100) : 0}%"></div></div></div>`;
  }).join('');
  return `<div class="card">
      <h3>Güncellemeler</h3>
      <div class="kv"><span>Uygulama sürümü</span><span>${esc(i.appVersion || '-')} (çekirdek v${i.nativeVersion})</span></div>
      <div class="kv"><span>Arayüz sürümü</span><span>v${runningUi()}${i.uiVersion > runningUi() ? ` · <b style="color:#FCD34D">v${i.uiVersion} indirildi</b>` : (UI_SELF ? ' · güncellenmiş' : ' · yerleşik')}</span></div>
      <div class="label">Güncelleme adresi</div>
      <input class="field" id="updUrl" placeholder="https://kullanici.github.io/okane-guncelleme/" value="${esc(i.updateUrl || '')}" autocomplete="off" autocapitalize="off" spellcheck="false">
      <div class="sp"></div>
      <div class="switch" data-act="autoUpd"><div><div>Açılışta otomatik güncelle</div><div class="small muted">Yeni arayüz sürümünü arka planda indirir</div></div><div class="tg ${i.autoUpdate ? 'on' : ''}"></div></div>
      <div class="sp"></div>
      <div class="row"><button class="btn grow" data-act="saveUrl">Kaydet</button><button class="btn primary grow" data-act="checkUpd">${ic('refresh')} Kontrol et</button></div>
      ${u ? `<div class="note ${u.cls}">${esc(u.text)}</div>` : ''}
      ${(S.update && S.update.updated) || i.uiVersion > runningUi() ? `<div class="sp"></div><button class="btn ok block" data-act="reloadUi">${ic('spark')} Yeni arayüzü yükle</button>` : ''}
      ${S.update && S.update.apk && S.update.apk.url && !isPC() ? `<div class="sp"></div><button class="btn block" data-act="getApk">${ic('cloud')} Yeni uygulama sürümünü indir</button>` : ''}
    </div>
    <div class="card"><h3>Çöp kutusu</h3><div class="small muted" style="margin-bottom:10px">Silinen dosyalar bu süre kadar saklanır.</div><div class="chips">${days}</div></div>
    <div class="card"><h3>Depolama</h3>${roots}
      ${volumeDiagHtml()}
      <div class="kv"><span>Dosya erişim izni</span><span style="color:${S.perm ? '#6EE7B7' : '#FF8DA1'}">${S.perm ? 'Verildi' : 'Verilmedi'}</span></div>
      ${S.perm ? '' : `<div class="sp"></div><button class="btn primary block" data-act="grant">İzin ver</button>`}
    </div>
    <div class="card"><h3>Hakkında</h3>
      <div class="row"><div class="logo" style="width:44px;height:44px">${ic('copy')}</div><div><b>OkanE File Manager</b><div class="small muted">İkiz dosya bulucu ve dosya yöneticisi</div></div></div>
      <div class="sp"></div>
      <div class="kv"><span>${isPC() ? 'Bilgisayar' : 'Cihaz'}</span><span>${esc(i.device || '-')}</span></div>
      ${isPC() ? '' : `<div class="kv"><span>Android API</span><span>${esc(i.sdk || '-')}</span></div>`}
    </div>`;
}

function volumeDiagHtml() {
  if (typeof N.getVolumes !== 'function') return '';
  let v = [];
  try { v = JSON.parse(N.getVolumes()); } catch (e) {}
  if (!v.length) return '';
  const st = { mounted: 'bağlı', mounted_ro: 'salt okunur', unmounted: 'bağlı değil', removed: 'çıkarıldı', checking: 'denetleniyor', bad_removal: 'düzgün çıkarılmadı', unmountable: 'okunamıyor', ejecting: 'çıkarılıyor' };
  return `<div class="label">${isPC() ? 'Sürücüler' : "Android'in gördüğü depolamalar"}</div>` + v.map(x => `<div class="kv"><span>${ic(x.kind === 'usb' ? 'usb' : x.kind === 'sd' ? 'sd' : 'drive')} ${esc(x.name)}</span>
    <span style="color:${x.readable ? '#6EE7B7' : '#FCD34D'}">${x.readable ? 'erişilebilir' : (st[x.state] || x.state) + (x.state === 'mounted' ? ' · erişim yok' : '')}</span></div>`).join('')
    + (!isPC() && v.some(x => !x.readable && x.state === 'mounted') ? `<div class="note">Bu depolama bağlı ama Android doğrudan erişim izni vermiyor. Bu durumu bana bildirin; erişim için ek bir izin adımı eklenecek.</div>` : '');
}

async function checkUpdate() {
  S.updateMsg = { cls: '', text: 'Kontrol ediliyor…' };
  render();
  const r = await call('checkUpdate');
  S.update = r;
  try { S.info = JSON.parse(N.getInfo()); } catch (e) {}
  if (r.ok && !r.updated && S.info.uiVersion > runningUi()) { r.updated = true; r.remoteVersion = S.info.uiVersion; r.message = `Arayüz v${S.info.uiVersion} indirilmiş ama henüz yüklenmemiş.`; }
  if (!r.ok) S.updateMsg = { cls: 'bad', text: r.error || 'Kontrol başarısız' };
  else {
    let t = r.message || '';
    if (r.notes && r.updated) t += '\n\nYenilikler:\n' + r.notes;
    S.updateMsg = { cls: r.updated ? 'ok' : '', text: t };
  }
  render();
}

on('updateChecked', r => { if (r.ok && (r.updated || r.apk)) { S.update = r; renderBanner(); } });

// ------------------------------------------------------------------ selection bar
function currentSel() {
  if (S.look.open && S.tab === S.look.tab) return S.look.status === 'done' ? { kind: 'look', set: S.look.sel } : null;
  if (S.tab === 'dups' && S.clean === 'types') return S.types.status === 'done' && S.types.cat ? { kind: 'types', set: S.types.sel } : null;
  if (S.tab === 'dups' && S.clean === 'empty') return S.empty.status === 'done' ? { kind: 'empty', set: S.empty.sel } : null;
  if (S.tab === 'dups' && S.scan.status === 'done' && S.scan.result) return { kind: 'dups', set: S.scan.sel };
  if (S.tab === 'files') return { kind: 'files', set: S.files.sel };
  if (S.tab === 'trash') return { kind: 'trash', set: S.trash.sel };
  return null;
}

function selSize(c) {
  if (c.kind === 'dups') {
    let s = 0;
    for (const g of S.scan.result.groups) for (const f of g.files) if (c.set.has(f.path)) s += f.size;
    return s;
  }
  if (c.kind === 'files') return sortedItems().filter(x => c.set.has(x.path)).reduce((s, x) => s + x.size, 0);
  if (c.kind === 'trash') return (S.trash.data.items || []).filter(x => c.set.has(x.id)).reduce((s, x) => s + x.size, 0);
  if (c.kind === 'look') return lookList().filter(x => c.set.has(x.path)).reduce((s, x) => s + (x.size || 0), 0);
  if (c.kind === 'types') return S.types.result.files.filter(x => c.set.has(x.path)).reduce((s, x) => s + x.size, 0);
  return 0;
}

function renderSelbar() {
  const bar = $('#selbar');
  const c = currentSel();
  const n = c ? c.set.size : 0;
  document.body.classList.toggle('has-sel', n > 0 && S.perm);
  if (!n || !S.perm) { bar.classList.remove('show'); return; }
  let btns;
  if (c.kind === 'empty') btns = `<button class="btn danger" data-act="trashSel">${ic('trash')}Sil</button>`;
  else if (c.kind === 'trash') btns = `<button class="btn ok" data-act="restoreSel">${ic('restore')}Geri al</button><button class="btn danger" data-act="purgeSel">${ic('x')}Sil</button>`;
  else {
    btns = `<button class="btn" data-act="moveSel">${ic('move')}Taşı</button><button class="btn danger" data-act="trashSel">${ic('trash')}Sil</button>`;
    if (c.kind === 'files' && n === 1) btns = `<button class="btn" data-act="renameSel">${ic('edit')}</button>` + btns;
  }
  bar.innerHTML = `<button class="icon-btn" data-act="clearSel" style="width:34px;height:34px">${ic('x')}</button>
    <div class="info"><b>${fmtNum(n)} seçili</b><span>${c.kind === 'empty' ? 'boş klasör' : fmtSize(selSize(c))}</span></div>${btns}`;
  bar.classList.add('show');
}

// ------------------------------------------------------------------ modals
let _modalClose = null;
function closeModal(v) { const f = _modalClose; _modalClose = null; $('#modal').innerHTML = ''; if (f) f(v); }
function modalOpen() { return !!$('#modal').innerHTML; }

function sheet(title, subtitle, items) {
  return new Promise(res => {
    _modalClose = res;
    $('#modal').innerHTML = `<div class="scrim" data-act="scrim"><div class="sheet">
      <div class="grab"></div>${title ? `<div class="st">${esc(title)}${subtitle ? `<small>${esc(subtitle)}</small>` : ''}</div>` : ''}
      ${items.map((it, i) => `<button class="sheet-item ${it.bad ? 'bad' : ''}" data-act="sheetPick" data-i="${i}">${ic(it.icon)}<div>${esc(it.label)}${it.sub ? `<small>${esc(it.sub)}</small>` : ''}</div></button>`).join('')}
    </div></div>`;
    _sheetItems = items;
  });
}
let _sheetItems = [];

function confirmDlg(title, text, okLabel = 'Tamam', danger = false) {
  return new Promise(res => {
    _modalClose = res;
    $('#modal').innerHTML = `<div class="scrim center" data-act="scrim"><div class="dialog">
      <h3>${esc(title)}</h3><p>${esc(text)}</p>
      <div class="acts"><button class="btn" data-act="dlgNo">Vazgeç</button><button class="btn ${danger ? 'danger' : 'primary'}" data-act="dlgYes">${esc(okLabel)}</button></div>
    </div></div>`;
  });
}

function promptDlg(title, value, okLabel = 'Kaydet') {
  return new Promise(res => {
    _modalClose = res;
    $('#modal').innerHTML = `<div class="scrim center" data-act="scrim"><div class="dialog">
      <h3>${esc(title)}</h3>
      <input class="field" id="dlgInput" value="${esc(value || '')}" autocomplete="off" spellcheck="false">
      <div class="acts"><button class="btn" data-act="dlgNo">Vazgeç</button><button class="btn primary" data-act="dlgOk">${esc(okLabel)}</button></div>
    </div></div>`;
    const inp = $('#dlgInput');
    setTimeout(() => {
      inp.focus();
      const dot = value ? value.lastIndexOf('.') : -1;
      inp.setSelectionRange(0, dot > 0 ? dot : (value || '').length);
    }, 50);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') closeModal(inp.value); });
  });
}

/** Folder picker for "move". Resolves with a folder path or undefined. */
function pickFolder(title, okLabel) {
  return new Promise(res => {
    _modalClose = res;
    const st = { path: S.lastDest || (S.roots[0] && S.roots[0].path), data: null };
    const draw = () => {
      const root = S.roots.find(r => st.path === r.path || st.path.startsWith(r.path + '/')) || S.roots[0];
      const dirs = st.data ? st.data.items.filter(x => x.dir && !x.name.startsWith('.')).sort((a, b) => a.name.localeCompare(b.name, 'tr', { numeric: true })) : [];
      $('#modal').innerHTML = `<div class="scrim" data-act="scrim"><div class="sheet picker">
        <div class="grab"></div>
        <div class="st">${esc(title)}<small>${esc(rootLabel(st.path))}</small></div>
        ${S.roots.length > 1 ? `<div class="chips" style="padding:0 8px 6px">${S.roots.map((r, i) => `<button class="chip ${r === root ? 'on' : ''}" data-act="pkRoot" data-i="${i}">${esc(r.name)}</button>`).join('')}</div>` : ''}
        <div class="list">
          ${st.data && st.data.parent && st.path !== root.path ? `<div class="frow" data-act="pkUp">${thumbHtml('', '', true, true)}<div class="grow"><b>..</b> <span class="muted small">Üst klasör</span></div></div>` : ''}
          ${!st.data ? '<div class="empty">Yükleniyor…</div>' : dirs.length ? dirs.map((d, i) => `<div class="frow" data-act="pkDir" data-i="${i}">${thumbHtml('', '', true, true)}<div class="grow"><div class="fname ell">${esc(d.name)}</div><div class="fsub">${fmtNum(d.count)} öğe</div></div>${ic('chev')}</div>`).join('') : '<div class="empty small">Alt klasör yok</div>'}
        </div>
        <div class="row" style="padding:0 4px"><button class="btn" data-act="pkNew">${ic('plus')}Yeni klasör</button><button class="btn primary grow" data-act="pkHere">${ic('move')} ${esc(okLabel || 'Buraya taşı')}</button></div>
      </div></div>`;
      st.dirs = dirs;
    };
    const go = async p => { st.path = p; st.data = null; draw(); const d = await call('listDir', p); if (_picker === st) { st.data = d.ok === false ? { items: [] } : d; draw(); } };
    _picker = st;
    st.go = go;
    st.root = () => S.roots.find(r => st.path === r.path || st.path.startsWith(r.path + '/')) || S.roots[0];
    go(st.path);
  });
}
let _picker = null;

// ------------------------------------------------------------------ operations
function reportFailures(r, verb) {
  const f = (r.failed || []);
  if (f.length) {
    const msg = f.slice(0, 4).map(x => `• ${baseOf(x.path)}: ${x.error}`).join('\n') + (f.length > 4 ? `\n… ve ${f.length - 4} tane daha` : '');
    setTimeout(() => confirmDlg(`${f.length} öğe ${verb}`, msg, 'Tamam'), 300);
  }
}

function sizeOfPaths(paths) {
  const set = new Set(paths), seen = new Set();
  let s = 0;
  const add = (p, n) => { if (set.has(p) && !seen.has(p)) { seen.add(p); s += n || 0; } };
  if (S.scan.result) S.scan.result.groups.forEach(g => g.files.forEach(f => add(f.path, f.size)));
  if (S.files.data) S.files.data.items.forEach(x => add(x.path, x.size));
  if (S.types.result) S.types.result.files.forEach(x => add(x.path, x.size));
  if (S.look.results) S.look.results.forEach(x => add(x.path, x.size));
  if (S.look.ref) add(S.look.ref.path, S.look.ref.size);
  return s;
}

async function doTrash(paths) {
  if (!paths.length) return;
  // warn if every copy of a group would be removed
  if (S.tab === 'dups' && S.scan.result) {
    const set = new Set(paths);
    const allGone = S.scan.result.groups.filter(g => g.files.every(f => set.has(f.path))).length;
    if (allGone && !(await confirmDlg('Dikkat: hiç kopya kalmayacak',
      `${allGone} grupta dosyanın TÜM kopyaları seçili. Bu dosyaların hiçbir kopyası kalmayacak.\n\nYine de çöp kutusuna taşınsın mı?`, 'Evet, taşı', true))) return;
  }
  const size = sizeOfPaths(paths);
  if (S.tab === 'dups' && S.clean === 'dups' && S.scan.result) {
    const set = new Set(paths);
    const nSim = S.scan.result.groups.filter(g => g.similar).reduce((t, g) => t + g.files.filter(f => set.has(f.path)).length, 0);
    if (nSim && !(await confirmDlg('Benzer dosyalar seçili', `Seçtiklerinizin ${fmtNum(nSim)} tanesi yalnızca BENZER: adı ve boyutu çok yakın ama içeriği birebir aynı değil.\n\nBunlara açıp baktıysanız devam edin.`, 'Devam et'))) return;
  }
  const isEmptyKind = S.tab === 'dups' && S.clean === 'empty';
  const ok = isEmptyKind
    ? await confirmDlg('Boş klasörleri sil', `${fmtNum(paths.length)} boş klasör çöp kutusuna taşınacak.\nİstediğinizde geri yükleyebilirsiniz.`, 'Çöpe taşı', true)
    : await confirmDlg('Çöp kutusuna taşı', `${fmtNum(paths.length)} öğe${size ? ' (' + fmtSize(size) + ')' : ''} çöp kutusuna taşınacak.\n${S.info.trashDays || 30} gün içinde geri alabilirsiniz.`, 'Çöpe taşı', true);
  if (!ok) return;
  toast('Taşınıyor…');
  const r = await call('trash', JSON.stringify(paths));
  const done = (r.done || []).map(x => x.from);
  applyToResults(done);
  if (S.empty.result) {
    const gone = new Set(done);
    const before = S.empty.result.dirs.length;
    S.empty.result.dirs = S.empty.result.dirs.filter(d => !gone.has(d.path));
    S.empty.result.cleaned = (S.empty.result.cleaned || 0) + before - S.empty.result.dirs.length;
    gone.forEach(p => S.empty.sel.delete(p));
  }
  if (V.open) {
    V.list = V.list.filter(x => !done.includes(x.path));
    if (!V.list.length) closeViewer(); else { V.i = Math.min(V.i, V.list.length - 1); renderViewer(); }
  }
  S.files.sel.clear();
  if (S.tab === 'files') await openDir(S.files.path, true);
  render();
  loadTrash();
  if (done.length) toast(`${fmtNum(done.length)} öğe çöp kutusuna taşındı`);
  reportFailures(r, 'taşınamadı');
}

async function doMove(paths) {
  if (!paths.length) return;
  const dest = await pickFolder(`${fmtNum(paths.length)} öğeyi taşı`);
  if (!dest) return;
  S.lastDest = dest;
  savePref('lastDest', dest);
  toast('Taşınıyor…');
  const r = await call('move', JSON.stringify(paths), dest);
  const map = {};
  (r.done || []).forEach(x => { map[x.from] = x.to; });
  applyToResults([], map);
  Object.keys(map).forEach(p => S.files.sel.delete(p));
  if (S.tab === 'files') await openDir(S.files.path, true);
  render();
  if (r.done && r.done.length) toast(`${fmtNum(r.done.length)} öğe taşındı → ${rootLabel(dest)}`);
  reportFailures(r, 'taşınamadı');
}

async function doRename(path) {
  const name = await promptDlg('Yeniden adlandır', baseOf(path));
  if (name == null || name.trim() === '' || name === baseOf(path)) return;
  const r = await call('rename', path, name.trim());
  if (r.done && r.done.length) {
    const to = r.done[0].to;
    applyToResults([], { [path]: to });
    if (S.files.sel.delete(path)) S.files.sel.add(to);
    if (S.tab === 'files') await openDir(S.files.path, true);
    render();
    toast('Ad değiştirildi');
  } else reportFailures(r, 'yeniden adlandırılamadı');
}

async function newFolder(parent) {
  const name = await promptDlg('Yeni klasör', 'Yeni klasör', 'Oluştur');
  if (!name || !name.trim()) return null;
  const r = await call('mkdir', parent, name.trim());
  if (r.done && r.done.length) return r.done[0].to;
  reportFailures(r, 'oluşturulamadı');
  return null;
}

async function fileActions(path, name, opts = {}) {
  const items = [
    { k: 'view', icon: 'eye', label: 'Görüntüle' },
    { k: 'open', icon: 'open', label: 'Başka uygulamada aç' },
    isPC() ? { k: 'reveal', icon: 'folder', label: 'Klasörde göster' } : { k: 'share', icon: 'share', label: 'Paylaş' },
    { k: 'rename', icon: 'edit', label: 'Yeniden adlandır' },
    { k: 'move', icon: 'move', label: 'Taşı…' },
  ];
  if (opts.showFolder) items.push({ k: 'folder', icon: 'folder', label: 'Klasörünü göster', sub: rootLabel(dirOf(path)) });
  if (opts.apk) items.push({ k: 'apkinfo', icon: 'apk', label: 'APK bilgisi' });
  if (!opts.isDir && LOOK_EXT.includes(extOf(name))) items.splice(1, 0, { k: 'look', icon: 'search', label: 'Benzer ekranları bul', sub: 'Aynı uygulamanın ekran görüntülerini bulur' });
  items.push({ k: 'trash', icon: 'trash', label: 'Çöp kutusuna taşı', bad: true });
  if (opts.isDir) { items.splice(0, 3); items.unshift({ k: 'compare', icon: 'copy', label: 'Başka bir klasörle karşılaştır…', sub: 'Dosya dosya aynı mı, eksik ya da farklı olan var mı' }); }
  const it = await sheet(name, rootLabel(dirOf(path)), items);
  if (!it) return;
  if (it.k === 'open') N.openFile(path);
  else if (it.k === 'view') openViewer([{ path, name, size: opts.size || 0, modified: opts.modified || 0 }], 0, { type: 'single' });
  else if (it.k === 'reveal') N.revealFile(path);
  else if (it.k === 'share') N.shareFiles(JSON.stringify([path]));
  else if (it.k === 'rename') doRename(path);
  else if (it.k === 'move') doMove([path]);
  else if (it.k === 'trash') doTrash([path]);
  else if (it.k === 'folder') { S.tab = 'files'; openDir(dirOf(path)); render(); }
  else if (it.k === 'compare') {
    const other = await pickFolder('Karşılaştırılacak klasörü seçin', 'Bu klasörle karşılaştır');
    if (other) compareFolders(path, other);
  }
  else if (it.k === 'look') { S.look.tab = S.tab; startLook({ path, name, size: opts.size || 0, modified: opts.modified || 0 }); }
  else if (it.k === 'apkinfo') {
    const a = await call('apkInfo', path);
    confirmDlg('APK bilgisi', a.ok ? `Uygulama: ${a.label || '-'}\nPaket: ${a.package}\nSürüm: ${a.versionName || '-'}` : 'APK okunamadı', 'Tamam');
  }
}

// ------------------------------------------------------------------ click handling
let _lpTimer = null, _lpFired = false;
document.addEventListener('touchstart', e => {
  const row = e.target.closest('[data-act="item"]');
  _lpFired = false;
  if (!row) return;
  _lpTimer = setTimeout(() => {
    _lpFired = true;
    const x = sortedItems()[+row.dataset.i];
    if (x) { S.files.sel.add(x.path); if (navigator.vibrate) navigator.vibrate(20); render(); }
  }, 480);
}, { passive: true });
['touchend', 'touchmove', 'touchcancel'].forEach(ev => document.addEventListener(ev, () => clearTimeout(_lpTimer), { passive: true }));

document.addEventListener('contextmenu', e => {
  const row = e.target.closest('[data-act="item"]');
  if (row) {
    e.preventDefault();
    const x = sortedItems()[+row.dataset.i];
    if (x) { S.files.sel.has(x.path) ? S.files.sel.delete(x.path) : S.files.sel.add(x.path); render(); }
    return;
  }
  if (isPC()) e.preventDefault();
});
document.addEventListener('keydown', e => {
  if (modalOpen() || V.open || !isPC()) return;
  if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const c = currentSel();
  if (e.key === 'Delete' && c && c.set.size) { e.preventDefault(); if (c.kind === 'trash') purgeIds([...c.set]); else doTrash([...c.set]); }
  if (e.key === 'Escape' && c && c.set.size) { c.set.clear(); render(); }
});

document.addEventListener('change', e => {
  if (e.target.id === 'sortSel') { S.scan.sort = e.target.value; S.scan.shown = 30; render(); }
});

document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const a = el.dataset.act;
  const sc = S.scan;

  // modal-scoped actions
  if (a === 'scrim') { if (e.target === el) closeModal(); return; }
  if (a === 'scrim2') { closeModal(); return; }
  if (a === 'cmpCancel') { cmpCancelled = true; N.cancelScan(); return; }
  if (a === 'sheetPick') { closeModal(_sheetItems[+el.dataset.i]); return; }
  if (a === 'dlgYes') { closeModal(true); return; }
  if (a === 'dlgNo') { closeModal(a === 'dlgNo' && $('#dlgInput') ? null : false); return; }
  if (a === 'dlgOk') { closeModal($('#dlgInput').value); return; }
  if (a === 'pkDir') { const d = _picker.dirs[+el.dataset.i]; _picker.go(d.path); return; }
  if (a === 'pkUp') { _picker.go(dirOf(_picker.path)); return; }
  if (a === 'pkRoot') { _picker.go(S.roots[+el.dataset.i].path); return; }
  if (a === 'pkHere') { const p = _picker.path; _picker = null; closeModal(p); return; }
  if (a === 'pkNew') {
    const st = _picker, cb = _modalClose;
    _modalClose = null; $('#modal').innerHTML = '';
    const made = await newFolder(st.path);
    _modalClose = cb; _picker = st;
    st.go(made || st.path);
    return;
  }

  if (_lpFired && a === 'item') { _lpFired = false; return; }

  switch (a) {
    case 'grant': N.requestPermission(); break;
    case 'reloadUi': N.reloadUi(); break;
    case 'getApk': if (S.update && S.update.apk) N.openUrl(S.update.apk.url); break;

    // scan setup
    case 'toggleRoot': {
      const p = S.roots[+el.dataset.i].path;
      const cur = new Set(sc.opts.roots || S.roots.map(r => r.path));
      cur.has(p) ? cur.delete(p) : cur.add(p);
      sc.opts.roots = [...cur];
      render(); break;
    }
    case 'optCat': sc.opts.cat = el.dataset.v; render(); break;
    case 'optSize': sc.opts.minSize = +el.dataset.v; render(); break;
    case 'optHidden': sc.opts.hidden = !sc.opts.hidden; render(); break;
    case 'startScan': startScan(); break;
    case 'cancelScan': scanCancelled = true; N.cancelScan(); break;
    case 'optSimilar': sc.opts.similar = sc.opts.similar === false; render(); break;
    case 'optTol': sc.opts.tol = +el.dataset.v; render(); break;
    case 'kindFilter': sc.kind = el.dataset.v; sc.shown = 30; render(); break;
    case 'rescan': sc.status = 'idle'; sc.result = null; sc.sel.clear(); render(); break;

    // results
    case 'filter': sc.filter = el.dataset.v; sc.shown = 30; render(); break;
    case 'togFile': {
      if (e.target.closest('.more')) break;
      const g = sc.result.groups[+el.dataset.g], f = g.files[+el.dataset.f];
      sc.sel.has(f.path) ? sc.sel.delete(f.path) : sc.sel.add(f.path);
      refreshGroup(+el.dataset.g); renderSelbar(); break;
    }
    case 'lookClose': if (S.look.status === 'running') lookCancelled = true; S.look.open = false; render(); break;
    case 'lookCancel': lookCancelled = true; break;
    case 'lookLevel': S.look.level = el.dataset.v; render(); break;
    case 'lookSort': S.look.sort = el.dataset.v; render(); break;
    case 'lookScope': if (S.look.scope !== el.dataset.v) { S.look.scope = el.dataset.v; if (S.look.status !== 'running') startLook(S.look.ref); } break;
    case 'lookView': { const l = lookList(); openViewer(l, +el.dataset.i, { type: 'types' }); break; }
    case 'lookTog': {
      const f = lookList()[+el.dataset.i];
      if (!f || S.look.status !== 'done') break;
      S.look.sel.has(f.path) ? S.look.sel.delete(f.path) : S.look.sel.add(f.path);
      el.parentElement.classList.toggle('sel'); renderSelbar(); break;
    }
    case 'lookSelAll': {
      const l = lookList();
      if (l.every(f => S.look.sel.has(f.path))) S.look.sel.clear(); else l.forEach(f => S.look.sel.add(f.path));
      render(); break;
    }
    case 'seg': S.clean = el.dataset.v; render(); $('#view').scrollTop = 0; break;
    // file types
    case 'tRoot': {
      const p = S.roots[+el.dataset.i].path, o = S.types.opts;
      const cur = new Set(o.roots || S.roots.map(r => r.path));
      cur.has(p) ? cur.delete(p) : cur.add(p);
      o.roots = [...cur]; render(); break;
    }
    case 'tHidden': S.types.opts.hidden = !S.types.opts.hidden; render(); break;
    case 'tStart': startTypesScan(); break;
    case 'tCancel': typesCancelled = true; break;
    case 'tRescan': S.types.status = 'idle'; S.types.result = null; S.types.cat = null; S.types.sel.clear(); render(); break;
    case 'tCat': S.types.cat = el.dataset.v; S.types.shown = 60; S.types.sel.clear(); render(); $('#view').scrollTop = 0; break;
    case 'tBack': S.types.cat = null; S.types.sel.clear(); render(); break;
    case 'tSelAll': {
      const T = S.types, list = typesSorted();
      if (list.every(f => T.sel.has(f.path))) list.forEach(f => T.sel.delete(f.path));
      else list.forEach(f => T.sel.add(f.path));
      render();
      if (T.sel.size) toast(`${fmtNum(T.sel.size)} dosya seçildi · ${fmtSize(selSize(currentSel()))}`);
      break;
    }
    case 'tGrid': S.types.grid = !S.types.grid; render(); break;
    case 'tSort': {
      const T = S.types, k = el.dataset.v;
      if (T.sort === k) T.desc = !T.desc; else { T.sort = k; T.desc = k !== 'name'; }
      T.shown = 60; render(); $('#view').scrollTop = 0; break;
    }
    case 'tTog': {
      if (e.target.closest('.more') || (e.target.closest('[data-act="tView"]') && el.dataset.act !== 'tTog')) break;
      const f = typesSorted()[+el.dataset.i];
      if (!f) break;
      const T = S.types;
      T.sel.has(f.path) ? T.sel.delete(f.path) : T.sel.add(f.path);
      (el.classList.contains('tile-chk') ? el.parentElement : el).classList.toggle('sel');
      renderSelbar(); break;
    }
    case 'tView': {
      const list = typesSorted();
      openViewer(list, +el.dataset.i, { type: 'types' }); break;
    }
    case 'tMenu': {
      const f = typesSorted()[+el.dataset.i];
      if (f) fileActions(f.path, f.name, { showFolder: true, apk: f.cat === 'apk', size: f.size, modified: f.modified });
      break;
    }
    case 'viewDup': {
      const g = sc.result.groups[+el.dataset.g];
      openViewer(g.files, +el.dataset.f, { type: 'dups', g: +el.dataset.g });
      break;
    }
    case 'viewTrash': viewTrashItem(el.dataset.id); break;
    case 'sortBy': {
      const f = S.files, k = el.dataset.v;
      if (f.sort === k) f.desc = !f.desc; else { f.sort = k; f.desc = k !== 'name'; }
      savePref('fileSort', f.sort); savePref('fileDesc', f.desc ? '1' : '0');
      render(); break;
    }
    // empty folders
    case 'eRoot': {
      const p = S.roots[+el.dataset.i].path, o = S.empty.opts;
      const cur = new Set(o.roots || S.roots.map(r => r.path));
      cur.has(p) ? cur.delete(p) : cur.add(p);
      o.roots = [...cur]; render(); break;
    }
    case 'eHidden': S.empty.opts.hidden = !S.empty.opts.hidden; render(); break;
    case 'eJunk': S.empty.opts.ignoreJunk = !S.empty.opts.ignoreJunk; render(); break;
    case 'eStart': startEmptyScan(); break;
    case 'eCancel': emptyCancelled = true; if (typeof N.cancelEmptyScan === 'function') N.cancelEmptyScan(); break;
    case 'emptyRescan': S.empty.status = 'idle'; S.empty.result = null; S.empty.sel.clear(); render(); break;
    case 'eSelAll': {
      const d = S.empty.result.dirs;
      if (S.empty.sel.size === d.length) S.empty.sel.clear(); else d.forEach(x => S.empty.sel.add(x.path));
      render(); break;
    }
    case 'togEmpty': {
      if (e.target.closest('.more')) break;
      const d = S.empty.result.dirs[+el.dataset.i];
      S.empty.sel.has(d.path) ? S.empty.sel.delete(d.path) : S.empty.sel.add(d.path);
      el.classList.toggle('sel'); renderSelbar(); break;
    }
    case 'emptyMenu': {
      const d = S.empty.result.dirs[+el.dataset.i];
      const it = await sheet(d.name, rootLabel(d.parent), [
        { k: 'show', icon: 'folder', label: 'Klasörü göster' },
        { k: 'trash', icon: 'trash', label: 'Çöp kutusuna taşı', bad: true }]);
      if (!it) break;
      if (it.k === 'show') { S.tab = 'files'; openDir(d.path); render(); }
      else doTrash([d.path]);
      break;
    }
    // viewer
    case 'vwClose': closeViewer(); break;
    case 'vwPrev': viewerGo(-1); break;
    case 'vwNext': viewerGo(1); break;
    case 'vwOpen': N.openFile(V.list[V.i].path); break;
    case 'vwLook': { const f = V.list[V.i]; S.look.tab = S.tab; startLook({ path: f.path, name: f.name, size: f.size, modified: f.modified }); break; }
    case 'vwReveal': N.revealFile(V.list[V.i].path); break;
    case 'vwShare': N.shareFiles(JSON.stringify([V.list[V.i].path])); break;
    case 'vwTrash': doTrash([V.list[V.i].path]); break;
    case 'vwMark': {
      const f = V.list[V.i];
      sc.sel.has(f.path) ? sc.sel.delete(f.path) : sc.sel.add(f.path);
      renderViewer(); refreshGroup(V.ctx.g); renderSelbar(); break;
    }
    case 'vwKeep': {
      const f = V.list[V.i];
      V.list.forEach(x => (x === f ? sc.sel.delete(x.path) : sc.sel.add(x.path)));
      renderViewer(); refreshGroup(V.ctx.g); renderSelbar();
      toast('Bu kopya korunacak, diğerleri silinmek üzere seçildi'); break;
    }
    case 'vwRestore': { const x = V.list[V.i]; closeViewer(); restoreIds([x.id]); break; }
    case 'openG': { const g = sc.result.groups[+el.dataset.g]; N.openFile(g.files[0].path); break; }
    case 'fileMenu': {
      const f = sc.result.groups[+el.dataset.g].files[+el.dataset.f];
      fileActions(f.path, f.name, { showFolder: true, apk: catOf(f.name) === 'apk' }); break;
    }
    case 'groupMenu': {
      const gi = +el.dataset.g, g = sc.result.groups[gi];
      const it = await sheet(g.files[0].name, `${g.files.length} kopya · ${fmtSize(g.size)}`, [
        { k: 'keepOld', icon: 'spark', label: 'En eskisini tut, diğerlerini seç' },
        { k: 'keepNew', icon: 'spark', label: 'En yenisini tut, diğerlerini seç' },
        { k: 'none', icon: 'x', label: 'Bu grubun seçimini kaldır' },
        { k: 'open', icon: 'open', label: 'Dosyayı aç' },
      ]);
      if (!it) break;
      if (it.k === 'open') { N.openFile(g.files[0].path); break; }
      g.files.forEach(f => sc.sel.delete(f.path));
      if (it.k !== 'none') {
        const pool = g.files.some(f => rightExt(g, f)) ? g.files.filter(f => rightExt(g, f)) : g.files;
        const keep = pickKeep(pool, it.k === 'keepOld' ? 'oldest' : 'newest');
        g.files.forEach(f => f !== keep && sc.sel.add(f.path));
      }
      refreshGroup(gi); renderSelbar(); break;
    }
    case 'smart': {
      const it = await sheet('Akıllı seçim', 'Her gruptan bir kopya korunur, diğerleri seçilir', [
        { k: 'oldest', icon: 'shield', label: 'En eskisini koru (önerilen)', sub: 'Genellikle orijinal dosya en eskisidir' },
        { k: 'newest', icon: 'refresh', label: 'En yenisini koru' },
        { k: 'short', icon: 'folder', label: 'En kısa yoldakini koru', sub: 'Alt klasörlere dağılmış kopyaları seçer' },
        { k: 'camera', icon: 'image', label: 'Kamera / Galeri klasöründekini koru', sub: 'DCIM, Camera, Pictures' },
      ]);
      if (it) smartSelect(it.k);
      break;
    }

    // files
    case 'goRoot': openDir(S.roots[+el.dataset.i].path); break;
    case 'crumb': {
      const f = S.files;
      const root = S.roots.find(r => f.path === r.path || f.path.startsWith(r.path + '/')) || S.roots[0];
      const rest = f.path.slice(root.path.length).split('/').filter(Boolean);
      const i = +el.dataset.p;
      openDir(i === 0 ? root.path : root.path + '/' + rest.slice(0, i).join('/'));
      break;
    }
    case 'item': {
      if (e.target.closest('.more')) break;
      const x = sortedItems()[+el.dataset.i];
      if (!x) break;
      if (S.files.sel.size) {
        S.files.sel.has(x.path) ? S.files.sel.delete(x.path) : S.files.sel.add(x.path);
        render();
      } else if (x.dir) openDir(x.path);
      else {
        const files = sortedItems().filter(y => !y.dir);
        openViewer(files, files.indexOf(x), { type: 'files' });
      }
      break;
    }
    case 'itemMenu': {
      const x = sortedItems()[+el.dataset.i];
      if (x) fileActions(x.path, x.name, { isDir: x.dir, apk: catOf(x.name) === 'apk' });
      break;
    }
    case 'sortMenu': {
      const it = await sheet('Sırala', '', [
        { k: 'name', icon: 'sort', label: 'Ada göre' }, { k: 'date', icon: 'sort', label: 'Tarihe göre (yeni önce)' }, { k: 'size', icon: 'sort', label: 'Boyuta göre (büyük önce)' }]);
      if (it) { S.files.sort = it.k; savePref('fileSort', it.k); render(); }
      break;
    }
    case 'toggleHidden': S.files.hidden = !S.files.hidden; savePref('showHidden', S.files.hidden ? '1' : '0'); render(); break;
    case 'refreshDir': openDir(S.files.path, true); break;
    case 'newFolder': { const p = await newFolder(S.files.path); if (p) { openDir(S.files.path, true); toast('Klasör oluşturuldu'); } break; }

    // selection bar
    case 'clearSel': { const c = currentSel(); if (c) c.set.clear(); render(); break; }
    case 'trashSel': { const c = currentSel(); doTrash([...c.set]); break; }
    case 'moveSel': { const c = currentSel(); doMove([...c.set]); break; }
    case 'renameSel': doRename([...S.files.sel][0]); break;

    // trash
    case 'trashItem': {
      if (e.target.closest('.more')) break;
      const id = el.dataset.id;
      S.trash.sel.has(id) ? S.trash.sel.delete(id) : S.trash.sel.add(id);
      el.classList.toggle('sel'); renderSelbar(); break;
    }
    case 'trashSelAll': {
      const items = S.trash.data.items || [];
      if (S.trash.sel.size === items.length) S.trash.sel.clear(); else items.forEach(x => S.trash.sel.add(x.id));
      render(); break;
    }
    case 'trashMenu': {
      const x = (S.trash.data.items || []).find(y => y.id === el.dataset.id);
      if (!x) break;
      const it = await sheet(x.name, 'Asıl konum: ' + rootLabel(dirOf(x.original)), [
        { k: 'restore', icon: 'restore', label: 'Geri yükle' },
        { k: 'view', icon: 'eye', label: 'Görüntüle' },
        { k: 'open', icon: 'open', label: 'Başka uygulamada aç' },
        { k: 'del', icon: 'x', label: 'Kalıcı olarak sil', bad: true }]);
      if (!it) break;
      if (it.k === 'open') N.openFile(x.trashPath);
      if (it.k === 'view') viewTrashItem(x.id);
      if (it.k === 'restore') restoreIds([x.id]);
      if (it.k === 'del') purgeIds([x.id]);
      break;
    }
    case 'restoreSel': restoreIds([...S.trash.sel]); break;
    case 'purgeSel': purgeIds([...S.trash.sel]); break;
    case 'emptyTrash': {
      const d = S.trash.data;
      if (!d.items.length) break;
      if (!(await confirmDlg('Çöp kutusunu boşalt', `${fmtNum(d.items.length)} öğe (${fmtSize(d.totalSize)}) kalıcı olarak silinecek. Bu işlem geri alınamaz.`, 'Kalıcı sil', true))) break;
      const r = await call('trashEmpty');
      S.trash.sel.clear(); await loadTrash();
      toast(`${fmtNum((r.done || []).length)} öğe kalıcı olarak silindi`); reportFailures(r, 'silinemedi');
      break;
    }
    case 'refreshTrash': loadTrash(); break;

    // settings
    case 'saveUrl': {
      const v = $('#updUrl').value.trim();
      if (v && !/^https:\/\//i.test(v)) { toast('Adres https:// ile başlamalı'); break; }
      N.setUpdateUrl(v); S.info.updateUrl = v; toast('Kaydedildi'); break;
    }
    case 'checkUpd': {
      const v = $('#updUrl').value.trim();
      if (v !== (S.info.updateUrl || '')) { N.setUpdateUrl(v); S.info.updateUrl = v; }
      checkUpdate(); break;
    }
    case 'autoUpd': S.info.autoUpdate = !S.info.autoUpdate; N.setAutoUpdate(S.info.autoUpdate); render(); break;
    case 'trashDays': S.info.trashDays = +el.dataset.v; N.setTrashDays(S.info.trashDays); render(); toast(`Çöp kutusu süresi: ${S.info.trashDays} gün`); break;
  }
});

async function restoreIds(ids) {
  if (!ids.length) return;
  const r = await call('trashRestore', JSON.stringify(ids));
  ids.forEach(id => S.trash.sel.delete(id));
  await loadTrash();
  if (r.done && r.done.length) toast(`${fmtNum(r.done.length)} öğe geri yüklendi`);
  reportFailures(r, 'geri yüklenemedi');
  if (S.files.data) openDir(S.files.path, true);
}

async function purgeIds(ids) {
  if (!ids.length) return;
  if (!(await confirmDlg('Kalıcı olarak sil', `${fmtNum(ids.length)} öğe kalıcı olarak silinecek. Bu işlem geri alınamaz.`, 'Kalıcı sil', true))) return;
  const r = await call('trashDelete', JSON.stringify(ids));
  ids.forEach(id => S.trash.sel.delete(id));
  await loadTrash();
  if (r.done && r.done.length) toast(`${fmtNum(r.done.length)} öğe kalıcı olarak silindi`);
  reportFailures(r, 'silinemedi');
}

$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('button[data-tab]');
  if (b) setTab(b.dataset.tab);
});

// Android back button
window.onNativeBack = () => {
  if (modalOpen()) { closeModal(); return true; }
  if (V.open) { closeViewer(); return true; }
  if (S.look.open && S.tab === S.look.tab) {
    if (S.look.sel.size) { S.look.sel.clear(); render(); return true; }
    if (S.look.status === 'running') lookCancelled = true;
    S.look.open = false; render(); return true;
  }
  if (S.tab === 'dups' && S.clean === 'types' && S.types.cat && !S.types.sel.size) { S.types.cat = null; render(); return true; }
  const c = currentSel();
  if (c && c.set.size) { c.set.clear(); render(); return true; }
  if (S.tab === 'files' && S.files.data && S.files.data.parent) { openDir(S.files.data.parent); return true; }
  if (S.tab !== 'dups') { setTab('dups'); return true; }
  return false;
};

const rootIcon = r => (r.kind === 'usb' ? 'usb' : r.kind === 'sd' ? 'sd' : 'drive');

function refreshRoots(announce) {
  const before = S.roots.map(r => r.path).join('|');
  try { S.roots = JSON.parse(N.getRoots()); } catch (e) { return; }
  if (S.roots.map(r => r.path).join('|') === before) return;
  if (announce) {
    const added = S.roots.filter(r => !before.split('|').includes(r.path));
    toast(added.length ? `${added.map(r => r.name).join(', ')} bağlandı` : 'Depolama çıkarıldı');
  }
  if (S.files.path && !S.roots.some(r => S.files.path === r.path || S.files.path.startsWith(r.path + '/'))) { S.files.path = null; S.files.data = null; }
  if (S.tab === 'files' && !S.files.data && S.roots[0]) openDir(S.roots[0].path);
  if (!modalOpen() && !V.open) render();
}
on('storageChanged', () => refreshRoots(true));

on('resume', () => {
  noticeDownloadedUi();
  refreshRoots(false);
  const p = N.hasPermission();
  if (p !== S.perm) {
    S.perm = p;
    S.roots = JSON.parse(N.getRoots());
    if (p) loadTrash();
    render();
  }
});

// ------------------------------------------------------------------ folder compare (diagnostics)
let cmpCancelled = false, cmpRunning = false;

function cmpProgress(text, sub) {
  $('#modal').innerHTML = `<div class="scrim center"><div class="dialog" style="text-align:center">
    <div class="progress-ring" style="width:90px;height:90px;margin:4px auto 10px"><svg viewBox="0 0 150 150" style="width:90px;height:90px"><circle cx="75" cy="75" r="64" stroke="#26315A" stroke-width="12" fill="none"/>
    <circle class="spin" cx="75" cy="75" r="64" stroke="#6D72F6" stroke-width="12" fill="none" stroke-dasharray="100 400"/></svg></div>
    <h3>${esc(text)}</h3><p class="small">${esc(sub || '')}</p>
    <div class="acts" style="justify-content:center"><button class="btn danger" data-act="cmpCancel">Durdur</button></div></div></div>`;
}

on('scanProgress', p => {
  if (!cmpRunning) return;
  const t = { walk: 'Dosyalar listeleniyor', quick: 'Hızlı karşılaştırma', full: 'İçerikler doğrulanıyor' }[p.phase] || '';
  const sub = p.phase === 'full' && p.totalBytes ? `${Math.round(p.bytes / p.totalBytes * 100)}% · ${fmtSize(p.bytes)} / ${fmtSize(p.totalBytes)}` : `${fmtNum(p.files || 0)} dosya`;
  cmpProgress('Klasörler karşılaştırılıyor…', `${t} · ${sub}`);
});

async function compareFolders(a, b) {
  if (a === b || b.startsWith(a + '/') || a.startsWith(b + '/')) { toast('Bir klasör diğerinin içinde olamaz'); return; }
  cmpCancelled = false; cmpRunning = true;
  cmpProgress('Klasörler okunuyor…', '');
  const la = await scanAllFiles({ roots: [a], hidden: true }, p => cmpProgress('Klasörler okunuyor…', `${fmtNum(p.files)} dosya`), () => cmpCancelled);
  const lb = la.ok ? await scanAllFiles({ roots: [b], hidden: true }, p => cmpProgress('Klasörler okunuyor…', `${fmtNum(p.files)} dosya`), () => cmpCancelled) : la;
  if (!la.ok || !lb.ok) { cmpRunning = false; closeModal(); toast('Karşılaştırma durduruldu'); return; }
  cmpProgress('Klasörler karşılaştırılıyor…', 'İçerikler okunuyor');
  const r = await call('startScan', JSON.stringify({ roots: [a, b], minSize: 1, hidden: true, extensions: [] }));
  cmpRunning = false;
  if (!r.ok) { closeModal(); toast(r.cancelled ? 'Karşılaştırma durduruldu' : (r.error || 'Karşılaştırma başarısız')); return; }
  const hashOf = new Map();
  r.groups.forEach(g => g.files.forEach(f => hashOf.set(f.path, g.hash)));
  const rel = (root, f) => f.path.slice(root.length + 1);
  const mb = new Map(lb.files.map(f => [rel(b, f), f]));
  const res = { same: [], diffSize: [], diffContent: [], onlyA: [], onlyB: [] };
  for (const fa of la.files) {
    const k = rel(a, fa), fb = mb.get(k);
    if (!fb) { res.onlyA.push({ name: k, size: fa.size }); continue; }
    mb.delete(k);
    if (fa.size !== fb.size) res.diffSize.push({ name: k, size: fa.size, size2: fb.size });
    else if (fa.size === 0 || (hashOf.has(fa.path) && hashOf.get(fa.path) === hashOf.get(fb.path))) res.same.push(k);
    else res.diffContent.push({ name: k, size: fa.size });
  }
  for (const [k, fb] of mb) res.onlyB.push({ name: k, size: fb.size });
  const exts = {};
  la.files.forEach(f => { const e = extOf(f.name) || '(uzantısız)'; exts[e] = (exts[e] || 0) + 1; });
  const hiddenA = la.files.filter(f => f.name.startsWith('.') || f.path.slice(a.length).includes('/.')).length;
  showCompare(a, b, la.files.length, lb.files.length, res, exts, hiddenA);
}

function showCompare(a, b, na, nb, res, exts, hiddenA) {
  const sec = (title, list, fmt, cls) => list.length ? `<div class="label" style="color:${cls}">${title} (${fmtNum(list.length)})</div>
    <div class="note" style="max-height:180px;overflow:auto;white-space:normal">${list.slice(0, 300).map(fmt).join('<br>')}${list.length > 300 ? '<br>…' : ''}</div>` : '';
  const ok = !res.diffSize.length && !res.diffContent.length && !res.onlyA.length && !res.onlyB.length;
  $('#modal').innerHTML = `<div class="scrim" data-act="scrim"><div class="sheet" style="max-height:92vh">
    <div class="grab"></div>
    <div class="st">Karşılaştırma sonucu<small>A: ${esc(rootLabel(a))}<br>B: ${esc(rootLabel(b))}</small></div>
    <div style="overflow:auto;padding:0 10px">
      <div class="kv"><span>A klasöründeki dosya</span><b>${fmtNum(na)}</b></div>
      <div class="kv"><span>B klasöründeki dosya</span><b>${fmtNum(nb)}</b></div>
      <div class="kv"><span>Birebir aynı olan</span><b style="color:#6EE7B7">${fmtNum(res.same.length)}</b></div>
      <div class="kv"><span>Boyutu farklı</span><b style="color:${res.diffSize.length ? '#FCD34D' : 'inherit'}">${fmtNum(res.diffSize.length)}</b></div>
      <div class="kv"><span>Boyutu aynı, içeriği farklı / okunamadı</span><b style="color:${res.diffContent.length ? '#FF8DA1' : 'inherit'}">${fmtNum(res.diffContent.length)}</b></div>
      <div class="kv"><span>Yalnızca A'da var</span><b>${fmtNum(res.onlyA.length)}</b></div>
      <div class="kv"><span>Yalnızca B'de var</span><b>${fmtNum(res.onlyB.length)}</b></div>
      <div class="kv"><span>A'daki dosya türleri</span><span>${Object.entries(exts).sort((x, y) => y[1] - x[1]).map(([e, n]) => `${esc(e)}: ${n}`).join(', ')}</span></div>
      ${hiddenA ? `<div class="kv"><span>A'daki gizli dosya</span><b>${fmtNum(hiddenA)}</b></div>` : ''}
      ${ok ? `<div class="note ok">İki klasör birebir aynı.</div>` : ''}
      ${sec('Boyutu farklı', res.diffSize, x => `${esc(x.name)} · A: ${fmtSize(x.size)} / B: ${fmtSize(x.size2)}`, '#FCD34D')}
      ${sec('İçeriği farklı ya da okunamadı', res.diffContent, x => `${esc(x.name)} · ${fmtSize(x.size)}`, '#FF8DA1')}
      ${sec("Yalnızca A'da", res.onlyA, x => `${esc(x.name)} · ${fmtSize(x.size)}`, 'var(--muted)')}
      ${sec("Yalnızca B'de", res.onlyB, x => `${esc(x.name)} · ${fmtSize(x.size)}`, 'var(--muted)')}
      <div class="sp"></div>
    </div>
    <button class="btn block" data-act="scrim2">Kapat</button>
  </div></div>`;
}

// ------------------------------------------------------------------ similar files
let scanCancelled = false;

/**
 * Name rule: read from the left. The shorter name must be the start of the longer one, and the extra
 * part at the end must look like a copy mark: "_1", "-2", " (1)", " - Kopya", "copy". A different
 * number in the same place (IMG_0012 / IMG_0015, 143012 / 143015) means a different photo, not a copy.
 */
const COPY_TAIL = /^(?:[\s_\-.]+\d{1,3}|\s?\(\d{1,3}\)|[\s_\-.]*(?:copy|kopya|kopyası|kopyasi|kopie|copie)(?:[\s_\-.]*\(?\d{1,3}\)?)?)$/i;
function namesSimilar(a, b) {
  const x = a.toLowerCase(), y = b.toLowerCase();
  const ex = extOf(x), ey = extOf(y);
  if (ex !== ey) return false;
  const bx = ex ? x.slice(0, -(ex.length + 1)) : x, by = ey ? y.slice(0, -(ey.length + 1)) : y;
  if (bx === by) return true;
  const [sh, lo] = bx.length <= by.length ? [bx, by] : [by, bx];
  if (sh.length < 5 || !lo.startsWith(sh)) return false;
  return COPY_TAIL.test(lo.slice(sh.length));
}

/** 64-bit difference hash of a file's thumbnail, or null when no thumbnail exists. */
function visualHash(path) {
  return new Promise(res => {
    const im = new Image();
    const t = setTimeout(() => res(null), 10000);
    im.onload = () => {
      clearTimeout(t);
      try {
        const c = document.createElement('canvas');
        c.width = 9; c.height = 8;
        const g = c.getContext('2d');
        g.drawImage(im, 0, 0, 9, 8);
        const d = g.getImageData(0, 0, 9, 8).data;
        const lum = i => d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114;
        const bits = [];
        for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits.push(lum(y * 9 + x) > lum(y * 9 + x + 1) ? 1 : 0);
        res(bits);
      } catch (e) { res(null); }
    };
    im.onerror = () => { clearTimeout(t); res(null); };
    im.src = '/__thumb?p=' + encodeURIComponent(path);
  });
}
const hamming = (a, b) => a.reduce((t, v, i) => t + (v !== b[i] ? 1 : 0), 0);

/** For photo and video groups, keep only files whose pictures really look alike. */
async function verifyVisual(groups, onProg) {
  const out = [];
  let done = 0;
  for (const g of groups) {
    const c = catOf(g.files[0].name);
    if (c !== 'image' && c !== 'video') { out.push(g); continue; }
    const hs = [];
    for (const f of g.files) { hs.push(await visualHash(f.path)); onProg(++done); }
    const clusters = [];
    g.files.forEach((f, i) => {
      if (!hs[i]) return; // no picture to compare: leave it out to be safe
      const cl = clusters.find(k => hamming(k.h, hs[i]) <= 6);
      if (cl) cl.files.push(f); else clusters.push({ h: hs[i], files: [f] });
    });
    clusters.filter(k => k.files.length > 1).forEach(k => {
      const max = Math.max(...k.files.map(f => f.size));
      out.push(Object.assign({}, g, { files: k.files, size: max, wasted: k.files.reduce((t, f) => t + f.size, 0) - max, visual: true }));
    });
  }
  return out;
}

/**
 * Groups files whose size is (nearly) the same and whose names match the rule above.
 * Pairs that are already byte-identical (in an exact group) are not repeated.
 */
function findSimilarGroups(files, exactGroups, tol) {
  const inExact = new Map();
  exactGroups.forEach((g, i) => g.files.forEach(f => inExact.set(f.path, i)));
  const byExt = {};
  files.forEach(f => (byExt[extOf(f.name)] = byExt[extOf(f.name)] || []).push(f));
  const parent = new Map();
  const find = p => { while (parent.get(p) !== p) { parent.set(p, parent.get(parent.get(p))); p = parent.get(p); } return p; };
  const union = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) parent.set(ra, rb); };
  const byPath = new Map();
  for (const ext in byExt) {
    const list = byExt[ext].sort((a, b) => a.size - b.size);
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      const limit = a.size * (1 + tol) + (tol ? 0 : 0);
      for (let j = i + 1, n = 0; j < list.length && list[j].size <= limit && n < 300; j++, n++) {
        const b = list[j];
        if (inExact.has(a.path) && inExact.get(a.path) === inExact.get(b.path)) continue;
        if (!namesSimilar(a.name, b.name)) continue;
        [a, b].forEach(f => { if (!parent.has(f.path)) { parent.set(f.path, f.path); byPath.set(f.path, f); } });
        union(a.path, b.path);
      }
    }
  }
  const groups = {};
  for (const p of parent.keys()) (groups[find(p)] = groups[find(p)] || []).push(byPath.get(p));
  return Object.values(groups).filter(l => l.length > 1).map((l, i) => {
    const max = Math.max(...l.map(f => f.size));
    const tot = l.reduce((t, f) => t + f.size, 0);
    l.sort((a, b) => a.modified - b.modified);
    return { hash: 'sim' + i, similar: true, size: max, wasted: tot - max,
      files: l.map(f => ({ path: f.path, name: f.name, parent: f.parent, size: f.size, modified: f.modified })) };
  });
}

// ------------------------------------------------------------------ file types (all files by category)
const TYPE_ORDER = ['image', 'video', 'audio', 'doc', 'apk', 'archive', 'other'];
const TYPE_LABEL = { image: 'Fotoğraflar', video: 'Videolar', audio: 'Müzik ve ses', doc: 'Belgeler', apk: 'APK dosyaları', archive: 'Arşivler', other: 'Diğer dosyalar' };
const TYPE_COLOR = { image: '#60A5FA', video: '#F472B6', audio: '#FBBF24', doc: '#34D399', apk: '#A3E635', archive: '#C084FC', other: '#94A3B8' };
let typesCancelled = false;

/** Walks the chosen storages with several listDir calls in flight and collects every file. */
async function scanAllFiles(opts, onProg, isCancelled = () => typesCancelled) {
  const files = [];
  const queue = [];
  let dirs = 0, last = 0, cur = '';
  for (const root of opts.roots) queue.push(root);
  const skip = new Set(opts.roots.flatMap(r => [r + '/Android/data', r + '/Android/obb']));
  async function worker() {
    while (queue.length && !isCancelled()) {
      const p = queue.pop();
      cur = p;
      const d = await call('listDir', p);
      dirs++;
      for (const x of (d.items || [])) {
        if (!opts.hidden && x.name.startsWith('.')) continue;
        if (x.dir) { if (!skip.has(x.path)) queue.push(x.path); continue; }
        files.push({ path: x.path, name: x.name, parent: p, size: x.size, modified: x.modified, cat: catOf(x.name) });
      }
      const now = Date.now();
      if (now - last > 200) { last = now; onProg({ dirs, files: files.length, current: cur }); }
    }
  }
  // queue can be empty while other workers are still listing, so keep restarting until done
  let active = [];
  do {
    active = Array.from({ length: 4 }, worker);
    await Promise.all(active);
  } while (queue.length && !isCancelled());
  return isCancelled() ? { ok: false, cancelled: true } : { ok: true, files, dirs };
}

async function startTypesScan() {
  const T = S.types;
  const opts = { roots: T.opts.roots || S.roots.map(r => r.path), hidden: T.opts.hidden };
  T.status = 'running'; T.progress = { dirs: 0, files: 0 }; T.sel.clear(); T.cat = null; typesCancelled = false;
  render();
  const r = await scanAllFiles(opts, p => {
    T.progress = p;
    if ($('#typesCard')) $('#typesCard').outerHTML = typesScanning();
  });
  if (!r.ok) { T.status = T.result ? 'done' : 'idle'; toast('Tarama durduruldu'); render(); return; }
  T.result = r; T.status = 'done'; T.shown = 60;
  render(); $('#view').scrollTop = 0;
  toast(`${fmtNum(r.files.length)} dosya incelendi`);
}

function typesScanning() {
  const p = S.types.progress || {};
  const C = 2 * Math.PI * 64;
  return `<div class="card hero" id="typesCard">
    <div class="progress-ring"><svg viewBox="0 0 150 150"><defs><linearGradient id="gr3"><stop offset="0" stop-color="#6D72F6"/><stop offset="1" stop-color="#4F8CFF"/></linearGradient></defs>
    <circle cx="75" cy="75" r="64" stroke="#26315A" stroke-width="10" fill="none"/><circle class="spin" cx="75" cy="75" r="64" stroke="url(#gr3)" stroke-width="10" fill="none" stroke-dasharray="${C * 0.25} ${C}"/></svg>
    <div class="t"><div><b>${fmtNum(p.files || 0)}</b><span>dosya bulundu</span></div></div></div>
    <h2>Dosyalar taranıyor…</h2><p>${fmtNum(p.dirs || 0)} klasör incelendi</p>
    <div class="cur-path">&lrm;${esc(p.current ? rootLabel(p.current) : '')}</div>
    <div class="sp"></div><button class="btn danger block" data-act="tCancel">${ic('x')} Durdur</button></div>`;
}

function typesSorted() {
  const T = S.types;
  const k = T.desc ? -1 : 1;
  const cmp = { size: (a, b) => a.size - b.size, date: (a, b) => a.modified - b.modified, name: (a, b) => a.name.localeCompare(b.name, 'tr', { numeric: true }) }[T.sort];
  return T.result.files.filter(f => f.cat === T.cat).sort((a, b) => k * cmp(a, b) || a.name.localeCompare(b.name, 'tr'));
}

function typeItemHtml(f, i, grid) {
  const sel = S.types.sel.has(f.path);
  if (grid) return `<div class="tile ${sel ? 'sel' : ''}" data-act="tView" data-i="${i}">
      <img loading="lazy" src="/__thumb?p=${encodeURIComponent(f.path)}" onerror="this.remove()">
      <span class="tile-ic">${ic(CAT_ICON[f.cat])}</span>
      <span class="tile-size">${fmtSize(f.size)}</span>
      <span class="chk tile-chk" data-act="tTog" data-i="${i}">${ic('check')}</span></div>`;
  return `<div class="frow ${sel ? 'sel' : ''}" data-act="tTog" data-i="${i}">
      <span class="chk">${ic('check')}</span>
      <div data-act="tView" data-i="${i}" class="tap-view">${thumbHtml(f.path, f.name, true)}</div>
      <div class="grow"><div class="fname ell">${esc(f.name)}</div><div class="fpath ell">${esc(rootLabel(f.parent))}</div>
      <div class="fsub"><b style="color:var(--text)">${fmtSize(f.size)}</b> · ${fmtDate(f.modified)}</div></div>
      <button class="more" data-act="tMenu" data-i="${i}">${ic('more')}</button></div>`;
}

function typesView() {
  const T = S.types, o = T.opts;
  if (T.status === 'running') return typesScanning();
  if (T.status === 'done' && T.result) {
    const files = T.result.files;
    if (!T.cat) {
      const st = {};
      TYPE_ORDER.forEach(c => { st[c] = { n: 0, size: 0 }; });
      let total = 0;
      files.forEach(f => { st[f.cat].n++; st[f.cat].size += f.size; total += f.size; });
      const cards = TYPE_ORDER.filter(c => st[c].n).map(c => `<button class="tcard" data-act="tCat" data-v="${c}">
          <div class="thumb c-${c}">${ic(CAT_ICON[c])}</div>
          <div class="grow" style="text-align:left;min-width:0"><b>${TYPE_LABEL[c]}</b>
          <div class="small muted">${fmtNum(st[c].n)} dosya</div>
          <div class="bar" style="margin-top:7px"><div style="width:${total ? Math.max(2, Math.round(st[c].size / total * 100)) : 0}%;background:${TYPE_COLOR[c]}"></div></div></div>
          <div class="tsize">${fmtSize(st[c].size)}</div>${ic('chev')}</button>`).join('');
      return `<div class="card hero" style="padding:18px 14px 14px">
          <div class="muted small">Toplam</div><div class="wasted">${fmtSize(total)}</div>
          <p>${fmtNum(files.length)} dosya · ${fmtNum(T.result.dirs)} klasör. Bir türe dokunun, dosyalar boyuta göre sıralansın.</p></div>
        <div class="g-note" style="margin:0 0 10px">${ic('search')}<span>İpucu: Bir ekran görüntüsünü açıp <b>Benzerleri</b>'ne dokunursanız, aynı uygulamadan alınmış bütün ekran görüntüleri tek ekranda listelenir.</span></div>
        <div class="tcards">${cards}</div>`;
    }
    const list = typesSorted();
    const grid = T.grid && (T.cat === 'image' || T.cat === 'video');
    const size = list.reduce((s, f) => s + f.size, 0);
    const chip = (k, l) => `<button class="chip ${T.sort === k ? 'on' : ''}" data-act="tSort" data-v="${k}">${l}${T.sort === k ? ic(T.desc ? 'down' : 'up') : ''}</button>`;
    const items = list.slice(0, T.shown).map((f, i) => typeItemHtml(f, i, grid)).join('');
    return `<div class="row" style="margin-bottom:10px">
        <button class="chip" data-act="tBack">${ic('left')}Tüm türler</button>
        <div class="grow" style="text-align:right"><b>${TYPE_LABEL[T.cat]}</b><div class="small muted">${fmtNum(list.length)} dosya · ${fmtSize(size)}</div></div></div>
      <div class="toolbar">${chip('size', 'Boyut')}${chip('date', 'Tarih')}${chip('name', 'Ad')}<span class="grow"></span>
        ${T.cat === 'image' || T.cat === 'video' ? `<button class="chip" data-act="tGrid">${ic(T.grid ? 'sort' : 'image')}${T.grid ? 'Liste' : 'Izgara'}</button>` : ''}</div>
      ${list.length ? `<div class="row" style="margin:-2px 0 10px">
        <button class="btn grow ${list.every(f => T.sel.has(f.path)) ? '' : 'primary'}" data-act="tSelAll">${ic('check')}${list.every(f => T.sel.has(f.path)) ? 'Seçimi kaldır' : `Tümünü seç (${fmtNum(list.length)})`}</button>
        ${T.sel.size && !list.every(f => T.sel.has(f.path)) ? `<button class="btn" data-act="clearSel">Temizle</button>` : ''}</div>` : ''}
      ${list.length ? `<div id="tItems" class="${grid ? 'tgrid' : 'files-list'}">${items}</div>` : `<div class="empty">${ic('file')}<div>Bu türde dosya kalmadı</div></div>`}
      ${list.length > T.shown ? `<div class="load-more" id="tMore">${fmtNum(list.length - T.shown)} dosya daha yükleniyor…</div>` : ''}`;
  }
  const sel = o.roots || S.roots.map(r => r.path);
  const roots = S.roots.map((r, i) => {
    const on = sel.includes(r.path);
    return `<div class="root-opt ${on ? 'on' : ''}" data-act="tRoot" data-i="${i}">
      <span class="chk ${on ? 'on' : ''}" style="${on ? 'background:var(--acc);border-color:var(--acc)' : ''}">${ic('check')}</span><b class="grow">${esc(r.name)}</b></div>`;
  }).join('');
  return `<div class="card hero"><div class="big-ic">${ic('image')}</div><h2>Dosyaları türlerine ayır</h2>
      <p>Tüm dosyaları tarar; fotoğrafları, videoları, müzikleri ve diğerlerini ayrı ayrı, boyuta göre sıralı gösterir. Yer kaplayanları kolayca bulursunuz.</p></div>
    <div class="card"><h3>Nerede aransın?</h3>${roots}
      <div class="sp"></div>
      <div class="switch" data-act="tHidden"><div><div>Gizli dosyaları da tara</div><div class="small muted">Adı nokta ile başlayan klasör ve dosyalar</div></div><div class="tg ${o.hidden ? 'on' : ''}"></div></div>
      <div class="sp"></div>
      <button class="btn primary block" data-act="tStart" ${sel.length ? '' : 'disabled'}>${ic('search')} Taramayı başlat</button></div>`;
}

let _tio;
function observeTypesMore() {
  if (_tio) _tio.disconnect();
  const lm = $('#tMore');
  if (!lm || !('IntersectionObserver' in window)) return;
  _tio = new IntersectionObserver(es => {
    if (!es.some(e => e.isIntersecting)) return;
    const T = S.types, list = typesSorted();
    const grid = T.grid && (T.cat === 'image' || T.cat === 'video');
    const more = list.slice(T.shown, T.shown + 60).map((f, j) => typeItemHtml(f, T.shown + j, grid)).join('');
    T.shown += 60;
    $('#tItems').insertAdjacentHTML('beforeend', more);
    if (list.length <= T.shown) { lm.remove(); _tio.disconnect(); } else lm.textContent = `${fmtNum(list.length - T.shown)} dosya daha yükleniyor…`;
  }, { root: $('#view'), rootMargin: '800px' });
  _tio.observe(lm);
}

// ------------------------------------------------------------------ look-alike screens ("Benzer ekranları bul")
// A screenshot is matched by its layout: the app's top bar (logo, colours) counts most,
// the rest of the page a little. Different pages of the same app still match.
const LOOK = { strict: 0.75, normal: 0.6, wide: 0.45 };
let lookCancelled = false;

function lookImage(path) {
  return new Promise(res => {
    const im = new Image();
    const t = setTimeout(() => res(null), 12000);
    im.onload = () => { clearTimeout(t); res(im); };
    im.onerror = () => { clearTimeout(t); res(null); };
    im.src = '/__thumb?p=' + encodeURIComponent(path);
  });
}

/** Reads an image small, through the web engine. Returns {img} | {timeout:true} | null. */
async function lookDecode(f) {
  if (!canStream() || !window.createImageBitmap) { const im = await lookImage(f.path); return im ? { img: im } : null; }
  if (f.size && f.size > 25 * 1024 * 1024) return null;
  const ctl = new AbortController();
  let timedOut = false;
  const t = setTimeout(() => { timedOut = true; ctl.abort(); }, 8000);
  try {
    const r = await fetch(fileUrl(f.path), { signal: ctl.signal });
    if (!r.ok) return null;
    const blob = await r.blob();
    const bmp = await createImageBitmap(blob, { resizeWidth: 256, resizeQuality: 'low' });
    return { img: bmp };
  } catch (e) {
    return timedOut ? { timeout: true } : null;
  } finally { clearTimeout(t); }
}

function lookGrid(im, box, cols, rows) {
  const c = document.createElement('canvas');
  c.width = cols * 4; c.height = rows * 4;
  const g = c.getContext('2d', { willReadFrequently: true });
  const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height;
  g.drawImage(im, box[0] * w, box[1] * h, (box[2] - box[0]) * w, (box[3] - box[1]) * h, 0, 0, c.width, c.height);
  const d = g.getImageData(0, 0, c.width, c.height).data;
  const mean = [], std = [];
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    let R = 0, G = 0, B = 0, L = 0, L2 = 0;
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const i = ((r * 4 + y) * c.width + (q * 4 + x)) * 4;
      const l = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
      R += d[i]; G += d[i + 1]; B += d[i + 2]; L += l; L2 += l * l;
    }
    mean.push([R / 16, G / 16, B / 16]);
    std.push(Math.sqrt(Math.max(0, L2 / 16 - (L / 16) ** 2)));
  }
  return { mean, std };
}

async function lookPrint(f) {
  if (typeof f === 'string') f = { path: f };
  const d = await lookDecode(f);
  if (!d || d.timeout) return d;
  const im = d.img;
  const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
  if (!iw || !ih) return null;
  const ar = iw / ih;
  const top = ar > 1 ? 0 : 0.035, band = ar > 1 ? 0.16 : 0.10;
  try {
    return { ar, head: lookGrid(im, [0, top, 1, top + band], 48, 4), whole: lookGrid(im, [0, 0, 1, 1], Math.max(6, Math.min(32, Math.round(12 * ar))), 12) };
  } catch (e) { return null; }
  finally { if (im.close) im.close(); }
}

function lookPart(r, c) {
  let sw = 0, sm = 0;
  for (let i = 0; i < r.mean.length; i++) {
    const a = r.mean[i], b = c.mean[i];
    const d = Math.sqrt(((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2) / 3);
    const m = Math.max(0, Math.min(1, 1 - d / 40));
    const lum = a[0] * 0.299 + a[1] * 0.587 + a[2] * 0.114;
    const plain = r.std[i] < 6 && (lum > 232 || lum < 28);
    const w = (plain ? 0.15 : 1) + Math.min(r.std[i] / 20, 1.5);
    sw += w; sm += w * m;
  }
  return sw ? sm / sw : 0;
}

function lookScore(r, c) {
  if (!r || !c || c.timeout || Math.abs(c.ar - r.ar) / r.ar > 0.03) return 0;
  return 0.7 * lookPart(r.head, c.head) + 0.3 * lookPart(r.whole, c.whole);
}

const LOOK_EXT = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp'];
const isCameraPath = p => /\/DCIM\/(Camera|100ANDRO|100MEDIA)\//i.test(p);

async function startLook(ref) {
  const L = S.look;
  L.open = true; L.ref = ref; L.status = 'running'; L.results = []; L.sel.clear(); L.skipped = []; L.stalled = null; L.progress = { done: 0, total: 0, phase: 'list' };
  lookCancelled = false;
  if (V.open) closeViewer();
  render(); $('#view').scrollTop = 0;
  const rp = await lookPrint(ref);
  if (!rp || rp.timeout) { L.status = 'error'; render(); return; }
  L.refAr = rp.ar;
  render();
  const roots = L.roots || S.roots.map(r => r.path);
  const all = await scanAllFiles({ roots, hidden: false }, p => {
    L.progress = { done: 0, total: 0, phase: 'list', files: p.files };
    drawLookProgress();
  }, () => lookCancelled);
  if (!all.ok) { L.status = 'done'; render(); return; }
  lookCancelled = false;
  const cands = all.files.filter(f => LOOK_EXT.includes(extOf(f.name)) && f.path !== ref.path && (L.scope === 'all' || !isCameraPath(f.path)));
  L.progress = { done: 0, total: cands.length, phase: 'compare' };
  L.skipped = [];
  let i = 0, last = 0, slowRun = 0;
  const found = [];
  async function worker() {
    while (i < cands.length && !lookCancelled) {
      const f = cands[i++];
      const fp = await lookPrint(f);
      if (fp && fp.timeout) {
        L.skipped.push(f.path);
        slowRun++;
        if (slowRun >= 12) { L.stalled = f.path; lookCancelled = true; }
      } else slowRun = 0;
      const s = lookScore(rp, fp);
      L.progress.done++;
      if (s >= LOOK.wide) { found.push(Object.assign({}, f, { score: s })); }
      const now = Date.now();
      if (now - last > 400) { last = now; L.results = found.slice(); drawLookProgress(); }
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  L.results = found;
  L.status = 'done';
  render();
  toast(`${fmtNum(lookList().length)} benzer ekran bulundu`);
}

function lookList() {
  const L = S.look, min = LOOK[L.level] || LOOK.normal;
  const list = (L.results || []).filter(f => f.score >= min);
  list.sort(L.sort === 'date' ? (a, b) => b.modified - a.modified : (a, b) => b.score - a.score || b.modified - a.modified);
  return [Object.assign({ score: 1, isRef: true }, L.ref)].concat(list.filter(f => f.path !== L.ref.path));
}

function drawLookProgress() {
  if (!S.look.open || S.tab !== S.look.tab) return;
  const el = $('#lookProg');
  if (el) el.outerHTML = lookProgressHtml();
  const g = $('#lookItems');
  if (g && S.look.status === 'running') g.innerHTML = lookList().map((f, i) => lookTile(f, i)).join('');
}

function lookProgressHtml() {
  const L = S.look, p = L.progress || {};
  if (L.status !== 'running') return '<div id="lookProg"></div>';
  const pct = p.total ? Math.round(p.done / p.total * 100) : 0;
  const sk = L.skipped && L.skipped.length ? ` · ${fmtNum(L.skipped.length)} atlandı` : '';
  const txt = p.phase === 'list' ? `Resimler listeleniyor… ${fmtNum(p.files || 0)} dosya` : `${fmtNum(p.done)} / ${fmtNum(p.total)} resim karşılaştırıldı${sk}`;
  return `<div id="lookProg" class="card" style="padding:12px 14px">
    <div class="row small"><span class="grow">${txt}</span><b>${p.phase === 'list' ? '' : pct + '%'}</b></div>
    <div class="bar" style="margin:8px 0 10px"><div style="width:${pct}%"></div></div>
    <button class="btn danger block" data-act="lookCancel">${ic('x')} Durdur</button></div>`;
}

function lookGridStyle() {
  const ar = Math.max(0.45, Math.min(2.4, S.look.refAr || 1));
  return `grid-template-columns:repeat(auto-fill,minmax(${ar > 1.2 ? 170 : 105}px,1fr));--tile-ar:${ar.toFixed(3)}`;
}

function lookTile(f, i) {
  const sel = S.look.sel.has(f.path);
  return `<div class="tile ${sel ? 'sel' : ''}" data-act="lookView" data-i="${i}">
    <img loading="lazy" src="/__thumb?p=${encodeURIComponent(f.path)}" onerror="this.remove()">
    <span class="tile-ic">${ic('image')}</span>
    <span class="tile-size">${f.isRef ? 'örnek' : '%' + Math.round(f.score * 100)}</span>
    <span class="chk tile-chk" data-act="lookTog" data-i="${i}">${ic('check')}</span></div>`;
}

function lookView() {
  const L = S.look;
  const back = `<div class="row" style="margin-bottom:10px"><button class="chip" data-act="lookClose">${ic('left')}Geri</button>
    <div class="grow" style="text-align:right"><b>Benzer ekranlar</b><div class="small muted ell">${esc(L.ref.name)}</div></div></div>`;
  if (L.status === 'error') return back + `<div class="card"><p>Bu resim okunamadı. Fotoğraf ya da ekran görüntüsü (JPG, PNG) seçin.</p></div>`;
  const list = lookList();
  const size = list.reduce((t, f) => t + (f.size || 0), 0);
  const lv = (k, l) => `<button class="chip ${(L.level || 'normal') === k ? 'on' : ''}" data-act="lookLevel" data-v="${k}">${l}</button>`;
  const sc = (k, l) => `<button class="chip ${(L.scope || 'shots') === k ? 'on' : ''}" data-act="lookScope" data-v="${k}">${l}</button>`;
  const so = (k, l) => `<button class="chip ${(L.sort || 'score') === k ? 'on' : ''}" data-act="lookSort" data-v="${k}">${l}</button>`;
  return back + `<div class="card" style="padding:12px">
      <div class="row"><div class="thumb">${`<img src="/__thumb?p=${encodeURIComponent(L.ref.path)}">`}</div>
      <div class="grow small">Bu ekranın düzenine (üst çubuk, logo, renkler) benzeyen görüntüler aranıyor. Aynı uygulamanın farklı sayfaları da bulunur.</div></div>
      <div class="label">Benzerlik</div><div class="chips">${lv('strict', 'Sıkı')}${lv('normal', 'Normal')}${lv('wide', 'Geniş')}</div>
      <div class="label">Nerede</div><div class="chips">${sc('shots', 'Kamera fotoğrafları hariç')}${sc('all', 'Tüm resimler')}</div>
    </div>
    ${lookProgressHtml()}
    <div class="row" style="margin:4px 0 10px"><div class="grow"><b>${fmtNum(list.length)} görüntü</b> <span class="small muted">· ${fmtSize(size)}</span></div>${so('score', 'Benzerlik')}${so('date', 'Tarih')}</div>
    ${list.length > 1 && L.status === 'done' ? `<div class="row" style="margin:-2px 0 10px"><button class="btn grow ${list.every(f => L.sel.has(f.path)) ? '' : 'primary'}" data-act="lookSelAll">${ic('check')}${list.every(f => L.sel.has(f.path)) ? 'Seçimi kaldır' : `Tümünü seç (${fmtNum(list.length)})`}</button></div>` : ''}
    <div id="lookItems" class="tgrid" style="${lookGridStyle()}">${list.map((f, i) => lookTile(f, i)).join('')}</div>
    ${L.status === 'done' && list.length <= 1 ? `<div class="empty">${ic('search')}<div>Benzer ekran bulunamadı. Benzerliği “Geniş” yapmayı ya da “Tüm resimler”i seçmeyi deneyin.</div></div>` : ''}
    ${L.status === 'done' && list.length > 1 ? `<div class="small muted" style="margin:10px 2px">Hepsini tek klasörde toplamak için: Tümünü seç → Taşı.</div>` : ''}
    ${L.stalled ? `<div class="note bad">Telefon resimleri okumayı durdurdu, arama bu noktada kesildi: ${esc(rootLabel(L.stalled))}. Bulunanlar yukarıda.</div>` : ''}
    ${L.status === 'done' && L.skipped && L.skipped.length ? `<div class="note">${fmtNum(L.skipped.length)} resim çok yavaş açıldığı için atlandı:\n${L.skipped.slice(0, 8).map(p => '• ' + esc(rootLabel(p))).join('\n')}${L.skipped.length > 8 ? '\n…' : ''}</div>` : ''}`;
}

// ------------------------------------------------------------------ empty folders
const STD_DIRS = new Set(['alarms', 'audiobooks', 'dcim', 'documents', 'download', 'movies', 'music', 'notifications', 'pictures', 'podcasts', 'recordings', 'ringtones']);
const JUNK_FILES = new Set(['.nomedia', 'thumbs.db', '.ds_store', 'desktop.ini']);
let emptyCancelled = false;

function emptyView() {
  const E = S.empty, o = E.opts;
  if (E.status === 'running') {
    const p = E.progress || {};
    const C = 2 * Math.PI * 64;
    return `<div class="card hero" id="emptyCard">
      <div class="progress-ring"><svg viewBox="0 0 150 150"><defs><linearGradient id="gr2"><stop offset="0" stop-color="#6D72F6"/><stop offset="1" stop-color="#4F8CFF"/></linearGradient></defs>
      <circle cx="75" cy="75" r="64" stroke="#26315A" stroke-width="10" fill="none"/><circle class="spin" cx="75" cy="75" r="64" stroke="url(#gr2)" stroke-width="10" fill="none" stroke-dasharray="${C * 0.25} ${C}"/></svg>
      <div class="t"><div><b>${fmtNum(p.dirs || 0)}</b><span>klasör incelendi</span></div></div></div>
      <h2>Boş klasörler aranıyor…</h2>
      <div class="cur-path">&lrm;${esc(p.current ? rootLabel(p.current) : '')}</div>
      <div class="sp"></div><button class="btn danger block" data-act="eCancel">${ic('x')} Durdur</button></div>`;
  }
  if (E.status === 'done' && E.result) {
    const dirs = E.result.dirs;
    if (!dirs.length && E.result.cleaned) return `<div class="card hero"><div class="big-ic" style="background:linear-gradient(140deg,#10B981,#34D399)">${ic('check')}</div>
      <h2>Temizlik tamam!</h2><p>${fmtNum(E.result.cleaned)} boş klasör çöp kutusuna taşındı.</p>
      <div class="sp"></div><button class="btn primary block" data-act="emptyRescan">${ic('refresh')} Yeniden tara</button></div>`;
    if (!dirs.length) return `<div class="card hero"><div class="big-ic" style="background:linear-gradient(140deg,#10B981,#34D399)">${ic('check')}</div>
      <h2>Boş klasör yok</h2><p>${fmtNum(E.result.scanned)} klasör incelendi, hepsinde dosya var.</p>
      <div class="sp"></div><button class="btn primary block" data-act="emptyRescan">${ic('refresh')} Yeniden tara</button></div>`;
    const rows = dirs.map((d, i) => `<div class="frow ${E.sel.has(d.path) ? 'sel' : ''}" data-act="togEmpty" data-i="${i}">
      <span class="chk">${ic('check')}</span>${thumbHtml('', '', true, true)}
      <div class="grow"><div class="fname ell">${esc(d.name)}</div><div class="fpath ell">${esc(rootLabel(d.parent))}</div>
      <div class="fsub">${d.subdirs ? `${fmtNum(d.subdirs)} boş alt klasör · ` : ''}${fmtDate(d.modified)}</div></div>
      <button class="more" data-act="emptyMenu" data-i="${i}">${ic('more')}</button></div>`).join('');
    return `<div class="card hero" style="padding:18px 14px 14px">
        <div class="muted small">Bulunan boş klasör</div><div class="wasted">${fmtNum(dirs.length)}</div>
        <p>İçinde hiç dosya olmayan klasörler. ${isPC() ? "Windows'un standart klasörleri (Masaüstü, Belgeler, İndirilenler…) ve sistem klasörleri" : "Android'in standart klasörleri (DCIM, Download, Music…)"} listelenmez.</p>
        <div class="sp"></div><button class="btn primary block" data-act="eSelAll">${E.sel.size === dirs.length ? 'Seçimi kaldır' : 'Tümünü seç'}</button>
      </div><div class="files-list">${rows}</div>`;
  }
  const sel = o.roots || S.roots.map(r => r.path);
  const roots = S.roots.map((r, i) => {
    const on = sel.includes(r.path);
    return `<div class="root-opt ${on ? 'on' : ''}" data-act="eRoot" data-i="${i}">
      <span class="chk ${on ? 'on' : ''}" style="${on ? 'background:var(--acc);border-color:var(--acc)' : ''}">${ic('check')}</span>
      <b class="grow">${esc(r.name)}</b></div>`;
  }).join('');
  return `<div class="card hero"><div class="big-ic">${ic('folder')}</div><h2>Boş klasörleri bul</h2>
      <p>Uygulamaların geride bıraktığı, içinde hiç dosya olmayan klasörleri bulur.</p></div>
    <div class="card"><h3>Nerede aransın?</h3>${roots}
      <div class="sp"></div>
      <div class="switch" data-act="eJunk"><div><div>Önemsiz dosyaları yok say</div><div class="small muted">Yalnızca .nomedia, Thumbs.db gibi dosyalar içeren klasörler de boş sayılır</div></div><div class="tg ${o.ignoreJunk ? 'on' : ''}"></div></div>
      <div class="switch" data-act="eHidden"><div><div>Gizli klasörleri de tara</div><div class="small muted">Adı nokta ile başlayan klasörler</div></div><div class="tg ${o.hidden ? 'on' : ''}"></div></div>
      <div class="sp"></div>
      <button class="btn primary block" data-act="eStart" ${sel.length ? '' : 'disabled'}>${ic('search')} Taramayı başlat</button></div>`;
}

/** Fallback for app version 1.0 (no native empty-folder scan): walks folders through listDir. */
async function jsFindEmpty(opts, onProg) {
  let n = 0;
  const out = [];
  const add = (x, sub) => out.push({ path: x.path, name: x.name, parent: dirOf(x.path), modified: x.modified, subdirs: sub });
  async function walk(x) {
    if (emptyCancelled) return { empty: false, sub: 0 };
    n++;
    if (n % 15 === 0) onProg({ dirs: n, current: x.path });
    const d = await call('listDir', x.path);
    if (!d.items || d.error) return { empty: false, sub: 0 };
    let empty = true, sub = 0;
    const kids = [];
    for (const k of d.items) {
      if (k.dir) {
        if (!opts.hidden && k.name.startsWith('.')) { empty = false; continue; }
        const r = await walk(k);
        if (r.empty) { kids.push([k, r.sub]); sub += 1 + r.sub; } else empty = false;
      } else if (!(opts.ignoreJunk && JUNK_FILES.has(k.name.toLowerCase()))) empty = false;
    }
    if (!empty) kids.forEach(([k, s]) => add(k, s));
    return { empty, sub };
  }
  for (const root of opts.roots) {
    const d = await call('listDir', root);
    for (const k of (d.items || [])) {
      if (!k.dir || k.name === 'Android' || (!opts.hidden && k.name.startsWith('.'))) continue;
      let tops = [k];
      if (STD_DIRS.has(k.name.toLowerCase())) {
        const inner = await call('listDir', k.path);
        tops = (inner.items || []).filter(x => x.dir && (opts.hidden || !x.name.startsWith('.')));
      }
      for (const t of tops) { const r = await walk(t); if (r.empty) add(t, r.sub); }
      if (emptyCancelled) return { ok: false, cancelled: true };
    }
  }
  return { ok: true, dirs: out, scanned: n };
}

on('emptyProgress', p => {
  if (S.empty.status !== 'running') return;
  S.empty.progress = p;
  if ($('#emptyCard')) $('#emptyCard').outerHTML = emptyView();
});

async function startEmptyScan() {
  const E = S.empty;
  const opts = { roots: E.opts.roots || S.roots.map(r => r.path), hidden: E.opts.hidden, ignoreJunk: E.opts.ignoreJunk };
  E.status = 'running'; E.progress = { dirs: 0 }; E.sel.clear(); emptyCancelled = false;
  render();
  const r = typeof N.findEmptyDirs === 'function'
    ? await call('findEmptyDirs', JSON.stringify(opts))
    : await jsFindEmpty(opts, p => window.__nativeEvent('emptyProgress', JSON.stringify(p)));
  if (r.cancelled || !r.ok) { E.status = E.result ? 'done' : 'idle'; toast(r.cancelled ? 'Tarama durduruldu' : (r.error || 'Tarama başarısız')); render(); return; }
  r.dirs.sort((a, b) => a.path.localeCompare(b.path, 'tr'));
  E.result = r; E.status = 'done';
  render(); $('#view').scrollTop = 0;
  toast(r.dirs.length ? `${fmtNum(r.dirs.length)} boş klasör bulundu` : 'Boş klasör bulunamadı');
}

// ------------------------------------------------------------------ viewer
const V = { open: false, list: [], i: 0, ctx: null };
const TEXT_EXT = ['txt', 'md', 'json', 'xml', 'csv', 'log', 'ini', 'conf', 'cfg', 'yml', 'yaml', 'js', 'css', 'html', 'htm', 'srt', 'vtt', 'properties', 'sh', 'py', 'java', 'kt'];
const fileUrl = p => '/__file?p=' + encodeURIComponent(p);
const canStream = () => (S.info.nativeVersion || 1) >= 2;

function openViewer(list, i, ctx) {
  if (!list.length) return;
  V.open = true; V.list = list.slice(); V.i = Math.max(0, i); V.ctx = ctx || {};
  renderViewer();
}
function closeViewer() {
  V.open = false;
  const el = $('#viewer');
  el.querySelectorAll('video,audio').forEach(m => { try { m.pause(); } catch (e) {} });
  el.innerHTML = '';
  if (V.ctx && (V.ctx.type === 'dups' || V.ctx.type === 'types')) render();
}
function viewerGo(d) {
  const n = V.i + d;
  if (n < 0 || n >= V.list.length) return;
  V.i = n; renderViewer();
}
function viewTrashItem(id) {
  const items = (S.trash.data.items || []).slice().sort((a, b) => b.deletedAt - a.deletedAt)
    .filter(x => !x.dir).map(x => ({ id: x.id, path: x.trashPath, name: x.name, size: x.size, modified: x.deletedAt, original: x.original }));
  const i = items.findIndex(x => x.id === id);
  if (i < 0) { toast('Klasörler önizlenemez'); return; }
  openViewer(items, i, { type: 'trash' });
}

function viewerBody(f) {
  const c = catOf(f.name), e = extOf(f.name);
  const fallback = (msg) => `<div class="vw-msg">${thumbHtml(f.path, f.name)}<p>${msg}</p>
    <button class="btn primary" data-act="vwOpen">${ic('open')} Başka uygulamada aç</button></div>`;
  if (c === 'image') {
    if (!canStream()) return `<img class="vw-img" src="/__thumb?p=${encodeURIComponent(f.path)}" draggable="false"><div class="vw-note">Tam boyut için uygulamayı 1.1 sürümüne güncelleyin</div>`;
    return `<img class="vw-img" src="${fileUrl(f.path)}" draggable="false" onerror="this.outerHTML='<div class=vw-msg><p>Fotoğraf açılamadı</p></div>'">`;
  }
  if (c === 'video') return canStream() ? `<video class="vw-media" src="${fileUrl(f.path)}" controls autoplay playsinline onerror="this.outerHTML='<div class=vw-msg><p>Video burada oynatılamadı.</p><button class=\\'btn primary\\' data-act=vwOpen>Başka uygulamada aç</button></div>'"></video>` : fallback('Videoyu burada izlemek için uygulamayı 1.1 sürümüne güncelleyin.');
  if (c === 'audio') return canStream() ? `<div class="vw-msg"><div class="thumb c-audio" style="width:120px;height:120px;border-radius:28px">${ic('audio')}</div>
      <p class="ell" style="max-width:90%">${esc(f.name)}</p><audio src="${fileUrl(f.path)}" controls autoplay style="width:92%"></audio></div>` : fallback('Sesi burada dinlemek için uygulamayı 1.1 sürümüne güncelleyin.');
  if (TEXT_EXT.includes(e) && canStream()) return `<pre class="vw-text" id="vwText">Yükleniyor…</pre>`;
  if (c === 'apk') return `<div class="vw-msg">${thumbHtml(f.path, f.name)}<p id="vwApk">APK okunuyor…</p>
    <button class="btn primary" data-act="vwOpen">${ic('open')} Kur / Aç</button></div>`;
  return fallback('Bu dosya türü uygulama içinde gösterilemiyor.');
}

function renderViewer() {
  const f = V.list[V.i];
  if (!f) { closeViewer(); return; }
  const n = V.list.length;
  let actions = isPC() ? `<button class="vbtn" data-act="vwReveal">${ic('folder')}<span>Klasörde göster</span></button>` : `<button class="vbtn" data-act="vwShare">${ic('share')}<span>Paylaş</span></button>`;
  actions += `
    <button class="vbtn" data-act="vwOpen">${ic('open')}<span>Aç</span></button>`;
  if (V.ctx.type === 'dups') {
    const marked = S.scan.sel.has(f.path);
    actions += `<button class="vbtn ${marked ? 'bad' : ''}" data-act="vwMark">${ic(marked ? 'x' : 'trash')}<span>${marked ? 'İşareti kaldır' : 'Silinecek'}</span></button>
      <button class="vbtn ok" data-act="vwKeep">${ic('keep')}<span>Bunu koru</span></button>`;
  } else if (V.ctx.type === 'trash') {
    actions += `<button class="vbtn ok" data-act="vwRestore">${ic('restore')}<span>Geri yükle</span></button>`;
  } else {
    actions += `<button class="vbtn bad" data-act="vwTrash">${ic('trash')}<span>Sil</span></button>`;
  }
  if (catOf(f.name) === 'image' && V.ctx.type !== 'trash' && LOOK_EXT.includes(extOf(f.name))) actions = `<button class="vbtn" data-act="vwLook">${ic('search')}<span>Benzerleri</span></button>` + actions;
  const where = V.ctx.type === 'trash' ? 'Asıl konum: ' + rootLabel(dirOf(f.original)) : rootLabel(dirOf(f.path));
  const mark = V.ctx.type === 'dups' ? (S.scan.sel.has(f.path) ? '<span class="badge del">silinecek</span>' : '<span class="badge">korunacak</span>') : '';
  $('#viewer').innerHTML = `<div class="vw">
    <div class="vw-top">
      <button class="icon-btn" data-act="vwClose">${ic('x')}</button>
      <div class="grow" style="min-width:0"><div class="ell"><b>${esc(f.name)}</b></div>
      <div class="small muted">${n > 1 ? `${V.i + 1} / ${n} · ` : ''}${fmtSize(f.size)}${f.modified ? ' · ' + fmtDate(f.modified) : ''} ${mark}</div></div>
    </div>
    <div class="vw-stage" id="vwStage">${viewerBody(f)}
      ${V.i > 0 ? `<button class="vw-nav l" data-act="vwPrev">${ic('left')}</button>` : ''}
      ${V.i < n - 1 ? `<button class="vw-nav r" data-act="vwNext">${ic('chev')}</button>` : ''}
    </div>
    <div class="vw-path ell">&lrm;${esc(where)}</div>
    <div class="vw-actions">${actions}</div>
  </div>`;
  const e = extOf(f.name);
  if (TEXT_EXT.includes(e) && canStream()) {
    fetch(fileUrl(f.path), { headers: { Range: 'bytes=0-262143' } }).then(r => r.text()).then(t => {
      const el = $('#vwText');
      if (el) el.textContent = t + (f.size > 262144 ? '\n\n… (dosyanın ilk 256 KB\'ı gösteriliyor)' : '');
    }).catch(() => { const el = $('#vwText'); if (el) el.textContent = 'Dosya okunamadı'; });
  }
  if (catOf(f.name) === 'apk') call('apkInfo', f.path).then(a => {
    const el = $('#vwApk');
    if (el) el.innerHTML = a.ok ? `<b>${esc(a.label || '-')}</b><br><span class="small muted">${esc(a.package)} · sürüm ${esc(a.versionName || '-')}</span>` : 'APK okunamadı';
  });
  attachZoom();
}

/** Pinch / double-tap zoom and swipe for the viewer. */
function attachZoom() {
  const stage = $('#vwStage');
  const img = stage && stage.querySelector('.vw-img');
  let z = { s: 1, x: 0, y: 0 }, start = null, lastTap = 0;
  const apply = () => { if (img) img.style.transform = `translate(${z.x}px,${z.y}px) scale(${z.s})`; };
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  stage.addEventListener('touchstart', ev => {
    const t = ev.touches;
    if (t.length === 2 && img) start = { pinch: true, d: dist(t), s: z.s };
    else if (t.length === 1) {
      start = { x: t[0].clientX, y: t[0].clientY, zx: z.x, zy: z.y, time: Date.now() };
      const now = Date.now();
      if (img && now - lastTap < 280) {
        z = z.s > 1 ? { s: 1, x: 0, y: 0 } : { s: 2.5, x: 0, y: 0 };
        img.style.transition = 'transform .2s'; apply(); setTimeout(() => { img.style.transition = ''; }, 220);
        start = null; lastTap = 0; return;
      }
      lastTap = now;
    }
  }, { passive: true });
  stage.addEventListener('touchmove', ev => {
    if (!start) return;
    const t = ev.touches;
    if (start.pinch && t.length === 2) { z.s = Math.min(6, Math.max(1, start.s * dist(t) / start.d)); if (z.s === 1) { z.x = 0; z.y = 0; } apply(); }
    else if (!start.pinch && t.length === 1 && z.s > 1) { z.x = start.zx + t[0].clientX - start.x; z.y = start.zy + t[0].clientY - start.y; apply(); }
  }, { passive: true });
  stage.addEventListener('touchend', ev => {
    if (!start || start.pinch) { if (ev.touches.length === 0) start = null; return; }
    const t = ev.changedTouches[0];
    const dx = t.clientX - start.x, dy = t.clientY - start.y;
    if (z.s <= 1.01 && Math.abs(dx) > 60 && Math.abs(dy) < 90 && Date.now() - start.time < 600) viewerGo(dx < 0 ? 1 : -1);
    start = null;
  }, { passive: true });
}
document.addEventListener('keydown', e => {
  if (!V.open || modalOpen()) return;
  if (e.key === 'ArrowRight') viewerGo(1);
  if (e.key === 'ArrowLeft') viewerGo(-1);
  if (e.key === 'Escape') closeViewer();
});

// ------------------------------------------------------------------ init
function init() {
  document.querySelectorAll('i[data-ic]').forEach(i => { i.innerHTML = ic(i.dataset.ic); });
  S.info = JSON.parse(N.getInfo());
  S.perm = N.hasPermission();
  S.roots = JSON.parse(N.getRoots());
  loadPrefs();
  if (S.scan.opts.roots) S.scan.opts.roots = S.scan.opts.roots.filter(p => S.roots.some(r => r.path === p));
  if (S.scan.opts.roots && !S.scan.opts.roots.length) S.scan.opts.roots = null;
  noticeDownloadedUi();
  render();
  if (S.perm) loadTrash();
  N.uiReady();
}

/** A newer arayüz was downloaded while this one was already open: offer to switch. */
function noticeDownloadedUi() {
  try { S.info = JSON.parse(N.getInfo()); } catch (e) { return; }
  if (S.info.uiVersion > runningUi() && !(S.update && S.update.updated)) {
    S.update = Object.assign({}, S.update || {}, { ok: true, updated: true, remoteVersion: S.info.uiVersion });
    renderBanner();
  }
}
init();
