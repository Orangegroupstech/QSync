"use strict";

/* ---------------- Icons (trimmed subset, ported from QSync's app.js) ---------------- */
const I = (() => {
  const w = (p, extra) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra||''}>${p}</svg>`;
  return {
    plus: w('<path d="M12 5v14M5 12h14"/>'),
    check: w('<path d="M20 6L9 17l-5-5"/>'),
    checkCircle: w('<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>'),
    x: w('<path d="M18 6L6 18M6 6l12 12"/>'),
    users: w('<path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20"/><circle cx="9" cy="7" r="3.4"/><path d="M22 20v-1.5a4 4 0 0 0-3-3.85"/><path d="M16.5 3.6a4 4 0 0 1 0 7"/>'),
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
    key: w('<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.8 12.2L21 2M17 6l3 3M14 9l3 3"/>'),
    download: w('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>'),
    layers: w('<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>'),
    box: w('<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/>'),
    activity: w('<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>'),
    externalLink: w('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3"/>'),
    clock: w('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 1.9"/>'),
    home: w('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),
    coins: w('<circle cx="9" cy="9" r="6"/><path d="M15.2 9.4A6 6 0 1 1 9.4 15.2"/><path d="M9 6.5v5M7.5 8h3"/>'),
    calendar: w('<rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M3 10h18M8 2.5v4M16 2.5v4"/>'),
    award: w('<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>'),
  };
})();

/* ---------------- Utilities (ported from QSync's app.js) ---------------- */
const $  = (s, r) => (r||document).querySelector(s);
const $$ = (s, r) => Array.from((r||document).querySelectorAll(s));
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function debounce(fn, ms){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a), ms||220); }; }
/* Multi-select dropdown (departments): the popover stays open across the page re-render that follows a change. */
let msOpenId = null;
document.addEventListener('click', ev => {
  if (msOpenId && !ev.target.closest('.ms')) { const p = document.querySelector('#' + msOpenId + ' .ms-pop'); if (p) p.classList.add('hide'); msOpenId = null; }
});
function msRender(id, allLabel, opts, sel, onChange, noun){
  noun = noun || 'departments';
  const box = document.getElementById(id); if (!box) return;
  const label = !sel.length ? allLabel : sel.length === 1 ? ((opts.find(o => o.v === sel[0]) || { l:sel[0] }).l) : sel.length + ' ' + noun;
  box.classList.add('ms');
  box.innerHTML = `<button type="button" class="inp ms-btn" aria-haspopup="true">${esc(label)} <span class="ms-caret">&#9662;</span></button>
    <div class="ms-pop ${msOpenId === id ? '' : 'hide'}">${opts.map(o => `<label class="ms-opt"><input type="checkbox" value="${esc(o.v)}" ${sel.includes(o.v) ? 'checked' : ''}> <span>${esc(o.l)}</span></label>`).join('')}
      <div class="ms-foot"><button type="button" class="btn btn-ghost btn-sm" data-ms-clear>Clear</button></div></div>`;
  const pop = box.querySelector('.ms-pop');
  box.querySelector('.ms-btn').onclick = () => { const open = pop.classList.contains('hide'); pop.classList.toggle('hide', !open); msOpenId = open ? id : null; };
  const change = next => { msOpenId = id; onChange(next); msRender(id, allLabel, opts, next, onChange, noun); };
  box.querySelectorAll('input[type=checkbox]').forEach(c => c.onchange = () => change(Array.from(box.querySelectorAll('input:checked')).map(x => x.value)));
  box.querySelector('[data-ms-clear]').onclick = () => change([]);
}
const deptPick = (sel, d) => !sel.length || sel.includes(d || '__none');
const deptOpts = (list, withNone) => list.map(d => ({ v:d, l:d })).concat(withNone ? [{ v:'__none', l:'No department' }] : []);
function properName(v){
  return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().toLowerCase()
    .replace(/(^|[\s\-.(])([a-z\u00e0-\u00ff])/g, (m, a, b) => a + b.toUpperCase());
}
function initials(name){ return String(name||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase(); }
function avatarColor(seed){
  const palette = ['#ED6B1F','#1F5C3D','#1B5FBF','#8B5CF6','#B3261E','#0E7490','#B45309','#4B5563','#BE185D','#15803D'];
  let h=0; for (const ch of String(seed||'')) h = (h*31 + ch.charCodeAt(0)) >>> 0;
  return palette[h % palette.length];
}
function avatarEl(name, cls){
  return `<div class="avatar ${cls||''}" style="background:${avatarColor(name)}" title="${esc(name)}">${esc(initials(name))}</div>`;
}
function download(filename, text, type){
  const blob = new Blob([text], {type: type||'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 2000);
}

/* ---------------- API layer ----------------
   Session-gated, same pattern as QSync's own app.js: a bearer token from
   /webhook/auth/api/login (landing page), sent as a plain Authorization header (no
   "Bearer " prefix, matching what the backend's session-check expects). */
// sessionStorage throws in some sandboxed/embedded viewing contexts (SecurityError:
// "document is sandboxed and lacks the allow-same-origin flag"). Fall back to an
// in-memory token so the app still works there - it just won't survive a reload.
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
  try { sessionStorage.setItem('okl.notice', 'You do not have access to Human Resource. Ask an admin if you need it.'); } catch(e) { /* ignore */ }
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
const PAGES = [["/my-approvals", "employees"],
  // 128: the Attendance and Leave tabs have their own access lines ("/attendance" and "/leave" stay the pages, for the menu)
  ["/attendance/daily", "employees.attendance.daily"], ["/attendance/people", "employees.attendance.people"], ["/attendance/upload", "employees.attendance.upload"],
  ["/attendance/history", "employees.attendance.upload"], ["/attendance/settings", "employees.attendance.upload"],
  ["/leave/requests", "employees.leave.requests"], ["/leave/balances", "employees.leave.balances"], ["/leave/setup", "employees.leave.setup"], ["/overtime/week", "employees.overtime.week"], ["/requests", "employees.people"], ["/salary", "employees.salary"], ["/training", "employees.training"], ["/overtime", "employees.overtime"], ["/attendance", "employees.attendance"], ["/leave", "employees.leave"], ["/holidays", "employees.holidays"], ["/employees", "employees.people"], ["/dashboard", "employees.people"], ["/", "employees.people"]];   // route prefix -> page, first match wins
function pageOf(path){
  const p = String(path == null ? currentPath() : path).split('?')[0];
  const hit = PAGES.find(([pre]) => pre === '/' ? p === '/' : (p === pre || p.startsWith(pre + '/')));
  return hit ? hit[1] : 'employees';
}
function canOpen(path){ return /^\/(help|my-approvals)(\?|$)/.test(String(path == null ? currentPath() : path)) ? true : !!levelOf(pageOf(path)); }
function canEditHere(){ return levelOf(pageOf()) === 'edit'; }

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
async function exportEmployeesCSV(){
  const token = getToken();
  const res = await fetch(API_BASE + '/webhook/employees/api/export', {
    headers: token ? { Authorization: token } : {},
  });
  if (res.status === 401){ toLanding(); throw new Error('Your session has expired. Please log in again.'); }
  if (!res.ok) throw new Error('Could not export employees right now.');
  const text = await res.text();
  download('okl_employees.csv', text, 'text/csv;charset=utf-8');
}

/* ---------------- State store ---------------- */
let S = null; // { me: {id,name,role,permission}, employees: [...] }

/* ---------------- Toast / modal / confirm (ported from QSync's app.js) ---------------- */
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

/* ---------------- Idle timeout + logout (server-enforced too - session TTL matches QSync's 10 min) ---------------- */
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
    { title:'Mine', items:[ { path:'/my-approvals', label:'My approvals', icon:'check', count: () => oklWaiting.count('employees') } ] },
    { title:'Overview', items:[ { path:'/dashboard', label:'Dashboard', icon:'home' } ] },
    { title:'People', items:[
      { path:'/employees', label:'Employees', icon:'users' },
      { path:'/training', label:'Training & Competencies', icon:'award' },
    ] },
    { title:'Attendance', items:[
      { path:'/overtime/records', label:'Overtime', icon:'layers', count: () => oklWaiting.kindCount('employees', 'Overtime') },
      // 142: the Monday summary readers without HR access see only this (HR people have it as a tab of Overtime)
      { path:'/overtime/week', label:'Overtime week', icon:'layers', hide: () => !!levelOf('employees.overtime') },
      { path:'/attendance', label:'Attendance', icon:'activity' },
    ] },
    { title:'Leave', items:[ { path:'/leave', label:'Leave', icon:'calendar' }, { path:'/holidays', label:'Public holidays', icon:'calendar' } ] },
    // 16 Dec 2026 (user): Submit overtime and Make a procurement request are in Overtime & Requests (the landing page) only
    { title:'Help', items:[ { path:'/help', label:'How to use', icon:'info' } ] },
  ];   // 130 (8 Dec 2026, user): Salary switched OFF for everyone, admins too (SALARY_ON); its code and settings are kept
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
        <div style="font-size:13px;font-weight:700;color:#fff;letter-spacing:.02em">Human Resource</div>
      </div>
      <div class="sidebar-scroll">${navHtml}</div>
      <!-- Home, My profile, Phone/Laptop and Sign out: the bar at the top right (shared.js) -->
    </aside>
    <div class="main">
      <header class="topbar">
        <button class="btn-icon menu-btn" onclick="document.body.classList.add('nav-open')" aria-label="Open menu">${I.menu}</button>
        <a href="#/" class="only-mobile" style="line-height:0" aria-label="Home">
          <span style="display:flex;align-items:center;gap:8px"><img src="../logo.png" alt="Orange Kalbe Limited" style="height:30px;width:auto;display:block">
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
  // "who am I" and the staff list at the same time (startup.js); each data call checks the sign-in itself
  // 142: the Monday summary readers without HR access come in for Overtime week only: no staff list for them
  const data0 = Promise.all([
    api('/webhook/employees/api/list').catch(e => e && e.status === 403 ? { employees: [], denied: e } : Promise.reject(e)),
    api('/webhook/employees/api/departments').catch(() => ({ departments: [] })),
  ]);
  data0.catch(() => { /* reported below, or the sign-in check already moved on */ });
  const st = await oklMe.start(api, getToken());
  const auth = st.auth;
  if (auth.user && auth.user.must_change){ rememberHere(); toLandingKeepToken(); throw new Error('Password change required'); }
  const [data, dep] = await data0;
  if (data.denied && !((auth && auth.access) || {})['employees.overtime.week']) throw data.denied;
  oklMe.follow(st, a => { if (a.user && a.user.must_change){ rememberHere(); toLandingKeepToken(); return; } if (S){ S.me = meFromAuth(a, 'employees'); render(); } });
  S = { me: meFromAuth(auth, 'employees'), employees: (data.employees || []).map(e => Object.assign(e, { name: properName(e.name) })).sort(byEnroll), departments: dep.departments || [] };
  resetIdleTimer();
}
function loadError(err){
  return `<div style="max-width:480px;margin:80px auto;padding:0 16px;text-align:center;font-family:var(--font,system-ui,sans-serif)">
    <h2 style="color:#B3261E">Could not load Human Resource</h2>
    <p style="color:#565E6B;font-size:13.5px">${esc(err.message)}</p>
    <button class="btn btn-primary" onclick="location.reload()">Retry</button>
  </div>`;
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
    if (!location.hash) location.hash = '#/';
    render();
  } catch (err) {
    console.error(err);
    const app = document.getElementById('app');
    if (app) app.innerHTML = fatalErrorHtml(err);
  }
})();

/* ============================================================
   Skills helpers (from the real employee list - nothing is stored separately yet)
   ============================================================ */
// Groups free-text skill names case-insensitively; keeps the most common spelling.
function skillStats(list, field){
  const map = new Map();
  list.forEach(e => (Array.isArray(e[field]) ? e[field] : []).forEach(raw => {
    const name = String(raw||'').trim(); if (!name) return;
    const key = name.toLowerCase();
    if (!map.has(key)) map.set(key, { key, spellings:{}, people:[] });
    const m = map.get(key);
    m.spellings[name] = (m.spellings[name]||0) + 1;
    if (!m.people.includes(e)) m.people.push(e);
  }));
  return Array.from(map.values()).map(m => ({
    key: m.key,
    name: Object.keys(m.spellings).sort((a,b) => m.spellings[b]-m.spellings[a])[0],
    people: m.people,
    staff: m.people.filter(p => p.employment_type === 'staff').length,
    casual: m.people.filter(p => p.employment_type === 'casual').length,
  })).sort((a,b) => b.people.length - a.people.length || a.name.localeCompare(b.name));
}
function hasSkill(e, field, key){
  return (Array.isArray(e[field]) ? e[field] : []).some(v => String(v||'').trim().toLowerCase() === key);
}
const hInfo = (t, l) => window.oklInfo ? window.oklInfo(t, l) : '';   // (i) bubbles (shared.js)
function statCard(label, val, meta, icon, accent, link, info){
  return `<div class="stat acc-${accent} ${link?'link':''}" ${link?`onclick="go('${link}')"`:''}>
    <div class="lbl">${esc(label)}${info ? ' ' + hInfo(info) : ''}</div><div class="val">${val}</div><div class="meta">${meta}</div>
    <div class="ic-wrap">${I[icon]}</div></div>`;
}

/* ============================================================
   Dashboard
   ============================================================ */
const isActiveEmp = e => (e.status || 'active') !== 'inactive';
const activeEmps = () => S.employees.filter(isActiveEmp);

function viewDashboard(){
  const list = activeEmps();
  const former = S.employees.length - list.length;
  const total = list.length;
  const staff = list.filter(e => e.employment_type === 'staff').length;
  const casual = list.filter(e => e.employment_type === 'casual').length;
  const skills = skillStats(list, 'current_competencies');
  const withSkills = list.filter(e => Array.isArray(e.current_competencies) && e.current_competencies.length).length;
  const top = skills.slice(0, 8);
  const pct = n => total ? Math.round(n / total * 100) : 0;
  return {
    title:'Dashboard', crumb:'Overview',
    html: `${pageHead('Dashboard', 'Headcount and skills across the people currently employed.')}
    <div class="grid g4" style="margin-bottom:16px">
      ${statCard('Total headcount', total, former ? former + ' former ' + (former===1?'employee':'employees') + ' not counted' : 'Staff and casual', 'users', 'brand', '', 'Everyone employed now, staff and casual.\nFormer employees are not counted.')}
      ${statCard('Staff', staff, pct(staff) + '% of headcount', 'users', 'ok')}
      ${statCard('Casual', casual, pct(casual) + '% of headcount', 'users', 'info')}
      ${statCard('Skills recorded', skills.length, withSkills + ' ' + (withSkills===1?'person has':'people have') + ' at least one', 'award', 'warn', '', 'The number of different skills and trainings recorded for the people employed now.\nThe line below says how many people have at least one.')}
    </div>
    <div class="card"><div class="card-h"><div><h3>Top skills</h3><div class="sub">Most common current competencies</div></div></div>
      <div class="card-b stack" style="gap:13px">${top.length ? top.map(k => `<div><div class="row between small"><span class="strong">${esc(k.name)}</span><span class="muted">${k.people.length} ${k.people.length===1?'person':'people'}</span></div>
        <div class="bar" style="margin-top:5px"><i style="width:${Math.round(k.people.length / top[0].people.length * 100)}%"></i></div></div>`).join('')
        : emptyState('award', 'No skills recorded yet', 'Add current competencies to an employee, or record a training session, and they will show up here.')}</div></div>`,
  };
}
route('/', () => viewDashboard());
route('/dashboard', () => viewDashboard());

/* ============================================================
   Training & Competencies
   Skills come from the employee records; recording a training session adds its skill
   to everyone who attended. Only people currently employed are listed.
   ============================================================ */
let trainTab = 'sessions';
let matrixDept = [];
let trainings = null; // null = not loaded yet
let expandedTraining = null;
function setTrainTab(t){ trainTab = t; render(); }
function toggleTraining(id){ expandedTraining = (expandedTraining === id) ? null : id; render(); }
const fmtDate = iso => { const t = String(iso||'').slice(0,10); return /^\d{4}-\d{2}-\d{2}$/.test(t) ? new Date(t + 'T12:00:00').toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' }) : '--'; };

function trainSessionsTab(){
  if (trainings === null) return `<div class="card"><div class="card-b small muted">Loading...</div></div>`;
  if (!trainings.length) return `<div class="card"><div class="card-b">${emptyState('award', 'No training sessions recorded yet', 'Add a session, pick who attended, and the skill is added to their record.')}</div></div>`;
  return `<div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Session</th><th>Skill built</th><th>Provider</th><th>Attendees</th></tr></thead><tbody>
    ${trainings.map(t => {
      const open = expandedTraining === t.id, att = t.attendees || [];
      return `<tr class="clickable" onclick="toggleTraining(${Number(t.id)})">
        <td data-label="Date">${esc(fmtDate(t.trained_on))}</td>
        <td data-label="Session"><div class="strong">${esc(t.title)}</div></td>
        <td data-label="Skill built"><span class="chip">${esc(t.skill)}</span></td>
        <td data-label="Provider">${esc(t.provider||'--')}</td>
        <td data-label="Attendees" class="tnum">${att.length}</td></tr>` + (open ? `
      <tr><td colspan="5" style="padding:0;background:var(--surface-2);border-bottom:1px solid var(--line)"><div style="padding:14px 16px">
        <div class="small muted" style="margin-bottom:8px">Attended${t.recorded_by ? ' &middot; recorded by ' + esc(t.recorded_by) : ''}</div>
        ${att.map(a => `<span class="chip" style="margin:2px 4px 2px 0">${esc(a.name)}</span>`).join('') || '--'}</div></td></tr>` : '');
    }).join('')}
  </tbody></table></div></div>`;
}

function trainCatalogueTab(){
  const skills = skillStats(activeEmps(), 'current_competencies');
  if (!skills.length) return `<div class="card"><div class="card-b">${emptyState('award', 'No competencies recorded yet', 'Skills will be listed here once people have them recorded.')}</div></div>`;
  return `<div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Competency</th><th>People</th><th>Staff</th><th>Casual</th></tr></thead><tbody>
    ${skills.map(k => `<tr><td data-label="Competency" class="strong">${esc(k.name)}</td><td data-label="People" class="tnum">${k.people.length}</td>
      <td data-label="Staff" class="tnum">${k.staff}</td><td data-label="Casual" class="tnum">${k.casual}</td></tr>`).join('')}
  </tbody></table></div></div>`;
}

function depts_mx(){ return [...new Set(activeEmps().map(e => e.department).filter(Boolean))].sort(); }
function trainMatrixTab(){
  const pool = activeEmps();
  const depts = [...new Set(pool.map(e => e.department).filter(Boolean))].sort();
  const cols = skillStats(pool, 'current_competencies').slice(0, 14);
  const emps = pool.filter(e => deptPick(matrixDept, e.department))
    .filter(e => cols.some(c => hasSkill(e, 'current_competencies', c.key)));
  const legend = `<div class="small muted">&#10003; = has the skill &middot; click a name to see all their skills and download their card</div>`;
  const filter = depts.length ? `<div class="row filter-bar" style="margin-bottom:14px">
      <div id="mxDept"></div>${legend}</div>`
    : `<div style="margin-bottom:14px">${legend}</div>`;
  if (!emps.length) return filter + `<div class="card"><div class="card-b">${emptyState('award', 'Nothing to show yet', 'People appear here once they have competencies recorded.')}</div></div>`;
  return filter + `<div class="card"><div class="tbl-wrap"><table class="tbl no-stack" style="min-width:${200 + cols.length * 90}px"><thead><tr><th style="min-width:180px">Employee</th>
    ${cols.map(c => `<th style="text-align:center" title="${esc(c.name)}">${esc(c.name)}</th>`).join('')}</tr></thead><tbody>
    ${emps.map(e => `<tr class="clickable" onclick="openPersonSkills('${esc(e.enroll_id)}')"><td><div class="strong">${esc(e.name)}</div><div class="small muted">${esc(e.role||'--')}</div></td>
      ${cols.map(c => `<td style="text-align:center">${hasSkill(e,'current_competencies',c.key) ? '<span class="strong" style="color:var(--ok)">&#10003;</span>' : ''}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div></div>`;
}

function viewTraining(){
  const canEdit = canEditHere();
  const tabs = [['sessions','Training sessions'],['catalogue','Competency catalogue'],['matrix','Skills matrix']].filter(([k]) => oklTabOk('employees.training.' + k));   // 128
  if (!tabs.length) return { title:'Training', crumb:'People', html: pageHead('Training', '') + oklTabDenied('the Training tabs') };
  if (!tabs.some(([k]) => k === trainTab)) trainTab = tabs[0][0];
  const tabBar = `<div class="tabs">${tabs.map(([k,l]) => `<div class="tab ${trainTab===k?'on':''}" onclick="setTrainTab('${k}')">${esc(l)}</div>`).join('')}</div>`;
  const body = trainTab==='sessions' ? trainSessionsTab() : trainTab==='catalogue' ? trainCatalogueTab() : trainMatrixTab();
  const actions = (trainTab === 'sessions' && canEdit) ? `<button class="btn btn-primary" onclick="openAddTraining()">${I.plus} Add training session</button>` : '';
  return {
    title:'Training & Competencies', crumb:'People',
    html: pageHead('Training & competencies', 'Who has which skills. Recording a training adds its skill to everyone who attended.', actions) + tabBar + body,
    bind(){
      msRender('mxDept', 'All departments', deptOpts(depts_mx()), matrixDept, v => { matrixDept = v; render(); });
      if (trainTab === 'sessions' && trainings === null) {
        api('/webhook/employees/api/trainings').then(r => r.trainings || []).catch(() => [])
          .then(list => { trainings = list; if (currentPath().split('?')[0] === '/training' && trainTab === 'sessions') render(); });
      }
    },
  };
}
route('/training', () => viewTraining());

/* ---- Add a training session ---- */
function openAddTraining(){
  const st = { q:'', type:'', dept:[], checked:new Set() };
  const pool = activeEmps();
  const depts = [...new Set(pool.map(e => e.department).filter(Boolean))].sort();
  const skillOpts = skillStats(S.employees, 'current_competencies').map(k => `<option value="${esc(k.name)}"></option>`).join('');
  const shown = () => { const q = st.q.trim().toLowerCase();
    return pool.filter(e => (!st.type || e.employment_type === st.type) && deptPick(st.dept, e.department)
      && (!q || e.name.toLowerCase().includes(q) || String(e.enroll_id).toLowerCase().includes(q))); };
  openModal({
    title:'Add training session', size:'wide', sub:'Everyone ticked gets the skill added to their record.',
    body:`<form id="addTrainingForm" novalidate onsubmit="return false">
      <div class="grid g2">
        <div class="field"><label for="trTitle">Training title<span class="req">*</span></label><input class="inp" id="trTitle" maxlength="150" placeholder="e.g. Granulation refresher">
          <div class="err-msg hide" data-err="trTitle"></div></div>
        <div class="field"><label for="trSkill">Skill it builds<span class="req">*</span></label><input class="inp" id="trSkill" maxlength="100" list="trSkillList" placeholder="e.g. Granulation">
          <datalist id="trSkillList">${skillOpts}</datalist><div class="err-msg hide" data-err="trSkill"></div></div>
      </div>
      <div class="grid g2">
        <div class="field"><label for="trDate">Date<span class="req">*</span></label><input class="inp" type="date" id="trDate" max="${todayStr()}" value="${todayStr()}">
          <div class="err-msg hide" data-err="trDate"></div></div>
        <div class="field"><label for="trProvider">Provider / trainer</label><input class="inp" id="trProvider" maxlength="100"></div>
      </div>
      <div class="field"><label>Who attended<span class="req">*</span></label>
        <div class="row filter-bar" style="margin-bottom:8px">
          <div class="search filter-search"><span class="ic">${I.search}</span><input class="inp" id="trQ" placeholder="Search name or enroll ID"></div>
          <select class="inp filter-sel-status" id="trType"><option value="">Staff and casual</option><option value="staff">Staff</option><option value="casual">Casual</option></select>
          ${depts.length ? `<div id="trDept"></div>` : ''}
        </div>
        <div class="row" style="gap:8px;margin-bottom:8px"><button class="btn btn-ghost btn-sm" type="button" id="trAll">Tick all shown</button>
          <button class="btn btn-ghost btn-sm" type="button" id="trNone">Clear</button><div class="small muted" id="trCount"></div></div>
        <div class="tbl-wrap" style="max-height:260px;overflow:auto"><table class="tbl no-stack"><tbody id="trList"></tbody></table></div>
        <div class="err-msg hide" data-err="trPeople"></div>
      </div></form>`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Save session</button>`,
    onMount:(w, close) => {
      const paint = () => {
        const rows = shown();
        $('#trList', w).innerHTML = rows.length ? rows.map(e => `<tr><td style="width:40px"><input type="checkbox" data-id="${esc(e.enroll_id)}" ${st.checked.has(e.enroll_id)?'checked':''}></td>
          <td><div class="strong">${esc(e.name)}</div><div class="tiny muted mono">${esc(e.enroll_id)}</div></td>
          <td><span class="badge ${e.employment_type==='staff'?'b-brand':'b-slate'}">${esc(e.employment_type)}</span></td>
          <td class="small muted">${esc(e.role||'')}</td></tr>`).join('') : `<tr><td class="muted" style="padding:14px">No one matches.</td></tr>`;
        $$('input[data-id]', w).forEach(c => c.onchange = () => { c.checked ? st.checked.add(c.dataset.id) : st.checked.delete(c.dataset.id); $('#trCount', w).textContent = st.checked.size + ' ticked'; });
        $('#trCount', w).textContent = st.checked.size + ' ticked';
      };
      $('#trQ', w).oninput = e => { st.q = e.target.value; paint(); };
      $('#trType', w).onchange = e => { st.type = e.target.value; paint(); };
      msRender('trDept', 'All departments', deptOpts(depts), st.dept, v => { st.dept = v; paint(); });
      $('#trAll', w).onclick = () => { shown().forEach(e => st.checked.add(e.enroll_id)); paint(); };
      $('#trNone', w).onclick = () => { st.checked = new Set(); paint(); };
      paint();
      $('[data-save]', w).onclick = async () => {
        const f = $('#addTrainingForm', w); clearErrors(f);
        const title = $('#trTitle', w).value.trim(), skill = $('#trSkill', w).value.trim(), date = $('#trDate', w).value, provider = $('#trProvider', w).value.trim();
        if (!title) return setErr('trTitle', 'Enter a title.', f);
        if (!skill) return setErr('trSkill', 'Enter the skill this training builds.', f);
        if (!date || date > todayStr()) return setErr('trDate', 'Pick today or an earlier date.', f);
        if (!st.checked.size) return setErr('trPeople', 'Tick at least one person.', f);
        const btn = $('[data-save]', w); btn.disabled = true;
        try {
          await api('/webhook/employees/api/trainings', { method:'POST', body:{ title, skill, trained_on: date, provider, enroll_ids: [...st.checked] } });
          const key = skill.toLowerCase();
          S.employees.forEach(e => {
            if (!st.checked.has(e.enroll_id)) return;
            const have = Array.isArray(e.current_competencies) ? e.current_competencies : [];
            if (!have.some(v => String(v||'').trim().toLowerCase() === key)) e.current_competencies = have.concat(skill);
          });
          trainings = null; expandedTraining = null; close(); render();
          toast('Training recorded', st.checked.size + ' ' + (st.checked.size === 1 ? 'person' : 'people') + ' now have ' + skill + '.', 'ok');
        } catch (err) { setErr('trPeople', err.message, f); btn.disabled = false; }
      };
    },
  });
}

/* ---- A person's skills, and their downloadable card ---- */
function openPersonSkills(enrollId){
  const e = S.employees.find(x => x.enroll_id === enrollId); if (!e) return;
  const skills = Array.isArray(e.current_competencies) ? e.current_competencies : [];
  openModal({
    title: e.name, size:'narrow', sub: [e.enroll_id, e.role, e.employment_type].filter(Boolean).join(' · '),
    body: `<div class="small muted" style="margin-bottom:8px">Skills and competencies (${skills.length})</div>
      <div>${skills.length ? skills.map(v => `<span class="chip" style="margin:2px 4px 2px 0">${esc(v)}</span>`).join('') : '<span class="muted small">No skills recorded yet.</span>'}</div>`,
    footer: `<button class="btn btn-ghost" data-close>Close</button><button class="btn btn-primary" data-card ${skills.length ? '' : 'disabled title="No skills recorded yet"'}>${I.download} Download certificate</button>`,
    onMount:(w) => { $('[data-card]', w).onclick = async (ev) => {
      const b = ev.currentTarget; b.disabled = true;
      try { await downloadSkillCard(e); } catch (err) { toast('Could not make the card', err.message, 'err'); }
      finally { b.disabled = false; }
    }; },
  });
}

function loadLogo(){
  return new Promise(resolve => { const img = new Image(); img.onload = () => resolve(img); img.onerror = () => resolve(null); img.src = '../logo.png'; });
}
// Draws the certificate on a canvas and saves it as a PNG: logo, then
// "This is to certify that <name> has completed training(s) on <courses> administered by
// Orange Kalbe Limited". Nothing else (no date, ID, role).
async function downloadSkillCard(e){
  const logo = await loadLogo();
  const courses = (Array.isArray(e.current_competencies) ? e.current_competencies : []).map(v => String(v||'').trim()).filter(Boolean);
  const list = courses.length > 1 ? courses.slice(0, -1).join(', ') + ' and ' + courses[courses.length - 1] : (courses[0] || '');
  const W = 900, PAD = 70, SC = 2, FONT = '"Inter","Segoe UI",system-ui,Arial,sans-serif', MAXW = W - 2 * PAD;
  const probe = document.createElement('canvas').getContext('2d');
  const wrap = (text, font) => { probe.font = font; const out = []; let line = '';
    text.split(/\s+/).forEach(w => { const t = line ? line + ' ' + w : w; if (line && probe.measureText(t).width > MAXW) { out.push(line); line = w; } else line = t; });
    if (line) out.push(line); return out; };
  const F_PLAIN = '500 24px ' + FONT, F_NAME = '700 44px ' + FONT, F_LIST = '700 28px ' + FONT;
  const nameLines = wrap(e.name, F_NAME), listLines = wrap(list, F_LIST);
  const logoH = logo ? 100 : 0, logoW = logo ? Math.round(logo.width * logoH / logo.height) : 0;
  let y = 48 + logoH + (logo ? 56 : 20);
  const yThis = y; y += 52;
  const yName = y; y += nameLines.length * 54 + 6;
  const yHas = y; y += 50;
  const yList = y; y += listLines.length * 40 + 14;
  const yBy = y; const H = yBy + 70;
  const c = document.createElement('canvas'); c.width = W * SC; c.height = H * SC;
  const ctx = c.getContext('2d'); ctx.scale(SC, SC);
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ED6B1F'; ctx.fillRect(0, 0, W, 14);
  ctx.strokeStyle = '#BFCAC2'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, W - 2, H - 2);
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  if (logo) ctx.drawImage(logo, (W - logoW) / 2, 48, logoW, logoH);
  ctx.fillStyle = '#565E6B'; ctx.font = F_PLAIN; ctx.fillText('This is to certify that', W / 2, yThis);
  ctx.fillStyle = '#16191D'; ctx.font = F_NAME; nameLines.forEach((l, i) => ctx.fillText(l, W / 2, yName + i * 54));
  ctx.fillStyle = '#565E6B'; ctx.font = F_PLAIN; ctx.fillText(courses.length > 1 ? 'has completed trainings on' : 'has completed training on', W / 2, yHas);
  ctx.fillStyle = '#B4510F'; ctx.font = F_LIST; listLines.forEach((l, i) => ctx.fillText(l, W / 2, yList + i * 40));
  ctx.fillStyle = '#565E6B'; ctx.font = F_PLAIN; ctx.fillText('administered by Orange Kalbe Limited', W / 2, yBy);
  const blob = await new Promise(res => c.toBlob(res, 'image/png'));
  if (!blob) throw new Error('Your browser could not create the image.');
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'OKL_certificate_' + String(e.enroll_id).replace(/[^\w-]/g, '') + '.png';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}


/* ============================================================
   Employees
   ============================================================ */
let employeeQuery = '';
let employeeTypeFilter = '';
let employeeStatusFilter = 'active';
let employeeDeptFilter = [];
let employeeGenderFilter = '';
let employeeSearchActive = false;

function matchesEmployeeQuery(e, q){
  if (!q) return true;
  const haystack = [e.enroll_id, e.name, e.role, e.department, e.workstation].map(v => String(v||'').toLowerCase()).join(' ');
  return haystack.includes(q);
}

// Which row (if any) is expanded in place, and whether it's showing the
// read-only card or the edit form. Resets to view mode whenever a
// *different* row is opened, but survives re-renders of the same one (e.g.
// after a failed save) so the form doesn't collapse under the user.
let expandedEnrollId = null;
let expandedMode = 'view';

function showEmployeeRow(enrollId){      // keep the opened row on screen without jumping to the top
  const r = document.querySelector('tr[data-eid="' + String(enrollId).replace(/"/g, '') + '"]');
  if (r) r.scrollIntoView({ block:'nearest' });
}
function toggleEmployeeRow(enrollId){
  expandedEnrollId = (expandedEnrollId === enrollId) ? null : enrollId;
  expandedMode = 'view';
  render(); if (expandedEnrollId) showEmployeeRow(enrollId);
}
function startEditingEmployee(enrollId){
  expandedEnrollId = enrollId;
  expandedMode = 'edit';
  render(); showEmployeeRow(enrollId);
}
function cancelEditingEmployee(enrollId){
  expandedMode = 'view';
  render(); showEmployeeRow(enrollId);
}

function renderEmployeeExpanded(e, canEdit){
  const editing = canEdit && expandedMode === 'edit';
  const readonlyRow = (label, value) => `<div class="kv-item"><div class="k">${esc(label)}</div><div class="v">${esc(value||'--')}</div></div>`;
  const tagRow = (label, values) => `<div class="kv-item"><div class="k">${esc(label)}</div><div class="v">${
    (values&&values.length) ? values.map(v=>`<span class="chip" style="margin:2px 4px 2px 0">${esc(v)}</span>`).join('') : '--'
  }</div></div>`;

  if (editing) {
    return `
      <form id="editEmployeeForm" novalidate>${employeeFormFields(e, 'ee')}
        <div class="row end" style="margin-top:6px">
          <button class="btn btn-ghost" type="button" onclick="cancelEditingEmployee('${esc(e.enroll_id)}')">Cancel</button>
          <button class="btn btn-primary" type="submit">${I.check} Save changes</button>
        </div>
      </form>`;
  }

  return `
    <div class="row between" style="margin-bottom:12px">
      <div class="small muted">Full details</div>
      ${canEdit ? `<button class="btn btn-primary btn-sm" onclick="startEditingEmployee('${esc(e.enroll_id)}')">${I.edit} Edit</button>` : ''}
    </div>
    ${!canEdit ? `<div class="notice info">${I.info}<div>You have viewer access - editing employee records requires an editor account.</div></div>` : ''}
    <div class="kv-grid">
      ${readonlyRow('Enroll ID', e.enroll_id)}
      ${readonlyRow('Gender', e.gender)}
      ${readonlyRow('Employment type', e.employment_type)}
      ${readonlyRow('Role', e.role)}
      ${readonlyRow('Department', e.department)}
      ${readonlyRow('Phone number', e.phone_number)}
      ${readonlyRow('Work email', e.work_email)}
      ${readonlyRow('Workstation', e.workstation)}
      ${readonlyRow('Status', (e.status||'active')==='inactive' ? 'Inactive (left)' : 'Active')}
      ${readonlyRow('Join date', fmtDate(e.join_date)==='--' ? '' : fmtDate(e.join_date))}
      ${readonlyRow('Left date', fmtDate(e.left_date)==='--' ? '' : fmtDate(e.left_date))}
      ${tagRow('Current competencies', e.current_competencies)}
      ${tagRow('Skill gaps', e.skill_gaps)}
    </div>`;
}

let selectedEmployees = new Set();
function paintBulkBar(){
  const b = $('#bulkBar'); if (!b) return;
  const n = selectedEmployees.size;
  if (!n) { b.innerHTML = ''; return; }
  const opts = `<option value="">No department</option>` + (S.departments || []).map(d => `<option value="${esc(d)}">${esc(d)}</option>`).join('');
  b.innerHTML = `<div class="card" style="margin-bottom:14px"><div class="card-b row between" style="gap:12px;flex-wrap:wrap">
      <div class="strong">${n} selected</div>
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <select class="inp" id="bulkDept" style="width:auto;min-width:210px"><option value="__pick" disabled selected>Set department to...</option>${opts}</select>
        <button class="btn btn-primary btn-sm" id="bulkApply">Apply</button>
        <button class="btn btn-ghost btn-sm" id="bulkClear">Clear selection</button>
      </div></div></div>`;
  $('#bulkClear').onclick = () => { selectedEmployees = new Set(); $$('[data-sel]').forEach(c => { c.checked = false; }); const a = $('#empSelAll'); if (a) a.checked = false; paintBulkBar(); };
  $('#bulkApply').onclick = applyBulkDepartment;
}
async function applyBulkDepartment(){
  const sel = $('#bulkDept');
  if (!sel || sel.value === '__pick') return toast('Pick a department', 'Choose one from the list first.', 'err');
  const department = sel.value, ids = [...selectedEmployees];
  const label = department || 'no department';
  const ok = await confirmDialog('Set department', `Set <strong>${esc(label)}</strong> for ${ids.length} ${ids.length === 1 ? 'person' : 'people'}?`, 'Apply');
  if (!ok) return;
  try {
    await api('/webhook/employees/api/bulk-department', { method:'POST', body:{ enroll_ids: ids, department } });
    S.employees.forEach(e => { if (selectedEmployees.has(e.enroll_id)) e.department = department || null; });
    selectedEmployees = new Set(); render();
    toast('Department updated', ids.length + ' ' + (ids.length === 1 ? 'person is' : 'people are') + ' now in ' + label + '.', 'ok');
  } catch (err) { toast('Could not update', err.message, 'err'); }
}

function viewEmployees(){
  const q = employeeQuery.trim().toLowerCase();
  const rows = S.employees.filter(e =>
    (!employeeTypeFilter || e.employment_type === employeeTypeFilter) &&
    (employeeStatusFilter === 'all' || (e.status || 'active') === employeeStatusFilter) &&
    deptPick(employeeDeptFilter, e.department) &&
    (!employeeGenderFilter || (e.gender || '') === employeeGenderFilter) && matchesEmployeeQuery(e, q));
  const depts = [...new Set([...(S.departments || []), ...S.employees.map(e => e.department).filter(Boolean)])].sort();
  const filtering = !!(q || employeeTypeFilter || employeeDeptFilter.length || employeeGenderFilter || employeeStatusFilter !== 'active');
  const canEdit = canEditHere();
  const cols = canEdit ? 9 : 8;

  return {
    title:'Employees', crumb:'People',
    html: `
    ${pageHead('Employees', 'Every casual and staff member currently on record.',
      `<button class="btn btn-ghost" onclick="handleExportClick(this)">${I.download} Export CSV</button>` +
      (canEdit ? `<button class="btn btn-primary" onclick="openAddEmployee()">${I.plus} Add employee</button>` : ''))}
    <div class="row filter-bar compact" style="margin-bottom:12px">
      <div class="search filter-search">
        <span class="ic">${I.search}</span>
        <input class="inp" id="empSearch" placeholder="Search name, ID, role, workstation..." value="${esc(employeeQuery)}">
      </div>
      <div id="empDeptFilter"></div>
      <select class="inp" id="empTypeFilter" aria-label="Employment type">
        <option value="">Staff and casual</option>
        <option value="staff" ${employeeTypeFilter==='staff'?'selected':''}>Staff</option>
        <option value="casual" ${employeeTypeFilter==='casual'?'selected':''}>Casual</option>
      </select>
      <select class="inp" id="empGenderFilter" aria-label="Gender">
        <option value="">Any gender</option>
        <option value="Male" ${employeeGenderFilter==='Male'?'selected':''}>Male</option>
        <option value="Female" ${employeeGenderFilter==='Female'?'selected':''}>Female</option>
      </select>
      <select class="inp" id="empStatusFilter" aria-label="Status">
        <option value="active" ${employeeStatusFilter==='active'?'selected':''}>Active</option>
        <option value="inactive" ${employeeStatusFilter==='inactive'?'selected':''}>Inactive (left)</option>
        <option value="all" ${employeeStatusFilter==='all'?'selected':''}>All</option>
      </select>
      ${filtering ? `<button class="btn btn-ghost btn-sm" id="empClear">Clear</button>` : ''}
      <div class="spacer"></div>
      <div class="small muted">${rows.length} ${rows.length === 1 ? 'person' : 'people'}</div>
    </div>
    <div id="bulkBar"></div>
    <div class="card">
      <div class="tbl-wrap"><table class="tbl">
        <thead><tr>${canEdit ? '<th style="width:36px"><input type="checkbox" id="empSelAll" aria-label="Select all shown"></th>' : ''}<th>Enroll ID</th><th>Name</th><th>Gender</th><th>Type</th><th>Role</th><th>Department</th><th>Workstation</th><th>Status</th></tr></thead>
        <tbody>${rows.length ? rows.map(e => {
          const isExpanded = e.enroll_id === expandedEnrollId;
          const row = `
          <tr class="clickable" data-eid="${esc(e.enroll_id)}" onclick="toggleEmployeeRow('${esc(e.enroll_id)}')">
            ${canEdit ? `<td onclick="event.stopPropagation()"><input type="checkbox" data-sel="${esc(e.enroll_id)}" ${selectedEmployees.has(e.enroll_id)?'checked':''} aria-label="Select ${esc(e.name)}"></td>` : ''}
            <td class="mono" data-label="Enroll ID">${esc(e.enroll_id)}</td>
            <td data-label="Name"><div class="person">${avatarEl(e.name)}<div class="person-txt"><span class="strong" title="${esc(e.name)}">${esc(e.name)}</span></div></div></td>
            <td data-label="Gender">${esc(e.gender||'--')}</td>
            <td data-label="Type"><span class="badge ${e.employment_type==='staff'?'b-brand':'b-slate'}">${esc(e.employment_type)}</span></td>
            <td data-label="Role">${esc(e.role||'--')}</td>
            <td data-label="Department">${esc(e.department||'--')}</td>
            <td data-label="Workstation">${esc(e.workstation||'--')}</td>
            <td data-label="Status"><span class="badge ${(e.status||'active')==='inactive'?'b-slate':'b-ok'}">${(e.status||'active')==='inactive'?'Inactive':'Active'}</span></td>
          </tr>`;
          const expansion = isExpanded ? `
          <tr><td colspan="${cols}" style="padding:0;background:var(--surface-2);border-bottom:1px solid var(--line)">
            <div style="padding:16px">${renderEmployeeExpanded(e, canEdit)}</div>
          </td></tr>` : '';
          return row + expansion;
        }).join('') : `<tr><td colspan="${cols}">${emptyState('users','No employees match', 'Try a different search or filter.')}</td></tr>`}
        </tbody>
      </table></div>
    </div>`,
    bind(){
      $('#empSearch').oninput = debounce((e) => { employeeQuery = e.target.value; employeeSearchActive = true; render(); }, 200);
      if (employeeSearchActive) { employeeSearchActive = false; $('#empSearch').focus({ preventScroll:true }); $('#empSearch').setSelectionRange(employeeQuery.length, employeeQuery.length); }
      $('#empTypeFilter').onchange = (e) => { employeeTypeFilter = e.target.value; render(); };
      $('#empStatusFilter').onchange = (e) => { employeeStatusFilter = e.target.value; render(); };
      msRender('empDeptFilter', 'All departments', deptOpts(depts, true), employeeDeptFilter, v => { employeeDeptFilter = v; render(); });
      $('#empGenderFilter').onchange = (e) => { employeeGenderFilter = e.target.value; render(); };
      const clr = $('#empClear'); if (clr) clr.onclick = () => { employeeQuery = ''; employeeTypeFilter = ''; employeeDeptFilter = []; employeeGenderFilter = ''; employeeStatusFilter = 'active'; render(); };

      if (canEdit) {
        const visible = rows.map(e => e.enroll_id);
        selectedEmployees = new Set([...selectedEmployees].filter(id => visible.includes(id)));
        const all = $('#empSelAll');
        const syncAll = () => { if (all) all.checked = visible.length > 0 && visible.every(id => selectedEmployees.has(id)); };
        $$('[data-sel]').forEach(c => { c.onchange = () => { c.checked ? selectedEmployees.add(c.dataset.sel) : selectedEmployees.delete(c.dataset.sel); syncAll(); paintBulkBar(); }; });
        if (all) all.onchange = () => {
          visible.forEach(id => all.checked ? selectedEmployees.add(id) : selectedEmployees.delete(id));
          $$('[data-sel]').forEach(c => { c.checked = all.checked; });
          paintBulkBar();
        };
        syncAll(); paintBulkBar();
      }

      const editForm = $('#editEmployeeForm');
      if (editForm) {
        editForm.onsubmit = async (ev) => {
          ev.preventDefault();
          clearErrors(editForm);
          const payload = readEmployeeForm('ee', editForm);
          payload.name = properName(payload.name);
          if (!payload.name) return setErr('eeName', 'Enter a name.', editForm);
          const btn = editForm.querySelector('button[type=submit]');
          btn.disabled = true;
          try {
            await api('/webhook/employees/api/update', { method:'POST', body: payload });
            const emp = S.employees.find(x => x.enroll_id === payload.enroll_id);
            Object.assign(emp, payload);
            if (emp.status === 'active') emp.left_date = null;
            else if (!emp.left_date) emp.left_date = todayStr();
            expandedMode = 'view';
            render(); toast('Changes saved', esc(payload.name) + ' has been updated.', 'ok');
          } catch (err) { setErr('eeName', err.message, editForm); }
          finally { btn.disabled = false; }
        };
      }
    },
  };
}
route('/employees', () => viewEmployees());


/* ============================================================
   Attendance: overtime
   Entries are made on the hosted department form (the same page supervisors use); this console
   opens it and is where editors review, correct and void what was submitted.
   ============================================================ */
const todayStr = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
const fmtHours = n => String(Math.round(Number(n || 0) * 100) / 100);
const hhmm = t => t ? String(t).slice(0, 5) : '';

/* ---- Submit overtime and Make a procurement request moved to Overtime & Requests (../requests/) on 16 Dec 2026 (user): the one
   place they are raised, by each department's requesters. HR keeps approving (Overtime > Waiting for HR). An old link here opens it. ---- */
function toRequests(kind){
  location.replace('../requests/#/' + (kind === 'overtime' ? 'overtime' : 'requests'));
  return { title:'Overtime & Requests', crumb:'Requests', html:`<div class="card"><div class="card-b small muted">Opening Overtime &amp; Requests...</div></div>` };
}
route('/requests', () => toRequests('item'));
route('/overtime/submit', () => toRequests('overtime'));

/* ---- Overtime: the log ---- */
/* Shared page pattern for the HR pages (Overtime, Attendance): header with Export CSV, tabs, one filter strip. */
// 128: a tab shows only when its own access line (or its page) lets the person open it
const HR_TAB_SCOPE = { '/attendance': 'employees.attendance.overview', '/attendance/daily': 'employees.attendance.daily', '/attendance/people': 'employees.attendance.people',
  '/attendance/upload': 'employees.attendance.upload', '/leave': 'employees.leave.overview', '/leave/requests': 'employees.leave.requests',
  '/leave/balances': 'employees.leave.balances', '/leave/setup': 'employees.leave.setup',
  // 142: Overtime week opens for the Monday summary readers; the other Overtime tabs need the Overtime page
  '/overtime/week': 'employees.overtime.week', '/overtime/waiting': 'employees.overtime', '/overtime/records': 'employees.overtime',
  '/overtime/records/daily': 'employees.overtime', '/overtime/records/people': 'employees.overtime', '/overtime/records/entries': 'employees.overtime' };
function hrTabOk(path){ return oklTabOk(HR_TAB_SCOPE[path]); }
// the tab the route asked for, or the first one the person may open (null: none)
function hrTabPath(path, all){ return hrTabOk(path) ? path : (all.find(hrTabOk) || null); }
function hrTabs(tabs, active){
  tabs = tabs.filter(([, , p]) => hrTabOk(p));
  return `<div class="tabs">${tabs.map(([k, l, p]) => `<a class="tab ${active === k ? 'on' : ''}" href="#${p}" style="text-decoration:none">${l}</a>`).join('')}</div>`;
}
function hrFilterBar(s, p, extras, opt){      // p = element id prefix; s needs preset/from/to/type/q (department is a multi-select in #pDept)
  return `<div class="row filter-bar" style="margin-bottom:14px">${periodFields(s, p, opt && opt.periods)}
    <div class="field" style="margin:0"><label>Department</label><div id="${p}Dept"></div></div>
    ${opt && opt.noType ? '' : `<div class="field" style="margin:0"><label for="${p}Type">Type</label><select class="inp" id="${p}Type"><option value="">Staff and casual</option><option value="staff" ${s.type === 'staff' ? 'selected' : ''}>Staff</option><option value="casual" ${s.type === 'casual' ? 'selected' : ''}>Casual</option></select></div>`}
    <div class="field" style="margin:0"><label for="${p}Q">Person</label><input class="inp" id="${p}Q" placeholder="Search name or ID" value="${esc(s.q)}"></div>${extras || ''}</div>`;
}
function bindHrFilters(s, p, onRange, onChange){
  bindPeriodFields(s, p, onRange);
  if ($('#' + p + 'Type')) $('#' + p + 'Type').onchange = e => { s.type = e.target.value; onChange(); };
  $('#' + p + 'Q').oninput = debounce(e => { s.q = e.target.value; onChange(); }, 150);
}
/* ---- Excel reports (Attendance and Overtime, By person): everyone, for a period chosen in a small dialog ---- */
const reportPeriods = () => [['cycle', 'This payroll cycle'], ['lastcycle', 'Previous payroll cycle']].concat(PERIODS);     // a function: PERIODS is defined further down
const REPORT_MAX_DAYS = 366;
const dayName = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday:'short', timeZone:'UTC' });
const hoursNum = n => Math.round(Number(n || 0) * 100) / 100;
/* sheets = [{ name, head:[...], rows:[[...]], widths:[...] }] -> one .xlsx download */
async function writeWorkbook(fileName, sheets){
  const XLSX = await loadSheetJS(), wb = XLSX.utils.book_new();
  sheets.forEach(sh => {
    const ws = XLSX.utils.aoa_to_sheet([sh.head].concat(sh.rows));
    ws['!cols'] = (sh.widths || sh.head.map(h => Math.max(10, String(h).length + 2))).map(w => ({ wch: w }));
    if (sh.rows.length) ws['!autofilter'] = { ref: XLSX.utils.encode_range({ s:{ r:0, c:0 }, e:{ r:sh.rows.length, c:sh.head.length - 1 } }) };
    XLSX.utils.book_append_sheet(wb, ws, sh.name);
  });
  XLSX.writeFile(wb, fileName);
}
/* o = { title, intro, start:{preset,from,to,type}, empty, build: async (from, to, type) => ({ fileName, sheets }) | null } */
function openReportDialog(o){
  const r = { preset: o.start.preset, from: o.start.from, to: o.start.to, type: o.start.type || '' };
  openModal({
    title: o.title, size:'narrow',
    body: `<p class="small muted" style="margin:0 0 14px">${esc(o.intro)}</p>
      <div class="field"><label for="rpPreset">Period</label><select class="inp" id="rpPreset">${reportPeriods().map(([k, l]) => `<option value="${k}" ${r.preset === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="grid g2"><div class="field"><label for="rpFrom">From</label><input class="inp" type="date" id="rpFrom" value="${esc(r.from)}"></div>
        <div class="field"><label for="rpTo">To</label><input class="inp" type="date" id="rpTo" value="${esc(r.to)}"></div></div>
      <div class="field"><label for="rpType">Staff or casual</label><select class="inp" id="rpType"><option value="">Staff and casual</option><option value="staff" ${r.type === 'staff' ? 'selected' : ''}>Staff only</option><option value="casual" ${r.type === 'casual' ? 'selected' : ''}>Casual only</option></select></div>
      <div class="err-msg hide" data-err="rpTo"></div>
      <div class="hint">${I.info}<span>Everyone in the group you pick is included. ${esc(o.sheets || 'You get one Excel file with a Summary sheet and a Daily detail sheet.')}</span></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="rpGo">${I.download} Download</button>`,
    onMount:(w, close) => {
      $('#rpPreset', w).onchange = e => { r.preset = e.target.value; const x = presetRange(r.preset); if (x) { r.from = x[0]; r.to = x[1]; $('#rpFrom', w).value = r.from; $('#rpTo', w).value = r.to; } };
      $('#rpType', w).onchange = e => { r.type = e.target.value; };
      $('#rpFrom', w).onchange = e => { r.from = e.target.value; r.preset = 'custom'; $('#rpPreset', w).value = 'custom'; };
      $('#rpTo', w).onchange = e => { r.to = e.target.value; r.preset = 'custom'; $('#rpPreset', w).value = 'custom'; };
      $('#rpGo', w).onclick = async ev => {
        clearErrors(w);
        if (!r.from || !r.to || r.from > r.to) return setErr('rpTo', 'Pick a period where From is on or before To.', w);
        if ((new Date(r.to) - new Date(r.from)) / 864e5 + 1 > REPORT_MAX_DAYS) return setErr('rpTo', 'Pick a period of at most one year.', w);
        const btn = ev.currentTarget; btn.disabled = true;
        try {
          const out = await o.build(r.from, r.to, r.type);
          if (!out) { setErr('rpTo', o.empty || 'Nothing to report for this period.', w); btn.disabled = false; return; }
          await writeWorkbook(out.fileName, out.sheets); close(); toast('Report downloaded', out.fileName, 'ok');
        } catch (err) { setErr('rpTo', err.message, w); btn.disabled = false; }
      };
    },
  });
}
const typeLabel = t => t === 'casual' ? 'Casual' : 'Staff';
const idCmp = (a, b) => String(a == null ? '' : a).localeCompare(String(b == null ? '' : b), undefined, { numeric:true });   // people are listed by Enroll ID everywhere
const byEnroll = (a, b) => idCmp(a.enroll_id, b.enroll_id);
function empTypeMap(){ return new Map(S.employees.map(e => [e.enroll_id, e.employment_type])); }

/* Day type of an overtime entry: weekday / weekend / public holiday. The server decides it; rows from an older
   workflow (no day_type yet) fall back to Saturday/Sunday = weekend. */
const DAY_TYPES = [['weekday', 'Weekday'], ['weekend', 'Weekend'], ['public_holiday', 'Public holiday']];
const dayTypeLabel = t => (DAY_TYPES.find(x => x[0] === t) || DAY_TYPES[0])[1];
const otDayType = r => r.day_type || ([0, 6].includes(new Date(String(r.work_date).slice(0, 10) + 'T12:00:00Z').getUTCDay()) ? 'weekend' : 'weekday');
const dayBadge = t => `<span class="badge ${t === 'public_holiday' ? 'b-warn' : t === 'weekend' ? 'b-info' : 'b-slate'}">${esc(dayTypeLabel(t))}</span>`;
/* Night shift (078): ticked on the form; the day type is the day it started. An end earlier than the start can only be a
   night (it ended the next morning), so rows from before the flag still read right. */
const otEarlyEnd = r => !!(r.start_time && r.end_time) && hhmm(r.end_time) < hhmm(r.start_time);
const otNight = r => r.night === true || otEarlyEnd(r);
const otTypeCell = r => dayBadge(otDayType(r)) + (otNight(r) ? ' <span class="badge b-info">Night</span>' : '');
const otTypeText = r => dayTypeLabel(otDayType(r)) + (otNight(r) ? ', night' : '');

/* 140 (16 Dec 2026): only overtime approved by the Department Manager AND HR counts (totals, by person, report). The rest is
   pending: it shows in Entries with its status and as a "waiting" note, never in the totals. */
const otCounts = r => r.status !== 'void' && r.approved !== false;
const otPending = r => r.status !== 'void' && r.approved === false;
const OT_STATE = { approved:['Approved','b-ok'], waiting_manager:['Waiting for the manager','b-warn'], waiting_hr:['Waiting for HR','b-info'], rejected:['Rejected','b-danger'], void:['Void','b-slate'] };
const otStateBadge = r => { const st = r.state || (r.status === 'void' ? 'void' : 'approved'), x = OT_STATE[st] || [st, 'b-slate'];
  return `<span class="badge ${x[1]}" title="${esc(r.void_reason || (r.manager ? 'Manager: ' + r.manager : ''))}">${esc(x[0])}</span>`; };
const otStateText = r => (OT_STATE[r.state || (r.status === 'void' ? 'void' : 'approved')] || [r.state])[0];
const otWork = r => esc(r.duty || '--') + (Number(r.photos) ? ` <span class="tiny muted" title="Pictures of the work">· ${Number(r.photos)} picture${Number(r.photos) === 1 ? '' : 's'}</span>` : '');
let otListState = { preset:'last30', from:'', to:'', department:[], dayTypes:[], day:'', q:'', type:'', showVoid:false, mode:'overview', records:null, key:'' };
function filteredOvertime(){
  const s = otListState, q = s.q.trim().toLowerCase(), types = empTypeMap();
  return (s.records || []).filter(r =>
    (s.showVoid || r.status !== 'void') && deptPick(s.department, r.department) && (!s.type || types.get(r.enroll_id) === s.type) &&
    (!s.dayTypes.length || s.dayTypes.includes(otDayType(r)) || (s.dayTypes.includes('night') && otNight(r))) &&
    (!q || String(r.name).toLowerCase().includes(q) || String(r.enroll_id).toLowerCase().includes(q)))
    .sort((a, b) => (String(a.work_date) < String(b.work_date) ? 1 : String(a.work_date) > String(b.work_date) ? -1 : 0) || byEnroll(a, b));   // newest day first, then by ID
}
function otPersonTotals(live){
  const by = new Map();
  live.forEach(r => { const k = r.enroll_id; if (!by.has(k)) by.set(k, { name:r.name, id:k, depts:new Set(), dates:new Set(), hours:0, nightHours:0, nights:0, byType:{ weekday:0, weekend:0, public_holiday:0 }, dayBy:{ weekday:new Set(), weekend:new Set(), public_holiday:new Set() } }); const x = by.get(k), d = String(r.work_date).slice(0, 10), t = otDayType(r);
    x.depts.add(r.department); x.dates.add(d); x.dayBy[t].add(d); x.hours += Number(r.hours || 0); x.byType[t] += Number(r.hours || 0);
    if (otNight(r)) { x.nights++; x.nightHours += Number(r.hours || 0); } });   // night hours are also in their day type
  // days = distinct dates (two entries on one day count once)
  return [...by.values()].map(x => Object.assign(x, { days:x.dates.size, daysBy:{ weekday:x.dayBy.weekday.size, weekend:x.dayBy.weekend.size, public_holiday:x.dayBy.public_holiday.size } })).sort((a, b) => idCmp(a.id, b.id));
}
function otIdLine(id){ const t = empTypeMap().get(id); return esc(id) + (t ? ' - ' + typeLabel(t) : ''); }
function openOtPerson(id){
  const rows = filteredOvertime().filter(r => r.enroll_id === id).sort((a, b) => String(a.work_date) < String(b.work_date) ? 1 : -1);
  if (!rows.length) return;
  const live = rows.filter(otCounts), total = live.reduce((t, r) => t + Number(r.hours || 0), 0), s = otListState, nDays = new Set(live.map(r => String(r.work_date).slice(0, 10))).size;
  openModal({
    title: rows[0].name, size:'wide', sub: [...new Set(rows.map(r => r.department).filter(Boolean))].join(', ') + (rows.some(r => r.department) ? ' - ' : '') + s.from + ' to ' + s.to,
    body: `<div class="grid g3" style="margin-bottom:12px">${[['Days of overtime', nDays], ['Total hours', fmtHours(total)], ['Average per day', fmtHours(nDays ? total / nDays : 0)]].map(([l, v]) => `<div class="stat"><div class="lbl">${l}</div><div class="val">${v}</div></div>`).join('')}</div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Day type</th><th>Time</th><th>Hours</th><th>Work done</th><th>Submitted by</th>${rows.length !== live.length ? '<th>Status</th>' : ''}</tr></thead>
      <tbody>${rows.map(r => `<tr ${r.status === 'void' ? 'style="opacity:.55"' : ''}><td data-label="Date" class="strong">${esc(fmtDayShort(String(r.work_date).slice(0, 10)))}</td><td data-label="Day type">${otTypeCell(r)}</td><td data-label="Time" class="tnum">${esc(otTimes(r))}</td><td data-label="Hours" class="tnum strong">${esc(fmtHours(r.hours))}</td><td data-label="Work done" class="small">${otWork(r)}</td>
        <td data-label="Submitted by" class="small">${esc(r.submitted_by || r.recorded_by || '--')}</td>${rows.length !== live.length ? `<td data-label="Status">${otStateBadge(r)}</td>` : ''}</tr>`).join('')}
        <tr><td class="strong">Total approved</td><td></td><td></td><td class="tnum strong">${fmtHours(total)}</td><td></td><td></td>${rows.length !== live.length ? '<td></td>' : ''}</tr></tbody></table></div>`,
    footer: `<button class="btn btn-ghost" data-close>Close</button>`,
  });
}
function otTimes(r){ return r.start_time ? hhmm(r.start_time) + ' - ' + hhmm(r.end_time) + (otEarlyEnd(r) ? ' (+1 day)' : '') : '--'; }
function paintOtList(){
  const box = $('#otListBody'); if (!box) return;
  const s = otListState;
  if (!s.records) { box.innerHTML = `<div class="small muted" style="padding:14px">Loading...</div>`; return; }
  const rows = filteredOvertime(), canEdit = canEditHere();
  const live = rows.filter(otCounts), pend = rows.filter(otPending);
  const total = live.reduce((t, r) => t + Number(r.hours || 0), 0), pendH = pend.reduce((t, r) => t + Number(r.hours || 0), 0);
  const pendNote = pend.length ? `${pend.length} ${pend.length === 1 ? 'entry' : 'entries'} (${fmtHours(pendH)} h) still waiting for the manager or HR: not counted until approved.` : '';
  const foot = `<div class="small muted" style="padding:12px 14px">${live.length} approved ${live.length === 1 ? 'entry' : 'entries'}, ${fmtHours(total)} hours in total.${pendNote ? ' ' + pendNote : ''}${rows.some(r => r.status === 'void') ? ' Voided and rejected entries are not counted.' : ''}</div>`;
  if (!rows.length) { box.innerHTML = `<div class="small muted" style="padding:14px">No overtime recorded in this period.</div>`; return; }
  if (s.mode !== 'entries' && !live.length) { box.innerHTML = `<div class="small muted" style="padding:14px">No approved overtime in this period.${pendNote ? ' ' + pendNote + ' See the Entries tab.' : ''}</div>`; return; }
  if (s.mode === 'overview') {
    const people = new Set(live.map(r => r.enroll_id)).size;
    const group = (keyFn) => { const g = new Map(); live.forEach(r => { const k = keyFn(r) || 'No department'; if (!g.has(k)) g.set(k, { key:k, hours:0, entries:0, people:new Set() }); const x = g.get(k); x.hours += Number(r.hours || 0); x.entries++; x.people.add(r.enroll_id); }); return [...g.values()]; };
    const depts = group(r => r.department).sort((a, b) => b.hours - a.hours);
    const weekOf = iso => { const d = new Date(String(iso).slice(0, 10) + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
    const weeks = group(r => weekOf(r.work_date)).sort((a, b) => a.key < b.key ? 1 : -1);
    const nameOf = new Map(live.map(r => [r.enroll_id, r.name]));
    const topPeople = group(r => r.enroll_id).sort((a, b) => b.hours - a.hours).slice(0, 10);
    const byTypeMap = group(r => otDayType(r)), typeRows = DAY_TYPES.map(([k]) => byTypeMap.find(x => x.key === k) || { key:k, hours:0, entries:0, people:new Set() });
    const maxT = Math.max(1, ...typeRows.map(x => x.hours));
    const nightRow = live.filter(otNight).reduce((a, r) => { a.hours += Number(r.hours || 0); a.entries++; a.people.add(r.enroll_id); return a; }, { hours:0, entries:0, people:new Set() });
    const maxD = depts[0].hours || 1, maxW = Math.max(1, ...weeks.map(x => x.hours)), maxP = topPeople[0].hours || 1;
    const bar = (label, right, pct) => `<div><div class="row between small"><span class="strong">${esc(label)}</span><span class="muted">${right}</span></div><div class="bar" style="margin-top:4px"><i style="width:${pct}%"></i></div></div>`;
    box.innerHTML = `<div class="card-b">
      <div class="grid g3" style="margin-bottom:18px">
        ${statCard('Approved hours', fmtHours(total), live.length + ' ' + (live.length === 1 ? 'entry' : 'entries') + ' in this period', 'clock', 'brand', '', 'Overtime approved by the department manager and HR in the chosen period.\nOvertime still waiting, voided or rejected is left out.')}
        ${statCard('People', people, 'worked overtime', 'users', 'ok')}
        ${statCard('Average per person', fmtHours(people ? total / people : 0), 'hours in this period', 'activity', 'info', '', 'Approved hours / the number of people with approved overtime in the period.')}
      </div>${pendNote ? `<div class="notice" style="margin-bottom:14px">${esc(pendNote)}</div>` : ''}
      <div class="grid g2">
        <div><div class="strong" style="margin-bottom:8px">Hours by department</div><div class="stack" style="gap:11px">${depts.map(x => bar(x.key, fmtHours(x.hours) + ' h - ' + x.people.size + ' ' + (x.people.size === 1 ? 'person' : 'people') + ' - ' + fmtHours(x.hours / x.people.size) + ' h each', Math.round(x.hours / maxD * 100))).join('')}</div></div>
        <div><div class="strong" style="margin-bottom:8px">Most overtime</div><div class="stack" style="gap:11px">${topPeople.map(x => bar(nameOf.get(x.key) || x.key, fmtHours(x.hours) + ' h - ' + x.entries + ' ' + (x.entries === 1 ? 'day' : 'days'), Math.round(x.hours / maxP * 100))).join('')}</div></div>
      </div>
      <div class="strong" style="margin:20px 0 8px">Hours by day type</div>
      <div class="stack" style="gap:11px">${typeRows.map(x => bar(dayTypeLabel(x.key), fmtHours(x.hours) + ' h - ' + x.people.size + ' ' + (x.people.size === 1 ? 'person' : 'people') + ' - ' + x.entries + ' ' + (x.entries === 1 ? 'entry' : 'entries'), Math.round(x.hours / maxT * 100))).join('')}
        ${nightRow.entries ? bar('Night shift (also counted above)', fmtHours(nightRow.hours) + ' h - ' + nightRow.people.size + ' ' + (nightRow.people.size === 1 ? 'person' : 'people') + ' - ' + nightRow.entries + ' ' + (nightRow.entries === 1 ? 'entry' : 'entries'), Math.round(nightRow.hours / maxT * 100)) : ''}</div>
      <div class="strong" style="margin:20px 0 8px">Hours by week</div>
      <div class="stack" style="gap:11px">${weeks.map(x => bar('Week of ' + fmtDayShort(x.key), fmtHours(x.hours) + ' h - ' + x.people.size + ' ' + (x.people.size === 1 ? 'person' : 'people'), Math.round(x.hours / maxW * 100))).join('')}</div></div>`;
    return;
  }
  if (s.mode === 'daily') {
    const days = [...new Set(live.map(r => String(r.work_date).slice(0, 10)))].sort().reverse();
    if (!days.length) { box.innerHTML = `<div class="small muted" style="padding:14px">No overtime recorded in this period.</div>`; return; }
    if (!days.includes(s.day)) s.day = days[0];
    const k = days.indexOf(s.day), recs = live.filter(r => String(r.work_date).slice(0, 10) === s.day).sort(byEnroll);
    const dayTotal = recs.reduce((t, r) => t + Number(r.hours || 0), 0);
    box.innerHTML = `<div class="card-b row between" style="flex-wrap:wrap;gap:10px">
        <div class="row" style="gap:8px"><button class="btn btn-ghost btn-sm" id="odPrev" ${k >= days.length - 1 ? 'disabled' : ''} aria-label="Previous day">${I.chevL}</button>
          <select class="inp" id="odDay" style="width:auto">${days.map(d => `<option value="${d}" ${d === s.day ? 'selected' : ''}>${esc(fmtDay(d))}</option>`).join('')}</select>
          <button class="btn btn-ghost btn-sm" id="odNext" ${k <= 0 ? 'disabled' : ''} aria-label="Next day">${I.chevR}</button></div>
        <div class="row small muted" style="gap:8px">${[...new Set(recs.map(otDayType))].map(dayBadge).join(' ')}${recs.some(otNight) ? ' <span class="badge b-info">Night</span>' : ''} <span>${recs.length} ${recs.length === 1 ? 'person' : 'people'}, ${fmtHours(dayTotal)} hours</span></div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th>Department</th><th>Day type</th><th>Time</th><th>Hours</th><th>Work done</th><th>Submitted by</th></tr></thead>
        <tbody>${recs.map(r => `<tr><td data-label="Name"><div class="strong">${esc(r.name)}</div><div class="tiny muted mono">${otIdLine(r.enroll_id)}</div></td><td data-label="Department">${esc(r.department || '--')}</td><td data-label="Day type">${otTypeCell(r)}</td>
          <td data-label="Time" class="tnum">${esc(otTimes(r))}</td><td data-label="Hours" class="tnum strong">${esc(fmtHours(r.hours))}</td><td data-label="Work done" class="small">${otWork(r)}</td><td data-label="Submitted by" class="small">${esc(r.submitted_by || r.recorded_by || '--')}</td></tr>`).join('')}</tbody></table></div>`;
    $('#odDay').onchange = e => { s.day = e.target.value; paintOtList(); };
    $('#odPrev').onclick = () => { s.day = days[k + 1]; paintOtList(); };
    $('#odNext').onclick = () => { s.day = days[k - 1]; paintOtList(); };
    return;
  }
  if (s.mode === 'totals') {
    const list = otPersonTotals(live);
    box.innerHTML = `<div class="small muted" style="padding:12px 14px 0">Click a name to see the days and hours behind the total.</div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th>Department</th><th>Days</th><th>Hours</th><th>Weekday h</th><th>Weekend h</th><th>Public holiday h</th><th>Night shift h ${hInfo('Hours on night shifts, by the day each night started.\nThey are already in the weekday, weekend or public holiday hours, so they are not added again.', 'Night shift hours')}</th></tr></thead>
      <tbody>${list.map(x => `<tr class="clickable" onclick="openOtPerson('${esc(x.id)}')"><td data-label="Name"><div class="strong">${esc(x.name)}</div><div class="tiny muted mono">${otIdLine(x.id)}</div></td>
        <td data-label="Department">${esc([...x.depts].filter(Boolean).join(', ') || '--')}</td><td data-label="Days" class="tnum">${x.days}</td><td data-label="Hours" class="tnum strong">${fmtHours(x.hours)}</td>
        <td data-label="Weekday h" class="tnum">${fmtHours(x.byType.weekday)}</td><td data-label="Weekend h" class="tnum">${fmtHours(x.byType.weekend)}</td><td data-label="Public holiday h" class="tnum">${fmtHours(x.byType.public_holiday)}</td><td data-label="Night shift h" class="tnum">${x.nights ? fmtHours(x.nightHours) : '--'}</td></tr>`).join('')}</tbody></table></div>${foot}`;
    return;
  }
  box.innerHTML = `<div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Date</th><th>Day type</th><th>Name</th><th>Department</th><th>Time</th><th>Hours</th><th>Work done</th><th>Submitted by</th><th>Status</th>${canEdit ? '<th></th>' : ''}</tr></thead>
      <tbody>${rows.map(r => `<tr ${r.status === 'void' ? 'style="opacity:.55"' : ''}>
        <td data-label="Date">${esc(r.work_date)}</td><td data-label="Day type">${otTypeCell(r)}</td><td data-label="Name"><div class="strong">${esc(r.name)}</div><div class="tiny muted mono">${otIdLine(r.enroll_id)}</div></td><td data-label="Department">${esc(r.department||'--')}</td>
        <td data-label="Time" class="tnum">${esc(otTimes(r))}</td><td data-label="Hours" class="tnum strong">${esc(fmtHours(r.hours))}</td><td data-label="Work done" class="small">${otWork(r)}</td>
        <td data-label="Submitted by" class="small">${esc(r.submitted_by || r.recorded_by || '--')}</td>
        <td data-label="Status">${otStateBadge(r)}${r.status !== 'void' && r.edit_note ? ` <span class="badge b-info" title="${esc(r.edit_note)}">Edited</span>` : ''}</td>
        ${canEdit ? `<td>${r.status === 'void' ? '' : `<div class="row" style="gap:6px"><button class="btn btn-ghost btn-sm" onclick="openEditOvertime(${Number(r.id)})">${I.edit} Edit</button><button class="btn btn-ghost btn-sm" onclick="openVoidOvertime(${Number(r.id)})">Void</button></div>`}</td>` : ''}</tr>`).join('')}</tbody></table></div>${foot}`;
}
async function loadOtList(){
  const s = otListState, key = s.from + '|' + s.to;
  s.records = null; paintOtList();
  try {
    const res = await api('/webhook/employees/api/overtime?from=' + encodeURIComponent(s.from) + '&to=' + encodeURIComponent(s.to));
    s.records = (res.records || []).map(r => Object.assign(r, { name: properName(r.name) })); s.key = key;
  } catch (err) { toast('Could not load overtime', err.message, 'err'); s.records = []; s.key = ''; }
  paintOtDept(); paintOtList();
}
function paintOtDept(){
  const deps = [...new Set((otListState.records || []).map(r => r.department).filter(Boolean))].sort();
  msRender('olDept', 'All departments', deptOpts(deps), otListState.department, v => { otListState.department = v; paintOtList(); });
}
function exportOvertimeCSV(){
  const cell = v => { const t = v == null ? '' : String(v); return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
  const s = otListState, types = empTypeMap(), rows = filteredOvertime(), live = rows.filter(otCounts);
  let head, data, tag = '';
  if (s.mode === 'entries') {
    head = ['Date','Day type','Name','Enroll ID','Department','Type','Start','End','Hours','Work done','Submitted by','Status','Manager'];
    data = rows.map(r => [r.work_date, otTypeText(r), r.name, r.enroll_id, r.department, types.get(r.enroll_id), hhmm(r.start_time), hhmm(r.end_time), fmtHours(r.hours), r.duty || '', r.submitted_by || r.recorded_by, otStateText(r), r.manager || '']);
  } else if (s.mode === 'daily') {
    tag = '_' + s.day;
    head = ['Date','Day type','Name','Enroll ID','Department','Type','Start','End','Hours','Work done','Submitted by'];
    data = live.filter(r => String(r.work_date).slice(0, 10) === s.day).map(r => [r.work_date, otTypeText(r), r.name, r.enroll_id, r.department, types.get(r.enroll_id), hhmm(r.start_time), hhmm(r.end_time), fmtHours(r.hours), r.duty || '', r.submitted_by || r.recorded_by]);
  } else {
    head = ['Enroll ID','Name','Department','Type','Weekdays','Weekday hours','Weekends','Weekend hours','Public holidays','Public holiday hours','Total days','Total hours','Night shifts','Night shift hours (already in the above)'];
    data = otPersonTotals(live).map(x => [x.id, x.name, [...x.depts].filter(Boolean).join(' / '), types.get(x.id), x.daysBy.weekday, fmtHours(x.byType.weekday), x.daysBy.weekend, fmtHours(x.byType.weekend), x.daysBy.public_holiday, fmtHours(x.byType.public_holiday), x.days, fmtHours(x.hours), x.nights, fmtHours(x.nightHours)]);
  }
  download('okl_overtime_' + (s.mode === 'entries' ? 'entries' : s.mode === 'daily' ? 'day' : 'by_person') + '_' + s.from + '_to_' + s.to + tag + '.csv', [head.join(',')].concat(data.map(r => r.map(cell).join(','))).join('\n'), 'text/csv;charset=utf-8');
}
/* Overtime report: Summary (days and hours by day type per person) + Daily detail (one line per entry, with the work done), both
   approved overtime only (140); a third sheet lists what is still waiting for the manager or HR. Void and rejected entries are left out. */
function otReportSheets(records, from, to, type){
  const types = empTypeMap(), mine = r => !type || types.get(r.enroll_id) === type;
  const live = (records || []).filter(r => otCounts(r) && mine(r)).map(r => Object.assign({}, r, { name: properName(r.name) }));
  const pend = (records || []).filter(r => otPending(r) && mine(r)).map(r => Object.assign({}, r, { name: properName(r.name) }));
  if (!live.length && !pend.length) return null;
  const typeOf = id => types.has(id) ? typeLabel(types.get(id)) : '';
  const people = otPersonTotals(live);
  const rows = live.slice().sort((a, b) => byEnroll(a, b) || (String(a.work_date) < String(b.work_date) ? -1 : String(a.work_date) > String(b.work_date) ? 1 : 0) || String(a.start_time || '').localeCompare(String(b.start_time || '')));
  return [
    // each day type as a pair (days, hours), then the totals
    // night shifts (078): their hours are already in the day type columns; the last two columns say how many of them were nights
    { name:'Summary', head:['Enroll ID', 'Name', 'Department', 'Type', 'Weekdays', 'OT weekday h', 'Weekends', 'OT weekend h', 'Public holidays', 'OT holiday h', 'Total days', 'Total OT', 'Night shifts', 'Of which night h'], widths:[12, 30, 20, 9, 10, 14, 10, 14, 15, 14, 11, 10, 12, 15],
      rows: people.map(x => [x.id, x.name, [...x.depts].filter(Boolean).join(' / '), typeOf(x.id), x.daysBy.weekday, hoursNum(x.byType.weekday), x.daysBy.weekend, hoursNum(x.byType.weekend), x.daysBy.public_holiday, hoursNum(x.byType.public_holiday), x.days, hoursNum(x.hours), x.nights, hoursNum(x.nightHours)]) },
    { name:'Daily detail', head:['Enroll ID', 'Name', 'Department', 'Type', 'Date', 'Day', 'Day type', 'Start', 'End', 'Hours', 'Work done', 'Submitted by', 'Approved by manager'], widths:[12, 30, 20, 9, 12, 6, 22, 8, 8, 8, 36, 22, 24],
      rows: rows.map(r => { const d = String(r.work_date).slice(0, 10); return [r.enroll_id, r.name, r.department || '', typeOf(r.enroll_id), d, dayName(d), otTypeText(r), hhmm(r.start_time), hhmm(r.end_time) + (otEarlyEnd(r) ? ' (+1 day)' : ''), hoursNum(r.hours), r.duty || '', r.submitted_by || r.recorded_by || '', r.manager || '']; }) },
  ].concat(pend.length ? [
    { name:'Not yet approved', head:['Enroll ID', 'Name', 'Department', 'Date', 'Day type', 'Start', 'End', 'Hours', 'Work done', 'Submitted by', 'Waiting for'], widths:[12, 30, 20, 12, 22, 8, 8, 8, 36, 22, 24],
      rows: pend.sort((a, b) => byEnroll(a, b) || String(a.work_date).localeCompare(String(b.work_date))).map(r => { const d = String(r.work_date).slice(0, 10);
        return [r.enroll_id, r.name, r.department || '', d, otTypeText(r), hhmm(r.start_time), hhmm(r.end_time), hoursNum(r.hours), r.duty || '', r.submitted_by || '', r.state === 'waiting_manager' ? 'Department manager' : 'HR']; }) }] : []);
}
function openOtReport(){
  const s = otListState;
  openReportDialog({ title:'Download overtime report', intro:'Approved overtime: days and hours by day type for every person, and every entry behind them with the work done. Overtime still waiting for approval is on its own sheet and not in the totals.',
    start:{ preset:s.preset, from:s.from, to:s.to, type:s.type }, empty:'There is no overtime in this period.',
    async build(from, to, type){
      const res = (s.records && s.key === from + '|' + to) ? { records:s.records } : await api('/webhook/employees/api/overtime?from=' + encodeURIComponent(from) + '&to=' + encodeURIComponent(to));
      const sheets = otReportSheets(res.records || [], from, to, type);
      return sheets && { fileName:'okl_overtime_report_' + from + '_to_' + to + (type ? '_' + type : '') + '.xlsx', sheets };
    } });
}
/* ---- Overtime waiting to be confirmed by the HR Manager (migration 045): a tab with a number until she confirms ---- */
const OTW = { data: null, loading: false, busy: false };
function otWaitingN(){ return oklWaiting.kindCount('employees', 'Overtime'); }
function otTabs(){
  const n = otWaitingN();
  return (n || levelOf('employees.overtime') === 'edit' ? [['waiting', 'Waiting for HR' + (n ? ` <span class="nav-count" style="display:inline-block;margin-left:4px;min-width:18px;padding:0 6px;border-radius:9px;background:var(--brand);color:#fff;font-size:11px;font-weight:700;text-align:center">${n}</span>` : ''), '/overtime/waiting']] : [])
    .concat([['overview', 'Overview', '/overtime/records'], ['daily', 'Daily', '/overtime/records/daily'], ['totals', 'By person', '/overtime/records/people'], ['entries', 'Entries', '/overtime/records/entries'],
             ['week', 'Overtime week', '/overtime/week']]);   // 142: moved here from the Requests console
}
// 142: the whole plant for one week (the Monday 12:30 e-mail links here); the server decides who may see it (okl_ot_week_allowed)
function viewOvertimeWeek(){
  const q = new URLSearchParams(currentPath().split('?')[1] || ''), pg = window.oklOt ? oklOt.week(q.get('start') || '', '/overtime/week') : { html: '', bind(){} };
  return { title:'Overtime week', crumb:'Attendance', keepScroll: true,
    html: pageHead('Overtime week', 'The whole plant, Monday to Sunday: approved hours by department, what is still waiting, and the work done with its pictures. The same week is e-mailed to the managers every Monday at 12:30.')
      + hrTabs(otTabs(), 'week') + pg.html, bind: pg.bind };
}
route('/overtime/week', () => viewOvertimeWeek());
async function otwLoad(){
  OTW.loading = true;
  try { OTW.data = await api('/webhook/employees/api/overtime/waiting'); } catch (e) { OTW.data = { error: e.message }; }
  OTW.loading = false; render();
}
async function otwConfirm(idsJson){
  if (OTW.busy) return; OTW.busy = true;
  try {
    const r = await api('/webhook/employees/api/overtime/confirm', { method:'POST', body:{ ids: JSON.parse(idsJson) } });
    toast('Overtime approved', (r.confirmed || 0) + ' entr' + (r.confirmed === 1 ? 'y' : 'ies'), 'ok');
    OTW.data = null; oklWaiting.refresh('employees');
  } catch (e) { toast('Not approved', e.message, 'err'); }
  OTW.busy = false; render();
}
// 140: HR sees only what the Department Manager approved (or departments with no manager). Review opens the submission with its
// pictures (../overtime.js): approve, or reject people with a reason. Approve all approves every card at once.
const OTW_OPEN = new Set();
function otwToggle(b){ if (OTW_OPEN.has(b)) OTW_OPEN.delete(b); else OTW_OPEN.add(b); render(); }
function viewOvertimeWaiting(){
  if (!OTW.data && !OTW.loading) otwLoad();
  const d = OTW.data, list = d && d.waiting || [];
  const mgr = g => g.manager === 'none' ? 'no manager step (no manager, or the manager\'s own): straight to HR' : g.manager === 'before' ? 'sent before manager approval started' : 'approved by ' + (g.manager || 'the manager');
  const body = !d ? `<div class="card"><div class="card-b small muted">Loading...</div></div>`
    : d.error ? `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(d.error))}</div></div>`
    : !list.length ? `<div class="card"><div class="card-b">${emptyState('check', 'Nothing to approve', 'Overtime comes here after the department manager approves it. Only what HR approves counts. You are also e-mailed at midday while anything waits.')}</div></div>`
    : (d.can_confirm ? `<div class="row" style="margin-bottom:12px;gap:10px;flex-wrap:wrap"><button class="btn btn-primary" onclick='otwConfirm(${esc(JSON.stringify(JSON.stringify(list.flatMap(g => g.ids))))})'>${I.check} Approve all (${list.reduce((n, g) => n + g.people, 0)} entries)</button><span class="small muted">To reject someone, open the card with <b>Review</b>.</span></div>` : '')
      + list.map(g => `<div class="card" style="margin-bottom:12px"><div class="card-h"><div><h3>${esc(g.department || '')} · ${esc(fmtDayShort(String(g.work_date).slice(0, 10)))}</h3>
          <div class="sub">${esc(g.people)} ${g.people === 1 ? 'person' : 'people'} · ${esc(fmtHours(g.hours))} h · ${esc(String(g.day_type || '').replace('_', ' '))}${g.night ? ', night shift' : ''} · submitted by ${esc(g.submitted_by || '')} · ${esc(mgr(g))}${g.photos ? ' · ' + esc(g.photos) + ' picture' + (g.photos === 1 ? '' : 's') : ''}</div></div>
          <div class="row" style="gap:6px">${g.batch_id && window.oklOt ? `<button class="btn btn-ghost btn-sm" onclick="otwToggle('${esc(g.batch_id)}')">${OTW_OPEN.has(g.batch_id) ? 'Close' : 'Review'}</button>` : ''}
          ${d.can_confirm ? `<button class="btn btn-primary btn-sm" onclick='otwConfirm(${esc(JSON.stringify(JSON.stringify(g.ids)))})'>${I.check} Approve</button>` : ''}</div></div>
        ${OTW_OPEN.has(g.batch_id) ? `<div class="card-b" data-otw-hr="${esc(g.batch_id)}"></div>` : `${(g.rows || []).some(r => r.edit_note) ? `<div class="card-b small" style="padding-bottom:0"><span class="badge b-info">Corrected after it was sent</span> <span class="muted">Who changed it, what it was before and why are under each name.</span></div>` : ''}
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Who</th><th>Time</th><th style="text-align:right">Hours</th><th>Work done</th></tr></thead><tbody>${(g.rows || []).map(r => `<tr><td data-label="Who">${esc(r.name || '')}${r.edit_note ? `<div class="tiny muted">${esc(r.edit_note)}</div>` : ''}</td>
          <td data-label="Time" class="mono small">${esc(r.start || '')} - ${esc(r.end || '')}${r.start && r.end && String(r.end) < String(r.start) ? ' <span class="tiny muted">night, +1 day</span>' : ''}</td><td data-label="Hours" style="text-align:right">${esc(r.hours)}</td><td data-label="Work done" class="small">${esc(r.duty || '')}</td></tr>`).join('')}</tbody></table></div>`}</div>`).join('');
  return { title:'Overtime', crumb:'Attendance', keepScroll: true,
    html: `${pageHead('Overtime', 'Overtime the department managers approved waits here for HR. Only what HR approves counts in the totals and the report.', `<button class="btn btn-ghost" onclick="OTW.data=null;oklWaiting.refresh('employees');render()">Refresh</button>`)}
      ${hrTabs(otTabs(), 'waiting')}${body}`,
    bind(){ document.querySelectorAll('[data-otw-hr]').forEach(b => oklOt.review(b, b.dataset.otwHr, 'hr', j => { OTW_OPEN.delete(b.dataset.otwHr);
      toast('Overtime decided', (j.approved || 0) + ' approved' + (j.rejected ? ', ' + j.rejected + ' rejected' : ''), 'ok'); OTW.data = null; oklWaiting.refresh('employees'); render(); })); } };
}
route('/overtime/waiting', () => viewOvertimeWaiting());

function viewOvertimeList(mode){
  if (!otListState.to) { const r = presetRange(otListState.preset); otListState.from = r[0]; otListState.to = r[1]; }
  const s = otListState; s.mode = mode;
  return {
    title:'Overtime', crumb:'Attendance',
    html: `${pageHead('Overtime', 'Approved overtime: overview, day by day, totals by person, and every entry with its work and status.', (mode === 'overview' ? '' : `<button class="btn btn-ghost" id="olCsv">${I.download} Export CSV</button>`) + (mode === 'totals' ? `<button class="btn btn-primary" id="olReport">${I.download} Download report</button>` : ''))}
      ${hrTabs(otTabs(), mode)}
      ${hrFilterBar(s, 'ol', `<div class="field" style="margin:0"><label>Day type</label><div id="olDay"></div></div><label class="check" style="margin:0;align-self:flex-end;padding-bottom:10px"><input type="checkbox" id="olVoid" ${s.showVoid?'checked':''}> Show voided</label>`)}
      <div class="card"><div id="otListBody"></div></div>`,
    bind(){
      bindHrFilters(s, 'ol', loadOtList, paintOtList);
      msRender('olDept', 'All departments', [], s.department, () => {});
      msRender('olDay', 'All day types', DAY_TYPES.map(([v, l]) => ({ v, l })).concat([{ v:'night', l:'Night shift' }]), s.dayTypes, v => { s.dayTypes = v; paintOtList(); }, 'day types');
      $('#olVoid').onchange = e => { s.showVoid = e.target.checked; paintOtList(); };
      if ($('#olCsv')) $('#olCsv').onclick = exportOvertimeCSV;
      if ($('#olReport')) $('#olReport').onclick = openOtReport;
      if (s.records && s.key === s.from + '|' + s.to) { paintOtDept(); paintOtList(); } else loadOtList();
    },
  };
}
route('/overtime/records', () => viewOvertimeList('overview'));
route('/overtime/records/daily', () => viewOvertimeList('daily'));
route('/overtime/records/people', () => viewOvertimeList('totals'));
route('/overtime/records/entries', () => viewOvertimeList('entries'));

function openEditOvertime(id){
  const r = (otListState.records || []).find(x => Number(x.id) === Number(id)); if (!r) return;
  // the server's rule (078): end after start; on a night shift an earlier end is the next morning, at most 16 h
  const calc = (a, b, night) => { const m = t => { const x = /^(\d{1,2}):(\d{2})/.exec(t || ''); return x ? (+x[1]) * 60 + (+x[2]) : null; };
    const s = m(a), e = m(b); if (s == null || e == null || e === s) return null;
    const d = e > s ? e - s : night ? 1440 - s + e : null; return d == null || d > 16 * 60 ? null : Math.round(d / 60 * 100) / 100; };
  const badMsg = night => night ? 'On a night shift the end can be the next morning, at most 16 hours after the start.' : 'End must be after start. Ran past midnight? Tick Night shift.';
  openModal({
    title:'Edit overtime', size:'narrow', sub: r.name + ' · ' + r.work_date + ' · ' + (r.department || ''),
    body:`<div class="grid g2">
        <div class="field"><label for="eoStart">Start time</label><input class="inp" type="time" id="eoStart" value="${esc(hhmm(r.start_time))}"></div>
        <div class="field"><label for="eoEnd">End time</label><input class="inp" type="time" id="eoEnd" value="${esc(hhmm(r.end_time))}"></div></div>
      <div class="small muted" id="eoHours"></div><div class="err-msg hide" data-err="eoStart"></div>
      <label class="check" style="margin:12px 0 0;font-weight:600"><input type="checkbox" id="eoNight" ${otNight(r) ? 'checked' : ''}> Night shift (started on ${esc(String(r.work_date).slice(0, 10))}, may end the next morning)</label>
      <label class="check" style="margin:8px 0 0;font-weight:600"><input type="checkbox" id="eoHol" ${otDayType(r) === 'public_holiday' ? 'checked' : ''}> Tick here if date is a public holiday</label>
      <div class="small muted" id="eoDay" style="margin-top:4px"></div>
      ${r.start_time ? '' : `<div class="hint">${I.info}<span>This entry was recorded with hours only (${esc(fmtHours(r.hours))} h). Enter start and end times to replace it.</span></div>`}`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Save</button>`,
    onMount:(w, close) => {
      const dayNow = () => $('#eoHol', w).checked ? 'public_holiday' : ([0, 6].includes(new Date(String(r.work_date).slice(0, 10) + 'T12:00:00Z').getUTCDay()) ? 'weekend' : 'weekday');
      const night = () => $('#eoNight', w).checked;
      const showDay = () => { $('#eoDay', w).textContent = 'Recorded as: ' + dayTypeLabel(dayNow()) + (night() ? ', night shift' : ''); };
      const upd = () => { const s = $('#eoStart', w).value, e = $('#eoEnd', w).value, h = calc(s, e, night());
        $('#eoHours', w).textContent = h == null ? badMsg(night()) : 'Duration: ' + fmtHours(h) + ' h' + (night() && e < s ? ' (ends the next morning)' : ''); };
      $('#eoHol', w).onchange = showDay; $('#eoNight', w).onchange = () => { showDay(); upd(); }; showDay();
      $('#eoStart', w).oninput = upd; $('#eoEnd', w).oninput = upd; upd();
      $('[data-save]', w).onclick = async () => {
        clearErrors(w);
        const start = $('#eoStart', w).value, end = $('#eoEnd', w).value;
        if (calc(start, end, night()) == null) return setErr('eoStart', badMsg(night()), w);
        const btn = $('[data-save]', w); btn.disabled = true;
        try {
          const res = await api('/webhook/employees/api/overtime/update', { method:'POST', body:{ id: r.id, start, end, holiday: $('#eoHol', w).checked, night: night() } });
          r.start_time = start + ':00'; r.end_time = end + ':00'; r.hours = res.hours != null ? res.hours : calc(start, end, night()); r.day_type = res.day_type || dayNow(); r.night = night();
          close(); paintOtList(); toast('Overtime updated', r.name + ' now has ' + fmtHours(r.hours) + ' h on ' + r.work_date + '.', 'ok');
        } catch (err) { setErr('eoStart', err.message, w); btn.disabled = false; }
      };
    },
  });
}
async function openVoidOvertime(id){
  const r = (otListState.records || []).find(x => Number(x.id) === Number(id)); if (!r) return;
  openModal({
    title:'Void overtime entry', size:'narrow', sub: r.name + ' · ' + r.work_date + ' · ' + fmtHours(r.hours) + ' h',
    body:`<div class="small" style="margin-bottom:10px">The entry stops counting and its row is removed from the Google Sheet. It stays in the log as voided.</div>
      <div class="field"><label for="voReason">Reason (optional)</label><input class="inp" id="voReason" maxlength="200" placeholder="e.g. entered by mistake"></div>
      <div class="err-msg hide" data-err="voReason"></div>`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-danger" data-save>Void entry</button>`,
    onMount:(w, close) => { $('[data-save]', w).onclick = async () => {
      const btn = $('[data-save]', w); btn.disabled = true;
      try {
        const reason = $('#voReason', w).value.trim();
        await api('/webhook/employees/api/overtime/void', { method:'POST', body:{ id: r.id, reason } });
        r.status = 'void'; r.void_reason = reason || null;
        close(); paintOtList(); toast('Entry voided', r.name + ' on ' + r.work_date + '.', 'ok');
      } catch (err) { setErr('voReason', err.message, w); btn.disabled = false; }
    }; },
  });
}

/* ============================================================
   Attendance: device export (upload), overview, daily register, by person
   Punches come from the attendance machine's Excel export. Nothing is automated: an editor uploads
   the file, days that are already in the system are skipped, and everything below is worked out
   from the raw punches (so changing the lateness time re-labels past days too).
   ============================================================ */
const LATE_DEFAULT = '08:10';            // staff
const LATE_CASUAL_DEFAULT = '08:00';
/* One rule for "late", used by Attendance and Salary: staff and casuals have their own time. Minutes since midnight. */
const lateAfterFor = (e, staff, casual) => attMins(e && e.employment_type === 'casual' ? (casual || LATE_CASUAL_DEFAULT) : (staff || LATE_DEFAULT));
const lateRuleText = (staff, casual, type) => { staff = staff || LATE_DEFAULT; casual = casual || LATE_CASUAL_DEFAULT; return type === 'casual' ? casual : type === 'staff' || staff === casual ? staff : staff + ' (staff) / ' + casual + ' (casual)'; };
const SHEETJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
const att = { preset:'last30', from:'', to:'', dept:[], type:'', q:'', day:'', chip:'all', sort:'id', data:null, key:'', tab:'' };
const attMins = t => { const m = /^(\d{1,2}):(\d{2})/.exec(t || ''); return m ? (+m[1]) * 60 + (+m[2]) : 0; };
const attHHMM = n => { n = Math.round(n); return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0'); };
const isoWeekday = iso => new Date(iso + 'T12:00:00Z').getUTCDay();          // 0 = Sunday
const isWorkDay = iso => { const w = isoWeekday(iso); return w >= 1 && w <= 5; };
const fmtDay = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday:'short', day:'numeric', month:'short', year:'numeric', timeZone:'UTC' });
const fmtDayShort = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday:'short', day:'numeric', month:'short', timeZone:'UTC' });
/* Why a weekday with no punch was missed. Nothing set = "Absent (not checked)"; HR (edit access) sets one of these for a day or a
   run of days. Approved leave requests show as Leave on their own days; a status HR sets wins. Leave balances are not touched. */
const ABS_STATUS = [['absent', 'Absent (confirmed)', 'b-danger'], ['leave', 'Leave', 'b-info'], ['sick', 'Sick', 'b-warn'], ['other', 'Other', 'b-slate']];
const absLabel = s => (ABS_STATUS.find(x => x[0] === s) || [s, s])[1];
const attData = res => ({ late_after: res.late_after || LATE_DEFAULT, late_after_casual: res.late_after_casual || LATE_CASUAL_DEFAULT, days: res.days || [], rows: res.rows || [], marks: res.marks || [], leave: res.leave || [] });
const fmtWhen = v => v ? new Date(v).toLocaleString('en-GB', { timeZone:'Africa/Lagos', day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' }) : '--';

/* Payroll cycle: the 21st of one month to the 20th of the next. The cycle that contains the given day (back = 1: the one before). */
function payCycle(t, back){
  const pad = n => String(n).padStart(2, '0'); let y = +t.slice(0, 4), m = +t.slice(5, 7);
  if (+t.slice(8, 10) < 21) { m = m === 1 ? 12 : m - 1; y = m === 12 ? y - 1 : y; }
  for (let i = 0; i < (back || 0); i++) { m = m === 1 ? 12 : m - 1; y = m === 12 ? y - 1 : y; }
  const em = m === 12 ? 1 : m + 1, ey = m === 12 ? y + 1 : y;
  return [`${y}-${pad(m)}-21`, `${ey}-${pad(em)}-20`];
}
function presetRange(key){
  const t = todayStr(), y = +t.slice(0, 4), m = +t.slice(5, 7), pad = n => String(n).padStart(2, '0');
  const lastOf = (yy, mm) => new Date(Date.UTC(yy, mm, 0)).toISOString().slice(0, 10);
  switch (key) {
    case 'month': return [`${y}-${pad(m)}-01`, t];
    case 'last30': return [addDays(t, -29), t];
    case 'last90': return [addDays(t, -89), t];
    case 'lastmonth': { const pm = m === 1 ? 12 : m - 1, py = m === 1 ? y - 1 : y; return [`${py}-${pad(pm)}-01`, lastOf(py, pm)]; }
    case 'year': return [`${y}-01-01`, t];
    case 'fullyear': return [`${y}-01-01`, `${y}-12-31`];
    case 'cycle': return payCycle(t, 0);
    case 'lastcycle': return payCycle(t, 1);
  }
  return null;
}
function initAttPeriod(){ if (!att.from) { const r = presetRange(att.preset); att.from = r[0]; att.to = r[1]; } }
const PERIODS = [['month','This month'],['last30','Last 30 days'],['last90','Last 90 days'],['lastmonth','Last month'],['year','This year'],['fullyear','Whole year'],['custom','Custom']];

function periodFields(s, p, list){      // p = element id prefix; shared by attendance and overtime
  return `<div class="field" style="margin:0"><label for="${p}Preset">Period</label><select class="inp" id="${p}Preset">${(list || PERIODS).map(([k, l]) => `<option value="${k}" ${s.preset === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    <div class="field" style="margin:0"><label for="${p}From">From</label><input class="inp" type="date" id="${p}From" value="${esc(s.from)}"></div>
    <div class="field" style="margin:0"><label for="${p}To">To</label><input class="inp" type="date" id="${p}To" value="${esc(s.to)}"></div>`;
}
function bindPeriodFields(s, p, onRange){
  $('#' + p + 'Preset').onchange = e => {
    s.preset = e.target.value; const r = presetRange(s.preset);
    if (r) { s.from = r[0]; s.to = r[1]; $('#' + p + 'From').value = s.from; $('#' + p + 'To').value = s.to; onRange(); }
  };
  $('#' + p + 'From').onchange = e => { s.from = e.target.value; s.preset = 'custom'; $('#' + p + 'Preset').value = 'custom'; onRange(); };
  $('#' + p + 'To').onchange = e => { s.to = e.target.value; s.preset = 'custom'; $('#' + p + 'Preset').value = 'custom'; onRange(); };
}
function deptOptionsHtml(sel, label){
  return `<option value="">${esc(label || 'All departments')}</option>` + (S.departments || []).map(d => `<option value="${esc(d)}" ${sel === d ? 'selected' : ''}>${esc(d)}</option>`).join('');
}

/* ---- loading ---- */
async function attFetchRange(from, to){
  return api('/webhook/employees/api/attendance?from=' + encodeURIComponent(from) + '&to=' + encodeURIComponent(to));
}
async function attEnsure(){
  const key = att.from + '|' + att.to;
  if (att.data && att.key === key) return att.data;
  att.data = null;
  const res = await attFetchRange(att.from, att.to);
  att.data = attData(res);
  att.key = key;
  return att.data;
}

/* ---- the numbers ---- */
function attCompute(o){        // o = { data, from, to, dept, type, q } lets the report reuse this for any period; no argument = the page's own state
  const A = o || att, d = o ? o.data : att.data;
  const days = (d.days || []).map(x => String(x.date).slice(0, 10)).filter(x => x >= A.from && x <= A.to && isWorkDay(x)).sort();   // weekends count as overtime, not attendance
  const idx = new Map();
  (d.rows || []).forEach(r => { let m = idx.get(r[0]); if (!m) idx.set(r[0], m = new Map()); m.set(String(r[1]).slice(0, 10), { i:r[2], o:r[3], n:Number(r[4]) }); });
  const q = A.q.trim().toLowerCase();
  const emps = S.employees.filter(e => deptPick(A.dept, e.department) && (!A.type || e.employment_type === A.type)
    && (!q || String(e.name).toLowerCase().includes(q) || String(e.enroll_id).toLowerCase().includes(q))
    && (isActiveEmp(e) || idx.has(e.enroll_id)));
  const expected = (e, day) => {
    if (!isWorkDay(day)) return false;
    if (e.join_date && String(e.join_date).slice(0, 10) > day) return false;
    if (!isActiveEmp(e)) { const l = String(e.left_date || '').slice(0, 10); return !!l && day <= l; }
    return true;
  };
  const marks = new Map((d.marks || []).map(x => [x[0] + '|' + String(x[1]).slice(0, 10), { s:x[2], note:x[3] || '', by:x[4] || '', at:x[5] }]));
  const onLeave = new Map();      // approved leave requests, day by day
  (d.leave || []).forEach(l => { for (let x = String(l[1]).slice(0, 10), n = 0; x <= String(l[2]).slice(0, 10) && n < 400; x = addDays(x, 1), n++) onLeave.set(l[0] + '|' + x, { type:l[3] || '', no:l[4] || '' }); });
  const recs = [];
  emps.forEach(e => {
    const m = idx.get(e.enroll_id);
    days.forEach(day => {
      const p = m && m.get(day);
      if (!p) {
        if (!expected(e, day)) return;
        const k = e.enroll_id + '|' + day, mk = marks.get(k) || null, lv = onLeave.get(k) || null, why = mk ? mk.s : (lv ? 'leave' : '');
        recs.push({ e, day, noPunch:true, why, absent: !why || why === 'absent', mark:mk, leaveReq:lv });   // absent = not checked or confirmed
        return;
      }
      let i = p.i, o = p.o, missing = null;
      if (p.n <= 1) { if (attMins(p.i) < 720) { o = null; missing = 'out'; } else { i = null; o = p.i; missing = 'in'; } }
      const lateMin = i ? Math.max(0, attMins(i) - lateAfterFor(e, d.late_after, d.late_after_casual)) : 0;
      recs.push({ e, day, i, o, missing, lateMin, late: lateMin > 0, present:true });
    });
  });
  const byEmp = new Map(emps.map(e => [e.enroll_id, { e, present:0, late:0, absent:0, unchecked:0, leave:0, sick:0, other:0, missing:0, arrSum:0, arrN:0, lateSum:0 }]));
  const byDay = new Map(days.map(day => [day, { day, present:0, late:0, absent:0, off:0, missing:0, expected:0 }]));
  recs.forEach(r => {
    const a = byEmp.get(r.e.enroll_id), dd = byDay.get(r.day);
    if (r.noPunch) {
      dd.expected++;
      if (r.absent) { a.absent++; dd.absent++; if (!r.why) a.unchecked++; } else { a[r.why]++; dd.off++; }
      return;
    }
    a.present++; dd.present++; if (expected(r.e, r.day)) dd.expected++;
    if (r.i) { a.arrSum += attMins(r.i); a.arrN++; }
    if (r.late) { a.late++; dd.late++; a.lateSum += r.lateMin; }
    if (r.missing) { a.missing++; dd.missing++; }
  });
  const dayList = days.map(day => byDay.get(day));
  const base = dayList;
  const sum = (arr, k) => arr.reduce((t, x) => t + x[k], 0);
  const people = [...byEmp.values()];
  const arrN = sum(people, 'arrN');
  return {
    late: lateRuleText(d.late_after, d.late_after_casual, A.type), days, recs, people, dayList, emps,
    workingDays: dayList.length, avgPresent: base.length ? sum(base, 'present') / base.length : 0, avgExpected: base.length ? sum(base, 'expected') / base.length : 0,
    lateTotal: sum(people, 'late'), latePeople: people.filter(p => p.late > 0).length, absentTotal: sum(people, 'absent'), absentPeople: people.filter(p => p.absent > 0).length, missingTotal: sum(people, 'missing'),
    uncheckedTotal: sum(people, 'unchecked'), offTotal: sum(people, 'leave') + sum(people, 'sick') + sum(people, 'other'),
    lateRate: arrN ? sum(people, 'late') / arrN : 0,
  };
}
const attHasDays = p => p.present || p.absent || p.leave || p.sick || p.other;
function attGroup(people, keyFn){
  const g = new Map();
  people.forEach(p => { const k = keyFn(p.e) || 'No department'; if (!g.has(k)) g.set(k, { key:k, n:0, present:0, late:0, absent:0, arrN:0 }); const x = g.get(k); x.n++; x.present += p.present; x.late += p.late; x.absent += p.absent; x.arrN += p.arrN; });
  return [...g.values()];
}

/* ---- page frame ---- */
function attTabs(tab){
  return hrTabs([['overview', 'Overview', '/attendance'], ['daily', 'Daily', '/attendance/daily'], ['people', 'By person', '/attendance/people'], ['setup', 'Upload & settings', '/attendance/upload']], tab);
}
function viewAttendance(tab){
  const ATT = { overview: '/attendance', daily: '/attendance/daily', people: '/attendance/people', setup: '/attendance/upload' };
  const okPath = hrTabPath(ATT[tab], Object.values(ATT));   // 128
  if (!okPath) return { title:'Attendance', crumb:'People', html: pageHead('Attendance', '') + oklTabDenied('the Attendance tabs') };
  if (okPath !== ATT[tab]) { location.replace('#' + okPath); return { title:'Attendance', crumb:'People', html:'' }; }
  initAttPeriod(); att.tab = tab;
  const filtered = ['overview', 'daily', 'people'].includes(tab);
  return {
    title:'Attendance', crumb:'Attendance',
    html: `${pageHead('Attendance', 'Weekday attendance, lateness and absences from the attendance machine export. Weekends count as overtime.', (filtered && tab !== 'overview' ? `<button class="btn btn-ghost" id="afCsv">${I.download} Export CSV</button>` : '') + (tab === 'people' ? `<button class="btn btn-primary" id="afReport">${I.download} Download report</button>` : ''))}${attTabs(tab)}${filtered ? hrFilterBar(att, 'af') : ''}
      <div id="attBody"><div class="small muted" style="padding:14px">Loading...</div></div>`,
    bind(){
      if (filtered) {
        const again = () => attLoad(tab);
        bindHrFilters(att, 'af', again, () => paintAtt(tab));
        msRender('afDept', 'All departments', deptOpts(S.departments || [], true), att.dept, v => { att.dept = v; paintAtt(tab); });
        if ($('#afCsv')) $('#afCsv').onclick = () => { if (att.data) attExportCsv(attCompute()); };
        if ($('#afReport')) $('#afReport').onclick = openAttReport;
      }
      attLoad(tab);
    },
  };
}
async function attLoad(tab){
  if (tab === 'setup') {
    if (!$('#attBody')) return;
    $('#attBody').innerHTML = `<div id="attUp"></div><div id="attSet" style="margin-top:18px"></div><div id="attHist" style="margin-top:18px"></div>`;
    paintAttUpload(); loadAttHistory();
    try { await attEnsure(); } catch (e) { /* settings fall back to the default time */ }
    return paintAttSettings($('#attSet'));
  }
  const body = $('#attBody'); if (body) body.innerHTML = `<div class="small muted" style="padding:14px">Loading...</div>`;
  try { await attEnsure(); } catch (err) { if ($('#attBody')) $('#attBody').innerHTML = `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load attendance', esc(err.message))}</div></div>`; return; }
  paintAtt(tab);
}
function paintAtt(tab){
  const body = $('#attBody'); if (!body || att.tab !== tab || !att.data) return;
  const c = attCompute();
  if (!c.days.length) {
    body.innerHTML = `<div class="card"><div class="card-b">${emptyState('clock', 'No attendance in this period', 'Nothing has been uploaded for these dates yet. Pick another period' + (canEditHere() ? ' or upload the machine export.' : '.'),
      canEditHere() ? `<a class="btn btn-primary" href="#/attendance/upload">${I.plus} Upload attendance</a>` : '')}</div></div>`;
    return;
  }
  if (tab === 'daily') return paintAttDaily(body, c);
  if (tab === 'people') return paintAttPeople(body, c);
  paintAttOverview(body, c);
}
const pctTxt = n => (Math.round(n * 1000) / 10) + '%';

/* ---- Overview ---- */
function paintAttOverview(body, c){
  const depRows = attGroup(c.people, e => e.department).sort((a, b) => b.n - a.n);
  const topLate = c.people.filter(p => p.late > 0).sort((a, b) => b.late - a.late || b.lateSum - a.lateSum).slice(0, 10);
  const minDays = Math.min(3, c.dayList.length);
  const topEarly = c.people.filter(p => p.arrN >= minDays && p.arrN > 0).sort((a, b) => a.arrSum / a.arrN - b.arrSum / b.arrN || b.arrN - a.arrN).slice(0, 10);
  const wd = c.workingDays || 1;
  body.innerHTML = `
    <div class="grid g4" style="margin-bottom:16px">
      ${statCard('Working days', c.workingDays, 'weekdays with attendance uploaded', 'clock', 'brand', '', 'Weekdays in the period that have attendance uploaded from the clock-in machine.\nDays not uploaded are left out of every figure here.')}
      ${statCard('Avg present per day', fmtHours(c.avgPresent), 'of ' + fmtHours(c.avgExpected) + ' on the payroll', 'users', 'ok', '', 'On an average working day: how many people punched in, against how many were expected that day.')}
      ${statCard('Late arrivals', c.lateTotal, 'first punch after ' + c.late + ' - ' + c.latePeople + ' ' + (c.latePeople === 1 ? 'person' : 'people'), 'alert', 'warn', '', 'A late arrival is a first punch of the day after the late time (' + c.late + ').\nHR can change the times in the attendance settings.')}
      ${statCard('People absent', c.absentPeople, c.absentTotal + ' absent ' + (c.absentTotal === 1 ? 'day' : 'days') + ' in total' + (c.uncheckedTotal ? ', ' + c.uncheckedTotal + ' not checked' : ''), 'x', 'danger', '', 'People with at least one expected working day with no punch and no leave, sick or other reason.\n"Not checked" = absent days HR has not given a reason for yet.')}
    </div>
    <div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>By day</h3><div class="sub">Click a day to open its register</div></div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Present</th><th>Late</th><th>Absent</th><th title="Leave, sick or other">Excused</th><th>No out/in punch</th><th style="width:28%">Attendance</th></tr></thead>
      <tbody>${c.dayList.map(x => `<tr class="clickable" onclick="attGoDay('${x.day}')"><td data-label="Date" class="strong">${esc(fmtDayShort(x.day))}</td><td data-label="Present" class="tnum">${x.present}</td>
        <td data-label="Late" class="tnum">${x.late}</td><td data-label="Absent" class="tnum">${x.absent}</td><td data-label="Excused" class="tnum">${x.off}</td><td data-label="Missing punch" class="tnum">${x.missing}</td>
        <td data-label="Attendance">${x.expected ? `<div class="bar ${x.present / x.expected < 0.8 ? 'warn' : 'ok'}"><i style="width:${Math.min(100, Math.round(x.present / x.expected * 100))}%"></i></div>` : ''}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="grid g2" style="margin-bottom:16px">
      <div class="card"><div class="card-h"><h3>Most late</h3><div class="sub">Days arriving after ${esc(c.late)}</div></div>
        ${topLate.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th>Late days</th><th>Avg late</th></tr></thead>
        <tbody>${topLate.map(p => `<tr><td data-label="Name"><div class="strong">${esc(p.e.name)}</div><div class="tiny muted">${esc(p.e.department || '--')}</div></td><td data-label="Late days" class="tnum strong">${p.late}</td><td data-label="Avg late" class="tnum">${Math.round(p.lateSum / p.late)} min</td></tr>`).join('')}</tbody></table></div>`
        : `<div class="card-b small muted">Nobody was late in this period.</div>`}</div>
      <div class="card"><div class="card-h"><h3>Most early</h3><div class="sub">Earliest average first punch</div></div>
        ${topEarly.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th>Avg arrival</th><th>Days</th></tr></thead>
        <tbody>${topEarly.map(p => `<tr><td data-label="Name"><div class="strong">${esc(p.e.name)}</div><div class="tiny muted">${esc(p.e.department || '--')}</div></td><td data-label="Avg arrival" class="tnum strong">${attHHMM(p.arrSum / p.arrN)}</td><td data-label="Days" class="tnum">${p.arrN}</td></tr>`).join('')}</tbody></table></div>`
        : `<div class="card-b small muted">Not enough days to rank in this period.</div>`}</div>
    </div>
    <div class="card"><div class="card-h"><h3>By department</h3></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Department</th><th>People</th><th>Avg/day</th><th>Late</th><th>Absent</th><th>Late rate</th></tr></thead>
      <tbody>${depRows.map(x => `<tr><td data-label="Department" class="strong">${esc(x.key)}</td><td data-label="People" class="tnum">${x.n}</td><td class="tnum">${fmtHours(x.present / wd)}</td><td class="tnum">${x.late}</td><td class="tnum">${x.absent}</td><td class="tnum">${x.arrN ? pctTxt(x.late / x.arrN) : '--'}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="small muted" style="margin-top:12px">Weekdays only. Late = first punch after ${esc(c.late)}. Absent = on the payroll that day (join and left dates respected) with no punch, unless HR marked it Leave, Sick or Other or an approved leave request covers it (Excused). Days that have not been uploaded are never counted as absences.</div>`;
}
function attGoDay(day){ att.day = day; go('/attendance/daily'); }

/* ---- Daily register ---- */
function attStatusBadges(r){
  if (r.noPunch) {
    if (!r.why) return '<span class="badge b-danger">Absent</span> <span class="tiny muted">not checked</span>';
    if (!r.mark) return `<span class="badge b-info">Leave</span> <span class="tiny muted">${esc([r.leaveReq.type, r.leaveReq.no].filter(Boolean).join(' '))}</span>`;
    const st = ABS_STATUS.find(x => x[0] === r.why) || ABS_STATUS[0];
    return `<span class="badge ${st[2]}">${st[1]}</span>` + (r.mark.note ? `<div class="tiny muted">${esc(r.mark.note)}</div>` : '');
  }
  const a = r.late ? `<span class="badge b-warn">Late ${r.lateMin} min</span>` : (r.i ? '<span class="badge b-ok">On time</span>' : '<span class="badge b-info">Present</span>');
  const b = r.missing ? ` <span class="badge b-slate">No ${r.missing === 'out' ? 'out' : 'in'} punch</span>` : '';
  return a + b;
}
const attStatusText = r => r.noPunch ? (!r.why ? 'Absent (not checked)' : !r.mark ? 'Leave' + (r.leaveReq.no ? ' (' + r.leaveReq.no + ')' : '') : absLabel(r.why))
  : (r.late ? 'Late ' + r.lateMin + ' min' : (r.i ? 'On time' : 'Present')) + (r.missing ? ', no ' + r.missing + ' punch' : '');
const attNoteText = r => (r.mark && r.mark.note) || '';
const attSetBtn = r => r.noPunch && canEditHere() ? ` <button class="btn btn-ghost btn-sm" style="margin-left:4px" onclick="event.stopPropagation();openAbsence('${esc(r.e.enroll_id)}','${r.day}')">Set</button>` : '';
function paintAttDaily(body, c){
  const days = c.days.slice().reverse();
  if (!days.includes(att.day)) att.day = days[0];
  const recs = c.recs.filter(r => r.day === att.day);
  const is = { all:() => true, present:r => r.present, late:r => r.late, absent:r => r.absent, unchecked:r => r.noPunch && !r.why, excused:r => r.noPunch && !r.absent, missing:r => r.missing };
  const cnt = Object.fromEntries(Object.keys(is).map(k => [k, recs.filter(is[k]).length]));
  const show = recs.filter(is[att.chip] || is.all)
    .sort((a, b) => byEnroll(a.e, b.e));
  const k = days.indexOf(att.day);
  const chip = (key, label) => `<span class="chip ${att.chip === key ? 'on' : ''}" data-chip="${key}" style="cursor:pointer">${label} ${cnt[key]}</span>`;
  body.innerHTML = `
    <div class="row between" style="margin-bottom:12px;flex-wrap:wrap;gap:10px">
      <div class="row" style="gap:8px"><button class="btn btn-ghost btn-sm" id="adPrev" ${k >= days.length - 1 ? 'disabled' : ''} aria-label="Previous day">${I.chevL}</button>
        <select class="inp" id="adDay" style="width:auto">${days.map(d => `<option value="${d}" ${d === att.day ? 'selected' : ''}>${esc(fmtDay(d))}</option>`).join('')}</select>
        <button class="btn btn-ghost btn-sm" id="adNext" ${k <= 0 ? 'disabled' : ''} aria-label="Next day">${I.chevR}</button></div>
      <div class="row" style="gap:6px;flex-wrap:wrap">${chip('all', 'Everyone')}${chip('present', 'Present')}${chip('late', 'Late')}${chip('absent', 'Absent')}${chip('unchecked', 'Not checked')}${chip('excused', 'Leave, sick, other')}${chip('missing', 'Missing a punch')}</div></div>
    <div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th>Department</th><th>Type</th><th>In</th><th>Out</th><th>Status</th></tr></thead>
      <tbody>${show.length ? show.map(r => `<tr><td data-label="Name"><div class="strong">${esc(r.e.name)}</div><div class="tiny muted mono">${esc(r.e.enroll_id)}</div></td><td data-label="Department">${esc(r.e.department || '--')}</td>
        <td data-label="Type">${esc(r.e.employment_type === 'casual' ? 'Casual' : 'Staff')}</td><td data-label="In" class="tnum">${esc(r.i || '--')}</td><td data-label="Out" class="tnum">${esc(r.o || '--')}</td>
        <td data-label="Status">${attStatusBadges(r)}${attSetBtn(r)}</td></tr>`).join('')
        : `<tr><td colspan="6"><div class="small muted" style="padding:10px">Nobody matches this filter on ${esc(fmtDay(att.day))}.</div></td></tr>`}</tbody></table></div></div>`;
  $('#adDay').onchange = e => { att.day = e.target.value; paintAtt('daily'); };
  $('#adPrev').onclick = () => { att.day = days[k + 1]; paintAtt('daily'); };
  $('#adNext').onclick = () => { att.day = days[k - 1]; paintAtt('daily'); };
  $$('[data-chip]').forEach(x => x.onclick = () => { att.chip = x.dataset.chip; paintAtt('daily'); });
}

/* ---- By person ---- */
function attPersonRows(c){
  const rows = c.people.filter(attHasDays);
  const id = (a, b) => byEnroll(a.e, b.e);
  const sorters = { id, name:(a, b) => a.e.name.localeCompare(b.e.name) || id(a, b), late:(a, b) => b.late - a.late || id(a, b),
    absent:(a, b) => b.absent - a.absent || id(a, b), present:(a, b) => b.present - a.present || id(a, b) };
  return rows.sort(sorters[att.sort] || sorters.id);
}
function paintAttPeople(body, c){
  const rows = attPersonRows(c);
  body.innerHTML = `
    <div class="row between" style="margin-bottom:12px;flex-wrap:wrap;gap:10px">
      <div class="small muted">${rows.length} ${rows.length === 1 ? 'person' : 'people'} over ${c.dayList.length} ${c.dayList.length === 1 ? 'day' : 'days'} of data. Click a name for their day-by-day record.</div>
      <div class="row" style="gap:8px"><select class="inp" id="apSort" style="width:auto"><option value="id">Sort: ID</option><option value="name" ${att.sort === 'name' ? 'selected' : ''}>Sort: name</option><option value="late" ${att.sort === 'late' ? 'selected' : ''}>Sort: most late</option><option value="absent" ${att.sort === 'absent' ? 'selected' : ''}>Sort: most absent</option><option value="present" ${att.sort === 'present' ? 'selected' : ''}>Sort: most present</option></select></div></div>
    <div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th>Department</th><th>Days present</th><th>Days late</th><th>Days absent</th><th>Leave</th><th>Sick</th><th>Other</th><th>Avg arrival</th></tr></thead>
      <tbody>${rows.map(p => `<tr class="clickable" onclick="openAttPerson('${esc(p.e.enroll_id)}')"><td data-label="Name"><div class="strong">${esc(p.e.name)}</div><div class="tiny muted mono">${esc(p.e.enroll_id)} - ${esc(p.e.employment_type === 'casual' ? 'Casual' : 'Staff')}</div></td>
        <td data-label="Department">${esc(p.e.department || '--')}</td><td data-label="Days present" class="tnum">${p.present}</td><td data-label="Days late" class="tnum ${p.late ? 'strong' : ''}">${p.late}</td>
        <td data-label="Days absent" class="tnum ${p.absent ? 'strong' : ''}">${p.absent}${p.unchecked ? `<div class="tiny muted">${p.unchecked} not checked</div>` : ''}</td>
        <td data-label="Leave" class="tnum">${p.leave}</td><td data-label="Sick" class="tnum">${p.sick}</td><td data-label="Other" class="tnum">${p.other}</td><td data-label="Avg arrival" class="tnum">${p.arrN ? attHHMM(p.arrSum / p.arrN) : '--'}</td></tr>`).join('')}</tbody></table></div></div>`;
  $('#apSort').onchange = e => { att.sort = e.target.value; paintAtt('people'); };
}
function attPeopleCsv(c){
  const cell = v => { const t = v == null ? '' : String(v); return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
  const lines = [['Enroll ID', 'Name', 'Department', 'Type', 'Days present', 'Days late', 'Days absent', 'Absent not checked', 'Leave days', 'Sick days', 'Other days', 'Missing punch days', 'Avg arrival'].join(',')].concat(attPersonRows(c).map(p =>
    [p.e.enroll_id, p.e.name, p.e.department, p.e.employment_type, p.present, p.late, p.absent, p.unchecked, p.leave, p.sick, p.other, p.missing, p.arrN ? attHHMM(p.arrSum / p.arrN) : ''].map(cell).join(',')));
  download('okl_attendance_' + att.from + '_to_' + att.to + '.csv', lines.join('\n'), 'text/csv;charset=utf-8');
}
function attExportCsv(c){
  if (att.tab !== 'daily') return attPeopleCsv(c);
  const cell = v => { const t = v == null ? '' : String(v); return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
  const recs = c.recs.filter(r => r.day === att.day).sort((a, b) => byEnroll(a.e, b.e));
  const lines = [['Date', 'Enroll ID', 'Name', 'Department', 'Type', 'In', 'Out', 'Status', 'Comment'].join(',')].concat(recs.map(r =>
    [r.day, r.e.enroll_id, r.e.name, r.e.department, r.e.employment_type, r.i || '', r.o || '', attStatusText(r), attNoteText(r)].map(cell).join(',')));
  download('okl_attendance_day_' + att.day + '.csv', lines.join('\n'), 'text/csv;charset=utf-8');
}
/* Attendance report: Summary (one line per person) + Daily detail (one line per person per working day). Built from the same
   calculation as the page, for every employee, so the numbers match the pop-up. */
function attReportSheets(data, from, to, type){
  const c = attCompute({ data, from, to, dept:[], type: type || '', q:'' });
  if (!c.days.length) return null;
  const people = c.people.filter(attHasDays).sort((a, b) => byEnroll(a.e, b.e));
  const keep = new Set(people.map(p => p.e.enroll_id));
  const recs = c.recs.filter(r => keep.has(r.e.enroll_id)).sort((a, b) => byEnroll(a.e, b.e) || (a.day < b.day ? -1 : 1));
  return [
    // Absent = not checked + confirmed; Not checked is the part HR has not looked at yet
    { name:'Summary', head:['Enroll ID', 'Name', 'Department', 'Type', 'Present', 'Late', 'Absent', 'Not checked', 'Leave', 'Sick', 'Other', 'Avg arrival'], widths:[12, 30, 20, 9, 9, 7, 8, 12, 7, 7, 7, 12],
      rows: people.map(p => [p.e.enroll_id, p.e.name, p.e.department || '', typeLabel(p.e.employment_type), p.present, p.late, p.absent, p.unchecked, p.leave, p.sick, p.other, p.arrN ? attHHMM(p.arrSum / p.arrN) : '']) },
    { name:'Daily detail', head:['Enroll ID', 'Name', 'Department', 'Type', 'Date', 'Day', 'In', 'Out', 'Status', 'Comment'], widths:[12, 30, 20, 9, 12, 6, 8, 8, 28, 40],
      rows: recs.map(r => [r.e.enroll_id, r.e.name, r.e.department || '', typeLabel(r.e.employment_type), r.day, dayName(r.day), r.i || '', r.o || '', attStatusText(r), attNoteText(r)]) },
    attRawSheet(data, from, to, c, keep),
  ];
}
/* Third sheet: laid out like the machine export (one row per person, one column per calendar day), but each day shows
   "first in to last out" (08:00 to 18:00) instead of every punch. Dept and User ID are left out (User ID = Enroll ID). */
function attRawSheet(data, from, to, c, keep){
  const dates = []; for (let d = from, n = 0; d <= to && n < 400; d = addDays(d, 1), n++) dates.push(d);
  const idx = new Map();
  (data.rows || []).forEach(r => { let m = idx.get(r[0]); if (!m) idx.set(r[0], m = new Map()); m.set(String(r[1]).slice(0, 10), { i:r[2], o:r[3], n:Number(r[4]) }); });
  const cell = p => {
    if (!p) return '';
    if (p.n <= 1) return attMins(p.i) < 720 ? p.i + ' to --' : '-- to ' + p.i;       // one scan: an in punch in the morning, an out punch after noon
    return p.i + ' to ' + p.o;
  };
  const people = c.emps.filter(e => keep.has(e.enroll_id) || idx.has(e.enroll_id)).sort(byEnroll);
  return { name:'Daily log', head:['Name', 'Enroll ID'].concat(dates.map(d => d.slice(5, 7) + '/' + d.slice(8, 10) + ' ' + dayName(d))), widths:[30, 12].concat(dates.map(() => 15)),
    rows: people.map(e => { const m = idx.get(e.enroll_id); return [e.name, e.enroll_id].concat(dates.map(d => cell(m && m.get(d)))); }) };
}
function openAttReport(){
  openReportDialog({ title:'Download attendance report', intro:'Present, late and absent days (with leave, sick and other) for every person, and the day-by-day record behind them.',
    start:{ preset:att.preset, from:att.from, to:att.to, type:att.type }, empty:'No attendance has been uploaded for this period.',
    sheets:'You get one Excel file with three sheets: Summary, Daily detail, and Daily log (like the machine export, one column per day).',
    async build(from, to, type){
      const res = (att.data && att.key === from + '|' + to) ? att.data : await attFetchRange(from, to);
      const sheets = attReportSheets(attData(res), from, to, type);
      return sheets && { fileName:'okl_attendance_report_' + from + '_to_' + to + (type ? '_' + type : '') + '.xlsx', sheets };
    } });
}
function openAttPerson(id){
  if (!att.data) return;
  const c = attCompute(), p = c.people.find(x => x.e.enroll_id === id); if (!p) return;
  const recs = c.recs.filter(r => r.e.enroll_id === id).sort((a, b) => a.day < b.day ? 1 : -1);
  openModal({
    title: p.e.name, size:'wide', sub: (p.e.department || 'No department') + ' - ' + att.from + ' to ' + att.to,
    body: `<div class="grid g4" style="margin-bottom:12px">${[['Present', p.present], ['Late', p.late], ['Absent', p.absent + (p.unchecked ? ' (' + p.unchecked + ' not checked)' : '')], ['Leave, sick, other', p.leave + p.sick + p.other], ['Avg arrival', p.arrN ? attHHMM(p.arrSum / p.arrN) : '--']].map(([l, v]) => `<div class="stat"><div class="lbl">${l}</div><div class="val">${v}</div></div>`).join('')}</div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Date</th><th>In</th><th>Out</th><th>Status</th></tr></thead>
      <tbody>${recs.map(r => `<tr><td data-label="Date">${esc(fmtDayShort(r.day))}</td><td data-label="In" class="tnum">${esc(r.i || '--')}</td><td data-label="Out" class="tnum">${esc(r.o || '--')}</td><td data-label="Status">${attStatusBadges(r)}${attSetBtn(r)}</td></tr>`).join('')}</tbody></table></div>`,
    footer: (canEditHere() ? `<button class="btn btn-ghost" onclick="openAbsence('${esc(id)}')">Mark days</button>` : '') + `<button class="btn btn-ghost" data-close>Close</button>`,
  });
}
/* Set why someone was missing: one day (Set on a register row) or a run of days (Mark days). Weekends in the run are skipped;
   a day that has punches keeps showing the punches. "Absent (not checked)" clears what was set. */
function openAbsence(id, day){
  const e = S.employees.find(x => x.enroll_id === id); if (!e || !canEditHere()) return;
  const mk = day && att.data ? (att.data.marks || []).find(x => x[0] === id && String(x[1]).slice(0, 10) === day) : null;
  const cur = mk ? mk[2] : '', d0 = day || todayStr();
  const fromPerson = !!$('#layers .overlay');
  const close = openModal({
    title: day ? 'Why was ' + e.name.split(' ')[0] + ' absent?' : 'Mark days', size:'narrow', sub: e.name + ' - ' + e.enroll_id + (day ? ' - ' + fmtDay(day) : ''),
    body: `${day ? '' : `<div class="grid g2"><div class="field"><label for="abFrom">From</label><input class="inp" type="date" id="abFrom" value="${d0}"></div>
        <div class="field"><label for="abTo">To</label><input class="inp" type="date" id="abTo" value="${d0}"></div></div>
        <div class="tiny muted" style="margin:-6px 0 10px">Weekends are skipped.</div>`}
      <div class="field"><label for="abStatus">Status</label><select class="inp" id="abStatus"><option value="">Absent (not checked)</option>${ABS_STATUS.map(([v, l]) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="field"><label for="abNote">Comment <span class="muted" id="abNeed">${cur === 'other' ? '(required)' : '(optional)'}</span></label><textarea class="inp" id="abNote" rows="3" maxlength="300">${esc((mk && mk[3]) || '')}</textarea><div class="err-msg hide" data-err="abNote"></div></div>
      ${mk && mk[4] ? `<div class="tiny muted">Last set by ${esc(mk[4])}, ${esc(fmtWhen(mk[5]))}</div>` : ''}`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="abSave">Save</button>`,
    onMount(w){
      $('#abStatus', w).onchange = ev => { $('#abNeed', w).textContent = ev.target.value === 'other' ? '(required)' : '(optional)'; };
      if (!day) $('#abFrom', w).onchange = ev => { if ($('#abTo', w).value < ev.target.value) $('#abTo', w).value = ev.target.value; };
      $('#abSave', w).onclick = async () => {
        clearErrors(w);
        const body = { enroll_id:id, from: day || $('#abFrom', w).value, to: day || $('#abTo', w).value, status:$('#abStatus', w).value, note:$('#abNote', w).value.trim() };
        if (body.status === 'other' && !body.note) return setErr('abNote', 'Add a comment for Other.', w);
        if (!body.from || !body.to || body.to < body.from) return toast('Check the dates', 'The last day is before the first.', 'err');
        const btn = $('#abSave', w); btn.disabled = true;
        try { await api('/webhook/employees/api/attendance/absence', { method:'POST', body }); }
        catch (err) { btn.disabled = false; return toast('Could not save', err.message, 'err'); }
        close();
        toast('Saved', (body.status ? absLabel(body.status) : 'Absent (not checked)') + (body.to > body.from ? ' for ' + fmtDayShort(body.from) + ' to ' + fmtDayShort(body.to) : ' for ' + fmtDayShort(body.from)) + '.', 'ok');
        if (fromPerson) $$('#layers .overlay').forEach(o => o.remove());
        att.key = ''; await attLoad(att.tab);
        if (fromPerson) openAttPerson(id);
      };
    },
  });
}

/* ---- Settings ---- */
function paintAttSettings(body){
  if (!body || att.tab !== 'setup') return;
  const canEdit = canEditHere(), late = att.data.late_after || LATE_DEFAULT, lateC = att.data.late_after_casual || LATE_CASUAL_DEFAULT, dis = canEdit ? '' : 'disabled';
  body.innerHTML = `<div class="card"><div class="card-h"><h3>Lateness</h3></div><div class="card-b">
    <div class="grid g2">
      <div class="field"><label for="asLate">Staff late after</label><input class="inp" type="time" id="asLate" value="${esc(late)}" ${dis}><div class="err-msg hide" data-err="asLate"></div></div>
      <div class="field"><label for="asLateC">Casual late after</label><input class="inp" type="time" id="asLateC" value="${esc(lateC)}" ${dis}><div class="err-msg hide" data-err="asLateC"></div></div></div>
    <div class="hint">${I.info}<span>A first punch after this time counts as late; exactly this time is on time. Changing a time re-labels every day already uploaded, for that group only.</span></div>
    ${canEdit ? `<button class="btn btn-primary" id="asSave" style="margin-top:12px">${I.check} Save</button>` : '<div class="small muted" style="margin-top:12px">Only editors can change this.</div>'}</div></div>`;
  const save = $('#asSave');
  if (save) save.onclick = async () => {
    clearErrors(body); const v = $('#asLate').value, vc = $('#asLateC').value;
    if (!v) return setErr('asLate', 'Enter a time such as 08:10.', body);
    if (!vc) return setErr('asLateC', 'Enter a time such as 08:00.', body);
    save.disabled = true;
    try { const res = await api('/webhook/employees/api/attendance/settings', { method:'POST', body:{ late_after: v, late_after_casual: vc } }); att.data.late_after = res.late_after || v; att.data.late_after_casual = res.late_after_casual || vc; toast('Lateness updated', 'Staff are late after ' + att.data.late_after + ', casuals after ' + att.data.late_after_casual + '.', 'ok'); }
    catch (err) { setErr('asLate', err.message, body); }
    save.disabled = false;
  };
}

/* ---- History ---- */
async function loadAttHistory(){
  const body = $('#attHist'); if (body) body.innerHTML = `<div class="small muted" style="padding:14px">Loading history...</div>`;
  let list = [];
  try { list = (await api('/webhook/employees/api/attendance/imports')).imports || []; }
  catch (err) { if ($('#attHist')) $('#attHist').innerHTML = `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load history', esc(err.message))}</div></div>`; return; }
  if (!$('#attHist') || att.tab !== 'setup') return;
  $('#attHist').innerHTML = `<div class="card"><div class="card-h"><h3>Upload history</h3></div>${list.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Uploaded</th><th>File</th><th>By</th><th>Period</th><th>Days</th><th>Punches</th><th>Unknown IDs</th></tr></thead>
    <tbody>${list.map(i => `<tr><td data-label="Uploaded">${esc(fmtWhen(i.uploaded_at))}</td><td data-label="File" class="small">${esc(i.file_name || '--')}</td><td data-label="By">${esc(i.uploaded_by || '--')}</td>
      <td data-label="Period">${i.first_date ? esc(String(i.first_date).slice(0, 10) + ' to ' + String(i.last_date).slice(0, 10)) : '--'}</td>
      <td data-label="Days">${i.days_imported} imported${i.days_skipped ? ', ' + i.days_skipped + ' skipped' : ''}${i.days_replaced ? ', ' + i.days_replaced + ' replaced' : ''}</td>
      <td data-label="Punches" class="tnum">${i.punches_saved}</td><td data-label="Unknown IDs" class="tnum" title="${esc((i.unmatched || []).join(', '))}">${(i.unmatched || []).length}</td></tr>`).join('')}</tbody></table></div>`
    : `<div class="card-b">${emptyState('clock', 'Nothing uploaded yet', 'Each upload of the machine export is listed here.')}</div>`}</div>`;
}

/* ---- Upload ---- */
const attUp = { name:'', grid:null, year:null, verified:false, days:[], punches:[], entered:new Set(), replace:new Set(), busy:false, result:null, error:'',
  marks:[], weekend:0, setKeys:new Map(), punchKeys:new Set(), marksResult:null, marksError:'' };     // 139: statuses typed in the file

// rows = the sheet as an array of arrays. Pure function (no SheetJS needed) so it can be tested.
function attParseGrid(rows){
  const dateRe = /^\s*(\d{1,2})\/(\d{1,2})(?:\s+([A-Za-z]{3}))?/;
  let h = -1;
  for (let r = 0; r < Math.min(rows.length, 15); r++) {
    const cells = (rows[r] || []).map(x => String(x == null ? '' : x));
    if (cells.some(x => /enroll\s*id|user\s*id/i.test(x)) && cells.some(x => dateRe.test(x))) { h = r; break; }
  }
  if (h < 0) return null;
  const head = rows[h].map(x => String(x == null ? '' : x).trim());
  let idCol = head.findIndex(x => /^enroll\s*id$/i.test(x)); if (idCol < 0) idCol = head.findIndex(x => /^user\s*id$/i.test(x));
  const nameCol = head.findIndex(x => /^name$/i.test(x));
  const cols = [];
  head.forEach((x, i) => { const m = dateRe.exec(x); if (m && i !== idCol) cols.push({ idx:i, m:+m[1], d:+m[2], wd:m[3] ? m[3].slice(0, 3).toLowerCase() : '' }); });
  const toTimes = v => {
    if (v == null || v === '') return [];
    if (typeof v === 'number') { if (v > 0 && v < 1) { const t = Math.round(v * 1440); return [attHHMM(t % 1440)]; } return []; }
    const out = []; String(v).replace(/(\d{1,2}):(\d{2})/g, (_, a, b) => { if (+a < 24 && +b < 60) { const t = String(+a).padStart(2, '0') + ':' + b; if (!out.includes(t)) out.push(t); } return ''; });
    return out;
  };
  const people = [];
  for (let r = h + 1; r < rows.length; r++) {
    const row = rows[r] || [];
    let id = String(row[idCol] == null ? '' : row[idCol]).trim().replace(/\.0+$/, '');
    if (!id) continue;
    const cells = {}, words = {};
    cols.forEach(c => {
      const t = toTimes(row[c.idx]); if (t.length) { cells[c.idx] = t; return; }
      const w = typeof row[c.idx] === 'string' ? row[c.idx].replace(/\s+/g, ' ').trim() : '';   // a word HR typed in an empty day (139)
      if (/[A-Za-z]/.test(w)) words[c.idx] = w.slice(0, 120);
    });
    people.push({ id, name: nameCol >= 0 ? String(row[nameCol] == null ? '' : row[nameCol]).trim() : '', cells, words });
  }
  return { cols, people };
}
/* 139: the word HR typed in an empty day cell -> absent-day status. Plain words need no note; anything else keeps the word. */
function attWordStatus(w){
  const t = String(w || '').toLowerCase().replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (/^(absent|abs|awol)$/.test(t)) return { s:'absent', n:'' };
  if (/\babsent\b|\bawol\b/.test(t)) return { s:'absent', n:w };
  if (/^sick$/.test(t)) return { s:'sick', n:'' };
  if (/\bsick|\bill\b|illness|hospital/.test(t)) return { s:'sick', n:w };
  if (/^leave$/.test(t)) return { s:'leave', n:'' };
  if (/\bleave\b/.test(t)) return { s:'leave', n:w };
  return { s:'other', n:w };
}
// the words on weekdays, one status per person and day (weekends are not attendance days, so they are counted, not sent)
function attBuildMarks(grid, dates){
  const marks = []; let weekend = 0;
  grid.people.forEach(p => grid.cols.forEach((c, i) => {
    const w = p.words && p.words[c.idx], d = dates[i]; if (!w || !d) return;
    if (isoWeekday(d) === 0 || isoWeekday(d) === 6) { weekend++; return; }
    const st = attWordStatus(w); marks.push({ i:p.id, d, s:st.s, n:st.n, w });
  }));
  return { marks, weekend };
}
const WD3 = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
// the file has day and month but no year: assign years (rolling over after December) from a starting year
function attColDates(cols, startYear){
  let y = startYear, prev = 0; const out = [];
  cols.forEach(c => {
    if (c.m < prev) y++; prev = c.m;
    const dt = new Date(Date.UTC(y, c.m - 1, c.d, 12));
    out.push(dt.getUTCMonth() === c.m - 1 && dt.getUTCDate() === c.d ? dt.toISOString().slice(0, 10) : null);
  });
  return out;
}
function attWeekdaysMatch(cols, dates){ return cols.every((c, i) => !c.wd || (dates[i] && WD3[isoWeekday(dates[i])] === c.wd)); }
// the year whose calendar agrees with the weekday labels (latest year that is not in the future)
function attInferYear(cols, today){
  const cy = +today.slice(0, 4);
  for (let y = cy + 1; y >= cy - 10; y--) {
    const dates = attColDates(cols, y), last = dates.filter(Boolean).pop();
    if (last && last <= addDays(today, 1) && attWeekdaysMatch(cols, dates)) return { year:y, verified:true };
  }
  return { year:cy, verified:false };
}
function attBuildPunches(grid, dates){
  const punches = [], perDay = new Map();
  grid.cols.forEach((c, i) => { if (dates[i]) perDay.set(dates[i], { date:dates[i], people:0, punches:0 }); });
  grid.people.forEach(p => grid.cols.forEach((c, i) => {
    const t = p.cells[c.idx], d = dates[i]; if (!t || !d) return;
    const dd = perDay.get(d); dd.people++; dd.punches += t.length;
    t.forEach(x => punches.push({ i:p.id, d, t:x }));
  }));
  return { punches, days:[...perDay.values()].sort((a, b) => a.date < b.date ? -1 : 1) };
}
function loadSheetJS(){
  if (window.XLSX) return Promise.resolve(window.XLSX);
  return new Promise((resolve, reject) => {
    const s = document.createElement('script'); s.src = SHEETJS_URL;
    s.onload = () => window.XLSX ? resolve(window.XLSX) : reject(new Error('The spreadsheet reader did not load.'));
    s.onerror = () => reject(new Error('Could not load the spreadsheet reader. Check your connection and try again.'));
    document.head.appendChild(s);
  });
}
async function attReadFile(file){
  const XLSX = await loadSheetJS();
  const wb = XLSX.read(await file.arrayBuffer(), { type:'array' });
  const ws = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils.sheet_to_json(ws, { header:1, raw:false, defval:'' });
}
async function attRefreshUpload(){
  const g = attUp.grid; if (!g) return;
  const dates = attColDates(g.cols, attUp.year);
  attUp.verified = attWeekdaysMatch(g.cols, dates);
  const built = attBuildPunches(g, dates); attUp.punches = built.punches; attUp.days = built.days;
  const mk = attBuildMarks(g, dates); attUp.marks = mk.marks; attUp.weekend = mk.weekend; attUp.marksResult = null; attUp.marksError = '';
  attUp.entered = new Set(); attUp.replace = new Set(); attUp.setKeys = new Map(); attUp.punchKeys = new Set();
  if (built.days.length) {
    try {
      const res = await attFetchRange(built.days[0].date, built.days[built.days.length - 1].date);
      (res.days || []).forEach(x => attUp.entered.add(String(x.date).slice(0, 10)));
      (res.marks || []).forEach(x => attUp.setKeys.set(x[0] + '|' + String(x[1]).slice(0, 10), { s:x[2], n:x[3] || '' }));
      (res.rows || []).forEach(x => attUp.punchKeys.add(x[0] + '|' + String(x[1]).slice(0, 10)));
    }
    catch (err) { attUp.error = err.message; }
  }
  paintAttUpload();
}
async function attChooseFile(file){
  Object.assign(attUp, { name:file.name, grid:null, result:null, error:'', busy:true, days:[], punches:[], marks:[], weekend:0, marksResult:null, marksError:'' }); paintAttUpload();
  try {
    const grid = attParseGrid(await attReadFile(file));
    if (!grid || !grid.cols.length) throw new Error('This does not look like the machine export: no Enroll ID / User ID column with date columns (like "09/21 Mon") was found.');
    if (!grid.people.length) throw new Error('The file has no people rows.');
    attUp.grid = grid;
    const inf = attInferYear(grid.cols, todayStr()); attUp.year = inf.year;
  } catch (err) { attUp.error = err.message; attUp.busy = false; paintAttUpload(); return; }
  attUp.busy = false; await attRefreshUpload();
}
function paintAttUpload(){
  const body = $('#attUp'); if (!body || att.tab !== 'setup') return;
  if (!canEditHere()) { body.innerHTML = ''; return; }
  const u = attUp, known = new Set(S.employees.map(e => e.enroll_id));
  const g = u.grid, unknown = g ? [...new Set(g.people.map(p => p.id).filter(id => !known.has(id)))] : [];
  const todo = u.days.filter(d => !u.entered.has(d.date) || u.replace.has(d.date));
  const years = []; const cy = +todayStr().slice(0, 4); for (let y = cy + 1; y >= cy - 10; y--) years.push(y);
  let html = `<div class="card"><div class="card-h"><h3>Upload attendance</h3></div><div class="card-b">
    <div class="field" style="margin:0"><label for="upFile">Machine export (.xls or .xlsx)</label><input class="inp" type="file" id="upFile" accept=".xls,.xlsx,.csv"></div>
    <div class="hint" style="margin-top:8px">${I.info}<span>Every date column carries its own day and month, so you do not pick dates. Days that are already in the system are skipped, so overlapping exports are safe. Words typed in empty days (Absent, Sick, Maternity Leave...) become absent-day statuses.</span></div></div></div>`;
  if (u.busy) html += `<div class="small muted" style="padding:14px">Reading the file...</div>`;
  if (u.error) html += `<div class="card" style="margin-top:14px"><div class="card-b" style="color:var(--danger)">${esc(u.error)}</div></div>`;
  if (g && !u.busy && u.days.length) {
    html += `<div class="card" style="margin-top:14px"><div class="card-h row between"><div><h3>${esc(u.name)}</h3>
      <div class="sub">${u.days.length} ${u.days.length === 1 ? 'day' : 'days'} found, ${esc(fmtDayShort(u.days[0].date))} to ${esc(fmtDayShort(u.days[u.days.length - 1].date))} - ${g.people.length} people - ${u.punches.length} punches</div></div>
      <div class="field" style="margin:0"><label for="upYear" class="tiny">Year of the first column</label><select class="inp" id="upYear" style="width:auto">${years.map(y => `<option ${y === u.year ? 'selected' : ''}>${y}</option>`).join('')}</select></div></div>
      ${u.verified ? '' : `<div class="card-b" style="color:var(--warn)">The weekday labels in the file do not match ${u.year}. Check the year before importing.</div>`}
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Date</th><th>People</th><th>Punches</th><th>Status</th><th>Replace?</th></tr></thead>
      <tbody>${u.days.map(d => { const en = u.entered.has(d.date); return `<tr><td data-label="Date" class="strong">${esc(fmtDay(d.date))}</td><td data-label="People" class="tnum">${d.people}</td><td data-label="Punches" class="tnum">${d.punches}</td>
        <td data-label="Status">${en ? (u.replace.has(d.date) ? '<span class="badge b-warn">Will replace</span>' : '<span class="badge b-slate">Already entered - skipped</span>') : '<span class="badge b-ok">New</span>'}</td>
        <td data-label="Replace?">${en ? `<label class="check" style="margin:0"><input type="checkbox" data-rep="${d.date}" ${u.replace.has(d.date) ? 'checked' : ''}> replace this day</label>` : ''}</td></tr>`; }).join('')}</tbody></table></div>
      ${unknown.length ? `<div class="card-b small" style="border-top:1px solid var(--line-2)"><span class="strong">${unknown.length} ID${unknown.length === 1 ? '' : 's'} in the file ${unknown.length === 1 ? 'is' : 'are'} not in the employee list</span> and will be ignored: <span class="mono">${esc(unknown.slice(0, 12).join(', '))}${unknown.length > 12 ? ' ...' : ''}</span></div>` : ''}
      <div class="card-b row between" style="border-top:1px solid var(--line-2);flex-wrap:wrap;gap:10px"><div class="small muted">${todo.length ? todo.length + ' ' + (todo.length === 1 ? 'day' : 'days') + ' will be imported.' : 'Every day in this file is already entered.'}</div>
        <button class="btn btn-primary" id="upGo" ${todo.length ? '' : 'disabled'}>${I.check} Import ${todo.length || ''} ${todo.length === 1 ? 'day' : 'days'}</button></div></div>`;
  }
  if (!u.busy && (u.marks.length || u.marksResult)) html += attMarksCard(known);
  if (u.result) {
    const r = u.result;
    html += `<div class="card" style="margin-top:14px"><div class="card-b">${r.nothing_new ? `<div class="strong">Nothing new to import</div><div class="small muted">All ${r.days_skipped} days in the file were already entered.</div>`
      : `<div class="strong" style="color:var(--ok)">Imported ${r.days_imported} ${r.days_imported === 1 ? 'day' : 'days'}</div>
         <div class="small">${r.punches_saved} punches saved${r.days_skipped ? ', ' + r.days_skipped + ' ' + (r.days_skipped === 1 ? 'day' : 'days') + ' skipped (already entered)' : ''}${r.days_replaced ? ', ' + r.days_replaced + ' replaced' : ''}${(r.unmatched || []).length ? ', ' + r.unmatched.length + ' unknown IDs ignored' : ''}.</div>`}
      <div style="margin-top:12px"><a class="btn btn-ghost btn-sm" href="#/attendance">View attendance</a></div></div></div>`;
  }
  body.innerHTML = html;
  const f = $('#upFile'); f.onchange = () => { if (f.files[0]) attChooseFile(f.files[0]); };
  const y = $('#upYear'); if (y) y.onchange = e => { attUp.year = +e.target.value; attRefreshUpload(); };
  $$('[data-rep]').forEach(c => c.onchange = () => { c.checked ? attUp.replace.add(c.dataset.rep) : attUp.replace.delete(c.dataset.rep); paintAttUpload(); });
  const go1 = $('#upGo'); if (go1) go1.onclick = attImport;
  const go2 = $('#upMarks'); if (go2) go2.onclick = attSetMarks;
}
/* 139: the words HR typed in empty day cells, shown as the statuses they become. Only new ones are sent; the server checks again. */
function attMarksSplit(known){
  const u = attUp, out = { fresh:[], change:0, same:0, punched:0, unknown:0 };     // the file is the record: a different status is replaced
  u.marks.forEach(m => {
    const k = m.i + '|' + m.d, cur = u.setKeys.get(k);
    if (!known.has(m.i)) out.unknown++; else if (u.punchKeys.has(k)) out.punched++;
    else if (cur && cur.s === m.s && cur.n === (m.n || '')) out.same++;
    else { if (cur) out.change++; out.fresh.push(m); }
  });
  return out;
}
function attMarksCard(known){
  const u = attUp, sp = attMarksSplit(known), byWord = new Map();
  sp.fresh.forEach(m => { const k = m.w.toLowerCase(); let g = byWord.get(k); if (!g) byWord.set(k, g = { w:m.w, s:m.s, n:m.n, days:0, people:new Set() }); g.days++; g.people.add(m.i); });
  const groups = [...byWord.values()].sort((a, b) => b.days - a.days);
  const skip = [sp.same ? sp.same + ' already the same in the console' : '', sp.punched ? sp.punched + ' on days that have punches' : '',
    sp.unknown ? sp.unknown + ' for IDs not in the employee list' : '', u.weekend ? u.weekend + ' on weekends' : ''].filter(Boolean);
  let html = `<div class="card" style="margin-top:14px" data-att-marks><div class="card-h"><div><h3>Statuses typed in the file</h3>
    <div class="sub">Words such as Absent, Sick or Maternity Leave in an empty day become that day's status. The file is the record: a different status set earlier in the console is replaced. Blank cells change nothing.</div></div></div>`;
  if (groups.length) {
    html += `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>In the file</th><th>Becomes</th><th>Days</th><th>People</th></tr></thead>
      <tbody>${groups.map(g => `<tr><td data-label="In the file" class="strong">${esc(g.w)}</td>
        <td data-label="Becomes"><span class="badge ${(ABS_STATUS.find(x => x[0] === g.s) || [])[2] || 'b-slate'}">${esc(absLabel(g.s))}</span>${g.n ? ` <span class="small muted">${esc(g.n)}</span>` : ''}</td>
        <td data-label="Days" class="tnum">${g.days}</td><td data-label="People" class="tnum">${g.people.size}</td></tr>`).join('')}</tbody></table></div>`;
  }
  if (sp.change) html += `<div class="card-b small" style="border-top:1px solid var(--line-2);color:var(--warn)">${sp.change} ${sp.change === 1 ? 'day has' : 'days have'} a different status in the console now and will be changed to what the file says.</div>`;
  if (skip.length) html += `<div class="card-b small muted" style="border-top:1px solid var(--line-2)">Not set: ${esc(skip.join(', '))}.</div>`;
  if (u.marksError) html += `<div class="card-b" style="color:var(--danger)">${esc(u.marksError)}</div>`;
  if (u.marksResult) {
    const r = u.marksResult;
    html += `<div class="card-b" style="border-top:1px solid var(--line-2)"><div class="strong" style="color:var(--ok)">${r.saved} ${r.saved === 1 ? 'status' : 'statuses'} set</div>
      ${r.changed || r.kept || r.punched || r.unknown ? `<div class="small muted">${[r.changed ? r.changed + ' changed to what the file says' : '', r.kept ? r.kept + ' already the same' : '', r.punched ? r.punched + ' had punches' : '', r.unknown ? r.unknown + ' unknown IDs' : ''].filter(Boolean).join(', ')}.</div>` : ''}</div>`;
  } else {
    html += `<div class="card-b row between" style="border-top:1px solid var(--line-2);flex-wrap:wrap;gap:10px"><div class="small muted">${sp.fresh.length ? sp.fresh.length + ' ' + (sp.fresh.length === 1 ? 'day' : 'days') + ' will get a status.' : 'Nothing new to set.'}</div>
      <button class="btn btn-primary" id="upMarks" ${sp.fresh.length ? '' : 'disabled'}>${I.check} Set ${sp.fresh.length || ''} ${sp.fresh.length === 1 ? 'status' : 'statuses'}</button></div>`;
  }
  return html + `</div>`;
}
async function attSetMarks(){
  const u = attUp, known = new Set(S.employees.map(e => e.enroll_id)), fresh = attMarksSplit(known).fresh;
  if (!fresh.length) return;
  const ok = await confirmDialog('Set statuses', `Set the status of <strong>${fresh.length}</strong> ${fresh.length === 1 ? 'day' : 'days'} from the words in the file?` + (attMarksSplit(known).change ? ' Days with a different status in the console are changed to what the file says.' : ''), 'Set statuses');
  if (!ok) return;
  const btn = $('#upMarks'); if (btn) btn.disabled = true;
  try {
    const res = await api('/webhook/employees/api/attendance/marks', { method:'POST', body:{ file:u.name, marks:fresh.map(m => ({ i:m.i, d:m.d, s:m.s, n:m.n })) } });
    u.marksResult = res; u.marksError = ''; att.data = null; att.key = '';
    fresh.forEach(m => u.setKeys.set(m.i + '|' + m.d, { s:m.s, n:m.n || '' }));
    toast('Statuses set', res.saved + ' ' + (res.saved === 1 ? 'day' : 'days') + ' saved.', 'ok');
  } catch (err) { u.marksError = err.message; }
  paintAttUpload();
}
async function attImport(){
  const u = attUp, take = new Set(u.days.filter(d => !u.entered.has(d.date) || u.replace.has(d.date)).map(d => d.date));
  const punches = u.punches.filter(p => take.has(p.d));
  if (!punches.length) return;
  const ok = await confirmDialog('Import attendance', `Import <strong>${take.size}</strong> ${take.size === 1 ? 'day' : 'days'} (${punches.length} punches)?` + (u.replace.size ? ' Days marked "replace" are overwritten.' : ''), 'Import');
  if (!ok) return;
  const btn = $('#upGo'); if (btn) btn.disabled = true;
  try {
    const res = await api('/webhook/employees/api/attendance/import', { method:'POST', body:{ file:u.name, punches, replace:[...u.replace] } });
    u.result = res; att.data = null; att.key = '';
    u.grid = null; u.days = []; u.punches = []; u.entered = new Set(); u.replace = new Set(); u.error = '';
    toast('Attendance imported', res.days_imported + ' ' + (res.days_imported === 1 ? 'day' : 'days') + ' saved.', 'ok');
  } catch (err) { u.error = err.message; }
  paintAttUpload();
}

route('/attendance', () => viewAttendance('overview'));
route('/attendance/daily', () => viewAttendance('daily'));
route('/attendance/people', () => viewAttendance('people'));
route('/attendance/upload', () => viewAttendance('setup'));
route('/attendance/history', () => viewAttendance('setup'));
route('/attendance/settings', () => viewAttendance('setup'));

/* ============================================================
   Leave: requests, balances and setup; the public holidays page
   Staff request leave on the hosted form. The department manager decides from the link in their email; HR decides
   here (or anyone with edit access). Balances are worked out on the server: yearly days - approved - waiting.
   ============================================================ */
const LEAVE_FORM_URL = 'https://orangegroupsai.online/webhook/employees/leave-form';
const LV_STATUS = { pending_manager:['Waiting for manager', 'b-warn'], pending_hr:['Waiting for HR', 'b-info'], approved:['Approved', 'b-ok'], rejected:['Rejected', 'b-danger'], cancelled:['Cancelled', 'b-slate'] };
const lvBadge = s => { const x = LV_STATUS[s] || [s, 'b-slate']; return `<span class="badge ${x[1]}">${esc(x[0])}</span>`; };
const lvEnc = encodeURIComponent;
let lv = { preset:'fullyear', from:'', to:'', department:[], leaveType:'', status:'', q:'', mode:'overview', records:null, key:'', meEmail:'', types:null, bal:null, balYear:0, balEdits:{} };

function lvFiltered(){
  const s = lv, q = s.q.trim().toLowerCase();
  return (s.records || []).filter(r => deptPick(s.department, r.department) && (!s.leaveType || r.type === s.leaveType) &&
    (!s.status || (s.status === 'pending' ? String(r.status).startsWith('pending') : r.status === s.status)) &&
    (!q || String(r.name).toLowerCase().includes(q) || String(r.enroll_id).toLowerCase().includes(q) || String(r.request_no).toLowerCase().includes(q)));
}
function lvWaitingFor(r){
  if (!String(r.status).startsWith('pending')) return '';
  const st = (r.stages || []).find(x => x.stage === String(r.status).replace('pending_', ''));
  return st ? st.name : '';
}
function lvRange(r){ return r.start_date === r.end_date ? fmtDayShort(r.start_date) : fmtDayShort(r.start_date) + ' - ' + fmtDayShort(r.end_date); }
function lvNormalize(r){ return Object.assign(r, { name: properName(r.name), reliever: r.reliever ? properName(r.reliever) : r.reliever }); }

async function lvLoad(){
  const s = lv, key = s.from + '|' + s.to;
  s.records = null; lvPaint();
  try {
    const res = await api('/webhook/employees/api/leave?from=' + lvEnc(s.from) + '&to=' + lvEnc(s.to));
    s.records = (res.requests || []).map(lvNormalize); s.meEmail = String(res.me_email || '').toLowerCase(); s.key = key;
  } catch (err) { toast('Could not load leave', err.message, 'err'); s.records = []; s.key = ''; }
  lvPaintFilters(); lvPaint();
}
function lvPaintFilters(){
  const deps = [...new Set((lv.records || []).map(r => r.department).filter(Boolean))].sort();
  msRender('lvDept', 'All departments', deptOpts(deps), lv.department, v => { lv.department = v; lvPaint(); });
  const sel = $('#lvLeaveType'); if (!sel) return;
  const types = new Map((lv.records || []).map(r => [r.type, r.type_label]));
  sel.innerHTML = '<option value="">All leave types</option>' + [...types].map(([k, l]) => `<option value="${esc(k)}" ${lv.leaveType === k ? 'selected' : ''}>${esc(l)}</option>`).join('');
}
function lvCsv(){
  const cell = v => { const t = v == null ? '' : String(v); return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
  let head, data, name;
  if (lv.mode === 'balances') {
    head = ['Enroll ID', 'Name', 'Department', 'Yearly days', 'Taken', 'Waiting', 'Left'];
    data = lvBalFiltered().map(b => [b.enroll_id, b.name, b.department, b.entitled == null ? '' : b.entitled, b.taken, b.pending, b.remaining == null ? '' : b.remaining]);
    name = 'okl_leave_balances_' + lv.balYear;
  } else {
    head = ['Request', 'Enroll ID', 'Name', 'Department', 'Leave type', 'From', 'To', 'Back on', 'Working days', 'Status', 'Waiting for', 'Covered by', 'Submitted'];
    data = lvFiltered().map(r => [r.request_no, r.enroll_id, r.name, r.department, r.type_label, r.start_date, r.end_date, r.resume_date, r.days, (LV_STATUS[r.status] || [r.status])[0], lvWaitingFor(r), r.reliever, String(r.submitted_at || '').slice(0, 10)]);
    name = 'okl_leave_requests_' + lv.from + '_to_' + lv.to;
  }
  download(name + '.csv', [head.join(',')].concat(data.map(r => r.map(cell).join(','))).join('\n'), 'text/csv;charset=utf-8');
}

/* ---- the Leave page ---- */
function lvTabs(mode){ return hrTabs([['overview', 'Overview', '/leave'], ['requests', 'Requests', '/leave/requests'], ['balances', 'Balances', '/leave/balances'], ['setup', 'Setup', '/leave/setup']], mode); }
function viewLeave(mode){
  const LV = { overview: '/leave', requests: '/leave/requests', balances: '/leave/balances', setup: '/leave/setup' };
  const okPath = hrTabPath(LV[mode], Object.values(LV));   // 128
  if (!okPath) return { title:'Leave', crumb:'People', html: pageHead('Leave', '') + oklTabDenied('the Leave tabs') };
  if (okPath !== LV[mode]) { location.replace('#' + okPath); return { title:'Leave', crumb:'People', html:'' }; }
  if (!lv.to) { const r = presetRange(lv.preset); lv.from = r[0]; lv.to = r[1]; }
  lv.mode = mode;
  const extras = `<div class="field" style="margin:0"><label for="lvLeaveType">Leave type</label><select class="inp" id="lvLeaveType"><option value="">All leave types</option></select></div>
    <div class="field" style="margin:0"><label for="lvStatus">Status</label><select class="inp" id="lvStatus">${[['', 'Any status'], ['pending', 'Waiting'], ['approved', 'Approved'], ['rejected', 'Rejected'], ['cancelled', 'Cancelled']].map(([k, l]) => `<option value="${k}" ${lv.status === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`;
  const csv = mode === 'setup' || mode === 'overview' ? '' : `<button class="btn btn-ghost" id="lvCsv">${I.download} Export CSV</button>`;
  const open = `<a class="btn btn-primary" href="${esc(LEAVE_FORM_URL)}" target="_blank" rel="noopener">${I.externalLink} Request form</a>`;
  const filters = mode === 'setup' ? '' : mode === 'balances' ? lvBalFilterBar() : hrFilterBar(lv, 'lv', extras, { noType:true });
  return {
    title:'Leave', crumb:'Leave',
    html: `${pageHead('Leave', 'Staff leave requests, who is waiting to decide, and how many days everyone has left.', csv + open)}
      ${lvTabs(mode)}${filters}<div class="card"><div id="lvBody"></div></div>`,
    bind(){
      if (mode === 'setup') { lvPaintSetup(); return; }
      if (mode === 'balances') { lvBindBalances(); $('#lvCsv').onclick = lvCsv; return; }
      bindHrFilters(lv, 'lv', lvLoad, lvPaint);
      $('#lvLeaveType').onchange = e => { lv.leaveType = e.target.value; lvPaint(); };
      $('#lvStatus').onchange = e => { lv.status = e.target.value; lvPaint(); };
      msRender('lvDept', 'All departments', [], lv.department, () => {});
      if ($('#lvCsv')) $('#lvCsv').onclick = lvCsv;
      if (lv.records && lv.key === lv.from + '|' + lv.to) { lvPaintFilters(); lvPaint(); } else lvLoad();
    },
  };
}
function lvPaint(){
  const box = $('#lvBody'); if (!box || lv.mode === 'balances' || lv.mode === 'setup') return;
  if (!lv.records) { box.innerHTML = `<div class="small muted" style="padding:14px">Loading...</div>`; return; }
  const rows = lvFiltered(), today = todayStr();
  if (lv.mode === 'requests') {
    if (!rows.length) { box.innerHTML = `<div class="small muted" style="padding:14px">No leave requests match these filters.</div>`; return; }
    box.innerHTML = `<div class="small muted" style="padding:12px 14px 0">Click a request to see its route and decisions.</div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Request</th><th>Name</th><th>Leave</th><th>Dates</th><th>Days</th><th>Status</th><th>Waiting for</th></tr></thead>
      <tbody>${rows.map(r => `<tr class="clickable" onclick="go('/leave/review/${esc(r.request_no)}')"><td data-label="Request" class="mono small">${esc(r.request_no)}</td>
        <td data-label="Name"><div class="strong">${esc(r.name)}</div><div class="tiny muted">${esc(r.department || '')}</div></td><td data-label="Leave">${esc(r.type_label)}</td><td data-label="Dates">${esc(lvRange(r))}</td>
        <td data-label="Days" class="tnum strong">${esc(r.days)}</td><td data-label="Status">${lvBadge(r.status)}</td><td data-label="Waiting for" class="small">${esc(lvWaitingFor(r) || '--')}</td></tr>`).join('')}</tbody></table></div>
      <div class="small muted" style="padding:12px 14px">${rows.length} ${rows.length === 1 ? 'request' : 'requests'}.</div>`;
    return;
  }
  // overview
  const waitHR = rows.filter(r => r.status === 'pending_hr'), waitMgr = rows.filter(r => r.status === 'pending_manager'), approved = rows.filter(r => r.status === 'approved');
  const now = approved.filter(r => r.start_date <= today && r.end_date >= today), soon = approved.filter(r => r.start_date > today && r.start_date <= addDays(today, 30)).sort((a, b) => a.start_date < b.start_date ? -1 : 1);
  const byType = new Map(); approved.forEach(r => byType.set(r.type_label, (byType.get(r.type_label) || 0) + r.days));
  const typeRows = [...byType].sort((a, b) => b[1] - a[1]), maxT = Math.max(1, ...typeRows.map(x => x[1]));
  const line = (r, extra) => `<a class="row between" href="#/leave/review/${esc(r.request_no)}" style="text-decoration:none;color:inherit;padding:8px 0;border-bottom:1px solid var(--line);gap:10px"><div style="min-width:0"><div class="strong">${esc(r.name)}</div><div class="tiny muted">${esc(r.type_label)} - ${esc(lvRange(r))}</div></div><div class="small muted" style="white-space:nowrap">${extra}</div></a>`;
  const list = (items, empty, extra) => items.length ? items.slice(0, 8).map(r => line(r, extra(r))).join('') + (items.length > 8 ? `<div class="small muted" style="padding-top:8px">and ${items.length - 8} more in Requests</div>` : '') : `<div class="small muted">${empty}</div>`;
  box.innerHTML = `<div class="card-b">
    <div class="grid g4" style="margin-bottom:18px">
      ${statCard('Waiting for HR', waitHR.length, waitHR.length ? 'needs a decision' : 'nothing waiting', 'check', waitHR.length ? 'warn' : 'ok', '', 'Leave requests that now need HR\'s decision.')}
      ${statCard('Waiting for managers', waitMgr.length, 'decided from their email', 'clock', 'info', '', 'Leave requests waiting for the person\'s manager, who decides from the e-mail link.')}
      ${statCard('On leave today', now.length, 'approved leave', 'users', 'brand')}
      ${statCard('Starting in 30 days', soon.length, 'approved leave', 'activity', 'ok')}
    </div>
    <div class="grid g2">
      <div><div class="strong" style="margin-bottom:6px">Waiting for HR</div>${list(waitHR, 'Nothing is waiting for HR.', r => esc(r.days) + ' day' + (r.days === 1 ? '' : 's'))}</div>
      <div><div class="strong" style="margin-bottom:6px">On leave now and coming up</div>${list(now.concat(soon), 'Nobody is on leave in the next 30 days.', r => r.start_date <= today ? 'back ' + esc(fmtDayShort(r.resume_date || r.end_date)) : 'from ' + esc(fmtDayShort(r.start_date)))}</div>
    </div>
    <div class="strong" style="margin:20px 0 8px">Approved days by leave type</div>
    <div class="stack" style="gap:11px">${typeRows.length ? typeRows.map(([l, n]) => `<div><div class="row between small"><span class="strong">${esc(l)}</span><span class="muted">${n} day${n === 1 ? '' : 's'}</span></div><div class="bar" style="margin-top:4px"><i style="width:${Math.round(n / maxT * 100)}%"></i></div></div>`).join('') : '<div class="small muted">No approved leave in this period.</div>'}</div></div>`;
}
route('/leave', () => viewLeave('overview'));
route('/leave/requests', () => viewLeave('requests'));
route('/leave/balances', () => viewLeave('balances'));
route('/leave/setup', () => viewLeave('setup'));

/* ---- Balances ---- */
function lvBalFilterBar(){
  const yr = +todayStr().slice(0, 4), year = lv.balYear || yr;
  return `<div class="row filter-bar" style="margin-bottom:14px">
    <div class="field" style="margin:0"><label for="lbYear">Year</label><select class="inp" id="lbYear">${[yr - 1, yr, yr + 1].map(y => `<option value="${y}" ${y === year ? 'selected' : ''}>${y}</option>`).join('')}</select></div>
    <div class="field" style="margin:0"><label>Department</label><div id="lbDept"></div></div>
    <div class="field" style="margin:0"><label for="lbQ">Person</label><input class="inp" id="lbQ" placeholder="Search name or ID" value="${esc(lv.q)}"></div></div>`;
}
function lvBalFiltered(){
  const q = lv.q.trim().toLowerCase();
  return (lv.bal || []).filter(b => deptPick(lv.department, b.department) && (!q || String(b.name).toLowerCase().includes(q) || String(b.enroll_id).toLowerCase().includes(q)));
}
async function lvLoadBalances(){
  const box = $('#lvBody'); if (box) box.innerHTML = `<div class="small muted" style="padding:14px">Loading...</div>`;
  lv.bal = null; lv.balEdits = {};
  try { const res = await api('/webhook/employees/api/leave/balances?year=' + lvEnc(lv.balYear)); lv.bal = (res.rows || []).map(b => Object.assign(b, { name: properName(b.name) })).sort(byEnroll); }
  catch (err) { toast('Could not load balances', err.message, 'err'); lv.bal = []; }
  lvPaintBalances();
}
function lvBindBalances(){
  if (!lv.balYear) lv.balYear = +todayStr().slice(0, 4);
  $('#lbYear').onchange = e => { lv.balYear = +e.target.value; lvLoadBalances(); };
  $('#lbQ').oninput = debounce(e => { lv.q = e.target.value; lvPaintBalances(); }, 150);
  const deps = [...new Set((lv.bal || []).map(b => b.department).filter(Boolean))].sort();
  msRender('lbDept', 'All departments', deptOpts(deps), lv.department, v => { lv.department = v; lvPaintBalances(); });
  if (lv.bal) lvPaintBalances(); else lvLoadBalances();
}
function lvPaintBalances(){
  const box = $('#lvBody'); if (!box || lv.mode !== 'balances') return;
  if (!lv.bal) return;
  const deps = [...new Set(lv.bal.map(b => b.department).filter(Boolean))].sort();
  msRender('lbDept', 'All departments', deptOpts(deps), lv.department, v => { lv.department = v; lvPaintBalances(); });
  const rows = lvBalFiltered(), canEdit = canEditHere(), unset = lv.bal.filter(b => b.entitled == null).length;
  if (!rows.length) { box.innerHTML = `<div class="small muted" style="padding:14px">No staff match these filters.</div>`; return; }
  const dirty = Object.keys(lv.balEdits).length;
  box.innerHTML = `<div class="card-b row between" style="flex-wrap:wrap;gap:10px"><div class="small muted">${unset ? `<b>${unset}</b> staff have no yearly days set yet, so they cannot request annual leave. ` : ''}Left = yearly days - approved - waiting. ${hInfo('Yearly days = the annual leave set for the person for this year.\nLeft = yearly days - approved (taken) - waiting, so days already asked for cannot be asked for twice.\nWithout yearly days set, the person cannot request annual leave.')} Staff only; casual workers are not listed.</div>
      ${canEdit ? `<div class="row" style="gap:8px"><button class="btn btn-ghost btn-sm" id="lbFill">Fill empty with...</button><button class="btn btn-primary btn-sm" id="lbSave" ${dirty ? '' : 'disabled'}>${I.check} Save ${dirty ? '(' + dirty + ')' : 'changes'}</button></div>` : ''}</div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th>Department</th><th>Yearly days</th><th>Taken</th><th>Waiting</th><th>Left</th></tr></thead>
    <tbody>${rows.map(b => { const ed = lv.balEdits[b.enroll_id]; const v = ed !== undefined ? ed : b.entitled; const left = v === '' || v == null ? null : Number(v) - b.taken - b.pending;
      return `<tr><td data-label="Name"><div class="strong">${esc(b.name)}</div><div class="tiny muted mono">${esc(b.enroll_id)}</div></td><td data-label="Department">${esc(b.department || '--')}</td>
        <td data-label="Yearly days">${canEdit ? `<input class="inp" type="number" min="0" max="366" style="width:90px" data-ent="${esc(b.enroll_id)}" value="${v == null ? '' : esc(v)}" placeholder="not set">` : (b.entitled == null ? '<span class="muted">not set</span>' : esc(b.entitled))}</td>
        <td data-label="Taken" class="tnum">${b.taken}</td><td data-label="Waiting" class="tnum">${b.pending}</td><td data-label="Left" class="tnum strong" ${left != null && left < 0 ? 'style="color:var(--danger,#b3261e)"' : ''}>${left == null ? '--' : left}</td></tr>`; }).join('')}</tbody></table></div>`;
  if (canEdit) {
    $$('[data-ent]', box).forEach(inp => inp.onchange = () => {
      const id = inp.dataset.ent, orig = (lv.bal.find(b => b.enroll_id === id) || {}).entitled, val = inp.value.trim();
      if (String(val) === String(orig == null ? '' : orig)) delete lv.balEdits[id]; else lv.balEdits[id] = val;
      lvPaintBalances();
    });
    $('#lbFill').onclick = () => lvFillEmpty();
    $('#lbSave').onclick = lvSaveEntitlements;
  }
}
function lvFillEmpty(){
  openModal({ title:'Fill empty yearly days', size:'narrow', sub:'Only staff with nothing set are changed. You can still edit each person afterwards.',
    body:`<div class="field"><label for="lfDays">Days per year</label><input class="inp" id="lfDays" type="number" min="0" max="366" placeholder="e.g. 20"></div><div class="err-msg hide" data-err="lfDays"></div>`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>Fill</button>`,
    onMount:(w, close) => { $('[data-save]', w).onclick = () => {
      clearErrors(w); const n = Number($('#lfDays', w).value);
      if ($('#lfDays', w).value.trim() === '' || !Number.isFinite(n) || n < 0 || n > 366) return setErr('lfDays', 'Enter a number between 0 and 366.', w);
      lvBalFiltered().filter(b => b.entitled == null && lv.balEdits[b.enroll_id] === undefined).forEach(b => { lv.balEdits[b.enroll_id] = String(Math.round(n)); });
      close(); lvPaintBalances();
    }; } });
}
async function lvSaveEntitlements(){
  const items = Object.entries(lv.balEdits).map(([enroll_id, v]) => ({ enroll_id, days: v === '' ? null : Number(v) }));
  if (!items.length) return;
  const btn = $('#lbSave'); btn.disabled = true;
  try { await api('/webhook/employees/api/leave/entitlement', { method:'POST', body:{ items } }); toast('Saved', items.length + ' yearly leave value' + (items.length === 1 ? '' : 's') + ' updated.', 'ok'); await lvLoadBalances(); }
  catch (err) { toast('Could not save', err.message, 'err'); btn.disabled = false; }
}

/* ---- Setup: leave types ---- */
async function lvPaintSetup(){
  const box = $('#lvBody'); if (!box) return;
  box.innerHTML = `<div class="small muted" style="padding:14px">Loading...</div>`;
  let setup;
  try { setup = await api('/webhook/employees/api/leave/setup'); } catch (err) { box.innerHTML = `<div class="small muted" style="padding:14px">${esc(err.message)}</div>`; return; }
  lv.types = (setup.types || []).map(t => Object.assign({}, t));
  const canEdit = canEditHere();
  const num = v => v == null || v === '' ? '' : esc(v), dis = canEdit ? '' : 'disabled';
  const row = (t, i) => `<tr data-i="${i}"><td data-label="Name"><input class="inp" data-f="label" value="${esc(t.label)}" maxlength="60" ${dis} style="min-width:150px"><div class="tiny muted mono" style="margin-top:3px">${t.isNew && canEdit ? `<input class="inp" data-f="key" value="${esc(t.key)}" maxlength="30" placeholder="key e.g. study" style="width:130px">` : esc(t.key)}</div></td>
      <td data-label="Counts against yearly days"><input type="checkbox" data-f="deducts" ${t.deducts ? 'checked' : ''} ${dis}></td>
      <td data-label="Most days in one request"><input class="inp" type="number" min="0" data-f="max_days" value="${num(t.max_days)}" ${dis} style="width:68px"></td>
      <td data-label="Most days in a year"><input class="inp" type="number" min="0" data-f="yearly_cap" value="${num(t.yearly_cap)}" ${dis} style="width:68px"></td>
      <td data-label="Notice (days)"><input class="inp" type="number" min="0" data-f="notice_days" value="${num(t.notice_days)}" ${dis} style="width:68px"></td>
      <td data-label="Only after annual is used"><input type="checkbox" data-f="after_annual" ${t.after_annual ? 'checked' : ''} ${dis}></td>
      <td data-label="Certificate"><input type="checkbox" data-f="needs_certificate" ${t.needs_certificate ? 'checked' : ''} ${dis}></td>
      <td data-label="Active"><input type="checkbox" data-f="active" ${t.active !== false ? 'checked' : ''} ${dis}></td>
      <td data-label="Note shown to staff"><input class="inp" data-f="note" value="${esc(t.note || '')}" maxlength="300" ${dis} style="min-width:170px"></td></tr>`;
  box.innerHTML = `<div class="card-b"><div class="strong">Leave types and rules</div>
    <div class="small muted" style="margin:4px 0 12px">These rules are checked when someone requests leave. Leave a number empty for no limit. A type that already has requests cannot be removed: switch it to inactive instead.${canEdit ? '' : ' Only people with edit access can change them.'}</div>
    <div class="tbl-wrap"><table class="tbl" id="lvTypes"><thead><tr><th>Name</th><th title="Days taken come off the person's yearly leave days">Deducts</th><th title="Most working days in one request">Max per request</th><th title="Most working days in one calendar year">Max per year</th><th title="Days of notice needed before the first day">Notice days</th><th title="Only allowed once the annual leave days are used up">After annual</th><th title="Staff are reminded a medical certificate is needed">Certificate</th><th>Active</th><th>Note shown to staff</th></tr></thead>
    <tbody>${lv.types.map(row).join('')}</tbody></table></div>
    ${canEdit ? `<div class="row" style="gap:8px;margin-top:12px"><button class="btn btn-ghost" id="ltAdd">${I.plus} Add leave type</button><button class="btn btn-primary" id="ltSave">${I.check} Save leave types</button></div><div class="err-msg hide" id="ltErr" style="margin-top:8px"></div>` : ''}
    <div class="small muted" style="margin-top:18px">Who approves: the department manager of the person's department, then HR (${esc(setup.hr_department || 'Business Support/HR')}). Managers' own requests go to the plant head first. Approvers are maintained in the Users console (Approvers tab). Public holidays that do not count as leave days are set on the <a href="#/holidays">Public holidays</a> page.</div></div>`;
  if (!canEdit) return;
  const read = () => $$('#lvTypes tbody tr').map((tr, i) => {
    const t = lv.types[i], g = f => tr.querySelector('[data-f="' + f + '"]'), n = f => g(f).value.trim() === '' ? null : Number(g(f).value);
    return Object.assign({}, t, { label: g('label').value.trim(), key: t.isNew ? (g('key').value.trim().toLowerCase()) : t.key, deducts: g('deducts').checked, max_days: n('max_days'), yearly_cap: n('yearly_cap'), notice_days: n('notice_days'),
      after_annual: g('after_annual').checked, needs_certificate: g('needs_certificate').checked, active: g('active').checked, note: g('note').value.trim() });
  });
  $('#ltAdd').onclick = () => { lv.types = read(); lv.types.push({ key:'', label:'', active:true, isNew:true }); $('#lvTypes tbody').innerHTML = lv.types.map(row).join(''); };
  $('#ltSave').onclick = async () => {
    const types = read().map(t => { const o = Object.assign({}, t); delete o.isNew; return o; }), err = $('#ltErr'); err.classList.add('hide');
    const bad = types.find(t => !t.label || !/^[a-z0-9_]{2,30}$/.test(t.key));
    if (bad) { err.textContent = 'Every leave type needs a name and a key of 2-30 letters, numbers or underscores.'; err.classList.remove('hide'); return; }
    const btn = $('#ltSave'); btn.disabled = true;
    try { await api('/webhook/employees/api/leave/types', { method:'POST', body:{ types } }); toast('Leave types saved', 'The new rules apply to the next request.', 'ok'); lvPaintSetup(); }
    catch (e) { err.textContent = e.message; err.classList.remove('hide'); btn.disabled = false; }
  };
}

/* ---- One request: route, decisions, decide, cancel, print ---- */
let lvReview = null;
function viewLeaveReview(p){
  const no = decodeURIComponent(p.no || '');
  return {
    title:'Leave request', crumb:'Leave',
    html: `<div class="no-print" style="margin-bottom:10px"><a class="btn btn-ghost btn-sm" href="#/leave/requests">${I.chevL} All requests</a></div><div id="lrBody"><div class="small muted">Loading...</div></div>`,
    bind: async () => {
      try {
        const res = await api('/webhook/employees/api/leave?no=' + lvEnc(no));
        lv.meEmail = String(res.me_email || '').toLowerCase();
        lvReview = (res.requests || []).map(lvNormalize)[0] || null;
      } catch (err) { lvReview = null; toast('Could not load the request', err.message, 'err'); }
      lvPaintReview(no);
    },
  };
}
function lvStageState(r, st){
  const dec = (r.decisions || []).filter(d => d.stage === st.stage).pop();
  if (dec) return { label: dec.decision === 'approved' ? 'Approved' : 'Rejected', cls: dec.decision === 'approved' ? 'b-ok' : 'b-danger', dec };
  if (r.status === 'pending_' + st.stage) return { label:'Waiting', cls:'b-warn' };
  if (['rejected', 'cancelled'].includes(r.status)) return { label:'Not reached', cls:'b-slate' };
  return { label:'Next', cls:'b-slate' };
}
function lvCanDecide(r){
  if (!String(r.status).startsWith('pending')) return null;
  const stage = String(r.status).replace('pending_', ''), st = (r.stages || []).find(x => x.stage === stage);
  if (!st) return null;
  const editor = canEditHere(), mine = !!lv.meEmail && lv.meEmail === String(st.email || '').toLowerCase();
  return (editor || mine) ? { stage, st, editor, mine } : null;
}
function lvPaintReview(no){
  const box = $('#lrBody'); if (!box) return;
  const r = lvReview;
  if (!r) { box.innerHTML = `<div class="card"><div class="card-b">${emptyState('alert', 'Request not found', 'There is no leave request ' + esc(no) + '.', `<a class="btn btn-primary" href="#/leave/requests">All requests</a>`)}</div></div>`; return; }
  const can = lvCanDecide(r), canCancel = canEditHere() && ['pending_manager', 'pending_hr', 'approved'].includes(r.status);
  const kv = (k, v) => `<div><div class="tiny muted" style="text-transform:uppercase;letter-spacing:.03em">${k}</div><div>${v}</div></div>`;
  box.innerHTML = `<div class="card"><div class="card-b">
      <div class="row between" style="flex-wrap:wrap;gap:10px"><div><div class="tiny muted mono">${esc(r.request_no)}</div><h2 style="margin:2px 0 0">${esc(r.name)}</h2><div class="small muted">${esc(r.role || '')}${r.role && r.department ? ', ' : ''}${esc(r.department || '')} - ${esc(r.enroll_id)}</div></div>
        <div class="row no-print" style="gap:8px">${lvBadge(r.status)}<button class="btn btn-ghost btn-sm" id="lrPrint">${I.download} Print</button></div></div>
      <div class="grid g3" style="margin-top:16px;gap:14px">${kv('Leave', esc(r.type_label))}${kv('From', esc(fmtDay(r.start_date)))}${kv('To', esc(fmtDay(r.end_date)))}${kv('Working days', '<b>' + esc(r.days) + '</b>')}${kv('Back on', esc(r.resume_date ? fmtDay(r.resume_date) : '--'))}${kv('Covered by', esc(r.reliever || '--'))}${kv('Contact address', esc(r.contact_address || '--'))}${kv('Phone', esc(r.phone_number || '--'))}${kv('Submitted', esc(fmtWhen(r.submitted_at)))}</div>
      ${r.notes ? `<div style="margin-top:14px">${kv('Notes', esc(r.notes))}</div>` : ''}</div></div>
    <div class="card" style="margin-top:14px"><div class="card-b"><div class="strong" style="margin-bottom:10px">Approval route</div>
      ${(r.stages || []).map(st => { const s = lvStageState(r, st); return `<div class="row between" style="gap:10px;padding:9px 0;border-bottom:1px solid var(--line);flex-wrap:wrap"><div><div class="strong">${esc(st.name)}</div><div class="tiny muted">${esc(st.label || st.stage)}</div>${s.dec ? `<div class="small" style="margin-top:4px">${s.dec.comment ? '"' + esc(s.dec.comment) + '" - ' : ''}<span class="muted">${esc(s.dec.by || '')}, ${esc(fmtWhen(s.dec.at))}, ${s.dec.via === 'email' ? 'from email' : 'in the console'}</span></div>` : ''}</div><span class="badge ${s.cls}">${s.label}</span></div>`; }).join('')}
      ${(r.decisions || []).filter(d => d.stage === 'cancel').map(d => `<div class="small" style="padding-top:10px"><span class="badge b-slate">Cancelled</span> ${d.comment ? esc(d.comment) + ' - ' : ''}<span class="muted">${esc(d.by || '')}, ${esc(fmtWhen(d.at))}</span></div>`).join('')}</div></div>
    ${can || canCancel ? `<div class="card no-print" style="margin-top:14px"><div class="card-b">
      ${can ? `<div class="strong" style="margin-bottom:4px">Your decision</div><div class="small muted" style="margin-bottom:10px">${can.mine ? 'This request is waiting for you.' : 'You are deciding on behalf of ' + esc(can.st.name) + ' (' + esc(can.st.label || can.stage) + ') because you have edit access.'}</div>
        <div class="field"><label for="lrComment">Comment <span class="muted">(required when rejecting)</span></label><textarea class="inp" id="lrComment" rows="2" maxlength="500"></textarea></div><div class="err-msg hide" data-err="lrComment"></div>
        <div class="row" style="gap:8px"><button class="btn btn-primary" id="lrApprove">${I.check} Approve</button><button class="btn btn-danger" id="lrReject">Reject</button></div>` : ''}
      ${canCancel ? `<div class="${can ? 'small muted' : ''}" style="margin-top:${can ? 16 : 0}px"><button class="btn btn-ghost btn-sm" id="lrCancel">Cancel this request</button> <span class="small muted">Gives the days back. Cannot be undone.</span></div>` : ''}</div></div>` : ''}`;
  $('#lrPrint').onclick = () => lvPrint(r);
  if (can) {
    const decide = async (decision) => {
      const comment = $('#lrComment').value.trim(); clearErrors(box);
      if (decision === 'rejected' && comment.length < 3) return setErr('lrComment', 'Please give a reason when rejecting.', box);
      $('#lrApprove').disabled = true; $('#lrReject').disabled = true;
      try { const res = await api('/webhook/employees/api/leave/decide', { method:'POST', body:{ request: r.request_no, stage: can.stage, decision, comment } }); toast(decision === 'approved' ? 'Approved' : 'Rejected', res.message || '', 'ok'); viewLeaveReview({ no: r.request_no }).bind(); }
      catch (err) { setErr('lrComment', err.message, box); $('#lrApprove').disabled = false; $('#lrReject').disabled = false; }
    };
    $('#lrApprove').onclick = () => decide('approved'); $('#lrReject').onclick = () => decide('rejected');
  }
  if (canCancel) $('#lrCancel').onclick = async () => {
    if (!await confirmDialog('Cancel this request?', 'The request stops counting and any days it used go back to ' + esc(r.name) + '.', 'Cancel request', 'danger')) return;
    try { await api('/webhook/employees/api/leave/cancel', { method:'POST', body:{ request: r.request_no, reason: 'Cancelled in the console' } }); toast('Cancelled', r.request_no + ' was cancelled.', 'ok'); viewLeaveReview({ no: r.request_no }).bind(); }
    catch (err) { toast('Could not cancel', err.message, 'err'); }
  };
}
route('/leave/review/:no', p => viewLeaveReview(p));
function lvPrint(r){
  const w = window.open('', '_blank'); if (!w) { toast('Pop-up blocked', 'Allow pop-ups for this site to print.', 'err'); return; }
  const row = (k, v) => `<tr><th>${k}</th><td>${v}</td></tr>`;
  const sig = (r.stages || []).map(st => { const s = lvStageState(r, st); return `<div class="sig"><div class="line"></div><div><b>${esc(st.name)}</b> (${esc(st.label || st.stage)})</div><div class="muted">${s.dec ? esc(s.label) + ', ' + esc(fmtWhen(s.dec.at)) + (s.dec.comment ? ' - ' + esc(s.dec.comment) : '') : esc(s.label)}</div></div>`; }).join('');
  w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(r.request_no)}</title><style>
    body{font-family:Arial,Helvetica,sans-serif;color:#1c2321;margin:28px;font-size:13px} h1{font-family:Georgia,serif;font-size:22px;margin:14px 0 4px} .muted{color:#565e6b} .brand{font-size:11px;font-weight:700;letter-spacing:.16em}
    table{border-collapse:collapse;width:100%;margin:14px 0} th,td{border:1px solid #c9c2b2;padding:7px 10px;text-align:left;vertical-align:top} th{width:30%;background:#f6f4ee;font-size:11px;text-transform:uppercase;letter-spacing:.03em}
    .sigs{display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-top:40px} .sig .line{border-top:1px solid #1c2321;margin-bottom:6px;height:40px} hr{border:0;border-top:3px double #1c2321;margin:10px 0}
  </style></head><body><img src="https://okl.orangegroupsai.online/logo.png" height="52" alt=""><div class="brand">ORANGE KALBE LIMITED</div><hr><h1>Leave request ${esc(r.request_no)}</h1><div class="muted">Status: ${esc((LV_STATUS[r.status] || [r.status])[0])}</div>
    <table>${row('Name', esc(r.name) + ' (' + esc(r.enroll_id) + ')')}${row('Department / role', esc(r.department || '') + (r.role ? ', ' + esc(r.role) : ''))}${row('Type of leave', esc(r.type_label))}${row('First day', esc(fmtDay(r.start_date)))}${row('Last day', esc(fmtDay(r.end_date)))}
    ${row('Working days', esc(r.days))}${row('Back on', esc(r.resume_date ? fmtDay(r.resume_date) : ''))}${row('Covered by', esc(r.reliever || ''))}${row('Contact address', esc(r.contact_address || ''))}${row('Phone', esc(r.phone_number || ''))}${row('Notes', esc(r.notes || ''))}${row('Submitted', esc(fmtWhen(r.submitted_at)))}</table>
    <div class="sigs">${sig}</div><script>window.onload=function(){window.print();}<\/script></body></html>`);
  w.document.close();
}

/* ============================================================
   Public holidays: one calendar, filled in by HR. Leave uses it to count working days.
   ============================================================ */
const HOL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const HOL_FIXED = [['01-01', "New Year's Day"], ['05-01', "Workers' Day"], ['06-12', 'Democracy Day'], ['10-01', 'Independence Day'], ['12-25', 'Christmas Day'], ['12-26', 'Boxing Day']];
let hol = { year: 0, rows: null };
async function holLoad(){
  if (!hol.year) hol.year = +todayStr().slice(0, 4);
  hol.rows = null; holPaint();
  try { const res = await api('/webhook/employees/api/holidays?year=' + hol.year); hol.rows = new Map((res.holidays || []).map(h => [h.date, h.name])); }
  catch (err) { toast('Could not load holidays', err.message, 'err'); hol.rows = new Map(); }
  holPaint();
}
function holCsv(){
  const cell = v => /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
  const rows = [...(hol.rows || new Map())].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([d, n]) => [d, new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday:'long', timeZone:'UTC' }), n]);
  download('okl_public_holidays_' + hol.year + '.csv', [['Date', 'Day', 'Holiday'].join(',')].concat(rows.map(r => r.map(cell).join(','))).join('\n'), 'text/csv;charset=utf-8');
}
function viewHolidays(){
  if (!hol.year) hol.year = +todayStr().slice(0, 4);
  const canEdit = canEditHere(), yr = +todayStr().slice(0, 4);
  return {
    title:'Public holidays', crumb:'Salary',
    html: `${pageHead('Public holidays', 'Days that are not working days. Leave requests and the salary estimate use this calendar, and the system sends no reminders on these days. Click a day to mark it.', `<button class="btn btn-ghost" id="hlCsv">${I.download} Export CSV</button>`)}
      <div class="row filter-bar" style="margin-bottom:14px"><div class="field" style="margin:0"><label for="hlYear">Year</label><select class="inp" id="hlYear">${[yr - 1, yr, yr + 1, yr + 2].map(y => `<option value="${y}" ${y === hol.year ? 'selected' : ''}>${y}</option>`).join('')}</select></div>
        ${canEdit ? `<div class="row" style="gap:8px;align-self:flex-end"><button class="btn btn-ghost" id="hlPeriod">${I.plus} Add a period</button><button class="btn btn-ghost" id="hlFixed">${I.plus} Add the fixed-date holidays</button></div>` : '<div class="small muted" style="align-self:flex-end">Only people with edit access can change the calendar.</div>'}</div>
      <div class="grid g3-hol"><div id="hlCal"></div><div class="card"><div class="card-b"><div class="strong" style="margin-bottom:8px">Holidays in <span id="hlYearLbl"></span></div><div id="hlList"></div></div></div></div>`,
    bind(){
      $('#hlYear').onchange = e => { hol.year = +e.target.value; holLoad(); };
      $('#hlCsv').onclick = holCsv;
      if (canEdit) { $('#hlPeriod').onclick = holAddPeriod; $('#hlFixed').onclick = holAddFixed; }
      holLoad();
    },
  };
}
route('/holidays', () => viewHolidays());
function holPaint(){
  const cal = $('#hlCal'); if (!cal) return;
  if (!hol.rows) { cal.innerHTML = `<div class="small muted" style="padding:14px">Loading...</div>`; return; }
  const canEdit = canEditHere(), today = todayStr(), pad = n => String(n).padStart(2, '0');
  $('#hlYearLbl').textContent = hol.year;
  cal.innerHTML = `<div class="hol-grid">${HOL_MONTHS.map((mn, m) => {
    const first = new Date(Date.UTC(hol.year, m, 1)), lead = (first.getUTCDay() + 6) % 7, days = new Date(Date.UTC(hol.year, m + 1, 0)).getUTCDate();
    const cells = Array.from({ length: lead }, () => '<i></i>').concat(Array.from({ length: days }, (_, k) => {
      const d = k + 1, iso = `${hol.year}-${pad(m + 1)}-${pad(d)}`, name = hol.rows.get(iso), wk = new Date(iso + 'T12:00:00Z').getUTCDay(), weekend = wk === 0 || wk === 6;
      return `<button type="button" class="hol-day ${name ? 'on' : ''} ${weekend ? 'we' : ''} ${iso === today ? 'today' : ''}" data-d="${iso}" title="${name ? esc(name) : ''}" ${canEdit ? '' : 'tabindex="-1"'}>${d}</button>`;
    }));
    return `<div class="hol-month"><div class="hol-mh">${mn}</div><div class="hol-wd"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div><div class="hol-days">${cells.join('')}</div></div>`;
  }).join('')}</div>`;
  const list = [...hol.rows].sort((a, b) => a[0] < b[0] ? -1 : 1);
  $('#hlList').innerHTML = list.length ? `<div class="tbl-wrap"><table class="tbl"><tbody>${list.map(([d, n]) => `<tr><td data-label="Date" class="strong" style="white-space:nowrap">${esc(fmtDayShort(d))}</td><td data-label="Holiday">${esc(n)}</td>${canEdit ? `<td><button class="btn btn-ghost btn-sm" data-rm="${d}" aria-label="Remove">${I.x}</button></td>` : ''}</tr>`).join('')}</tbody></table></div>` : `<div class="small muted">No holidays marked for ${hol.year} yet.${canEdit ? ' Click a day on the calendar, or add a period.' : ''}</div>`;
  if (canEdit) {
    $$('.hol-day', cal).forEach(b => b.onclick = () => holEditDay(b.dataset.d));
    $$('[data-rm]', $('#hlList')).forEach(b => b.onclick = () => holSave([], [b.dataset.rm], 'Removed'));
  }
}
async function holSave(add, remove, doneLabel){
  try { await api('/webhook/employees/api/holidays/save', { method:'POST', body:{ add, remove } }); toast(doneLabel || 'Saved', '', 'ok'); await holLoad(); return true; }
  catch (err) { toast('Could not save', err.message, 'err'); return false; }
}
function holEditDay(iso){
  const name = hol.rows.get(iso) || '';
  openModal({ title: fmtDay(iso), size:'narrow', sub: name ? 'Rename or remove this public holiday.' : 'Mark this day as a public holiday.',
    body:`<div class="field"><label for="hdName">Holiday name</label><input class="inp" id="hdName" maxlength="100" value="${esc(name)}" placeholder="e.g. Independence Day"></div><div class="err-msg hide" data-err="hdName"></div>`,
    footer:`${name ? `<button class="btn btn-danger" data-rm style="margin-right:auto">Remove</button>` : ''}<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Save</button>`,
    onMount:(w, close) => {
      $('[data-save]', w).onclick = async () => { clearErrors(w); const v = $('#hdName', w).value.trim(); if (!v) return setErr('hdName', 'Enter a name.', w); if (await holSave([{ date: iso, name: v }], [], 'Holiday saved')) close(); };
      const rm = $('[data-rm]', w); if (rm) rm.onclick = async () => { if (await holSave([], [iso], 'Holiday removed')) close(); };
    } });
}
function holAddPeriod(){
  openModal({ title:'Add a period', size:'narrow', sub:'Every day in the range is marked with this name (for example Eid, 2 days).',
    body:`<div class="grid g2"><div class="field"><label for="hpFrom">From</label><input class="inp" type="date" id="hpFrom" value="${hol.year}-01-01"></div><div class="field"><label for="hpTo">To</label><input class="inp" type="date" id="hpTo" value="${hol.year}-01-01"></div></div>
      <div class="field"><label for="hpName">Holiday name</label><input class="inp" id="hpName" maxlength="100" placeholder="e.g. Eid-el-Fitr"></div>
      <label class="check"><input type="checkbox" id="hpSkip" checked> Skip Saturdays and Sundays</label><div class="err-msg hide" data-err="hpName"></div>`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Add</button>`,
    onMount:(w, close) => { $('[data-save]', w).onclick = async () => {
      clearErrors(w); const a = $('#hpFrom', w).value, b = $('#hpTo', w).value, name = $('#hpName', w).value.trim(), skip = $('#hpSkip', w).checked;
      if (!a || !b || b < a) return setErr('hpName', 'Pick a valid range (the last day cannot be before the first).', w);
      if (!name) return setErr('hpName', 'Enter a name.', w);
      const add = []; for (let d = a, n = 0; d <= b && n < 60; d = addDays(d, 1), n++) { const wk = new Date(d + 'T12:00:00Z').getUTCDay(); if (!(skip && (wk === 0 || wk === 6))) add.push({ date: d, name }); }
      if (!add.length) return setErr('hpName', 'Those dates are all weekend days.', w);
      if (await holSave(add, [], add.length + ' day' + (add.length === 1 ? '' : 's') + ' added')) close();
    }; } });
}
function holAddFixed(){
  const add = HOL_FIXED.map(([md, name]) => ({ date: hol.year + '-' + md, name })).filter(h => !hol.rows.has(h.date));
  if (!add.length) { toast('Already there', 'All the fixed-date holidays for ' + hol.year + ' are on the calendar.', 'ok'); return; }
  openModal({ title:'Add the fixed-date holidays for ' + hol.year, size:'narrow', sub:'Holidays that fall on the same date every year. Moving holidays (Easter, Eid, special days) are added by hand once announced.',
    body:`<div class="tbl-wrap"><table class="tbl"><tbody>${add.map(h => `<tr><td class="strong">${esc(fmtDayShort(h.date))}</td><td>${esc(h.name)}</td></tr>`).join('')}</tbody></table></div>`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Add ${add.length}</button>`,
    onMount:(w, close) => { $('[data-save]', w).onclick = async () => { if (await holSave(add, [], 'Holidays added')) close(); }; } });
}

/* ============================================================
   Salary estimate (advisory)
   No salary figures are stored anywhere. Each person's estimate is shown as multiples of their monthly Basic salary and
   monthly Transport allowance, plus a naira part (weekday transport minus lateness), so Finance can put the real amounts in.
   Attendance, overtime, public holidays and approved leave are read from the other pages; the numbers in the formula are
   edited on the Formula tab.
   ============================================================ */
const SAL_DEFAULT = { hours_per_day:9, days_per_month:20, weekday_rate:1, weekend_rate:1.5, holiday_rate:2, weekday_transport:250, transport_days:20, late_fee:500 };
const SAL_FIELDS = [
  ['Working time', [['hours_per_day', 'Hours in a working day', 'h', 1, 24], ['days_per_month', 'Working days in a month', 'days', 1, 31]]],
  ['Overtime pay (times the normal hourly rate)', [['weekday_rate', 'Weekday overtime', 'x', 0, 10], ['weekend_rate', 'Weekend overtime', 'x', 0, 10], ['holiday_rate', 'Public holiday overtime', 'x', 0, 10]]],
  ['Transport', [['weekday_transport', 'Transport per weekday overtime day', '₦', 0, 1000000], ['transport_days', 'Weekend transport: monthly Transport divided by', 'days', 1, 31]]],
  ['Lateness', [['late_fee', 'Fee for each late day', '₦', 0, 1000000]]],
];
const SAL_PERIODS = [['cycle', 'This payroll cycle'], ['lastcycle', 'Previous payroll cycle'], ['month', 'This month'], ['lastmonth', 'Last month'], ['custom', 'Custom']];
const naira = n => (n < 0 ? '-' : '') + '₦' + Math.round(Math.abs(n)).toLocaleString('en-NG');
const f2 = n => (Math.round(n * 100) / 100).toFixed(2);
let sal = { preset:'cycle', from:'', to:'', department:[], type:'', q:'', mode:'estimate', data:null, key:'', formula:null, formulaLoaded:false };

/* Pure calculation (no page state), so it can be tested on its own.
   p = { from, to, employees, attDays:[iso], attRows:[[id, date, in, out, n]], lateAfter, lateAfterCasual, holidays:Set, overtime:[], leave:[], formula }
   Recorded working days = days with attendance in the period that are Mon-Fri and not a public holiday. Present days =
   days with a punch, plus approved leave days. Basic share = present / recorded working days. */
function salaryCompute(p){
  const f = Object.assign({}, SAL_DEFAULT, p.formula || {}), hol = p.holidays || new Set();
  const days = [...new Set((p.attDays || []).map(x => String(x).slice(0, 10)))].filter(x => x >= p.from && x <= p.to && isWorkDay(x) && !hol.has(x)).sort();
  const punches = new Map();
  (p.attRows || []).forEach(r => { let m = punches.get(r[0]); if (!m) punches.set(r[0], m = new Map()); m.set(String(r[1]).slice(0, 10), { i:r[2], n:Number(r[4]) }); });
  const leaveDays = new Set();
  (p.leave || []).filter(l => l.status === 'approved').forEach(l => { for (let d = String(l.start_date).slice(0, 10), n = 0; d <= String(l.end_date).slice(0, 10) && n < 400; d = addDays(d, 1), n++) leaveDays.add(l.enroll_id + '|' + d); });
  const ot = new Map();
  (p.overtime || []).filter(r => r.status !== 'void' && String(r.work_date).slice(0, 10) >= p.from && String(r.work_date).slice(0, 10) <= p.to).forEach(r => {
    let x = ot.get(r.enroll_id); if (!x) ot.set(r.enroll_id, x = { weekday:{ h:0, d:0 }, weekend:{ h:0, d:0 }, public_holiday:{ h:0, d:0 } });
    const t = otDayType(r); x[t].h += Number(r.hours || 0); x[t].d++;
  });
  const isActive = e => (e.status || 'active') !== 'inactive';
  const expected = (e, day) => {
    if (e.join_date && String(e.join_date).slice(0, 10) > day) return false;
    if (!isActive(e)) { const l = String(e.left_date || '').slice(0, 10); return !!l && day <= l; }
    return true;
  };
  const rows = [];
  (p.employees || []).forEach(e => {
    const m = punches.get(e.enroll_id), o = ot.get(e.enroll_id);
    if (!isActive(e) && !m && !o) return;
    let present = 0, late = 0, onLeave = 0, workdays = 0;
    days.forEach(day => {
      if (!expected(e, day)) return;
      workdays++;
      const pu = m && m.get(day);
      if (pu) {
        present++;
        const i = (pu.n <= 1 && attMins(pu.i) >= 720) ? null : pu.i;      // a single late-day punch is the way out, not the way in
        if (i && attMins(i) > lateAfterFor(e, p.lateAfter, p.lateAfterCasual)) late++;
      } else if (leaveDays.has(e.enroll_id + '|' + day)) { present++; onLeave++; }
    });
    const w = o || { weekday:{ h:0, d:0 }, weekend:{ h:0, d:0 }, public_holiday:{ h:0, d:0 } };
    const casual = e.employment_type === 'casual';        // the calculation below is the staff one; casuals have their own, not set up yet
    const share = workdays ? present / workdays : null;
    const otBasic = casual ? 0 : (w.weekday.h * f.weekday_rate + w.weekend.h * f.weekend_rate + w.public_holiday.h * f.holiday_rate) / f.hours_per_day / f.days_per_month;
    const trT = casual ? 0 : w.weekend.d / f.transport_days, trN = casual ? 0 : w.weekday.d * f.weekday_transport, lateN = casual ? 0 : late * f.late_fee;
    rows.push({ e, workdays, present, late, onLeave, share, wkH:w.weekday.h, weH:w.weekend.h, phH:w.public_holiday.h, wkD:w.weekday.d, weD:w.weekend.d, phD:w.public_holiday.d,
      otH:w.weekday.h + w.weekend.h + w.public_holiday.h, otBasic, trT, trN, lateN, noEstimate:casual, basic:(share || 0) + otBasic, naira:trN - lateN });
  });
  return { rows, days, formula:f };
}
function salExpr(r){
  if (r.noEstimate) return 'Casual rate not set up yet';
  let s = f2(r.basic) + ' × Basic';
  if (r.trT > 0) s += ' + ' + f2(r.trT) + ' × Transport';
  if (Math.round(r.naira) !== 0) s += (r.naira < 0 ? ' - ' : ' + ') + naira(Math.abs(r.naira));
  return s;
}

async function salLoad(){
  const s = sal, key = s.from + '|' + s.to;
  s.data = null; salPaint();
  const q = '?from=' + lvEnc(s.from) + '&to=' + lvEnc(s.to);
  try {
    const [a, o, h, l, fm] = await Promise.all([
      api('/webhook/employees/api/attendance' + q), api('/webhook/employees/api/overtime' + q), api('/webhook/employees/api/holidays').catch(() => ({ holidays: [] })),
      api('/webhook/employees/api/leave' + q).catch(() => ({ requests: [] })), api('/webhook/employees/api/salary/formula').catch(() => ({ formula: {} })) ]);
    s.formula = Object.assign({}, SAL_DEFAULT, fm.formula || {}); s.formulaLoaded = true;
    s.data = { lateAfter: a.late_after || LATE_DEFAULT, lateAfterCasual: a.late_after_casual || LATE_CASUAL_DEFAULT, attDays: (a.days || []).map(x => String(x.date).slice(0, 10)), attRows: a.rows || [], holidays: new Set((h.holidays || []).map(x => x.date)),
      overtime: o.records || [], leave: (l.requests || []).filter(x => x.status === 'approved') };
    s.key = key;
  } catch (err) { toast('Could not load salary data', err.message, 'err'); s.data = { lateAfter: LATE_DEFAULT, lateAfterCasual: LATE_CASUAL_DEFAULT, attDays: [], attRows: [], holidays: new Set(), overtime: [], leave: [] }; s.key = ''; }
  salPaintDept(); salPaint();
}
function salPaintDept(){ msRender('slDept', 'All departments', deptOpts(S.departments || [], true), sal.department, v => { sal.department = v; salPaint(); }); }
function salFilteredEmployees(){
  const q = sal.q.trim().toLowerCase();
  return S.employees.filter(e => deptPick(sal.department, e.department) && (!sal.type || e.employment_type === sal.type) && (!q || String(e.name).toLowerCase().includes(q) || String(e.enroll_id).toLowerCase().includes(q)));
}
function salResult(){
  const d = sal.data; if (!d) return null;
  return salaryCompute({ from: sal.from, to: sal.to, employees: salFilteredEmployees(), attDays: d.attDays, attRows: d.attRows, lateAfter: d.lateAfter, lateAfterCasual: d.lateAfterCasual, holidays: d.holidays, overtime: d.overtime, leave: d.leave, formula: sal.formula });
}
function salCsv(){
  const res = salResult(); if (!res) return;
  const cell = v => { const t = v == null ? '' : String(v); return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
  const head = ['Enroll ID', 'Name', 'Department', 'Type', 'Total workdays', 'Present days', 'Late days', 'Overtime hours', 'Weekday hours', 'Weekend hours', 'Public holiday hours', 'Weekday overtime days', 'Weekend overtime days', 'Public holiday overtime days',
    'Transport weekdays (NGN)', 'Transport weekends (x Transport)', 'Basic multiple', 'Transport multiple', 'Naira part', 'Estimated salary'];
  const data = res.rows.map(r => [r.e.enroll_id, r.e.name, r.e.department, typeLabel(r.e.employment_type), r.workdays, r.present, r.late, fmtHours(r.otH), fmtHours(r.wkH), fmtHours(r.weH), fmtHours(r.phH), r.wkD, r.weD, r.phD,
    r.noEstimate ? '' : Math.round(r.trN), r.noEstimate ? '' : f2(r.trT), r.noEstimate ? '' : f2(r.basic), r.noEstimate ? '' : f2(r.trT), r.noEstimate ? '' : Math.round(r.naira), salExpr(r)]);
  download('okl_salary_estimate_' + sal.from + '_to_' + sal.to + '.csv', [head.join(',')].concat(data.map(r => r.map(cell).join(','))).join('\n'), 'text/csv;charset=utf-8');
}

function viewSalary(mode){
  if (!(S && S.me && S.me.is_admin)) { location.hash = '#/dashboard'; return viewDashboard(); }       // admins only for now
  if (!sal.to) { const r = presetRange(sal.preset); sal.from = r[0]; sal.to = r[1]; }
  sal.mode = mode;
  return {
    title:'Salary', crumb:'Salary',
    html: `${pageHead('Salary', 'An estimate of pay from attendance and overtime, shown as multiples of each person\'s Basic salary and monthly Transport allowance. No pay figures are stored here.', mode === 'estimate' ? `<button class="btn btn-ghost" id="slCsv">${I.download} Export CSV</button>` : '')}
      ${hrTabs([['estimate', 'Estimate', '/salary'], ['formula', 'Formula', '/salary/formula']], mode)}
      ${mode === 'estimate' ? hrFilterBar(sal, 'sl', '', { periods: SAL_PERIODS }) : ''}<div class="card"><div id="slBody"></div></div>`,
    bind(){
      if (mode === 'formula') { salPaintFormula(); return; }
      bindHrFilters(sal, 'sl', salLoad, salPaint);
      msRender('slDept', 'All departments', [], sal.department, () => {});
      $('#slCsv').onclick = salCsv;
      if (sal.data && sal.key === sal.from + '|' + sal.to) { salPaintDept(); salPaint(); } else salLoad();
    },
  };
}
// 130 (8 Dec 2026, user): Salary is switched off completely (not deleted): the pages say so, the workflow "OKL HR - Salary" is off.
const SALARY_ON = false;
const salaryOff = () => ({ title:'Salary', crumb:'Salary', html: `${pageHead('Salary', '')}<div class="card"><div class="card-b">${emptyState('lock', 'Salary is switched off', 'It is kept, not deleted, and can be switched back on later.')}</div></div>` });
route('/salary', () => SALARY_ON ? viewSalary('estimate') : salaryOff());
route('/salary/formula', () => SALARY_ON ? viewSalary('formula') : salaryOff());

function salPaint(){
  const box = $('#slBody'); if (!box || sal.mode !== 'estimate') return;
  const res = salResult();
  if (!res) { box.innerHTML = `<div class="small muted" style="padding:14px">Loading...</div>`; return; }
  const today = todayStr(), calDays = []; for (let d = sal.from, n = 0; d <= sal.to && d <= today && n < 400; d = addDays(d, 1), n++) if (isWorkDay(d) && !sal.data.holidays.has(d)) calDays.push(d);
  const missing = calDays.length - res.days.length;
  const note = !res.days.length ? `<div class="hint" style="margin:14px">${I.info}<span>No attendance has been uploaded for this period, so there are no working days to compare against. Overtime and transport are still shown.</span></div>`
    : `<div class="small muted" style="padding:12px 14px">Based on <b>${res.days.length}</b> recorded working day${res.days.length === 1 ? '' : 's'} (${esc(fmtDayShort(res.days[0]))} to ${esc(fmtDayShort(res.days[res.days.length - 1]))}; weekends and public holidays are not counted).${missing > 0 ? ` Attendance has not been uploaded for <b>${missing}</b> other working day${missing === 1 ? '' : 's'} up to today.` : ''} Approved leave counts as present.</div>`;
  if (!res.rows.length) { box.innerHTML = note + `<div class="small muted" style="padding:14px">Nobody matches these filters.</div>`; return; }
  box.innerHTML = note + `<div class="small muted" style="padding:0 14px 8px">Click a name to see how the estimate is worked out.</div><div class="tbl-wrap"><table class="tbl tbl-tight"><thead><tr><th>Name</th><th title="Total workdays recorded in the period">Workdays</th><th title="Present days (punches plus approved leave)">Present</th><th>Late</th><th title="Total overtime hours">OT hours</th><th title="Weekday overtime hours">Weekday h</th><th title="Weekend overtime hours">Weekend h</th><th title="Public holiday overtime hours">Holiday h</th><th title="Transport allowance for weekday overtime">Weekday transport</th><th title="Transport allowance for weekend overtime">Weekend transport</th><th>Estimated salary</th></tr></thead>
    <tbody>${res.rows.map(r => `<tr class="clickable" onclick="openSalPerson('${esc(r.e.enroll_id)}')"><td data-label="Name" style="min-width:150px"><div class="strong">${esc(r.e.name)}</div><div class="tiny muted mono">${otIdLine(r.e.enroll_id)}</div></td>
      <td data-label="Workdays" class="tnum">${r.workdays || '--'}</td><td data-label="Present" class="tnum">${r.workdays ? r.present : '--'}</td><td data-label="Late" class="tnum">${r.workdays ? r.late : '--'}</td>
      <td data-label="OT hours" class="tnum strong">${fmtHours(r.otH)}</td><td data-label="Weekday h" class="tnum">${fmtHours(r.wkH)}</td><td data-label="Weekend h" class="tnum">${fmtHours(r.weH)}</td><td data-label="Holiday h" class="tnum">${fmtHours(r.phH)}</td>
      <td data-label="Weekday transport" class="tnum">${r.noEstimate ? '--' : r.trN ? naira(r.trN) + ' <span class="tiny muted">' + r.wkD + ' day' + (r.wkD === 1 ? '' : 's') + '</span>' : '--'}</td><td data-label="Weekend transport" class="tnum">${r.noEstimate ? '--' : r.trT ? f2(r.trT) + ' × T <span class="tiny muted">' + r.weD + ' day' + (r.weD === 1 ? '' : 's') + '</span>' : '--'}</td>
      <td data-label="Estimated salary" class="${r.noEstimate ? 'muted small' : 'strong'}" style="white-space:nowrap">${esc(salExpr(r))}</td></tr>`).join('')}</tbody></table></div>
    <div class="small muted" style="padding:12px 14px">${res.rows.length} ${res.rows.length === 1 ? 'person' : 'people'}. Basic = monthly basic salary, T = monthly Transport allowance. Advisory only. The estimate is for staff; casuals are calculated differently and are not set up yet, so only their attendance and hours are shown.</div>`;
}
function openSalPerson(id){
  const res = salResult(); if (!res) return;
  const r = res.rows.find(x => x.e.enroll_id === id); if (!r) return;
  const f = res.formula, hpd = f.hours_per_day, dpm = f.days_per_month;
  const line = (what, how, out) => `<tr><td data-label="Step" class="strong">${what}</td><td data-label="Working" class="small">${how}</td><td data-label="Result" class="tnum" style="white-space:nowrap">${out}</td></tr>`;
  const ot = (label, h, rate) => r.noEstimate ? line(label, `${fmtHours(h)} h`, '--') : line(label, `${fmtHours(h)} h × ${rate} ÷ ${hpd} ÷ ${dpm}`, f2(h * rate / hpd / dpm) + ' × Basic');
  openModal({
    title: r.e.name, size:'wide', sub: [r.e.department, typeLabel(r.e.employment_type), sal.from + ' to ' + sal.to].filter(Boolean).join(' - '),
    body: `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Step</th><th>Working</th><th>Result</th></tr></thead><tbody>
      ${line('Attendance', r.workdays ? `${r.present} of ${r.workdays} recorded working days${r.onLeave ? ` (${r.onLeave} on approved leave)` : ''}` : 'no attendance recorded', r.workdays && !r.noEstimate ? f2(r.present / r.workdays) + ' × Basic' : '--')}
      ${ot('Weekday overtime', r.wkH, f.weekday_rate)}${ot('Weekend overtime', r.weH, f.weekend_rate)}${ot('Public holiday overtime', r.phH, f.holiday_rate)}
      ${r.noEstimate ? line('Transport and lateness', `${r.wkD + r.weD + r.phD} overtime day${r.wkD + r.weD + r.phD === 1 ? '' : 's'}, ${r.late} late day${r.late === 1 ? '' : 's'}`, '--') : `${line('Transport, weekdays', `${r.wkD} weekday overtime day${r.wkD === 1 ? '' : 's'} × ${naira(f.weekday_transport)}`, naira(r.trN))}
      ${line('Transport, weekends', `${r.weD} weekend overtime day${r.weD === 1 ? '' : 's'} ÷ ${f.transport_days}`, f2(r.trT) + ' × Transport')}
      ${line('Public holiday transport', `${r.phD} day${r.phD === 1 ? '' : 's'}`, 'none')}
      ${line('Lateness', `${r.late} late day${r.late === 1 ? '' : 's'} × ${naira(f.late_fee)}`, '- ' + naira(r.lateN))}`}
      <tr><td class="strong">Estimated salary</td><td></td><td class="strong" style="white-space:nowrap">${esc(salExpr(r))}</td></tr></tbody></table></div>
      <div class="small muted" style="margin-top:10px">Basic = this person's monthly basic salary, Transport = their monthly Transport allowance. Multiply by the real amounts to get naira.${r.noEstimate ? ' Casuals are calculated differently, so no estimate is shown for them yet.' : ''}</div>`,
    footer: `<button class="btn btn-ghost" data-close>Close</button>`,
  });
}

/* ---- Formula tab ---- */
async function salPaintFormula(){
  const box = $('#slBody'); if (!box) return;
  box.innerHTML = `<div class="small muted" style="padding:14px">Loading...</div>`;
  if (!sal.formulaLoaded) {
    try { const fm = await api('/webhook/employees/api/salary/formula'); sal.formula = Object.assign({}, SAL_DEFAULT, fm.formula || {}); sal.formulaLoaded = true; }
    catch (err) { box.innerHTML = `<div class="small muted" style="padding:14px">${esc(err.message)}</div>`; return; }
  }
  const canEdit = canEditHere(), f = sal.formula, dis = canEdit ? '' : 'disabled';
  box.innerHTML = `<div class="card-b"><div class="strong">Numbers used in the estimate (staff)</div>
    <div class="small muted" style="margin:4px 0 14px">Finance can change any of these. The estimate on the Estimate tab updates straight away.${canEdit ? '' : ' Only people with edit access can change them.'}</div>
    <div class="grid g2">${SAL_FIELDS.map(([title, fields]) => `<div class="card" style="box-shadow:none"><div class="card-b"><div class="strong" style="margin-bottom:10px">${title}</div>
      ${fields.map(([k, label, unit, lo, hi]) => `<div class="field"><label for="sf_${k}">${label}</label><div class="row" style="gap:8px"><input class="inp" type="number" step="any" min="${lo}" max="${hi}" id="sf_${k}" data-k="${k}" value="${esc(f[k])}" ${dis} style="max-width:160px"><span class="small muted">${unit}</span></div></div>`).join('')}</div></div>`).join('')}</div>
    <div class="card" style="box-shadow:none;margin-top:14px"><div class="card-b"><div class="strong" style="margin-bottom:8px">How it works out</div><div class="small" id="sfWords" style="line-height:1.8"></div></div></div>
    <div class="err-msg hide" id="sfErr" style="margin-top:10px"></div>
    ${canEdit ? `<div class="row" style="gap:8px;margin-top:12px"><button class="btn btn-primary" id="sfSave">${I.check} Save formula</button><button class="btn btn-ghost" id="sfReset">Reset to defaults</button></div>` : ''}</div>`;
  const read = () => { const o = {}; $$('[data-k]', box).forEach(i => { o[i.dataset.k] = i.value.trim() === '' ? NaN : Number(i.value); }); return o; };
  const words = () => {
    const v = Object.assign({}, f, read()), n = k => Number.isFinite(v[k]) ? v[k] : '?';
    $('#sfWords').innerHTML = `Weekday overtime = hours ÷ ${n('hours_per_day')} × Basic ÷ ${n('days_per_month')} × ${n('weekday_rate')}<br>Weekend overtime = hours ÷ ${n('hours_per_day')} × Basic ÷ ${n('days_per_month')} × ${n('weekend_rate')}<br>Public holiday overtime = hours ÷ ${n('hours_per_day')} × Basic ÷ ${n('days_per_month')} × ${n('holiday_rate')}<br>
      Transport, weekdays = ${naira(v.weekday_transport || 0)} × weekday overtime days<br>Transport, weekends = monthly Transport ÷ ${n('transport_days')} × weekend overtime days<br>Public holiday overtime has no transport<br>Lateness = ${naira(v.late_fee || 0)} × late days<br>
      <b>Estimated salary = Basic × present days ÷ recorded working days + overtime + transport - lateness</b>`;
  };
  $$('[data-k]', box).forEach(i => i.oninput = words); words();
  if (!canEdit) return;
  $('#sfReset').onclick = () => { Object.entries(SAL_DEFAULT).forEach(([k, v]) => { $('#sf_' + k).value = v; }); words(); };
  $('#sfSave').onclick = async () => {
    const formula = read(), err = $('#sfErr'); err.classList.add('hide');
    const bad = SAL_FIELDS.flatMap(x => x[1]).find(([k, label, u, lo, hi]) => !Number.isFinite(formula[k]) || formula[k] < lo || formula[k] > hi);
    if (bad) { err.textContent = bad[1] + ' must be a number between ' + bad[3] + ' and ' + bad[4] + '.'; err.classList.remove('hide'); return; }
    const btn = $('#sfSave'); btn.disabled = true;
    try { await api('/webhook/employees/api/salary/formula/save', { method:'POST', body:{ formula } }); sal.formula = Object.assign({}, SAL_DEFAULT, formula); toast('Formula saved', 'The Estimate tab now uses these numbers.', 'ok'); btn.disabled = false; }
    catch (e) { err.textContent = e.message; err.classList.remove('hide'); btn.disabled = false; }
  };
}

async function handleExportClick(btn){
  btn.disabled = true;
  try { await exportEmployeesCSV(); }
  catch (err) { toast('Export failed', err.message, 'err'); }
  finally { btn.disabled = false; }
}

function tagsInputValue(values){ return Array.isArray(values) ? values.join(', ') : ''; }
function parseTagsInput(value){ return String(value||'').split(',').map(v => v.trim()).filter(Boolean); }

function employeeFormFields(e, idPrefix){
  e = e || {};
  const id = (suffix) => idPrefix + suffix;
  return `
    <div class="grid g2">
      <div class="field"><label for="${id('EnrollId')}">Enroll ID<span class="req">*</span></label>
        <input class="inp" id="${id('EnrollId')}" value="${esc(e.enroll_id||'')}" ${e.enroll_id?'readonly':''} maxlength="20">
        <div class="err-msg hide" data-err="${id('EnrollId')}"></div></div>
      <div class="field"><label for="${id('Name')}">Name<span class="req">*</span></label>
        <input class="inp" id="${id('Name')}" value="${esc(e.name||'')}" maxlength="100">
        <div class="err-msg hide" data-err="${id('Name')}"></div></div>
    </div>
    <div class="grid g2">
      <div class="field"><label for="${id('Gender')}">Gender</label>
        <select class="inp" id="${id('Gender')}">
          <option value="" ${!e.gender?'selected':''}>-</option>
          <option value="Male" ${e.gender==='Male'?'selected':''}>Male</option>
          <option value="Female" ${e.gender==='Female'?'selected':''}>Female</option>
        </select></div>
      <div class="field"><label for="${id('EmploymentType')}">Employment type<span class="req">*</span></label>
        <select class="inp" id="${id('EmploymentType')}">
          <option value="staff" ${e.employment_type!=='casual'?'selected':''}>Staff</option>
          <option value="casual" ${e.employment_type==='casual'?'selected':''}>Casual</option>
        </select></div>
    </div>
    <div class="field"><label for="${id('Role')}">Role</label>
      <input class="inp" id="${id('Role')}" value="${esc(e.role||'')}" maxlength="100"></div>
    <div class="grid g2">
      <div class="field"><label for="${id('Phone')}">Phone number</label>
        <input class="inp" id="${id('Phone')}" value="${esc(e.phone_number||'')}" maxlength="20"></div>
      <div class="field"><label for="${id('Email')}">Work email</label>
        <input class="inp" id="${id('Email')}" type="email" value="${esc(e.work_email||'')}"></div>
    </div>
    <div class="grid g2">
      <div class="field"><label for="${id('Department')}">Department</label>
        <select class="inp" id="${id('Department')}">${departmentOptions(e.department)}</select></div>
      <div class="field"><label for="${id('Workstation')}">Workstation</label>
        <input class="inp" id="${id('Workstation')}" value="${esc(e.workstation||'')}" maxlength="100"></div>
    </div>
    <div class="grid g3">
      <div class="field"><label for="${id('Status')}">Status</label>
        <select class="inp" id="${id('Status')}">
          <option value="active" ${(e.status||'active')!=='inactive'?'selected':''}>Active</option>
          <option value="inactive" ${e.status==='inactive'?'selected':''}>Inactive (left)</option>
        </select></div>
      <div class="field"><label for="${id('JoinDate')}">Join date</label>
        <input class="inp" id="${id('JoinDate')}" type="date" value="${esc(String(e.join_date||'').slice(0,10))}"></div>
      <div class="field"><label for="${id('LeftDate')}">Left date</label>
        <input class="inp" id="${id('LeftDate')}" type="date" value="${esc(String(e.left_date||'').slice(0,10))}">
        <div class="hint">${I.info}<span>Only for inactive staff; today if left blank.</span></div></div>
    </div>
    <div class="field"><label for="${id('Competencies')}">Current competencies</label>
      <input class="inp" id="${id('Competencies')}" value="${esc(tagsInputValue(e.current_competencies))}" placeholder="e.g. Tablet Compression, Granulation">
      <div class="hint">${I.info}<span>Comma-separated - add as many as apply.</span></div></div>
    <div class="field"><label for="${id('SkillGaps')}">Skill gaps</label>
      <input class="inp" id="${id('SkillGaps')}" value="${esc(tagsInputValue(e.skill_gaps))}" placeholder="e.g. Quality Documentation">
      <div class="hint">${I.info}<span>Comma-separated - add as many as apply.</span></div></div>
  `;
}

function departmentOptions(current){
  const list = (S && S.departments) || [];
  const all = current && !list.includes(current) ? [...list, current] : list;
  return `<option value="">-</option>` + all.map(d => `<option value="${esc(d)}" ${current===d?'selected':''}>${esc(d)}</option>`).join('');
}
function readEmployeeForm(idPrefix, scope){
  const id = (suffix) => idPrefix + suffix;
  return {
    enroll_id: $('#'+id('EnrollId'), scope).value.trim(),
    name: $('#'+id('Name'), scope).value.trim(),
    gender: $('#'+id('Gender'), scope).value,
    employment_type: $('#'+id('EmploymentType'), scope).value,
    role: $('#'+id('Role'), scope).value.trim(),
    phone_number: $('#'+id('Phone'), scope).value.trim(),
    work_email: $('#'+id('Email'), scope).value.trim(),
    workstation: $('#'+id('Workstation'), scope).value.trim(),
    department: $('#'+id('Department'), scope).value,
    status: $('#'+id('Status'), scope).value,
    join_date: $('#'+id('JoinDate'), scope).value,
    left_date: $('#'+id('LeftDate'), scope).value,
    current_competencies: parseTagsInput($('#'+id('Competencies'), scope).value),
    skill_gaps: parseTagsInput($('#'+id('SkillGaps'), scope).value),
  };
}

function openAddEmployee(){
  openModal({
    title:'Add employee', size:'wide',
    body:`<form id="addEmployeeForm" novalidate>${employeeFormFields({}, 'ae')}</form>`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button>
            <button class="btn btn-primary" data-save>${I.plus} Add employee</button>`,
    onMount:(w, close) => {
      $('[data-save]', w).onclick = async () => {
        const f = $('#addEmployeeForm', w); clearErrors(f);
        const payload = readEmployeeForm('ae', w);
        payload.name = properName(payload.name);
        if (!payload.enroll_id) return setErr('aeEnrollId', 'Enter an Enroll ID.', f);
        if (!payload.name) return setErr('aeName', 'Enter a name.', f);
        try {
          await api('/webhook/employees/api/create', { method:'POST', body: payload });
          S.employees.push(payload); S.employees.sort(byEnroll);
          close(); render(); toast('Employee added', esc(payload.name) + ' is now on record.', 'ok');
        } catch (err) { setErr('aeName', err.message, f); }
      };
    },
  });
}

/* ============================================================
   Settings (change PIN, sign out)
   ============================================================ */

// the orange number beside a menu item (the same look everywhere)
function waitBadge(n){ return n ? `<span class="nav-count" title="${n} waiting for you" style="margin-left:auto;min-width:20px;padding:1px 7px;border-radius:10px;background:var(--brand);color:#fff;font-size:11px;font-weight:700;text-align:center">${n > 99 ? '99+' : n}</span>` : ''; }

/* ---- My approvals: the same page in every console (../waiting.js), from the one server list (okl_waiting) ---- */
function viewMyApprovals(){
  const pg = oklWaiting.page('employees');
  return { title:'My approvals', crumb:'Mine', keepScroll: true, html: pageHead('My approvals', 'What waits for you: requests to approve, work assigned to you, things that came back and overdue items in your area. The number on the menu is this list.') + pg.html };
}
route('/my-approvals', viewMyApprovals);

/* ---- How to use (7 Nov 2026: every feature people notice has a short manual) ---- */
const HELP = [
  ['plus', 'Submitting overtime and procurement requests', [
    'Both are done in <b>Overtime &amp; Requests</b> (the home page), no longer here. Only each department\'s <b>requesters</b> and its manager can; an admin sets them in Users &gt; Approvers and requesters.',
    'HR keeps the approving: <b>Overtime</b> > <b>Waiting for HR</b> (below).']],
  ['check', 'Overtime waiting for HR (HR Manager)', [
    'Menu > Attendance > <b>Overtime</b>: the first tab, <b>Waiting for HR</b>, carries a number. Only overtime the department manager has approved is here (or from a department with no manager).',
    'Each card is one submission. <b>Review</b> shows each line of work with its pictures and everyone on it: <b>Reject</b> someone with the reason, then approve the rest. <b>Approve</b> (or <b>Approve all</b>) approves without opening.',
    'Only what you approve counts in the Overtime totals, the report and the Google Sheet. At midday you are e-mailed what is waiting.',
    '<b>Overtime week</b> (the last tab) shows the whole plant for a week with the pictures; the managers get the same summary by e-mail every Monday at 12:30 with a link to it. Managers without HR access see only this tab.']],
  ['clock', 'Upload attendance and absent-day reasons', [
    'Menu > Attendance > <b>Upload & settings</b>: choose the machine export (Daily Log .xls). New days are listed; <b>Import</b> saves their punches. Days already in the system are skipped.',
    'Why someone was absent: type a word in their empty day cell in the file before uploading, such as <b>Absent</b>, <b>Sick</b>, <b>Hospitalised</b>, <b>Maternity Leave</b> or <b>Lost his mother</b>. The upload lists each word and the status it becomes (Absent, Sick, Leave, or Other with the word as the comment); <b>Set statuses</b> saves them.',
    'This works on a file you uploaded before too: upload it again and only the statuses are new. The file is the record: if the console has a different status for that day, it is changed to what the file says. A blank cell changes nothing, and words on weekends or on days with punches are left out.']],
  ['check', 'My approvals', [
    'Menu > <b>My approvals</b> (the first item) lists everything waiting for you in this console.',
    '<b>Overtime</b> (Department Managers): when your department submits overtime it shows under <b>To approve</b>. <b>Review</b> opens it here with the pictures of the work: <b>Reject</b> anyone who did not work (with the reason), then <b>Approve all</b>. It goes to HR after you approve.',
    'Four groups: <b>To approve</b> (requests that need your decision), <b>Assigned to you</b> (work to do), <b>Returned to you</b> (things you raised that were returned or rejected) and <b>Overdue in your area</b>.',
    'The orange number on the menu is the number of items on this page. It falls as you act.',
    '<b>Open</b> takes you straight to the item. A link in an e-mail or WhatsApp message does the same: sign in once with your e-mail or staff number and your PIN and you land on that item.']],
  ['layers', 'Long lists', [
    'A list longer than 80 rows shows its first 50, with <b>Show 50 more</b> and <b>Show all</b> under it. It opens faster, mostly on phones.',
    'Search, the filters, sorting by a column heading and the Excel / CSV downloads still cover every row, not only the 50 on screen. Printing prints them all.']],
  ['info', 'Phone or laptop', [
    'The small <b>Phone view / Laptop view</b> green button at the top right of the screen switches the layout. It starts from your screen and is remembered on this device.']],
  ['edit', 'Suggestions', [
    'The orange <b>Suggestions</b> button at the bottom right of every page lets you tell us what is wrong or missing. Tap it, write a line or two about what is confusing, slow or missing on that page, and send.',
    'It goes to the system team only. It changes nothing in the system.']],
];
// How to use shows a card only to people who can open its page; `true` = everyone in this console. A card missing here is HIDDEN
// (fail closed, 12 Nov 2026): workflow/tests/help_cards_test.js fails until every card says who sees it.
const HELP_PAGE = { 'Submitting overtime and procurement requests': true, 'Overtime waiting for HR (HR Manager)': '/overtime/records', 'Upload attendance and absent-day reasons': '/attendance/upload', 'My approvals': true, 'Phone or laptop': true, 'Suggestions': true , 'Long lists': true};
const HELP_MINE = () => HELP.filter(h => { const g = HELP_PAGE[h[1]]; return g === true || (!!g && (typeof g === 'function' ? g() : canOpen(g))); });
function viewHelp(){
  return { title:'How to use', crumb:'Help', html: pageHead('How to use', 'The short version of each task.')
    + `<div class="grid g2">${HELP_MINE().map(([ic, t, steps]) => `<div class="card"><div class="card-h"><div><h3>${I[ic] || ''} ${esc(t)}</h3></div></div>
        <div class="card-b"><ol class="small" style="margin:0;padding-left:18px;line-height:1.55">${steps.map(x => `<li style="margin-bottom:4px">${x}</li>`).join('')}</ol></div></div>`).join('')}</div>` };
}
route('/help', viewHelp);
