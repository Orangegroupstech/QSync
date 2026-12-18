"use strict";

/* ---------------- Icons (trimmed subset, ported from QSync's app.js) ---------------- */
const I = (() => {
  const w = (p, extra) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra||''}>${p}</svg>`;
  return {
    plus: w('<path d="M12 5v14M5 12h14"/>'),
    check: w('<path d="M20 6L9 17l-5-5"/>'),
    checkCircle: w('<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>'),
    x: w('<path d="M18 6L6 18M6 6l12 12"/>'),
    box: w('<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/>'),
    settings: w('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7.5 19l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 13.6H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.7 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9.5A1.6 1.6 0 0 0 10.5 3V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9.5a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>'),
    logout: w('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>'),
    search: w('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>', 'width="15" height="15"'),
    menu: w('<path d="M3 6h18M3 12h18M3 18h18"/>'),
    chevR: w('<path d="M9 6l6 6-6 6"/>', 'width="15" height="15"'),
    chevL: w('<path d="M15 6l-6 6 6 6"/>', 'width="15" height="15"'),
    info: w('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4.5M12 8h.01"/>', 'width="15" height="15"'),
    alert: w('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),
    edit: w('<path d="M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/>', 'width="15" height="15"'),
    lock: w('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    externalLink: w('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3"/>'),
    arrowDown: w('<path d="M12 5v14M5 12l7 7 7-7"/>'),
    arrowUp: w('<path d="M12 19V5M5 12l7-7 7 7"/>'),
    play: w('<path d="M5 3l14 9-14 9z"/>'),
    layers: w('<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>'),
    users: w('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  };
})();

/* ---------------- Utilities (ported from QSync's app.js) ---------------- */
const $  = (s, r) => (r||document).querySelector(s);
const $$ = (s, r) => Array.from((r||document).querySelectorAll(s));
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function debounce(fn, ms){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a), ms||220); }; }
function initials(name){ return String(name||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase(); }
function avatarColor(seed){
  const palette = ['#ED6B1F','#1F5C3D','#1B5FBF','#8B5CF6','#B3261E','#0E7490','#B45309','#4B5563','#BE185D','#15803D'];
  let h=0; for (const ch of String(seed||'')) h = (h*31 + ch.charCodeAt(0)) >>> 0;
  return palette[h % palette.length];
}
function avatarEl(name, cls){
  return `<div class="avatar ${cls||''}" style="background:${avatarColor(name)}" title="${esc(name)}">${esc(initials(name))}</div>`;
}

/* ---------------- API layer ----------------
   Session-gated, same pattern as QSync/Employees' own app.js: a bearer
   token from /webhook/auth/api/login (landing page), sent as a plain Authorization
   header (no "Bearer " prefix, matching what the backend's session-check
   expects). Same shared OKL_QCD_users / OKL_QCD_admin_sessions tables. */
const TOKEN_KEY = 'okl.token';
let memoryToken = '';
function getToken(){
  try { return sessionStorage.getItem(TOKEN_KEY) || memoryToken || ''; }
  catch (e) { return memoryToken || ''; }
}
function setToken(t){
  memoryToken = t || '';
  try { if (t) sessionStorage.setItem(TOKEN_KEY, t); else sessionStorage.removeItem(TOKEN_KEY); }
  catch (e) { /* sandboxed - memory fallback above already covers this */ }
}

// One sign-in on the landing page serves every console; no token means go there.
function toLanding(){ setToken(''); location.href = '../'; }
function toLandingKeepToken(){ location.href = '../'; }
// a link into this console (WhatsApp, e-mail) survives signing in: the landing page sends the person back here afterwards
function rememberHere(){ try { if (currentPath() !== '/') sessionStorage.setItem('okl.return', location.pathname + location.hash); } catch(e) { /* ignore */ } }
function noAccess(){
  try { sessionStorage.setItem('okl.notice', 'You do not have access to Overtime & Requests.'); } catch(e) { /* ignore */ }
  toLandingKeepToken();
}
function meFromAuth(auth, scope){
  const u = (auth && auth.user) || {};
  const editor = !!u.is_admin || ((auth && auth.edit) || []).includes(scope);
  return { id: u.id, name: u.name, role: u.is_admin ? 'admin' : '', is_admin: !!u.is_admin,
           permission: editor ? 'editor' : 'viewer', must_change: !!u.must_change, access: (auth && auth.access) || {} };
}
// Access per page (migration 016): 'edit' | 'submit' | 'view' | undefined. Admins may do everything.
function levelOf(scope){ return !S || !S.me ? undefined : (S.me.is_admin ? 'edit' : S.me.access[scope]); }
// 11 Nov 2026: My approvals (and How to use) need only the console: the list is the person's own (the server asks only for a sign-in).
// Requests (072): who may raise for which department is set in Users > Approvers and requesters (142: its requesters and
// its manager open these two pages by themselves); the SERVER decides (okl_req_mine / okl_req_authorize).
// 140 (16 Dec 2026): My approvals (a Department Manager approves overtime here when their department has no console of its own)
// is open to anyone signed in; the SERVER decides what it shows. Overtime week moved to HR > Overtime (142): the old link redirects.
const PAGES = [["/my-approvals", "self"], ["/overtime-week", "self"], ["/overtime", "requests.overtime"], ["/requests", "requests.items"], ["/item", "requests.items"], ["/help", "requests"], ["/", "requests.items"]];
function pageOf(path){
  const p = String(path == null ? currentPath() : path).split('?')[0];
  const hit = PAGES.find(([pre]) => pre === '/' ? p === '/' : (p === pre || p.startsWith(pre + '/')));
  return hit ? hit[1] : 'requests.items';
}
const canSubmit = scope => ['submit', 'edit'].includes(levelOf(scope));
function canOpen(path){ const sc = pageOf(path); if (sc === 'self') return true; return sc === 'requests' ? (canSubmit('requests.items') || canSubmit('requests.overtime')) : canSubmit(sc); }

const API_BASE = 'https://orangegroupsai.online';
async function api(path, opts){
  opts = opts || {};
  const headers = Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {});
  const token = getToken();
  if (token) headers['Authorization'] = token;
  let res;
  try {
    res = await fetch(API_BASE + path, {
      method: opts.method || 'GET',
      headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    });
  } catch (e) {
    throw new Error('Could not reach the server. Check your connection and try again.');
  }
  if (res.status === 401){
    rememberHere(); toLanding();
    throw new Error('Your session has expired. Please log in again.');
  }
  let json = {};
  try { json = await res.json(); } catch (e) { /* empty body */ }
  if (!res.ok){ const err = new Error(json.error || 'Something went wrong.'); err.status = res.status; throw err; }
  if ((opts.method || 'GET') !== 'GET' && window.oklFormKeep) oklFormKeep.sent(opts.body);   // saved: formkeep.js
  return json;
}

/* ---------------- State store ---------------- */
let S = null; // { me: {id,name,role,permission}, items: [...] }

/* ---------------- Toast / modal (ported from QSync's app.js) ---------------- */
function toast(title, msg, kind, ms){
  const box = document.getElementById('toasts'); if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast ' + (kind||'');
  const icon = kind==='ok' ? I.checkCircle : kind==='err' ? I.alert : I.info;
  el.innerHTML = `<div class="ti">${icon}</div><div><div class="tt">${esc(title)}</div>${msg?`<div class="tm">${esc(msg)}</div>`:''}</div>`;
  box.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transition='opacity .2s'; setTimeout(()=>el.remove(),200); }, ms||4500);
}
function openModal(o){
  const layers = document.getElementById('layers');
  const wrap = document.createElement('div');
  wrap.className = 'overlay';
  wrap.innerHTML = `<div class="modal ${o.size==='wide'?'wide':(o.size==='narrow'?'narrow':'')}">
    <div class="modal-h"><div><h3>${esc(o.title||'')}</h3>${o.sub?`<div class="sub" style="font-size:12px;color:var(--text-3);margin-top:2px">${esc(o.sub)}</div>`:''}</div>
      <button class="btn-icon" data-close aria-label="Close">${I.x}</button></div>
    <div class="modal-b">${o.body||''}</div>
    ${o.footer?`<div class="modal-f">${o.footer}</div>`:''}
  </div>`;
  layers.appendChild(wrap);
  function close(){ wrap.remove(); }
  wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
  $$('[data-close]', wrap).forEach(b => b.onclick = close);
  if (o.onMount) o.onMount(wrap, close);
  return close;
}
function confirmDialog(title, msg, okLabel, kind){
  return new Promise(resolve => {
    const close = openModal({
      title, size:'narrow',
      body: `<div>${msg}</div>`,
      footer: `<button class="btn btn-ghost" data-cancel>Cancel</button>
               <button class="btn ${kind==='danger'?'btn-danger':'btn-primary'}" data-ok>${esc(okLabel||'Confirm')}</button>`,
      onMount:(w) => {
        $('[data-ok]',w).onclick = () => { close(); resolve(true); };
        $('[data-cancel]',w).onclick = () => { close(); resolve(false); };
      }
    });
  });
}
function clearErrors(scope){ $$('.err-msg', scope).forEach(e => { e.classList.add('hide'); e.textContent=''; });
  $$('.inp.err', scope).forEach(e => e.classList.remove('err')); }
function setErr(id, msg, scope){
  const input = $('#'+id, scope||document); const err = $('[data-err="'+id+'"]', scope||document);
  if (input) input.classList.add('err');
  if (err){ err.textContent = msg; err.classList.remove('hide'); }
  return false;
}

/* ---------------- Idle timeout + logout (server session TTL matches, 10 min) ---------------- */
const IDLE_LIMIT_MS = 30 * 60 * 1000;   // 057: the server session is 30 minutes too
let idleTimer = null;
function resetIdleTimer(){
  if (!S) return;
  if (idleTimer) clearTimeout(idleTimer);
  idleTimer = setTimeout(() => { logout('Signed out after 30 minutes of inactivity.'); }, IDLE_LIMIT_MS);
}
['click','keydown','mousemove','touchstart'].forEach(evt =>
  document.addEventListener(evt, () => resetIdleTimer(), { passive:true }));


async function logout(reason){
  try { await api('/webhook/auth/api/logout', { method:'POST' }); } catch(e) { /* best effort */ }
  if (idleTimer) clearTimeout(idleTimer);
  if (typeof stopPolling === 'function') stopPolling();
  if (reason) { try { sessionStorage.setItem('okl.notice', reason); } catch(e) { /* ignore */ } }
  toLanding();
}

/* ---------------- Routing (ported from QSync's app.js) ---------------- */
const ROUTES = [];
function route(pattern, handler){ ROUTES.push({ pattern, handler }); }
function currentPath(){ return (location.hash || '#/').slice(1) || '/'; }
function go(path){ location.hash = '#' + path; }
function matchRoute(path){
  for (const r of ROUTES){
    const pp = r.pattern.split('/').filter(Boolean);
    const cp = path.split('?')[0].split('/').filter(Boolean);
    if (pp.length !== cp.length) continue;
    const params = {}; let ok = true;
    for (let i=0;i<pp.length;i++){
      if (pp[i].startsWith(':')) params[pp[i].slice(1)] = decodeURIComponent(cp[i]);
      else if (pp[i] !== cp[i]) { ok = false; break; }
    }
    if (ok) return { ...r, params };
  }
  return null;
}

/* ---------------- Navigation model ---------------- */
function navModel(){
  return [
    { title:'Mine', items:[ { path:'/my-approvals', label:'My approvals', icon:'check', count: () => oklWaiting.count('requests') } ] },
    { title:'Overtime & Requests', items:[
      { path:'/requests', label:'Make a procurement request', icon:'box' },
      { path:'/overtime', label:'Submit overtime', icon:'users' },
    ] },
    { title:'Help', items:[ { path:'/help', label:'How to use', icon:'info' } ] },
  ];
}

/* ---------------- Shell ---------------- */
function allowedNav(){
  return navModel().map(g => Object.assign({}, g, { items: g.items.filter(it => canOpen(it.path) && !(it.hide && it.hide())) })).filter(g => g.items.length);
}
function renderShell(inner, meta){
  const path = currentPath().split('?')[0];
  const navHtml = allowedNav().map(g => `
    <div class="nav-group">${esc(g.title)}</div>
    ${g.items.map(it => {
      const active = path === it.path || path.startsWith(it.path + '/');
      return `<a class="nav-item ${active?'active':''}" href="#${it.path}">
        <span class="ic">${I[it.icon]}</span><span>${esc(it.label)}</span>${it.count ? waitBadge(it.count()) : ''}</a>`;
    }).join('')}`).join('');

  return `
  <div class="shell">
    <div class="backdrop" onclick="document.body.classList.remove('nav-open')"></div>
    <aside class="sidebar">
      <div class="sidebar-top">
        <a href="#/" style="display:flex;flex-direction:column;align-items:flex-start;gap:7px;text-decoration:none">
          <span class="brand-img"><img src="../logo.png" alt="Orange Kalbe Limited"></span><span class="brand-name">ORANGE KALBE LIMITED</span>
        </a>
        <button class="btn-icon hide-lg" style="color:var(--nav-text-dim)" onclick="document.body.classList.remove('nav-open')" aria-label="Close menu">${I.x}</button>
      </div>
      <div style="padding:0 16px 10px">
        <div style="font-size:13px;font-weight:700;color:#fff;letter-spacing:.02em">Overtime &amp; Requests</div>
      </div>
      <div class="sidebar-scroll">${navHtml}</div>
      <!-- Home, My profile, Phone/Laptop and Sign out: the bar at the top right (shared.js) -->
    </aside>
    <div class="main">
      <header class="topbar">
        <button class="btn-icon menu-btn" onclick="document.body.classList.add('nav-open')" aria-label="Open menu">${I.menu}</button>
        <a href="#/" class="only-mobile" style="line-height:0" aria-label="Home"><span style="display:flex;align-items:center;gap:8px"><img src="../logo.png" alt="Orange Kalbe Limited" style="height:30px;width:auto;display:block">
            <span style="font-size:9.5px;font-weight:700;letter-spacing:.12em;color:var(--text-2);line-height:1.15">ORANGE KALBE<br>LIMITED</span></span></a>
        <div style="min-width:0">
          <div class="crumb">${esc(meta.crumb||'')}</div>
          <div class="ttl">${esc(meta.title||'')}</div>
        </div>
        <div class="spacer"></div>
      </header>
      <main class="content">${inner}</main>
    </div>
  </div>`;
}
function pageHead(title, sub, actions){
  return `<div class="page-head">
    <div class="row between">
      <div style="min-width:0"><h1>${esc(title)}</h1>${sub?`<p>${sub}</p>`:''}</div>
      <div class="row no-print">${actions||''}</div>
    </div>
  </div>`;
}
function emptyState(icon, title, msg, action){
  return `<div class="empty"><div class="em-ic">${I[icon]||I.info}</div>
    <h4>${esc(title)}</h4><div class="small">${msg||''}</div>
    ${action?`<div style="margin-top:14px">${action}</div>`:''}</div>`;
}
function notFound(){
  return `<div class="card"><div class="card-b">${emptyState('alert','Page not found','That link may be out of date.',
    `<button class="btn btn-primary" onclick="go('/')">Back to console home</button>`)}</div></div>`;
}
function fatalErrorHtml(err){
  return `<div style="max-width:520px;margin:60px auto;padding:0 16px;font-family:system-ui,sans-serif">
    <div style="background:#fff;border:1px solid #F5C6C2;border-radius:12px;padding:24px;text-align:center">
      <h2 style="color:#B3261E;margin:0 0 10px">Something went wrong loading the console</h2>
      <p style="color:#565E6B;font-size:13.5px">${esc((err && err.message) || String(err))}</p>
      <button style="margin-top:14px;padding:10px 20px;background:#ED6B1F;color:#fff;border:none;border-radius:6px;cursor:pointer"
        onclick="location.reload()">Reload</button>
    </div></div>`;
}


/* ---------------- Boot / bootstrap / render ---------------- */
async function bootstrap(){
  const st = await oklMe.start(api, getToken());   // startup.js: the kept "who am I" lets the page load its data at once
  const auth = st.auth;
  if (auth.user && auth.user.must_change){ rememberHere(); toLandingKeepToken(); throw new Error('Password change required'); }
  S = { me: meFromAuth(auth, 'self'), rq: null, dept: '' };
  resetIdleTimer();
  oklMe.follow(st, a => { if (a.user && a.user.must_change){ rememberHere(); toLandingKeepToken(); return; } if (S){ S.me = meFromAuth(a, 'self'); render(); } });
}
function render(){
  const app = document.getElementById('app');
  try {
    if (!S){ toLanding(); return; }
    const path = currentPath();
    if (!canOpen(path)){
      const first = (allowedNav().find(g => g.title !== 'Mine') || allowedNav()[0]);
      if (first && first.items[0].path !== path.split('?')[0]) { location.hash = '#' + first.items[0].path; return; }
      if (!first) { noAccess(); return; }
    }
    const m = matchRoute(path);
    if (!m){
      // a link to a page that does not exist (an old e-mail, a typo): open this console's home page and say so, not a dead end
      if (path.split('?')[0] !== '/' && !window.__oklLost) { window.__oklLost = true; try { toast('That link is out of date', 'Opened the home page instead.', 'warn', 6000); } catch (e) { /* ignore */ } location.hash = '#/'; return; }
      app.innerHTML = renderShell(notFound(), { title:'Not found', crumb:'' });
      return;
    }
    let out;
    try { out = m.handler(m.params); }
    catch (err){
      console.error(err);
      out = { title:'Something went wrong', crumb:'', html:`<div class="card"><div class="card-b">
        ${emptyState('alert','Something went wrong on this screen', esc(err.message),
          `<button class="btn btn-primary" onclick="go('/')">Back to console home</button>`)}</div></div>` };
    }
    const typed = window.oklFormKeep ? oklFormKeep.take(app, path) : null;   // what is being typed survives the draw (formkeep.js)
    app.innerHTML = renderShell(out.html, out);
    document.body.classList.remove('nav-open');
    if (out.bind) { try { out.bind(); } catch(e){ console.error(e); } }
    if (typed) oklFormKeep.put(typed, app, path);
    window.oklScrollAfterRender(path);
  } catch (err) {
    console.error(err);
    app.innerHTML = fatalErrorHtml(err);
  }
}
window.addEventListener('hashchange', render);

(async function boot(){
  try {
    if (!getToken()){ rememberHere(); toLanding(); return; }
    try { await bootstrap(); }
    catch (e) { if (!getToken()) return; if (e && e.status === 403) { noAccess(); return; } rememberHere(); toLandingKeepToken(); return; }
    // "Request more" in a store (Production, Engineering spares) opened this console with its items: that department's form, filled in
    const handed = window.oklRequests && oklRequests.take ? oklRequests.take() : null;
    if (handed) { S.dept = handed.department; location.hash = '#/requests';
                  setTimeout(() => toast('Request filled in', handed.department + ': check the quantity and send it for approval.', 'ok', 6000), 300); }
    if (!location.hash) location.hash = canSubmit('requests.items') ? '#/requests' : canSubmit('requests.overtime') ? '#/overtime' : '#/my-approvals';
    render();
  } catch (err) {
    console.error(err);
    const app = document.getElementById('app');
    if (app) app.innerHTML = fatalErrorHtml(err);
  }
})();

/* ============================================================
   Overtime & Requests (072, 15 Nov 2026; renamed 16 Dec 2026): THE one place where procurement requests and overtime are raised,
   for every department (Engineering with its store parts list too). The other consoles no longer carry these forms (user, 16 Dec 2026:
   "Other department modules then do things that are specific to that department"). Who raises for which department: Users >
   Approvers and requesters. The forms are the shared ones in ../requests.js.
   The old public request and overtime forms are closed; this page replaces them.
   ============================================================ */
async function rqLoad(){
  const want = S.dept;
  try { S.rq = await api('/webhook/okl/my-requests' + (want ? '?department=' + encodeURIComponent(want) : '')); }
  catch (e) { S.rq = { error: e.message }; }
  render();
}
const RQ_STAGE = { manager: 'manager', plant_head: 'Plant Manager', hr: 'HR', engineering: 'Engineering Manager', operations: 'Operations Manager' };
function viewRequest(kind){
  if (!window.oklRequests) return { title:'Requests', crumb:'Overtime & Requests', html: `<div class="card"><div class="card-b">${emptyState('alert', 'The forms did not load', 'Reload the page.')}</div></div>` };
  if (!S.rq) { S.rq = 'loading'; rqLoad(); }
  const d = S.rq, ready = d && d !== 'loading' && !d.error;
  if (!ready) return { title: oklRequests.TITLES[kind], crumb:'Overtime & Requests', html: pageHead(oklRequests.TITLES[kind], '')
    + (d && d.error ? `<div class="notice warn">${I.alert}<div>${esc(d.error)}</div></div>` : `<div class="card"><div class="card-b small muted">Loading your department...</div></div>`) };
  const deps = (d.departments || []).filter(x => kind === 'overtime' ? x.overtime : x.item).map(x => x.name);
  if (!deps.length) return { title: oklRequests.TITLES[kind], crumb:'Overtime & Requests', html: pageHead(oklRequests.TITLES[kind], '')
    + `<div class="card"><div class="card-b">${emptyState('lock', kind === 'overtime' ? 'You may not submit overtime' : 'You may not make procurement requests',
        'Procurement requests and overtime are raised by each department\'s requesters and its manager. An admin adds requesters in Users &gt; Approvers and requesters.')}</div></div>` };
  // the data loaded is for one department; the form may need another one (only one allowed: that one)
  let cur = deps.includes(d.department) ? d.department : '';
  if (!cur && deps.length === 1) { S.dept = deps[0]; S.rq = 'loading'; rqLoad(); return { title: oklRequests.TITLES[kind], crumb:'Overtime & Requests', html: pageHead(oklRequests.TITLES[kind], '') + '<div class="card"><div class="card-b small muted">Loading...</div></div>' }; }
  const rows = !cur ? [] : kind === 'overtime'
    ? (d.overtime || []).map(o => ({ date: o.work_date, day_type: o.day_type, name: o.name || o.enroll_id, start: o.start, end: o.end, hours: o.hours, duty: o.duty, submitted_by: o.submitted_by }))
    : (d.requisitions || []).map(b => ({ batch_id: b.batch_id, created_at: b.created_at, requester: b.requester, requirement_date: b.requirement_date, decided: b.status === 'processed',
        status: b.status === 'processed' ? 'Decided' : 'With the ' + (RQ_STAGE[b.stage] || b.stage || 'approver'),
        items: (b.items || []).map(i => ({ material: i.material, detail: i.detail, qty: i.qty, status: i.progress || i.status })) }));
  const pg = oklRequests.page(kind, {
    // 16 Dec 2026: every department raises here; Engineering's form uses its store parts list and its own approval flow
    // (Engineering Manager, Operations Manager, Plant Manager); Production's picks its store materials by code
    api: API_BASE, department: cur, departments: deps, flow: d.flow || (/^engineering$/i.test(cur) ? 'engineering' : 'dept'), requester: (S.me && S.me.name) || d.me || '', icons: I,
    parts: cur ? (d.parts || []) : [], store: cur ? (d.store || []) : [],
    people: cur ? (d.people || []) : [], toast,
    onDept: v => { S.dept = v; S.rq = null; render(); },
    onSent: () => { S.rq = null; render(); },
    recentTitle: kind === 'overtime' ? (cur + ', overtime in the last 31 days') : (cur + ', sent in the last 90 days'),
    lede: kind === 'overtime'
      ? oklRequests.LEDE.overtime
      : /^engineering$/i.test(cur) ? 'Engineering: pick a part from the store list and its details fill in, or type a new item and describe it. It goes to the Engineering Manager, the Operations Manager and the Plant Manager; you get the result by e-mail.'
      : 'It goes to your department\'s approvers; you get the result by e-mail and can follow each line below (ordered, received, closed).',
  }, rows);
  return { title: pg.title, crumb:'Overtime & Requests', keepScroll: true, html: pageHead(pg.title, pg.lede) + pg.html, bind: pg.bind };
}
route('/requests', () => viewRequest('item'));
route('/overtime', () => viewRequest('overtime'));
route('/item', () => viewRequest('item'));
route('/', () => viewRequest('item'));

/* ---- 140: My approvals (../waiting.js; overtime opens in place, ../overtime.js) ---- */
function viewMyApprovals(){
  const pg = oklWaiting.page('requests');
  return { title:'My approvals', crumb:'Mine', keepScroll: true, html: pageHead('My approvals', 'What waits for you: overtime to approve for your department, and overtime of yours that was rejected. The number on the menu is this list.') + pg.html };
}
route('/my-approvals', viewMyApprovals);
// 142: Overtime week moved to HR > Overtime (user, 16 Dec 2026); an old link opens it there
route('/overtime-week', () => { location.replace('../employees/#/overtime/week' + (currentPath().includes('?') ? '?' + currentPath().split('?')[1] : '')); return { title:'Overtime week', crumb:'Overtime & Requests', html:'' }; });

const RQ_HELP = [
  ['box', 'Make a procurement request', [
    'Menu > <b>Make a procurement request</b>. You are the requester (your own name is filled in). You can raise for the departments where you are a <b>requester</b> (or the manager); an admin sets these in Users &gt; Approvers and requesters. If you have more than one, pick the department first.',
    'Pick the date it is needed by, then each item: material, material type, brand and specification (optional), quantity and why it is needed. <b>Add another item</b> for more.',
    '<b>Engineering</b>: type the SKU or the part name and pick it from the store list: its type, specification and brand fill in. A part not in the list: type it and give its brand and specification. It goes to the Engineering Manager, the Operations Manager, then the Plant Manager.',
    '<b>Request more</b> on a material in the Production store, or on a part in the Engineering spares, opens this form with it filled in.',
    '<b>Needed by</b> must be at least 1 month from today. Each department can send at most <b>10 items a week</b> (Monday to Sunday); the form shows how many are left.',
    '<b>Send for approval</b>: your manager, then the plant manager approve; you get the result by e-mail.',
    'What you sent shows below the form, with where each line is: waiting for order, ordered (and when it is expected), partly received, or closed.']],
  ['users', 'Submit overtime', [
    'Who: Only the department\'s <b>requesters</b> and its manager can (Users &gt; Approvers and requesters, kept by the administrator).',
    'Menu > <b>Submit overtime</b>. Pick the day (within the last 31 days); tick public holiday if it was one. Worked through the night? Tick <b>Night shift</b>: pick the day it started, the date of the next morning shows, and an end such as 06:00 counts into the next morning.',
    'Set the start and end time and tick everyone who worked those hours. Other hours or other work? <b>Add another group</b>.',
    'Type the <b>Work done</b> and add <b>at least one picture of the work</b> for every group (up to 3): <b>Take photo</b> opens the camera on a phone, <b>Choose picture</b> takes one from the gallery or the computer.',
    '<b>Submit overtime</b>: your Department Manager is e-mailed at once and approves it; then HR approves it. Only approved overtime counts. Under the form you see where each submission is.',
    'Someone rejected? You see it in <b>My approvals</b> under <b>Returned to you</b>, with the reason. Submit them again if it was a mistake.',
    'Made a mistake (wrong day, times, people or picture)? Under the form, <b>Your submissions, last 7 days</b>: click <b>Correct</b>. It opens in the form the way you sent it: change it, say what was wrong and <b>Save correction</b>. You can do this for 7 days after sending; after that, ask HR. Changed lines go back to the manager to approve.']],
  ['check', 'Approve overtime (Department Managers)', [
    'When someone in your department submits overtime you get an e-mail. Open <b>My approvals</b> (the first menu item, in your console or here in Overtime &amp; Requests): the submission is under <b>To approve</b>.',
    'Click <b>Review</b>: you see each line of work with its pictures (click a picture to see it big) and everyone on it.',
    'Someone did not work? Click <b>Reject</b> beside the name and say why. Then click <b>Approve all</b> (or <b>Approve N, reject N</b>). Rejected people are taken off and the submitter is told.',
    'After you approve, it goes to HR. HR never sees overtime you have not approved.']],
  ['info', 'Signing in', [
    'Sign in on the home page with your work e-mail <b>or your staff number</b>, and your PIN. The first PIN comes from the admin; you then choose your own.',
    'The old request and overtime forms (links without a sign-in) are closed: everything is sent from here, under your own name.']],
  ['info', 'Phone or laptop', [
    'The small <b>Phone view / Laptop view</b> green button at the top right of the screen switches the layout. It starts from your screen and is remembered on this device.']],
  ['edit', 'Suggestions', [
    'The orange <b>Suggestions</b> button at the bottom right of every page lets you tell us what is wrong or missing. Tap it, write a line or two about what is confusing, slow or missing on that page, and send.',
    'It goes to the system team only. It changes nothing in the system.']],
  ['info', 'Install as an app', [
    '<b>Android phone (Chrome):</b> open the console, tap the menu <b>⋮</b> at the top right, then <b>Add to Home screen</b> or <b>Install app</b>. An OKL icon appears with your other apps.',
    '<b>Laptop (Chrome or Edge):</b> click the small install icon at the right end of the address bar, or menu <b>⋮</b> > <b>Cast, save and share</b> > <b>Install page as app</b>.',
    '<b>iPhone (Safari):</b> tap <b>Share</b>, then <b>Add to Home Screen</b>.',
    'The app opens the same console: you still sign in, and everything comes fresh from the server. Engineering staff who use maintenance-call alerts install it from the Engineering page.']],
];
// How to use shows a card only to people who can open its page; `true` = everyone here (workflow/tests/help_cards_test.js)
const RQ_HELP_PAGE = { 'Install as an app': true, 'Make a procurement request': '/requests', 'Submit overtime': '/overtime', 'Approve overtime (Department Managers)': true, 'Signing in': true, 'Phone or laptop': true, 'Suggestions': true };
const RQ_HELP_MINE = () => RQ_HELP.filter(h => { const g = RQ_HELP_PAGE[h[1]]; return g === true || (!!g && canOpen(g)); });
function viewRqHelp(){
  return { title:'How to use', crumb:'Help', html: pageHead('How to use', 'The short version of each task.')
    + `<div class="grid g2">${RQ_HELP_MINE().map(([ic, t, steps]) => `<div class="card"><div class="card-h"><div><h3>${I[ic] || ''} ${esc(t)}</h3></div></div>
        <div class="card-b"><ol class="small" style="margin:0;padding-left:18px;line-height:1.55">${steps.map(x => `<li style="margin-bottom:4px">${x}</li>`).join('')}</ol></div></div>`).join('')}</div>` };
}
route('/help', viewRqHelp);

// the orange number beside a menu item (the same look everywhere)
function waitBadge(n){ return n ? `<span class="nav-count" style="margin-left:auto;min-width:20px;padding:1px 7px;border-radius:10px;background:var(--brand);color:#fff;font-size:11px;font-weight:700;text-align:center">${n > 99 ? '99+' : n}</span>` : ''; }
