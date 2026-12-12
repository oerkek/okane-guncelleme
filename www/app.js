/* OkanE File Manager — web arayüzü.
 * Bu dosya uzaktan güncellenebilir; yerel (Java) tarafa window.Native üzerinden erişir. */
'use strict';

const N = window.Native;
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
    opts: { roots: null, cat: 'all', minSize: 1, hidden: false },
    sel: new Set(), filter: 'all', sort: 'wasted', shown: 30,
  },
  files: { path: null, data: null, sel: new Set(), sort: 'name', hidden: false, loading: false },
  trash: { data: null, sel: new Set() },
  lastDest: null,
  update: null,
};

function loadPrefs() {
  try {
    const o = JSON.parse(N.getPref('scanOpts', '{}'));
    Object.assign(S.scan.opts, o);
    S.files.sort = N.getPref('fileSort', 'name');
    S.files.hidden = N.getPref('showHidden', '0') === '1';
    S.lastDest = N.getPref('lastDest', '') || null;
  } catch (e) {}
}
const savePref = (k, v) => { try { N.setPref(k, v); } catch (e) {} };

// ------------------------------------------------------------------ render root
function setTab(t) {
  if (S.tab === t) return;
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
  else if (S.tab === 'dups') v.innerHTML = dupsView();
  else if (S.tab === 'files') v.innerHTML = filesView();
  else if (S.tab === 'trash') v.innerHTML = trashView();
  else v.innerHTML = settingsView();
  renderTopActions();
  renderSelbar();
  renderBanner();
  observeMore();
}

function renderTopActions() {
  let h = '';
  if (S.perm && S.tab === 'dups' && S.scan.status === 'done') h = `<button class="icon-btn" data-act="rescan" title="Yeniden tara">${ic('refresh')}</button>`;
  if (S.perm && S.tab === 'files') h = `<button class="icon-btn" data-act="newFolder">${ic('plus')}</button><button class="icon-btn" data-act="refreshDir">${ic('refresh')}</button>`;
  if (S.perm && S.tab === 'trash') h = `<button class="icon-btn" data-act="refreshTrash">${ic('refresh')}</button>`;
  $('#topActions').innerHTML = h;
}

function renderBanner() {
  const u = S.update;
  let h = '';
  if (u && u.updated) h = `<div class="banner">${ic('spark')}<span>Yeni arayüz (v${u.remoteVersion}) hazır.</span><button class="btn primary" data-act="reloadUi">Yenile</button></div>`;
  else if (u && u.apk && u.apk.url) h = `<div class="banner">${ic('cloud')}<span>Uygulamanın yeni sürümü var${u.apk.versionName ? ' (' + esc(u.apk.versionName) + ')' : ''}.</span><button class="btn primary" data-act="getApk">İndir</button></div>`;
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
function dupsView() {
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
      <p>Telefonunuzdaki birebir aynı dosyaları içeriklerine göre bulur.<br>Yalnızca içeriği tamamen aynı olanlar listelenir.</p>
    </div>
    <div class="card">
      <h3>Nerede aransın?</h3>${roots || '<div class="muted small">Depolama bulunamadı</div>'}
      <div class="label">Dosya türü</div><div class="chips">${catChips}</div>
      <div class="label">En küçük dosya boyutu</div><div class="chips">${sizes}</div>
      <div class="sp"></div>
      <div class="switch" data-act="optHidden"><div><div>Gizli dosyaları da tara</div><div class="small muted">Adı nokta ile başlayan klasör ve dosyalar</div></div><div class="tg ${o.hidden ? 'on' : ''}"></div></div>
      <div class="sp"></div>
      <button class="btn primary block" data-act="startScan" ${sel.length ? '' : 'disabled'}>${ic('search')} Taramayı başlat</button>
    </div>`;
}

function scanningView() {
  const p = S.scan.progress || { phase: 'walk' };
  const phases = { walk: 'Dosyalar listeleniyor…', quick: 'Hızlı karşılaştırma…', full: 'İçerikler doğrulanıyor…' };
  let pct = null, big = fmtNum(p.files || 0), sub = 'dosya bulundu';
  if (p.phase === 'quick' && p.total) { pct = p.done / p.total; big = Math.round(pct * 100) + '%'; sub = `${fmtNum(p.done)} / ${fmtNum(p.total)} aday`; }
  if (p.phase === 'full' && p.totalBytes) { pct = p.bytes / p.totalBytes; big = Math.round(pct * 100) + '%'; sub = `${fmtSize(p.bytes)} / ${fmtSize(p.totalBytes)}`; }
  const C = 2 * Math.PI * 64;
  const ring = pct == null
    ? `<circle cx="75" cy="75" r="64" stroke="#26315A" stroke-width="10"/><circle class="spin" cx="75" cy="75" r="64" stroke="url(#gr)" stroke-width="10" stroke-dasharray="${C * 0.25} ${C}" />`
    : `<circle cx="75" cy="75" r="64" stroke="#26315A" stroke-width="10"/><circle cx="75" cy="75" r="64" stroke="url(#gr)" stroke-width="10" stroke-dasharray="${C * pct} ${C}"/>`;
  const step = { walk: 1, quick: 2, full: 3 }[p.phase] || 1;
  return `<div class="card hero" id="scanCard">
    <div class="progress-ring"><svg viewBox="0 0 150 150"><defs><linearGradient id="gr"><stop offset="0" stop-color="#6D72F6"/><stop offset="1" stop-color="#4F8CFF"/></linearGradient></defs>${ring}</svg>
      <div class="t"><div><b>${big}</b><span>${sub}</span></div></div></div>
    <h2>${phases[p.phase] || 'Taranıyor…'}</h2>
    <p>Adım ${step} / 3 · ${fmtNum(p.files || 0)} dosya incelendi</p>
    <div class="cur-path">&lrm;${esc(p.current ? rootLabel(p.current) : '')}</div>
    <div class="sp"></div>
    <button class="btn danger block" data-act="cancelScan">${ic('x')} Taramayı durdur</button>
  </div>`;
}

function visibleGroups() {
  const sc = S.scan;
  let g = sc.result.groups.map((x, i) => (x._i = i, x));
  if (sc.filter !== 'all') g = g.filter(x => catOf(x.files[0].name) === sc.filter);
  if (sc.sort === 'count') g = g.slice().sort((a, b) => b.files.length - a.files.length || b.wasted - a.wasted);
  else if (sc.sort === 'name') g = g.slice().sort((a, b) => a.files[0].name.localeCompare(b.files[0].name, 'tr'));
  else if (sc.sort === 'size') g = g.slice().sort((a, b) => b.size - a.size);
  return g;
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
      <h2>Hiç ikiz dosya yok</h2><p>${fmtNum(r.filesScanned)} dosya tarandı, birebir aynı dosya bulunamadı. Harika!</p>
      <div class="sp"></div><button class="btn primary block" data-act="rescan">${ic('refresh')} Yeniden tara</button></div>`;
  }
  const counts = {};
  r.groups.forEach(g => { const c = catOf(g.files[0].name); counts[c] = (counts[c] || 0) + 1; });
  const chips = [['all', 'Tümü', r.groups.length], ...Object.keys(CATS).filter(k => counts[k]).map(k => [k, CATS[k].label, counts[k]]),
    ...(counts.other ? [['other', 'Diğer', counts.other]] : [])]
    .map(([k, l, n]) => `<button class="chip ${sc.filter === k ? 'on' : ''}" data-act="filter" data-v="${k}">${l} <b>${n}</b></button>`).join('');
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
    <div class="chips scroll">${chips}</div>
    <div class="toolbar">
      <select class="field" id="sortSel">
        <option value="wasted" ${sc.sort === 'wasted' ? 'selected' : ''}>En çok yer kaplayan</option>
        <option value="count" ${sc.sort === 'count' ? 'selected' : ''}>En çok kopyası olan</option>
        <option value="size" ${sc.sort === 'size' ? 'selected' : ''}>En büyük dosya</option>
        <option value="name" ${sc.sort === 'name' ? 'selected' : ''}>Ada göre</option>
      </select>
    </div>
    <div id="groups">${shown}</div>
    ${groups.length > sc.shown ? `<div class="load-more" id="loadMore">${fmtNum(groups.length - sc.shown)} grup daha yükleniyor…</div>` : ''}`;
}

function groupHtml(g) {
  const f0 = g.files[0];
  const oldest = g.files.reduce((a, b) => (b.modified < a.modified ? b : a));
  const nSel = g.files.filter(f => S.scan.sel.has(f.path)).length;
  const rows = g.files.map((f, j) => {
    const sel = S.scan.sel.has(f.path);
    return `<div class="frow ${sel ? 'sel' : ''}" data-act="togFile" data-g="${g._i}" data-f="${j}">
      <span class="chk">${ic('check')}</span>
      <div class="grow">
        <div class="fname ell">${esc(f.name)}</div>
        <div class="fpath ell">${esc(rootLabel(f.parent))}</div>
        <div class="fsub">${fmtDate(f.modified)}${f === oldest ? ' <span class="badge">en eski</span>' : ''}${sel ? ' <span class="badge del">silinecek</span>' : ''}</div>
      </div>
      <button class="more" data-act="fileMenu" data-g="${g._i}" data-f="${j}">${ic('more')}</button>
    </div>`;
  }).join('');
  return `<div class="group" id="g${g._i}">
    <div class="g-head">
      <div data-act="openG" data-g="${g._i}">${thumbHtml(f0.path, f0.name)}</div>
      <div class="grow"><div class="ttl ell">${esc(f0.name)}</div>
      <div class="sub">${g.files.length} kopya · ${fmtSize(g.size)} · <span style="color:#FF8DA1">${fmtSize(g.wasted)} fazla</span>${nSel ? ` · ${nSel} seçili` : ''}</div></div>
      <button class="more" data-act="groupMenu" data-g="${g._i}">${ic('more')}</button>
    </div>${rows}</div>`;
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
  S.scan.result = r;
  S.scan.status = 'done';
  S.scan.filter = 'all';
  S.scan.shown = 30;
  render();
  $('#view').scrollTop = 0;
  toast(r.groups.length ? `${fmtNum(r.groups.length)} ikiz grubu bulundu` : 'İkiz dosya bulunamadı');
}

on('scanProgress', p => {
  if (S.scan.status !== 'running') return;
  S.scan.progress = p;
  if (S.tab === 'dups' && $('#scanCard')) $('#scanCard').outerHTML = scanningView();
});

function smartSelect(mode) {
  const sc = S.scan;
  sc.sel.clear();
  const groups = sc.filter === 'all' ? sc.result.groups : visibleGroups();
  for (const g of groups) {
    let keep;
    if (mode === 'oldest') keep = g.files.reduce((a, b) => (b.modified < a.modified ? b : a));
    else if (mode === 'newest') keep = g.files.reduce((a, b) => (b.modified > a.modified ? b : a));
    else if (mode === 'short') keep = g.files.reduce((a, b) => (b.path.length < a.path.length ? b : a));
    else if (mode === 'camera') keep = g.files.find(f => /\/(DCIM|Camera|Pictures)\//i.test(f.path)) || g.files.reduce((a, b) => (b.modified < a.modified ? b : a));
    for (const f of g.files) if (f !== keep) sc.sel.add(f.path);
  }
  render();
  toast(`${fmtNum(sc.sel.size)} kopya seçildi, her gruptan biri korunuyor`);
}

/** Removes/updates files in scan results after an operation. */
function applyToResults(removed, renamed) {
  const r = S.scan.result;
  if (!r) return;
  const rm = new Set(removed || []);
  const rn = renamed || {};
  r.groups.forEach(g => g.files.forEach(f => { if (rm.has(f.path)) r.cleaned = (r.cleaned || 0) + f.size; }));
  r.groups = r.groups.map(g => {
    g.files = g.files.filter(f => !rm.has(f.path)).map(f => {
      const to = rn[f.path];
      if (to) { S.scan.sel.delete(f.path); return Object.assign({}, f, { path: to, name: baseOf(to), parent: dirOf(to) }); }
      return f;
    });
    g.wasted = g.size * Math.max(0, g.files.length - 1);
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
  const cmp = {
    name: (a, b) => a.name.localeCompare(b.name, 'tr', { sensitivity: 'base', numeric: true }),
    date: (a, b) => b.modified - a.modified,
    size: (a, b) => b.size - a.size || a.name.localeCompare(b.name, 'tr'),
  }[f.sort] || ((a, b) => 0);
  return items.slice().sort((a, b) => (b.dir - a.dir) || cmp(a, b));
}

function filesView() {
  const f = S.files;
  if (!f.data) return `<div class="empty">${ic('folder')}<div>Yükleniyor…</div></div>`;
  const root = S.roots.find(r => f.path === r.path || f.path.startsWith(r.path + '/')) || S.roots[0];
  const rootSw = S.roots.length > 1 ? `<div class="chips scroll" style="margin-bottom:8px">${S.roots.map((r, i) =>
    `<button class="chip ${root === r ? 'on' : ''}" data-act="goRoot" data-i="${i}">${ic('drive')}${esc(r.name)}</button>`).join('')}</div>` : '';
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
  const sortLbl = { name: 'Ad', date: 'Tarih', size: 'Boyut' }[f.sort];
  return `${rootSw}<div class="crumbs" id="crumbs">${crumbs}</div>
    <div class="toolbar">
      <button class="chip" data-act="sortMenu">${ic('sort')}Sırala: <b>${sortLbl}</b></button>
      <button class="chip ${f.hidden ? 'on' : ''}" data-act="toggleHidden">${ic('eye')}Gizli</button>
      <span class="grow"></span><span class="small muted">${fmtNum(items.length)} öğe</span>
    </div>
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
      <div>${thumbHtml(x.trashPath, x.name, true, x.dir)}</div>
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
    return `<div style="margin:6px 0 12px"><div class="row small"><b class="grow">${esc(r.name)}</b><span class="muted">${fmtSize(used)} / ${fmtSize(r.total)}</span></div>
    <div class="bar" style="margin-top:6px"><div style="width:${r.total ? Math.round(used / r.total * 100) : 0}%"></div></div></div>`;
  }).join('');
  return `<div class="card">
      <h3>Güncellemeler</h3>
      <div class="kv"><span>Uygulama sürümü</span><span>${esc(i.appVersion || '-')} (çekirdek v${i.nativeVersion})</span></div>
      <div class="kv"><span>Arayüz sürümü</span><span>v${i.uiVersion} · ${i.uiSource === 'downloaded' ? 'güncellenmiş' : 'yerleşik'}</span></div>
      <div class="label">Güncelleme adresi</div>
      <input class="field" id="updUrl" placeholder="https://kullanici.github.io/okane-guncelleme/" value="${esc(i.updateUrl || '')}" autocomplete="off" autocapitalize="off" spellcheck="false">
      <div class="sp"></div>
      <div class="switch" data-act="autoUpd"><div><div>Açılışta otomatik güncelle</div><div class="small muted">Yeni arayüz sürümünü arka planda indirir</div></div><div class="tg ${i.autoUpdate ? 'on' : ''}"></div></div>
      <div class="sp"></div>
      <div class="row"><button class="btn grow" data-act="saveUrl">Kaydet</button><button class="btn primary grow" data-act="checkUpd">${ic('refresh')} Kontrol et</button></div>
      ${u ? `<div class="note ${u.cls}">${esc(u.text)}</div>` : ''}
      ${S.update && S.update.updated ? `<div class="sp"></div><button class="btn ok block" data-act="reloadUi">${ic('spark')} Yeni arayüzü yükle</button>` : ''}
      ${S.update && S.update.apk && S.update.apk.url ? `<div class="sp"></div><button class="btn block" data-act="getApk">${ic('cloud')} Yeni uygulama sürümünü indir</button>` : ''}
    </div>
    <div class="card"><h3>Çöp kutusu</h3><div class="small muted" style="margin-bottom:10px">Silinen dosyalar bu süre kadar saklanır.</div><div class="chips">${days}</div></div>
    <div class="card"><h3>Depolama</h3>${roots}
      <div class="kv"><span>Dosya erişim izni</span><span style="color:${S.perm ? '#6EE7B7' : '#FF8DA1'}">${S.perm ? 'Verildi' : 'Verilmedi'}</span></div>
      ${S.perm ? '' : `<div class="sp"></div><button class="btn primary block" data-act="grant">İzin ver</button>`}
    </div>
    <div class="card"><h3>Hakkında</h3>
      <div class="row"><div class="logo" style="width:44px;height:44px">${ic('copy')}</div><div><b>OkanE File Manager</b><div class="small muted">İkiz dosya bulucu ve dosya yöneticisi</div></div></div>
      <div class="sp"></div>
      <div class="kv"><span>Cihaz</span><span>${esc(i.device || '-')}</span></div>
      <div class="kv"><span>Android API</span><span>${esc(i.sdk || '-')}</span></div>
    </div>`;
}

async function checkUpdate() {
  S.updateMsg = { cls: '', text: 'Kontrol ediliyor…' };
  render();
  const r = await call('checkUpdate');
  S.update = r;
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
  if (S.tab === 'dups' && S.scan.status === 'done') return { kind: 'dups', set: S.scan.sel };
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
  return 0;
}

function renderSelbar() {
  const bar = $('#selbar');
  const c = currentSel();
  const n = c ? c.set.size : 0;
  document.body.classList.toggle('has-sel', n > 0 && S.perm);
  if (!n || !S.perm) { bar.classList.remove('show'); return; }
  let btns;
  if (c.kind === 'trash') btns = `<button class="btn ok" data-act="restoreSel">${ic('restore')}Geri al</button><button class="btn danger" data-act="purgeSel">${ic('x')}Sil</button>`;
  else {
    btns = `<button class="btn" data-act="moveSel">${ic('move')}Taşı</button><button class="btn danger" data-act="trashSel">${ic('trash')}Sil</button>`;
    if (c.kind === 'files' && n === 1) btns = `<button class="btn" data-act="renameSel">${ic('edit')}</button>` + btns;
  }
  bar.innerHTML = `<button class="icon-btn" data-act="clearSel" style="width:34px;height:34px">${ic('x')}</button>
    <div class="info"><b>${fmtNum(n)} seçili</b><span>${fmtSize(selSize(c))}</span></div>${btns}`;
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
function pickFolder(title) {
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
        <div class="row" style="padding:0 4px"><button class="btn" data-act="pkNew">${ic('plus')}Yeni klasör</button><button class="btn primary grow" data-act="pkHere">${ic('move')} Buraya taşı</button></div>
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
  const ok = await confirmDlg('Çöp kutusuna taşı', `${fmtNum(paths.length)} öğe${size ? ' (' + fmtSize(size) + ')' : ''} çöp kutusuna taşınacak.\n${S.info.trashDays || 30} gün içinde geri alabilirsiniz.`, 'Çöpe taşı', true);
  if (!ok) return;
  toast('Taşınıyor…');
  const r = await call('trash', JSON.stringify(paths));
  const done = (r.done || []).map(x => x.from);
  applyToResults(done);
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
    { k: 'open', icon: 'open', label: 'Aç' },
    { k: 'share', icon: 'share', label: 'Paylaş' },
    { k: 'rename', icon: 'edit', label: 'Yeniden adlandır' },
    { k: 'move', icon: 'move', label: 'Taşı…' },
  ];
  if (opts.showFolder) items.push({ k: 'folder', icon: 'folder', label: 'Klasörünü göster', sub: rootLabel(dirOf(path)) });
  if (opts.apk) items.push({ k: 'apkinfo', icon: 'apk', label: 'APK bilgisi' });
  items.push({ k: 'trash', icon: 'trash', label: 'Çöp kutusuna taşı', bad: true });
  if (opts.isDir) items.splice(0, 2);
  const it = await sheet(name, rootLabel(dirOf(path)), items);
  if (!it) return;
  if (it.k === 'open') N.openFile(path);
  else if (it.k === 'share') N.shareFiles(JSON.stringify([path]));
  else if (it.k === 'rename') doRename(path);
  else if (it.k === 'move') doMove([path]);
  else if (it.k === 'trash') doTrash([path]);
  else if (it.k === 'folder') { S.tab = 'files'; openDir(dirOf(path)); render(); }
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
    case 'cancelScan': N.cancelScan(); break;
    case 'rescan': sc.status = 'idle'; sc.result = null; sc.sel.clear(); render(); break;

    // results
    case 'filter': sc.filter = el.dataset.v; sc.shown = 30; render(); break;
    case 'togFile': {
      if (e.target.closest('.more')) break;
      const g = sc.result.groups[+el.dataset.g], f = g.files[+el.dataset.f];
      sc.sel.has(f.path) ? sc.sel.delete(f.path) : sc.sel.add(f.path);
      refreshGroup(+el.dataset.g); renderSelbar(); break;
    }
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
        const keep = g.files.reduce((x, y) => (it.k === 'keepOld' ? (y.modified < x.modified ? y : x) : (y.modified > x.modified ? y : x)));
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
      else N.openFile(x.path);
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
        { k: 'open', icon: 'open', label: 'Aç' },
        { k: 'del', icon: 'x', label: 'Kalıcı olarak sil', bad: true }]);
      if (!it) break;
      if (it.k === 'open') N.openFile(x.trashPath);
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
  const c = currentSel();
  if (c && c.set.size) { c.set.clear(); render(); return true; }
  if (S.tab === 'files' && S.files.data && S.files.data.parent) { openDir(S.files.data.parent); return true; }
  if (S.tab !== 'dups') { setTab('dups'); return true; }
  return false;
};

on('resume', () => {
  const p = N.hasPermission();
  if (p !== S.perm) {
    S.perm = p;
    S.roots = JSON.parse(N.getRoots());
    if (p) loadTrash();
    render();
  }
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
  render();
  if (S.perm) loadTrash();
  N.uiReady();
}
init();
