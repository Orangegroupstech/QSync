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
    users: w('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    thermo: w('<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/>'),
    wrench: w('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>'),
    layers: w('<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>'),
    sliders: w('<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'),
    download: w('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>', 'width="15" height="15"'),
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
  try { sessionStorage.setItem('okl.notice', 'You do not have access to Engineering. Ask an admin if you need it.'); } catch(e) { /* ignore */ }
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
const PAGES = [["/spares", "engineering.spares"], ["/jobs", "engineering.jobs"], ["/floor", "engineering.jobs"],
  ["/rca", "engineering.actions"], ["/actions", "engineering.actions"], ["/pm", "engineering.pm"], ["/overview", "engineering.actions"], ["/outdoor", "engineering.outdoor"],
  ["/equipment", "engineering.equipment"], ["/settings", "engineering.settings"], ["/ahu", "engineering.ahu"], ["/checks", "engineering.checks"]];   // route prefix -> page, first match wins
// Requests: raised in Overtime & Requests since 16 Dec 2026 (its Engineering requesters, Users > Approvers and requesters);
// the old /requests links here open it. My approvals (/requests/approvals) stays in this console.
function pageOf(path){
  const p = String(path == null ? currentPath() : path).split('?')[0];
  const hit = PAGES.find(([pre]) => p === pre || p.startsWith(pre + '/'));
  return hit ? hit[1] : 'engineering';                // "/" (home) needs only the console
}
// Where the console opens: the manager on the Overview, technicians on Calls and jobs, the storekeeper on Spares,
// everyone else on the first page they can open (people who only log AHU temperatures land on the log).
function homePath(){
  if ((levelOf('engineering.jobs') === 'edit' || levelOf('engineering.actions') === 'edit') && canOpen('/overview')) return '/overview';
  if (['submit', 'edit'].includes(levelOf('engineering.jobs'))) return '/jobs';
  if (levelOf('engineering.spares') === 'edit') return '/spares';
  const first = (allowedNav().find(g => g.title !== 'Mine') || allowedNav()[0]);
  return first ? first.items[0].path : '/ahu';
}
function canOpen(path){ const p = String(path == null ? currentPath() : path); return /^\/(help|requests(\/approvals|\/overtime)?)(\?|$)/.test(p) ? true : !!levelOf(pageOf(path)); }
function canEditHere(){ const t = engTabScope(currentPath()); return levelOf(t || pageOf()) === 'edit'; }
// 128 (4 Dec 2026): tabs with their own access line (Users > Access: under their page). A tab follows its page until it is set
// on its own, so nothing changes until an admin sets one. Calls and jobs (work queues) and one machine's tabs have no lines.
function engTabGroups(){
  return [
    ['engineering.equipment', 'Equipment', [['list', '/equipment'], ['parts', '/equipment/parts'], ['checklists', '/equipment/checklists']]],
    ['engineering.settings', 'Settings', ['jobs', 'pm', 'spares', 'count', 'report', 'watch', 'other'].map(k => [k, '/settings' + (k === 'jobs' ? '' : '/' + k)])],
    ['engineering.spares', 'Spares', [['inventory', '/spares'], ['inbound', '/spares/inbound'], ['outbound', '/spares/outbound'], ['handovers', '/spares/handovers'], ['counts', '/spares/counts']]],
    ['engineering.pm', 'Preventive maintenance', [['due', '/pm'], ['effectiveness', '/pm/effectiveness'], ['history', '/pm/history']]],
    ['engineering.actions', 'Overview', [['reliability', '/overview'], ['response', '/overview/response'], ['preventive', '/overview/preventive'], ['followup', '/overview/followup'], ['watch', '/overview/watch']]],
    ['engineering.checks', 'Periodic checks', [['week', '/checks'], ['all', '/checks?tab=all'], ['history', '/checks?tab=history']]],
  ];
}
function engTabKey(path){
  const [p, q] = String(path || '/').split('?');
  if (p !== '/checks') return p;
  const t = new URLSearchParams(q || '').get('tab');
  return t === 'all' || t === 'schedules' ? '/checks?tab=all' : t === 'history' ? '/checks?tab=history' : '/checks';
}
function engTabFind(path){
  const k = engTabKey(path);
  for (const g of engTabGroups()) for (const t of g[2]) if (t[1] === k) return { group: g, key: t[0], scope: g[0] + '.' + t[0] };
  return null;
}
function engTabScope(path){ const t = engTabFind(path); return t ? t.scope : null; }
function engTabOk(path){ const t = engTabFind(path); return !t || oklTabOk(t.scope); }
// the tab is closed to this person: open the first tab of the same page they may open, else say so
function engTabGate(path){
  const t = engTabFind(path);
  if (!t || oklTabOk(t.scope)) return null;
  const first = t.group[2].find(x => oklTabOk(t.group[0] + '.' + x[0]));
  if (first) { location.replace('#' + first[1]); return { title: t.group[1], crumb: '', html: '' }; }
  return { title: t.group[1], crumb: '', html: pageHead(t.group[1], '') + oklTabDenied('the ' + t.group[1] + ' tabs') };
}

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
    if (/^\/ahu\/record/.test(currentPath())) { try { sessionStorage.setItem('okl.notice', 'Your sign-in timed out. Sign in again: the AHU readings you typed are kept on this device.'); } catch(e) { /* ignore */ } }
    rememberHere(); toLanding();
    throw new Error('Your session has expired. Please log in again.');
  }
  let json = {};
  try { json = await res.json(); } catch (e) { /* empty body */ }
  if (!res.ok){ const err = new Error(json.error || 'Something went wrong.'); err.status = res.status; err.data = json; throw err; }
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
function goDone(path){ location.replace('#' + path); }   // after a save: the form leaves the browser history (Back goes to the page before it)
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

// 097/098 (23 Nov 2026, user): the RCA page lives in the Process Improvement console. The menu item, the banner on jobs and
// the RCA rules in Settings are gone here; old /rca links open the RCAs there.
const RCA_MOVED = true;    // moved 23 Nov 2026 (user: Engineering does not use it)
const RCA_NEW_HOME = '../improvement/#/rca';
/* Corrective and preventive actions were replaced by RCA (3 Nov 2026): /rca. Old /actions links go there. The old table and
   functions stay in the database, empty and unused. */
/* The Machine stops page was removed (3 Nov 2026): Calls and jobs covers it (calls from the floor, "Start a job" for anything
   else, the daily report issues). Floor stops still count as failures in PM effectiveness and the KPIs, and still show on
   each machine's page. */

/* ---------------- Navigation model ---------------- */
function navModel(){
  const mgr = levelOf('engineering.jobs') === 'edit';
  return [
    { title:'Mine', items:[ { path:'/requests/approvals', label:'My approvals', icon:'check', count: () => oklWaiting.count('engineering') } ] },
    { title:'Maintenance', items:[
      { path:'/overview', label:'Overview', icon:'layers' },
      { path:'/jobs', label:'Calls and jobs', icon:'wrench', count: () => todo('calls') + todo('fill'), countTitle: 'calls waiting + jobs to fill' },   // 133
      { path:'/pm', label:'Preventive maintenance', icon:'checkCircle', count: () => todo('pm_sign') + todo('pm_returned') + todo('pm_overdue'), countTitle: 'PMs for you to sign, returned to you, or overdue' },
      { path:'/checks', label:'Periodic checks', icon:'check', count: () => todo('checks'), countTitle: 'checks due this week, not marked yet' },
      ...(RCA_MOVED ? [] : [{ path:'/rca', label:'RCA', icon:'edit' }]),
    ] },
    // 16 Dec 2026 (user): procurement requests and overtime are raised only in Overtime & Requests (the landing page)
    { title:'Logs', items:[
      { path:'/ahu', label:'AHU Temperature Log', icon:'thermo' },
    ] },
    { title:'Store', items:[
      { path:'/spares', label:'Spares', icon:'box', count: () => canSpEdit() ? todo('handovers') : 0, countTitle: 'parts hand-overs to confirm' },
    ] },
    { title:'Setup', items:[
      { path:'/equipment', label:'Equipment and parts', icon:'layers', count: () => canEq() ? todo('missing') : 0, countTitle: 'equipment with details missing' },
      { path:'/settings', label:'Settings', icon:'sliders', count: () => rpWaitingCount() },
    ].concat(mgr ? [{ path:'/floor', label:'Floor messages', icon:'externalLink' }] : []) },
    { title:'Help', items:[ { path:'/help', label:'How to use', icon:'info' } ] },
  ];
}

/* ---------------- Shell ---------------- */
function allowedNav(){
  return navModel().map(g => Object.assign({}, g, { items: g.items.filter(it => canOpen(it.path)) })).filter(g => g.items.length);
}
function renderShell(inner, meta){
  const path = currentPath().split('?')[0];
  const nav = allowedNav();
  // the closest menu item is the one lit (/requests/overtime is Overtime, not also Make a request)
  const lit = nav.flatMap(g => g.items).filter(it => path === it.path || path.startsWith(it.path + '/')).sort((a, b) => b.path.length - a.path.length)[0];
  const navHtml = nav.map(g => `
    <div class="nav-group">${esc(g.title)}</div>
    ${g.items.map(it => {
      const n = it.count ? it.count() : 0;
      return `<a class="nav-item ${it === lit ? 'active' : ''}" href="#${it.path}">
        <span class="ic">${I[it.icon]}</span><span>${esc(it.label)}</span>${n ? `<span class="nav-count" title="${esc(n + ' ' + (it.countTitle || 'waiting'))}">${n}</span>` : ''}</a>`;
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
        <div style="font-size:13px;font-weight:700;color:#fff;letter-spacing:.02em">Engineering</div>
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
    ${botNav(path)}
  </div>`;
}
// phones and tablets: the pages a technician uses most, one tap away at the bottom (043)
function botNav(path){
  const tab = (new URLSearchParams(currentPath().split('?')[1] || '')).get('tab') || '';
  const items = [
    { href: '/jobs', label: 'Calls', icon: 'wrench', on: path === '/jobs' && !tab || /^\/jobs\/EJ/.test(path) && !/tab=(fill|open)/.test(JB.backTo || ''), n: jbCallsWaiting() },
    { href: '/jobs?tab=fill', label: 'To fill', icon: 'edit', on: path === '/jobs' && tab === 'fill' || /^\/jobs\/EJ/.test(path) && /tab=fill/.test(JB.backTo || ''), n: ((JB.board || {}).reports || []).length },
    { href: '/jobs?tab=open', label: 'Open', icon: 'layers', on: path === '/jobs' && (tab === 'open' || tab === 'other') || /^\/jobs\/(new|record)$/.test(path) || /^\/jobs\/EJ/.test(path) && /tab=open/.test(JB.backTo || '') },
    { href: '/pm', label: 'PM', icon: 'checkCircle', on: /^\/pm/.test(path) },
    { href: '/checks', label: 'Checks', icon: 'check', on: /^\/checks/.test(path), n: CK.todayOpen || 0 },
  ].filter(x => canOpen(x.href.split('?')[0]));
  if (items.length < 2) return '';
  return `<nav class="botnav no-print" aria-label="Quick links">${items.map(x => `<a class="bn-item ${x.on ? 'on' : ''}" href="#${x.href}"><span class="ic">${I[x.icon]}</span>
      <span>${esc(x.label)}</span>${x.n ? `<span class="bn-count">${x.n}</span>` : ''}</a>`).join('')}
    <button type="button" class="bn-item" onclick="document.body.classList.add('nav-open')"><span class="ic">${I.menu}</span><span>Menu</span></button></nav>`;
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
/* ---------------- Excel downloads (SheetJS, loaded on first use, as in the HR console) ---------------- */
const SHEETJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
function loadSheetJS(){
  if (window.XLSX) return Promise.resolve(window.XLSX);
  return new Promise((resolve, reject) => {
    const s = document.createElement('script'); s.src = SHEETJS_URL;
    s.onload = () => window.XLSX ? resolve(window.XLSX) : reject(new Error('The spreadsheet maker did not load.'));
    s.onerror = () => reject(new Error('Could not load the spreadsheet maker. Check your connection and try again.'));
    document.head.appendChild(s);
  });
}
/* sheets = [{ name, head:[...], rows:[[...]] }] -> one .xlsx file named OKL_<name>_<date>.xlsx */
async function downloadXlsx(name, sheets){
  try {
    const XLSX = await loadSheetJS(), wb = XLSX.utils.book_new();
    sheets.forEach(sh => {
      const ws = XLSX.utils.aoa_to_sheet([sh.head].concat(sh.rows.map(r => r.map(v => v == null ? '' : v))));
      ws['!cols'] = sh.head.map((h, i) => ({ wch: Math.min(60, Math.max(10, String(h).length + 2, ...sh.rows.slice(0, 200).map(r => String(r[i] == null ? '' : r[i]).length + 1))) }));
      if (sh.rows.length) ws['!autofilter'] = { ref: XLSX.utils.encode_range({ s:{ r:0, c:0 }, e:{ r:sh.rows.length, c:sh.head.length - 1 } }) };
      XLSX.utils.book_append_sheet(wb, ws, String(sh.name).slice(0, 31));
    });
    XLSX.writeFile(wb, 'OKL_' + name.replace(/[^\w-]+/g, '_') + '_' + todayIso() + '.xlsx');
  } catch (e) { toast('Could not make the file', e.message, 'err', 7000); }
}
const dlButton = onclick => `<button class="btn btn-ghost" onclick="${onclick}">${I.download} Download</button>`;
const lagosDay = iso => iso ? new Date(new Date(iso).getTime() + 60 * 60 * 1000).toISOString().slice(0, 16).replace('T', ' ') : '';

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
  S = { me: meFromAuth(auth, 'engineering') };
  resetIdleTimer();
  oklMe.follow(st, a => { if (a.user && a.user.must_change){ rememberHere(); toLandingKeepToken(); return; } if (S){ S.me = meFromAuth(a, 'engineering'); render(); } });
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
    const gate = m ? engTabGate(path) : null;   // 128: a tab with its own access line
    if (gate) { if (gate.html) { app.innerHTML = renderShell(gate.html, gate); document.body.classList.remove('nav-open'); } return; }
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
   AHU temperature log
   One month at a time from GET /webhook/engineering/api/ahu/month?month=YYYY-MM (SQL: okl_eng_ahu_month).
   Readings arrive as [room_id, day, temp, status, logged_by, time, timing, note]; totals and colours are worked out here.
   Colour codes are the same as the Google Sheet and the WhatsApp notices.
   ============================================================ */
const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1ojcv39NHPa13S7IluAeaGnumuuhRS2C78qIJdzIyaNs';
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const STATUS_CLASS = { 'OK':'ok', 'Near limit':'near', 'Out of limit':'bad', 'Needs review':'rev' };
const LINE_COLORS = ['#1B5FBF','#ED6B1F','#16794C','#8B5CF6','#B3261E','#0E7490','#B45309','#BE185D'];
let AHU = { month:'', data:null, loading:false, error:'' };

async function ahuLoad(month){
  AHU.loading = true; AHU.error = '';
  render();
  try {
    AHU.data = await api('/webhook/engineering/api/ahu/month' + (month ? '?month=' + encodeURIComponent(month) : ''));
    AHU.month = AHU.data.month;
  } catch (e) { AHU.error = e.message; }
  AHU.loading = false;
  render();
}
function ahuShift(step){
  const [y, m] = (AHU.month || '').split('-').map(Number);
  if (!y) return;
  const d = new Date(Date.UTC(y, m - 1 + step, 1));
  ahuLoad(d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0'));
}
function ahuThisMonth(){ ahuLoad(''); }
function monthLabel(ym){ const [y, m] = String(ym).split('-').map(Number); return MONTHS[m - 1] + ' ' + y; }
function lagosMinutes(){
  const p = new Intl.DateTimeFormat('en-GB', { timeZone:'Africa/Lagos', hour:'2-digit', minute:'2-digit', hour12:false }).format(new Date()).split(':').map(Number);
  return p[0] * 60 + p[1];
}
const fmtT = v => v == null ? '?' : Number(v).toFixed(1);

// everything the screen draws, worked out once per render
function ahuModel(D){
  const rooms = D.rooms || [];
  const byRoom = {}; rooms.forEach(r => { byRoom[r.id] = r; });
  const cell = {};                       // 'roomId|day' -> reading
  const counts = { 'OK':0, 'Near limit':0, 'Out of limit':0, 'Needs review':0 };
  const daily = {};                      // day -> { logged, ok, near, bad }
  const perAhu = {};
  rooms.forEach(r => { if (!perAhu[r.ahu]) perAhu[r.ahu] = { ahu:r.ahu, rooms:[], readings:0, bad:0, max:null }; perAhu[r.ahu].rooms.push(r); });
  (D.readings || []).forEach(x => {
    const r = byRoom[x[0]]; if (!r) return;
    const rd = { roomId:x[0], day:x[1], temp:x[2], status:x[3], by:x[4], time:x[5], timing:x[6], note:x[7] };
    cell[x[0] + '|' + x[1]] = rd;
    counts[rd.status] = (counts[rd.status] || 0) + 1;
    const dd = daily[rd.day] || (daily[rd.day] = { logged:0, ok:0, near:0, bad:0 });
    if (rd.temp != null){
      dd.logged++;
      if (rd.status === 'Out of limit') dd.bad++; else if (rd.status === 'Near limit') dd.near++; else dd.ok++;
      const a = perAhu[r.ahu]; a.readings++; if (rd.status === 'Out of limit') a.bad++;
      if (a.max == null || rd.temp > a.max) a.max = Number(rd.temp);
    }
  });
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return { rooms, cell, counts, daily, perAhu: Object.values(perAhu), total, daysLogged: Object.keys(daily).filter(d => daily[d].logged > 0).length };
}

function ahuToday(D, M){
  const first = D.first, last = D.last, t = D.today;
  if (t < first || t > last) return '';
  const ts = D.today_summary || {}, by = D.today_by;
  const logged = ts.logged || 0, total = ts.total || (D.rooms || []).length, mins = lagosMinutes();
  let cls = 'info', head, msg;
  if (!D.today_is_workday){ head = 'No readings today'; msg = 'Today is a weekend or a public holiday, so no log is due.'; }
  else if (total && logged >= total){ cls = 'ok'; head = 'Today is done'; msg = 'All ' + total + ' rooms are logged.'; }
  else if (mins >= 16 * 60){ cls = 'danger'; head = 'Today is overdue'; msg = 'The log was due by 4:00 pm and ' + (total - logged) + ' room' + (total - logged === 1 ? ' is' : 's are') + ' still missing. The group has been escalated.'; }
  else if (mins >= 14 * 60){ cls = 'warn'; head = 'Today is due'; msg = (total - logged) + ' room' + (total - logged === 1 ? '' : 's') + ' still to log. Due by 4:00 pm.'; }
  else { head = 'Today'; msg = 'Readings are due between 2:00 and 4:00 pm.' + (logged ? ' ' + logged + ' already logged.' : ''); }
  const out = ts.out || [];
  return `<div class="eng-today ${cls}">
    <div><div class="small strong">${esc(head)}</div><div class="big">${logged} of ${total} rooms</div></div>
    <div class="eng-bar"><i style="width:${total ? Math.round(100 * logged / total) : 0}%"></i></div>
    <div class="msg">${esc(msg)}${by && by.name ? ` <span class="muted">Last logged by ${esc(by.name)} at ${esc(by.time)}${by.timing === 'Late' ? ' (late)' : ''}.</span>` : ''}
      ${out.length ? `<div style="margin-top:4px"><strong style="color:var(--t-bad-tx)">Out of limit:</strong> ${out.map(o => esc(o.room) + ' ' + fmtT(o.temp) + ' °C').join(', ')}</div>` : ''}</div>
  </div>`;
}

function ahuKpis(M){
  const c = M.counts;
  const k = (cls, lbl, val) => `<div class="eng-kpi ${cls}"><div class="lbl">${lbl}</div><div class="val">${val}</div></div>`;
  return `<div class="eng-kpis">${k('', 'Readings logged', M.total - c['Needs review'])}${k('', 'Days logged', M.daysLogged)}
    ${k('ok', 'OK', c['OK'])}${k('near', 'Near limit', c['Near limit'])}${k('bad', 'Out of limit', c['Out of limit'])}${c['Needs review'] ? k('rev', 'Needs review', c['Needs review']) : ''}</div>`;
}

function ahuGrid(D, M){
  const days = D.days || [], today = D.today;
  const dow = d => ['S','M','T','W','T','F','S'][new Date(d.date + 'T00:00:00Z').getUTCDay()];
  let h = `<thead><tr><th class="rn">Room</th>${days.map(d => `<th class="${d.workday ? '' : 'off'}" title="${esc(d.date)}">${d.d}<small>${dow(d)}</small></th>`).join('')}</tr></thead><tbody>`;
  const ahus = [...new Set(M.rooms.map(r => r.ahu))];
  ahus.forEach(ahu => {
    h += `<tr class="ahu"><td class="rn">${esc(ahu)}</td><td colspan="${days.length}"></td></tr>`;
    M.rooms.filter(r => r.ahu === ahu).forEach(r => {
      h += `<tr><td class="rn">${esc(r.room)}</td>`;
      days.forEach(d => {
        const rd = M.cell[r.id + '|' + d.d];
        if (rd) h += `<td class="c ${STATUS_CLASS[rd.status] || ''}${rd.timing === 'Late' ? ' late' : ''}" data-r="${r.id}" data-d="${d.d}">${rd.temp == null ? '?' : fmtT(rd.temp)}</td>`;
        else if (d.workday && d.date <= today) h += `<td class="miss" title="Not logged"></td>`;
        else h += `<td class="${d.workday ? '' : 'off'}"></td>`;
      });
      h += '</tr>';
    });
  });
  return `<div class="eng-legend"><span class="lg-ok">OK</span><span class="lg-near">Near limit (23 to 25 °C)</span><span class="lg-bad">Out of limit (above 25 °C)</span><span class="lg-rev">Needs review</span><span class="lg-miss">Not logged</span>${spInfo('OK = below 23 °C. Near limit = 23 to 25 °C. Out of limit = above 25 °C.\nReadings are due on working days between 2:00 and 4:00 pm; after 4:00 pm a reading is marked Late. Backfilled = recorded later for a past day.\nNeeds review = a reading with no usable temperature.', 'What the colours mean')}<span style="background:#fff;border:1px solid var(--line);box-shadow:inset 0 -3px 0 #1B5FBF">Logged late</span></div>
    <div class="eng-grid-wrap"><table class="eng-grid">${h}</tbody></table></div>`;
}

function ahuDailyChart(D, M){
  const days = D.days || [], n = days.length, W = 760, H = 150, L = 30, B = 22, T = 8, max = Math.max(M.rooms.length, 1);
  const step = (W - L - 6) / n, bw = Math.max(4, step * 0.68);
  const y = v => T + (H - T - B) * (1 - v / max);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Rooms logged per day by colour code">`;
  [0, max].forEach(v => { s += `<line x1="${L}" x2="${W - 4}" y1="${y(v)}" y2="${y(v)}" stroke="#E4E7EA"/><text x="${L - 5}" y="${y(v) + 4}" text-anchor="end" font-size="10" fill="#8A93A0">${v}</text>`; });
  days.forEach((d, i) => {
    const x = L + i * step + (step - bw) / 2, q = M.daily[d.d] || { ok:0, near:0, bad:0, logged:0 };
    let base = 0;
    [['ok', '#2E9E5B'], ['near', '#E6A700'], ['bad', '#D64545']].forEach(([k, col]) => {
      if (!q[k]) return;
      s += `<rect x="${x.toFixed(1)}" y="${y(base + q[k]).toFixed(1)}" width="${bw.toFixed(1)}" height="${(y(base) - y(base + q[k])).toFixed(1)}" fill="${col}"/>`;
      base += q[k];
    });
    s += `<rect x="${(L + i * step).toFixed(1)}" y="${T}" width="${step.toFixed(1)}" height="${H - T - B}" fill="transparent"><title>${esc(d.date)}: ${q.logged} of ${max} rooms logged, ${q.near} near limit, ${q.bad} out of limit</title></rect>`;
    if (n <= 16 || d.d % 2 === 1) s += `<text x="${(L + i * step + step / 2).toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="10" fill="${d.workday ? '#565E6B' : '#B6BCC4'}">${d.d}</text>`;
  });
  return s + '</svg>';
}

function ahuTrend(D, M, a){
  const days = D.days || [], n = days.length, W = 480, H = 230, L = 34, R = 10, T = 12, B = 24;
  const vals = []; a.rooms.forEach(r => days.forEach(d => { const rd = M.cell[r.id + '|' + d.d]; if (rd && rd.temp != null) vals.push(Number(rd.temp)); }));
  const limit = Number(a.rooms[0].limit) || 25;
  const lo = Math.min(15, Math.floor((vals.length ? Math.min(...vals) : 15) - 1)), hi = Math.max(30, Math.ceil((vals.length ? Math.max(...vals) : 30) + 1));
  const x = d => L + (W - L - R) * ((d - 1) / Math.max(n - 1, 1)), y = v => T + (H - T - B) * (1 - (v - lo) / (hi - lo));
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a.ahu)} temperature trend">`;
  for (let v = Math.ceil(lo / 5) * 5; v <= hi; v += 5) s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#EDF0F2"/><text x="${L - 5}" y="${y(v) + 4}" text-anchor="end" font-size="10" fill="#8A93A0">${v}</text>`;
  days.forEach(d => { if (n <= 16 || d.d % 5 === 0 || d.d === 1) s += `<text x="${x(d.d).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#8A93A0">${d.d}</text>`; });
  s += `<line x1="${L}" x2="${W - R}" y1="${y(limit)}" y2="${y(limit)}" stroke="#D64545" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${W - R}" y="${y(limit) - 4}" text-anchor="end" font-size="10" fill="#D64545">limit ${limit}</text>`;
  a.rooms.forEach((r, i) => {
    const col = LINE_COLORS[i % LINE_COLORS.length], pts = [];
    days.forEach(d => { const rd = M.cell[r.id + '|' + d.d]; if (rd && rd.temp != null) pts.push([d.d, Number(rd.temp), d.date]); });
    if (pts.length > 1) s += `<polyline fill="none" stroke="${col}" stroke-width="1.6" points="${pts.map(p => x(p[0]).toFixed(1) + ',' + y(p[1]).toFixed(1)).join(' ')}"/>`;
    pts.forEach(p => { s += `<circle cx="${x(p[0]).toFixed(1)}" cy="${y(p[1]).toFixed(1)}" r="2.6" fill="${col}"><title>${esc(r.room)}, ${esc(p[2])}: ${p[1].toFixed(1)} °C</title></circle>`; });
  });
  return `<div class="card eng-chart"><div class="card-h"><div><h3>${esc(a.ahu)}</h3><div class="sub">${a.readings} readings, ${a.bad} out of limit</div></div></div>
    <div class="card-b">${s}</svg><div class="lgd">${a.rooms.map((r, i) => `<span><i style="background:${LINE_COLORS[i % LINE_COLORS.length]}"></i>${esc(r.room)}</span>`).join('')}</div></div></div>`;
}

function ahuByAhu(M){
  const pct = a => a.readings ? a.bad / a.readings : 0;
  return `<div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>AHU</th><th>Rooms</th><th>Readings</th><th>Out of limit</th><th>% out of limit ${spInfo('The share of this AHU\'s readings above the limit in the month.\nRed when more than 10%.')}</th><th>Highest °C</th></tr></thead><tbody>
    ${M.perAhu.map(a => `<tr><td data-label="AHU"><strong>${esc(a.ahu)}</strong></td><td data-label="Rooms">${a.rooms.length}</td><td data-label="Readings">${a.readings}</td>
      <td data-label="Out of limit">${a.bad}</td><td data-label="% out of limit">${a.readings ? `<span class="badge" style="background:${pct(a) > 0.1 ? 'var(--t-bad-bg)' : 'var(--t-ok-bg)'};color:${pct(a) > 0.1 ? 'var(--t-bad-tx)' : 'var(--t-ok-tx)'}">${(100 * pct(a)).toFixed(1)}%</span>` : '--'}</td>
      <td data-label="Highest °C">${a.max == null ? '--' : a.max.toFixed(1)}</td></tr>`).join('')}</tbody></table></div></div>`;
}

function ahuDetail(D, M, roomId, day){
  const rd = M.cell[roomId + '|' + day], r = M.rooms.find(x => x.id === roomId); if (!rd || !r) return;
  const date = (D.days.find(d => d.d === day) || {}).date || '';
  const cls = STATUS_CLASS[rd.status] || '';
  openModal({ title: r.ahu + ' ' + r.room, sub: date, size:'narrow',
    body: `<dl class="eng-det">
      <dt>Temperature</dt><dd><strong style="font-size:20px">${rd.temp == null ? '?' : fmtT(rd.temp) + ' °C'}</strong> <span class="eng-legend" style="display:inline-flex;margin:0 0 0 6px"><span class="lg-${cls}">${esc(rd.status)}</span></span></dd>
      <dt>Limit</dt><dd>${esc(r.limit)} °C</dd>
      <dt>Logged by</dt><dd>${esc(rd.by || '--')}${rd.time ? ' at ' + esc(rd.time) : ''}${rd.timing ? ' (' + esc(rd.timing) + ')' : ''}</dd>
      <dt>Note</dt><dd>${rd.note ? esc(rd.note) : '<span class="muted">None</span>'}</dd></dl>` });
}

function viewAhu(){
  if (!AHU.data && !AHU.loading && !AHU.error) setTimeout(() => ahuLoad(''), 0);
  const D = AHU.data;
  const nav = `<div class="eng-nav"><button class="btn btn-ghost btn-sm" onclick="ahuShift(-1)" aria-label="Previous month">${I.chevL}</button>
    <span class="lbl">${D ? esc(monthLabel(D.month)) : 'Loading...'}</span>
    <button class="btn btn-ghost btn-sm" onclick="ahuShift(1)" aria-label="Next month" ${D && D.month >= D.today.slice(0, 7) ? 'disabled' : ''}>${I.chevR}</button>
    <button class="btn btn-ghost btn-sm" onclick="ahuThisMonth()">This month</button>
    <a class="btn btn-ghost btn-sm" href="${SHEET_URL}" target="_blank" rel="noopener">${I.externalLink} Google Sheet</a>
    ${canRecordAhu() ? `<a class="btn btn-primary btn-sm" href="#/ahu/record">${I.plus || ''} Record readings</a>` : ''}</div>`;
  const head = pageHead('AHU Temperature Log', 'Daily room temperatures from the 34 production rooms. Readings are taken between 2:00 and 4:00 pm on working days; the limit is 25 °C.', nav);
  if (AHU.error) return { title:'AHU Temperature Log', crumb:'Engineering', keepScroll:true, bind(){}, html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(AHU.error),
    `<button class="btn btn-primary" onclick="ahuLoad('${esc(AHU.month)}')">Retry</button>`)}</div></div>` };
  if (!D) return { title:'AHU Temperature Log', crumb:'Engineering', bind(){}, html: head + `<div class="card"><div class="card-b">${emptyState('box', 'Loading...', 'Fetching the temperature log.')}</div></div>` };
  const M = ahuModel(D);
  return {
    title:'AHU Temperature Log', crumb:'Engineering', keepScroll:true,
    html: head + (AHU.loading ? '<div class="small muted" style="margin:-8px 0 10px">Updating...</div>' : '') + ahuToday(D, M) + ahuKpis(M)
      + `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(monthLabel(D.month))}: every room, every day</h3><div class="sub">Click a reading for who logged it and when.</div></div></div><div class="card-b">${ahuGrid(D, M)}</div></div>`
      + (M.total ? `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Rooms logged per day</h3><div class="sub">Each bar is the 34 rooms; colours show how the readings were.</div></div></div><div class="card-b eng-chart">${ahuDailyChart(D, M)}</div></div>` : '')
      + (M.total ? `<h3 style="margin:18px 0 10px">By AHU</h3>${ahuByAhu(M)}<h3 style="margin:18px 0 10px">Temperature trends</h3><div class="eng-charts">${M.perAhu.map(a => ahuTrend(D, M, a)).join('')}</div>`
        : `<div class="card"><div class="card-b">${emptyState('box', 'No readings this month', 'Nothing has been logged for ' + esc(monthLabel(D.month)) + ' yet.')}</div></div>`),
    bind(){
      $$('.eng-grid td.c').forEach(td => td.onclick = () => ahuDetail(D, M, Number(td.dataset.r), Number(td.dataset.d)));
    },
  };
}
route('/ahu', viewAhu);

/* ---- Record readings (migration 055, 9 Nov 2026): anyone with "submit" or "edit" on AHU temperatures records the day here,
   signed in, so an absent action owner no longer blocks the log. Today and the last 3 working days; a past day is "Backfilled".
   GET /webhook/engineering/api/ahu/form?date=YYYY-MM-DD (okl_eng_ahu_record_form), POST /webhook/engineering/api/ahu/record
   (okl_eng_ahu_record -> the same save, group notice and Google Sheet row as before). The WhatsApp reminder links here. */
const canRecordAhu = () => ['submit', 'edit'].includes(levelOf('engineering.ahu'));
let AHUREC = { key:null, data:null, loading:false, error:'', saving:false, msg:'', done:null };
function ahuRecDate(){ const m = /[?&]date=(\d{4}-\d{2}-\d{2})/.exec(currentPath()); return m ? m[1] : ''; }
async function ahuRecLoad(date){
  AHUREC = { key:date, data:null, loading:true, error:'', saving:false, msg:'', done:null };
  ahuDraftPrune(); ahuAliveAt = Date.now();
  render();
  try {
    const r = await api('/webhook/engineering/api/ahu/form' + (date ? '?date=' + encodeURIComponent(date) : ''));
    if (ahuRecDate() !== date) return;                 // the person moved on to another day meanwhile
    if (!r.ok) AHUREC.error = r.error || 'This day cannot be recorded.';
    AHUREC.data = r;
  } catch (e) { AHUREC.error = e.message; }
  AHUREC.loading = false;
  render();
}
const ahuDayLabel = iso => { const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number); const dt = new Date(Date.UTC(y, m - 1, d));
  return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][dt.getUTCDay()] + ' ' + d + ' ' + MONTHS[m - 1].slice(0, 3); };
function ahuRecParse(v){
  v = String(v == null ? '' : v).trim().replace(',', '.');
  if (v === '') return { blank:true };
  if (!/^\d{1,2}(\.\d{1,2})?$/.test(v)) return { bad:'Not a temperature' };
  const n = parseFloat(v);
  if (n < 10 || n > 35) return { bad:'Check this reading (10 to 35 °C)' };
  return { n, text:v };
}
function ahuRecRooms(){ return ((AHUREC.data && AHUREC.data.groups) || []).flatMap(g => g.rooms); }
/* 10 Nov 2026: a sign-in ends after 10 minutes without a call to the server, and walking the 34 rooms takes longer, so Submit
   came back 401, the page went to the sign-in screen and every typed reading was lost. Now (1) what is typed is kept on the
   device per account and day until it is saved, and comes back after signing in again; (2) while the form is open and on
   screen the console tells the server every 4 minutes that the person is still there, so the sign-in does not time out. */
const AHU_DRAFT = 'okl.ahu.draft.';
const ahuDraftKey = date => AHU_DRAFT + ((S && S.me && S.me.id) || '') + '.' + date;
function ahuDraftGet(date){ try { const d = JSON.parse(localStorage.getItem(ahuDraftKey(date)) || 'null'); return d && d.vals ? d : null; } catch(e) { return null; } }
function ahuDraftPut(date, d){ try { if (d) localStorage.setItem(ahuDraftKey(date), JSON.stringify(d)); else localStorage.removeItem(ahuDraftKey(date)); } catch(e) { /* private window: nothing kept */ } }
function ahuDraftPrune(){
  try { Object.keys(localStorage).filter(k => k.startsWith(AHU_DRAFT)).forEach(k => {
    let d = null; try { d = JSON.parse(localStorage.getItem(k)); } catch(e) { /* broken */ }
    if (!d || !d.at || Date.now() - d.at > 6 * 86400000) localStorage.removeItem(k); }); } catch(e) { /* ignore */ }
}
function ahuDraftSave(pending){
  const D = AHUREC.data; if (!D || !D.ok || AHUREC.done) return;
  const vals = {}; let any = false;
  ahuRecRooms().forEach(r => {
    const t = document.getElementById('ahuT_' + r.id), n = document.getElementById('ahuN_' + r.id); if (!t) return;
    if (t.value !== t.defaultValue || (n && n.value !== n.defaultValue)) { vals[r.id] = { t: t.value, n: n ? n.value : '' }; any = true; }
  });
  const old = ahuDraftGet(D.date);
  ahuDraftPut(D.date, any ? { at: Date.now(), pending: pending === undefined ? !!(old && old.pending) : pending, vals } : null);
}
let ahuAliveAt = 0;
function ahuKeepAlive(force){
  if (!/^\/ahu\/record/.test(currentPath()) || document.hidden || !getToken() || AHUREC.done) return;
  if (!force && Date.now() - ahuAliveAt < 60000) return;
  ahuAliveAt = Date.now();
  api('/webhook/auth/api/me').catch(() => { /* a 401 goes to sign-in; the typed readings are kept */ });
}
setInterval(() => ahuKeepAlive(true), 4 * 60000);
document.addEventListener('visibilitychange', () => ahuKeepAlive(false));   // back from a locked screen: renew, or sign in again now, not at Submit
function ahuRecRefresh(){
  let logged = 0; const needs = [];
  ahuRecRooms().forEach(r => {
    const inp = document.getElementById('ahuT_' + r.id); if (!inp) return;
    const p = ahuRecParse(inp.value), chip = document.getElementById('ahuC_' + r.id), noteBox = document.getElementById('ahuNB_' + r.id);
    const note = document.getElementById('ahuN_' + r.id), lim = Number(r.limit), near = Number(r.near_from);
    let cls = '', txt = '';
    if (p.bad){ cls = 'bad'; txt = 'Check'; needs.push(r.room + ' (fix reading)'); }
    else if (!p.blank){
      logged++;
      if (p.n > lim){ cls = 'bad'; txt = 'Out of limit'; if (note.value.trim().length < 3) needs.push(r.room + ' (note)'); }
      else if (p.n >= near){ cls = 'near'; txt = 'Near limit'; }
      else { cls = 'ok'; txt = 'OK'; }
    }
    chip.className = 'ahu-chip ' + cls; chip.textContent = txt;
    noteBox.style.display = (!p.bad && !p.blank && p.n > lim) ? '' : 'none';
    inp.classList.toggle('err', !!p.bad);
  });
  const total = ahuRecRooms().length, btn = document.getElementById('ahuGo'), prog = document.getElementById('ahuProg');
  if (prog) prog.innerHTML = `<strong>${logged} of ${total}</strong> rooms entered` + (logged < total ? '<br><span class="muted">Fill every room to submit</span>'
    : needs.length ? `<br><span class="muted">Needs: ${esc(needs.slice(0, 3).join(', '))}${needs.length > 3 ? '...' : ''}</span>` : '');
  if (btn) btn.disabled = AHUREC.saving || !(total && logged === total && !needs.length);
}
async function ahuRecSubmit(){
  const D = AHUREC.data; if (!D || AHUREC.saving) return;
  const readings = ahuRecRooms().map(r => {
    const p = ahuRecParse(document.getElementById('ahuT_' + r.id).value);
    return p.n == null ? null : { room_id:r.id, temp:p.text, note: p.n > Number(r.limit) ? document.getElementById('ahuN_' + r.id).value.trim() : '' };
  }).filter(Boolean);
  const late = D.date < D.today;
  if (late && !(await confirmDialog('Record a past day?', `You are recording the readings for <b>${esc(ahuDayLabel(D.date))}</b>, not today. They are marked <b>Backfilled</b> with your name. Only record readings that were really taken that day.`, 'Record ' + ahuDayLabel(D.date)))) return;
  AHUREC.saving = true; AHUREC.msg = ''; ahuRecRefresh();
  ahuDraftSave(true);                                   // kept as "not sent" until the server says saved
  const btn = document.getElementById('ahuGo'); if (btn) btn.textContent = 'Saving...';
  try {
    const r = await api('/webhook/engineering/api/ahu/record', { method:'POST', body:{ date:D.date, readings } });
    if (!r.ok) throw new Error(r.error || 'Could not save. Try again.');
    ahuDraftPut(D.date, null);
    AHUREC.done = r; AHU.data = null;                   // the month view reloads with the new readings
    toast('Saved', (r.day ? r.day.logged + ' of ' + r.day.total + ' rooms' : 'Readings') + ' for ' + ahuDayLabel(r.date) + '. The group has been told.', 'ok');
  } catch (e) { AHUREC.msg = e.message; }
  AHUREC.saving = false;
  render();
}
function viewAhuRecord(){
  const date = ahuRecDate();
  const head = pageHead('Record AHU readings', 'Take the readings between 2:00 and 4:00 pm. Fill in every room, then submit once. The group is told when it is saved.',
    `<a class="btn btn-ghost btn-sm" href="#/ahu">${I.chevL} AHU log</a>`);
  const page = (html, bind) => ({ title:'Record AHU readings', crumb:'Engineering', keepScroll:true, html: head + html, bind: bind || (() => {}) });
  if (!canRecordAhu()) return page(`<div class="card"><div class="card-b">${emptyState('alert', 'You can view the AHU log but not record it',
    'Recording needs submit access to AHU temperatures. Ask the Engineering Manager or an admin to give it to you in Users.', `<a class="btn btn-primary" href="#/ahu">Open the AHU log</a>`)}</div></div>`);
  if (AHUREC.key !== date && !AHUREC.loading) setTimeout(() => ahuRecLoad(date), 0);
  const D = AHUREC.data;
  if (AHUREC.key !== date || AHUREC.loading || (!D && !AHUREC.error)) return page(`<div class="card"><div class="card-b">${emptyState('box', 'Loading...', 'Fetching the rooms.')}</div></div>`);
  const days = (D && D.days) || [];
  const dayPick = days.length ? `<div class="card" style="margin-bottom:14px"><div class="card-b"><label class="lbl" for="ahuDay">Day</label>
      <select class="inp" id="ahuDay" data-nokeep onchange="go('/ahu/record?date=' + this.value)">${days.map(x => `<option value="${esc(x.date)}" ${D.date === x.date ? 'selected' : ''}>${esc(ahuDayLabel(x.date))}${x.date === D.today ? ' (today)' : ''}: ${x.day && x.day.logged >= x.day.total ? 'done' : (x.day ? x.day.logged : 0) + ' of ' + (x.day ? x.day.total : 34) + ' logged'}</option>`).join('')}</select>
      <div class="small muted" style="margin-top:6px">Today and the last 3 working days can be recorded. A past day is marked <b>Backfilled</b> with your name.</div></div></div>` : '';
  if (AHUREC.error || !D.ok) return page(dayPick + `<div class="card"><div class="card-b">${emptyState('alert', 'Cannot record this day', esc(AHUREC.error || D.error || ''),
    `<button class="btn btn-primary" onclick="go('/ahu/record')">Open today</button>`)}</div></div>`);
  if (AHUREC.done){
    const r = AHUREC.done, out = (r.day && r.day.out) || [];
    return page(`<div class="card"><div class="card-b"><h3 style="margin:0 0 6px">${I.checkCircle} Saved</h3>
      <div>${r.day ? r.day.logged + ' of ' + r.day.total : ''} rooms logged for ${esc(ahuDayLabel(r.date))} by ${esc(r.name)}${r.backfilled ? ' (Backfilled)' : r.late ? ' (late)' : ''}. The group has been told.</div>
      ${out.length ? `<div style="margin-top:8px"><strong style="color:var(--t-bad-tx)">Out of limit:</strong> ${out.map(o => esc(o.ahu + ' ' + o.room) + ' ' + fmtT(o.temp) + ' °C').join(', ')}</div>` : ''}
      <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-primary" href="#/ahu">Open the AHU log</a>
      <button class="btn btn-ghost" onclick="ahuRecLoad(ahuRecDate())">Edit readings</button></div></div></div>`);
  }
  const already = ahuRecRooms().filter(r => r.temp != null).length;
  const draft = ahuDraftGet(D.date);
  const draftNote = !draft || AHUREC.msg ? '' : `<div class="card" style="margin-bottom:12px;border-color:${draft.pending ? 'var(--t-bad)' : 'var(--border, #E4E7EA)'}"><div class="card-b"${draft.pending ? ' style="color:var(--t-bad-tx);font-weight:600"' : ''}>${draft.pending
    ? 'These readings were NOT saved: your sign-in had timed out before Submit. They are filled in again below. Check them and press Submit.'
    : 'What you typed earlier (not yet submitted) is filled in again below.'}</div></div>`;
  const groups = D.groups.map(g => `<div class="card ahu-rec-group"><div class="card-h"><div><h3>${esc(g.ahu)}</h3><div class="sub">limit ${esc(g.rooms[0].limit)} °C</div></div></div><div class="card-b">
    ${g.rooms.map(r => `<div class="ahu-rec-room"><div class="ahu-rec-row"><label for="ahuT_${r.id}">${esc(r.room)}</label>
        <input class="inp" id="ahuT_${r.id}" inputmode="decimal" autocomplete="off" placeholder="°C" value="${r.temp != null ? esc(fmtT(r.temp)) : ''}" aria-label="${esc(r.room)} temperature in °C">
        <span class="ahu-chip" id="ahuC_${r.id}"></span></div>
      <div id="ahuNB_${r.id}" style="display:none;margin-top:6px"><input class="inp" id="ahuN_${r.id}" maxlength="300" placeholder="Above limit: what was done?" value="${esc(r.note || '')}"></div></div>`).join('')}
    </div></div>`).join('');
  return page(dayPick + draftNote
    + (already ? `<div class="small muted" style="margin:-4px 0 10px">${already} rooms already logged for this day${D.name ? ' by ' + esc(D.name) : ''}: change any reading and submit again.</div>` : '')
    + `<div class="ahu-legend"><span class="ahu-chip ok">OK</span><span class="ahu-chip near">Near limit</span><span class="ahu-chip bad">Out of limit</span></div>`
    + groups
    + (AHUREC.msg ? `<div class="card" style="border-color:var(--t-bad)"><div class="card-b" style="color:var(--t-bad-tx);font-weight:600">${esc(AHUREC.msg)}</div></div>` : '')
    + `<div class="ahu-rec-bar"><div id="ahuProg" class="small"></div><button class="btn btn-primary" id="ahuGo" disabled onclick="ahuRecSubmit()">Submit</button></div>`,
    () => {
      if (draft) Object.keys(draft.vals).forEach(id => {     // typed before a sign-in ran out (or the page was closed): put it back
        const t = document.getElementById('ahuT_' + id), n = document.getElementById('ahuN_' + id), v = draft.vals[id];
        if (t) t.value = v.t; if (n) n.value = v.n;
      });
      const onType = () => { ahuRecRefresh(); ahuDraftSave(); };
      ahuRecRooms().forEach(r => {
        document.getElementById('ahuT_' + r.id).addEventListener('input', onType);
        document.getElementById('ahuN_' + r.id).addEventListener('input', onType);
      });
      setTimeout(ahuRecRefresh, 0);                    // after formkeep has put back anything being typed
    });
}
route('/ahu/record', viewAhuRecord);
route('/', () => { location.replace('#' + homePath()); return { title:'Engineering', crumb:'', html:'' }; });


/* ============================================================
   Equipment register (migration 017: OKL_ENG_assets)
   Everything Engineering looks after, one row each. GET /webhook/engineering/api/equipment, save with POST .../equipment/save.
   A production machine on the shop floor app uses the floor's machine code as its code. Codes never change.
   Rows whose notes start with "Check:" are guesses from the old lists for Engineering to confirm.
   ============================================================ */
const ASSET_TYPES = ['Machine', 'Line', 'Room', 'AHU', 'Indoor unit', 'Outdoor unit', 'Pre-cooling unit', 'Utility', 'Instrument', 'Building', 'Vehicle', 'Other'];
// 132: AHUs, their indoor / outdoor units, pre-coolers and utilities are shown together as "Utilities"
const UTIL_TYPES = ['AHU', 'Indoor unit', 'Outdoor unit', 'Pre-cooling unit', 'Utility'];
const MISSING_TEXT = { checklist: 'PM checklist', interval: 'PM interval', parts: 'parts', form: 'PM form number' };
const missingText = a => (a.missing || []).map(m => MISSING_TEXT[m] || m).join(', ');
let EQ = { list: null, temp_checks: [], loading: false, error: '', q: '', type: '', area: '', status: 'Active', check: false, missing: false };
async function eqLoad(force){
  if (EQ.loading || (EQ.list && !force)) return;
  EQ.loading = true; EQ.error = '';
  try { const r = await api('/webhook/engineering/api/equipment'); EQ.list = r.assets || []; EQ.temp_checks = r.temp_checks || []; }
  catch (err) { EQ.error = err.message; }
  finally { EQ.loading = false; render(); }
}
// 133: the PM form number most of a type's equipment has, and how many others of that type there are
function eqTypeForm(type, skip){
  const same = (EQ.list || []).filter(a => a.type === type && a.code !== skip), by = {};
  same.forEach(a => { if (a.pm_form_no) by[a.pm_form_no] = (by[a.pm_form_no] || 0) + 1; });
  const form = Object.keys(by).sort((x, y) => by[y] - by[x])[0] || '';
  return { form, n: same.length };
}
function eqByCode(code){ return (EQ.list || []).find(a => a.code === code); }
function eqFiltered(){
  const q = EQ.q.trim().toLowerCase();
  return (EQ.list || []).filter(a => (!EQ.type || (EQ.type === 'Utilities' ? UTIL_TYPES.includes(a.type) : a.type === EQ.type)) && (!EQ.area || (a.area || '') === EQ.area) && (!EQ.status || a.status === EQ.status)
    && (!EQ.check || a.review) && (!EQ.missing || (a.missing || []).length)
    && (!q || [a.code, a.name, a.eq_no, a.floor_code, a.parent_name, a.area, a.make, a.location, a.serves_name].concat(a.nicknames || [], a.rooms || []).join(' ').toLowerCase().includes(q)));
}
function viewEquipment(){
  if (!EQ.list && !EQ.error) eqLoad();
  const canEdit = canEditHere();
  const head = pageHead('Equipment and parts', 'Everything Engineering looks after: machines, lines, rooms, AHUs and their outdoor units, utilities, instruments and buildings. Open one to see its whole history.',
    dlButton('eqDownload()') + (canEdit ? `<button class="btn btn-primary" onclick="eqOpen('')">${I.plus} Add equipment</button>` : '')) + eqTabs('list');
  if (EQ.error) return { title:'Equipment', crumb:'Setup', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load the register', esc(EQ.error), `<button class="btn btn-primary" onclick="eqLoad(true)">Try again</button>`)}</div></div>` };
  if (!EQ.list) return { title:'Equipment', crumb:'Setup', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>` };
  const all = EQ.list, rows = sortedList(eqFiltered(), 'eng-equipment', [a => a.code, a => a.name, a => a.type, a => a.area, a => a.parent ? a.parent_name || a.parent : '', a => a.eq_no, a => a.floor_code || 'no']), shown = rows.slice(0, 400);
  const areas = Array.from(new Set(all.map(a => a.area).filter(Boolean))).sort();
  const byType = ASSET_TYPES.map(t => [t, all.filter(a => a.type === t && a.status === 'Active').length]).filter(x => x[1]);
  const toCheck = all.filter(a => a.review).length, nUtil = all.filter(a => UTIL_TYPES.includes(a.type) && a.status === 'Active').length;
  const nMissing = all.filter(a => (a.missing || []).length).length;
  const opt = (v, cur, label) => `<option value="${esc(v)}" ${cur === v ? 'selected' : ''}>${esc(label || v)}</option>`;
  return {
    title:'Equipment', crumb:'Setup', keepScroll: true,
    html: head + `
    <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:12px">
      ${nUtil ? `<button class="chip ${EQ.type === 'Utilities' ? 'on' : ''}" onclick="eqSet('type', 'Utilities')" title="AHUs, their indoor and outdoor units, pre-coolers and other utilities">Utilities <b>${nUtil}</b></button>` : ''}
      ${byType.map(([t, n]) => `<button class="chip ${EQ.type === t ? 'on' : ''}" onclick="eqSet('type', '${esc(t)}')">${esc(t)} <b>${n}</b></button>`).join('')}
      ${nMissing ? `<button class="chip ${EQ.missing ? 'on' : ''}" onclick="eqSet('missing', ${!EQ.missing})" title="Equipment on PM with no checklist, PM interval, parts or PM form number">${I.alert} Details missing <b>${nMissing}</b></button>` : ''}
      ${toCheck ? `<button class="chip ${EQ.check ? 'on' : ''}" onclick="eqSet('check', ${!EQ.check})" title="Guesses from the old lists: open each and confirm or correct it">${I.alert} To check <b>${toCheck}</b></button>` : ''}
    </div>
    ${nMissing && !EQ.missing ? `<div class="notice warn" style="margin-bottom:12px">${I.alert}<div style="flex:1"><b>${nMissing} piece${nMissing === 1 ? '' : 's'} of equipment on PM ${nMissing === 1 ? 'has' : 'have'} details missing</b> (PM checklist, PM interval, parts or PM form number). Without them the PM cannot be planned or checked properly. <a href="javascript:void 0" onclick="eqSet('missing', true)">Show them</a></div></div>` : ''}
    <div class="card">
      <div class="card-b filter-bar" style="border-bottom:1px solid var(--line-2);padding:14px 18px">
        <div class="row" style="gap:10px;flex-wrap:wrap">
          <div class="search filter-search"><span class="ic">${I.search}</span>
            <input class="inp" id="eqQ" style="padding-left:34px;border-radius:20px" placeholder="Search code, name, other name, EQ/PD number" value="${esc(EQ.q)}"></div>
          <select class="inp" id="eqType" style="width:auto">${opt('', EQ.type, 'All types')}${opt('Utilities', EQ.type, 'Utilities (all)')}${ASSET_TYPES.map(t => opt(t, EQ.type)).join('')}</select>
          <select class="inp" id="eqArea" style="width:auto">${opt('', EQ.area, 'All areas')}${areas.map(a => opt(a, EQ.area)).join('')}</select>
          <select class="inp" id="eqStatus" style="width:auto">${opt('Active', EQ.status)}${opt('Inactive', EQ.status)}${opt('', EQ.status, 'Active and inactive')}</select>
        </div>
      </div>
      <div class="tbl-wrap"><table class="tbl" data-sort-key="eng-equipment">
        <thead><tr><th>Code</th><th>Name</th><th>Type</th><th>Area</th><th>Part of</th><th>EQ/PD no</th><th>On the shop floor</th><th></th></tr></thead>
        <tbody>${shown.length ? shown.map(a => `<tr class="clickable" onclick="go('/equipment/${esc(a.code)}')">
          <td class="mono small" data-label="Code">${esc(a.code)}</td>
          <td data-label="Name"><div class="strong">${esc(a.name)}</div>${(a.nicknames || []).length ? `<div class="tiny muted">also ${esc(a.nicknames.slice(0, 4).join(' · '))}${a.nicknames.length > 4 ? ' …' : ''}</div>` : ''}${a.children ? `<div class="tiny muted">${a.children} part${a.children === 1 ? '' : 's'}</div>` : ''}</td>
          <td data-label="Type">${esc(a.type)}${a.make ? `<div class="tiny muted">${esc(a.make)}</div>` : ''}</td><td data-label="Area">${esc(a.area || '--')}${a.location ? `<div class="tiny muted">${esc(a.location)}</div>` : ''}</td>
          <td data-label="Part of" class="small">${a.parent ? esc(a.parent_name || a.parent) : a.serves ? '<span class="muted">serves</span> ' + esc(a.serves_name || a.serves) : '--'}</td>
          <td data-label="EQ/PD no" class="mono small">${esc(a.eq_no || '--')}</td>
          <td data-label="On the shop floor">${a.floor_code ? `<span class="badge b-ok">${esc(a.floor_code)}</span>` : '<span class="muted small">no</span>'}</td>
          <td style="text-align:right">${(a.missing || []).length && a.status === 'Active' ? `<span class="badge b-danger blink" title="Missing: ${esc(missingText(a))}">Details missing</span> ` : ''}${a.review ? `<span class="badge b-warn" title="${esc(a.notes)}">To check</span>` : ''}${a.status === 'Inactive' ? ' <span class="badge b-slate">Inactive</span>' : ''}</td>
        </tr>`).join('') : `<tr><td colspan="8" class="muted" style="padding:16px">Nothing matches.</td></tr>`}</tbody>
      </table></div>
      <div class="small muted" style="padding:12px 18px">${rows.length} of ${all.length} shown${rows.length > shown.length ? ' (first ' + shown.length + ')' : ''}.</div>
    </div>`,
    bind(){
      const q = $('#eqQ');
      if (q) q.addEventListener('input', debounce(e => { EQ.q = e.target.value; render(); const el = $('#eqQ'); if (el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 200));
      [['#eqType', 'type'], ['#eqArea', 'area'], ['#eqStatus', 'status']].forEach(([id, k]) => { const el = $(id); if (el) el.onchange = e => eqSet(k, e.target.value); });
    },
  };
}
route('/equipment', viewEquipment);
function eqSet(k, v){ EQ[k] = (k === 'type' && EQ.type === v) ? '' : v; if (k === 'missing' && v) EQ.status = 'Active'; render(); }
function eqDownload(){
  downloadXlsx('Equipment', [{ name: 'Equipment', head: ['Code', 'Name', 'Type', 'Make', 'Area', 'Location', 'Part of', 'Serves', 'EQ/PD no', 'PM form no', 'Floor code', 'PM interval (days)', 'Status', 'Details missing', 'Temperature-check AHU', 'Rooms', 'OEE stage', 'OEE group', 'Other names', 'Notes'],
    rows: eqFiltered().map(a => [a.code, a.name, a.type, a.make, a.area, a.location, a.parent_name || a.parent, a.serves_name || a.serves, a.eq_no, a.pm_form_no || a.pm_form_default, a.floor_code, a.pm_interval_days, a.status,
      missingText(a), a.temp_check_ahu, (a.rooms || []).join(', '), a.oee_stage, a.oee_group, (a.nicknames || []).join(', '), a.notes]) }]);
}

/* ---- one piece of equipment: its PM, KPIs (last 90 days), history (jobs and floor stops, failures flagged), actions, parts and readings.
   GET /webhook/engineering/api/equipment/one?code= (migration 023; history 030) */
let AP = {}, APF = 'all';
function apFilter(v){ APF = v; render(); }
const SRC_TEXT = { call: 'Floor call', stop: 'Floor stop', console: 'Started here', report: 'Daily report', import: 'Old records' };
async function apLoad(code){
  try { AP[code] = await api('/webhook/engineering/api/equipment/one?code=' + encodeURIComponent(code)); }
  catch (err) { AP[code] = { error: err.message }; }
  render();
}
const PM_STATE = { overdue: '<span class="badge b-danger">Overdue</span>', due: '<span class="badge b-warn">Due this week</span>', ok: '<span class="badge b-ok">OK</span>', no_record: '<span class="badge b-slate">No PM recorded</span>' };
const PM_STATE_TEXT = { overdue: 'Overdue', due: 'Due this week', ok: 'OK', no_record: 'No PM recorded' };
function viewAsset(params){
  const code = String(params.code || '').toUpperCase();
  if (!EQ.list && !EQ.loading) eqLoad();
  if (AP[code] === undefined) { AP[code] = null; apLoad(code); }
  const d = AP[code], a = eqByCode(code);
  const back = `<a class="btn btn-ghost btn-sm" href="#/equipment">${I.chevL} Equipment</a>`;
  if (!d || !EQ.list) return { title:'Equipment', crumb:'Setup', html: back + `<div class="card" style="margin-top:12px"><div class="card-b small muted">Loading...</div></div>` };
  if (d.error || d.ok === false || !a) return { title:'Equipment', crumb:'Setup', html: back + `<div class="card" style="margin-top:12px"><div class="card-b">${emptyState('alert', 'Could not open it', esc(d.error || 'No such equipment.'))}</div></div>` };
  const tab = (new URLSearchParams(currentPath().split('?')[1] || '')).get('tab') || 'history';
  const canJob = ['submit', 'edit'].includes(levelOf('engineering.jobs')), k = d.kpis || {}, pm = d.pm;
  const hist = d.history || [], shown = APF === 'fail' ? hist.filter(h => h.failure) : hist;
  const tabs = [['history', 'History', hist.length]]
    .concat([['parts', 'Parts used', (d.parts || []).length]])
    .concat(['Outdoor unit', 'Pre-cooling unit'].includes(a.type) ? [['readings', 'Monthly readings', (d.outdoor || []).length]] : [])
    .concat([['checklist', 'PM checklist', (d.checklist || []).length], ['pmparts', 'Parts', (d.pm_parts || []).length]]);
  const cur = tabs.some(t => t[0] === tab) ? tab : 'history';
  const planEdit = levelOf('engineering.pm') === 'edit';
  const empty = (n, msg) => `<tr><td colspan="${n}" class="muted" style="padding:16px">${msg}</td></tr>`;
  const body = {
    history: () => `<thead><tr><th>When</th><th>What happened</th><th>What was done</th><th>Technicians</th><th style="text-align:right">Down for</th><th>Status</th></tr></thead><tbody>${shown.map(h => h.kind === 'stop'
        ? `<tr class="${h.failure ? 'row-fail' : ''}"><td data-label="When" class="small">${esc(dayHm(h.at))}<div class="tiny muted">Floor stop</div></td>
          <td data-label="What happened">${h.failure ? '<span class="badge b-danger">Failure</span> ' : ''}${esc(h.reason || '')}</td>
          <td data-label="What was done" class="small muted">No job recorded</td><td data-label="Technicians"></td>
          <td data-label="Down for" style="text-align:right" class="mono">${h.still_down ? 'still down' : dur(h.minutes)}</td><td data-label="Status"></td></tr>`
        : `<tr class="clickable ${h.failure ? 'row-fail' : ''}" onclick="go('/jobs/${esc(h.job_id)}')"><td data-label="When" class="small">${esc(whenText(h.at, h.no_time))}<div class="tiny muted">${esc(SRC_TEXT[h.source] || h.source)} · <span class="mono">${esc(h.job_id)}</span></div></td>
          <td data-label="What happened">${h.failure ? '<span class="badge b-danger">Failure</span> ' : ''}${esc(JOB_TYPE[h.type] || h.type)}${h.report_text || h.stop_reason ? ': <span class="small">' + esc(h.source === 'report' ? String(h.call_note || h.report_text || '') : h.stop_reason) + '</span>' : ''}</td>
          <td data-label="What was done" class="small">${h.failure_category ? `<b>${esc(h.failure_category)}</b>: ` : ''}${esc(h.work_done === 'Recorded from the daily report.' ? '' : (h.work_done || ''))}</td>
          <td data-label="Technicians" class="small">${esc((h.technicians || []).map(t => t.name).join(', '))}</td>
          <td data-label="Down for" style="text-align:right" class="mono">${h.minutes != null ? dur(h.minutes) : ''}</td><td data-label="Status">${jbBadge(h)}</td></tr>`).join('')
        || empty(6, APF === 'fail' ? 'No failures in the last year.' : 'Nothing in the last year.')}</tbody>`,
    parts: () => `<thead><tr><th>Date</th><th>Part</th><th style="text-align:right">Qty</th><th>Job</th><th>Collected by</th></tr></thead><tbody>${(d.parts || []).map(m => `<tr>
        <td data-label="Date" class="small">${esc(m.date)}</td><td data-label="Part"><span class="mono strong">${esc(m.sku || '')}</span> ${esc(m.description || '')}</td>
        <td data-label="Qty" style="text-align:right">${num(m.qty)} ${esc(m.unit || '')}</td><td data-label="Job" class="mono small">${esc(m.job || '')}</td><td data-label="Collected by" class="small">${esc(m.collected_by_name || '')}</td></tr>`).join('') || empty(5, 'No parts issued for it.')}</tbody>`,
    readings: () => `<thead><tr><th>Month</th><th style="text-align:right">Amps</th><th style="text-align:right">Low / high psi</th><th style="text-align:right">Superheat</th><th style="text-align:right">Subcooling</th><th>Status</th></tr></thead><tbody>${(d.outdoor || []).map(r => `<tr>
        <td data-label="Month">${esc(String(r.month).slice(0, 7))}</td><td data-label="Amps" style="text-align:right">${num(r.amps)}</td><td data-label="psi" style="text-align:right">${num(r.low_psi)} / ${num(r.high_psi)}</td>
        <td data-label="Superheat" style="text-align:right">${num(r.superheat)}</td><td data-label="Subcooling" style="text-align:right">${num(r.subcooling)}</td><td data-label="Status">${esc(r.status || '')}</td></tr>`).join('') || empty(6, 'No readings yet.')}</tbody>`,
    checklist: () => `<thead data-nosort><tr><th>Section</th><th>Item</th><th>Standard</th></tr></thead><tbody>${(d.checklist || []).map(c => `<tr>
        <td data-label="Section" class="small">${esc(c.group || c.section)}</td><td data-label="Item" class="strong">${esc(c.item)}</td><td data-label="Standard" class="small">${esc(c.standard || '')}</td></tr>`).join('')
        || empty(3, 'No PM checklist yet.' + (planEdit ? ` <a href="#/equipment/checklists?asset=${esc(code)}">Make one</a>.` : ''))}</tbody>
        ${(d.checklist || []).length && planEdit ? `<tfoot><tr><td colspan="3" style="padding:12px 18px"><a href="#/equipment/checklists?asset=${esc(code)}">Change the checklist</a></td></tr></tfoot>` : ''}`,
    pmparts: () => `<thead><tr><th>Part</th><th>From</th><th style="text-align:right">Qty</th><th>How often</th><th>Last changed or used</th><th>Next change</th><th style="text-align:right">In stock</th></tr></thead><tbody>${(d.pm_parts || []).map(p => `<tr ${planEdit && p.id ? `class="clickable" onclick="ppOpen(${p.id})"` : ''}>
        <td data-label="Part">${p.sku ? `<span class="mono strong">${esc(p.sku)}</span> ` : ''}${esc(p.name)}</td><td data-label="From" class="small">${ppFrom(p)}</td><td data-label="Qty" style="text-align:right">${num(p.qty)} ${esc(p.unit || '')}</td>
        <td data-label="How often">${esc(everyText(p))}</td><td data-label="Last changed or used" class="small">${esc(p.last_change || p.last_used || 'not known')}</td><td data-label="Next change" class="small">${esc(p.next_change || (p.every_n ? 'at the next PM' : '--'))}</td>
        <td data-label="In stock" style="text-align:right">${p.sku ? num(p.stock) : '<span class="tiny muted">not a store item</span>'}</td></tr>`).join('')
        || empty(7, 'No parts yet. Parts handed over for this machine show here by themselves; you can also add them by hand.')}</tbody>
        ${planEdit ? `<tfoot><tr><td colspan="7" style="padding:12px 18px"><a href="javascript:void 0" onclick="ppOpen(null, '${esc(code)}')">${I.plus} Add a part</a> <span class="tiny muted">Parts handed over in the last year are listed by themselves; add one by hand to give it a quantity or how often it is changed.</span></td></tr></tfoot>` : ''}`,
  }[cur]();
  const facts = [['Code', a.code], ['Type', a.type], ['Make', a.make], ['Area', a.area], ['Location', a.location], ['Part of', a.parent_name || a.parent], ['Serves', a.serves_name || a.serves],
    ['EQ/PD no', a.eq_no], ['PM form', a.pm_form_no || (a.pm_form_default ? a.pm_form_default + ' (default)' : '')], ['Shop floor code', a.floor_code], ['Status', a.status],
    ['Temperature checks', a.temp_check_ahu ? a.temp_check_ahu + ((a.rooms || []).length ? ': ' + a.rooms.join(', ') : '') : ''],
    ['OEE', a.oee_stage ? a.oee_stage + ' · ' + a.oee_group : ''], ['Also written as', (a.nicknames || []).join(' · ')],
    ['By product', (a.by_product || []).map(r => r.name + ' + ' + r.product).join(' · ')]].filter(x => x[1]);
  return { title: a.name, crumb:'Equipment', keepScroll: true,
    html: `<div class="row between" style="margin-bottom:12px">${back}<div class="row" style="gap:8px">${dlButton(`apDownload('${esc(code)}')`)}
        ${canEditHere() ? `<button class="btn btn-ghost" onclick="eqOpen('${esc(code)}')">${I.edit} Edit</button>` : ''}
        ${canJob ? `<button class="btn btn-ghost" onclick="go('/jobs/new?asset=${encodeURIComponent(code)}')">${I.wrench} New fix</button><button class="btn btn-primary" onclick="go('/pm/record?asset=${encodeURIComponent(code)}')">${I.plus} Record a PM</button>` : ''}</div></div>
    <div class="card" style="margin-bottom:14px"><div class="card-b"><h2 style="font-size:20px;margin:0 0 6px">${esc(a.name)}</h2>
      <div class="row small" style="gap:6px 16px;flex-wrap:wrap">${facts.map(([l, v]) => `<span><span class="muted">${esc(l)}:</span> <b>${esc(v)}</b></span>`).join('')}</div>
      ${a.notes ? `<div class="small muted" style="margin-top:6px">${esc(a.notes)}</div>` : ''}</div></div>
    ${apMissingHtml(a)}
    <div class="grid g4" style="margin-bottom:14px">
      <div class="stat"><div class="lbl">Preventive maintenance ${spInfo('Whether this machine\'s preventive maintenance (PM) is on time.\nNext PM = the last finished PM + the interval. "Due this week" = within 7 days; "Overdue" = the date has passed.\nA job on a Saturday or Sunday that is not a breakdown also counts as a PM.', 'What the PM state means')}</div><div class="val" style="font-size:16px">${pm ? PM_STATE[pm.state] || '' : '<span class="small muted">not tracked</span>'}</div>
        <div class="meta">${pm ? `every ${pm.interval_days} d · last ${esc(pm.last_pm || 'never')}${pm.due_date ? ' · next ' + esc(pm.due_date) : ''}` : ''}</div></div>
      <div class="stat"><div class="lbl">Failures (90 days) ${spInfo('How often this machine broke down in the last 90 days.\nEvery breakdown job and every floor stop counts, however short; cancelled jobs do not.\nDowntime adds up the time the machine was down in those failures.', 'What counts as a failure')}</div><div class="val">${num(k.failures) || 0}</div><div class="meta">${k.downtime_min != null ? 'downtime ' + dur(k.downtime_min) : 'breakdown jobs'}</div></div>
      <div class="stat"><div class="lbl">MTTR ${spInfo('Mean time to repair: how long the machine is down per failure, on average.\nEach failure runs from when the machine stopped (or the call) until it ran again or the job was finished.\nFailures of the last 90 days.', 'How MTTR is worked out')}</div><div class="val">${dur(k.mttr_min)}</div><div class="meta">mean time to repair</div></div>
      <div class="stat"><div class="lbl">MTBF ${spInfo('Mean time between failures: the average number of days from one failure to the next.\nFailures of the last 90 days; it needs at least two, else it shows --.\nHigher is better.', 'How MTBF is worked out')}</div><div class="val">${k.mtbf_days == null ? '--' : num(k.mtbf_days) + ' d'}</div><div class="meta">mean time between failures</div></div></div>
    <div class="tabs" style="margin-bottom:14px">${tabs.map(([t, l, n]) => `<a class="tab ${t === cur ? 'on' : ''}" href="#/equipment/${esc(code)}?tab=${t}">${esc(l)} <span class="badge" style="padding:1px 7px">${n}</span></a>`).join('')}</div>
    ${cur === 'history' ? `<div class="row between" style="margin-bottom:10px;gap:8px;flex-wrap:wrap"><div class="small muted">The last year, newest first: jobs from every source${a.floor_code ? ' and floor stops with no job' : ''}. Every breakdown and floor stop is a failure, however short.</div>
      <div class="seg"><button class="${APF === 'all' ? 'on' : ''}" onclick="apFilter('all')">All ${hist.length}</button><button class="${APF === 'fail' ? 'on' : ''}" onclick="apFilter('fail')">Failures ${hist.filter(h => h.failure).length}</button></div></div>` : ''}
    <div class="card"><div class="tbl-wrap"><table class="tbl">${body}</table></div></div>` };
}
route('/equipment/parts', () => viewPmParts());
route('/equipment/checklists', () => viewChecklists());
route('/equipment/:code', viewAsset);
// 132: what is missing for this machine's PM, each with where to fill it in
function apMissingHtml(a){
  const m = a.status === 'Active' ? (a.missing || []) : [];
  if (!m.length) return '';
  const edit = canEditHere(), plan = levelOf('engineering.pm') === 'edit', c = esc(a.code);
  const how = { checklist: plan ? `<a href="#/equipment/checklists?asset=${c}">make the PM checklist</a> (or copy one from a similar machine)` : 'the PM checklist',
    interval: edit ? `<a href="javascript:void 0" onclick="eqOpen('${c}')">set the PM interval</a>` : 'the PM interval',
    parts: plan ? `<a href="javascript:void 0" onclick="ppOpen(null, '${c}')">add its parts</a>` : 'its parts',
    form: edit ? `<a href="javascript:void 0" onclick="eqOpen('${c}')">give the PM form number</a>` : 'the PM form number' };
  return `<div class="notice danger" style="margin-bottom:14px">${I.alert}<div style="flex:1"><b><span class="blink">Details missing</span> for its PM:</b> ${m.map(k => how[k] || esc(k)).join(', ')}.
    <div class="tiny" style="margin-top:2px">${edit || plan ? 'This stays here, and on the Equipment list, until it is filled in.' : 'The Engineering Manager fills these in.'}</div></div></div>`;
}
// where a part on a machine's list comes from (132): added by hand, or handed over for it from the store
function ppFrom(p){
  if (p.from === 'used') return `<span class="badge b-slate" title="Handed over for this machine ${esc(p.times)} time${+p.times === 1 ? '' : 's'} in the last year">Used${+p.times > 1 ? ' x' + num(p.times) : ''}</span>`;
  return `<span class="badge b-info" title="Added to this machine's parts by hand">Added</span>${p.last_used ? `<div class="tiny muted">used ${esc(p.last_used)}</div>` : ''}`;
}
function apDownload(code){
  const d = AP[code] || {}, a = eqByCode(code) || { name: code };
  downloadXlsx(a.name, [
    { name: 'History', head: ['When', 'Source', 'Job', 'Type', 'What happened', 'Failure', 'Minutes down', 'What failed', 'Cause', 'What was done', 'Technicians', 'Status'],
      rows: (d.history || []).map(h => h.kind === 'stop' ? [lagosDay(h.at), 'Floor stop', '', '', h.reason, h.failure ? 'yes' : '', h.minutes, '', '', '', '', h.still_down ? 'still down' : '']
        : [h.no_time ? lagosDay(h.at).slice(0, 10) : lagosDay(h.at), SRC_TEXT[h.source] || h.source, h.job_id, JOB_TYPE[h.type] || h.type, h.source === 'report' ? (h.call_note || h.report_text) : h.stop_reason,
           h.failure ? 'yes' : '', h.minutes, h.failure_category, h.cause, h.work_done, (h.technicians || []).map(t => t.name).join(', '), h.status]) },
    { name: 'Parts used', head: ['Date', 'Entry', 'SKU', 'Part', 'Qty', 'Unit', 'Job', 'Collected by', 'Status'], rows: (d.parts || []).map(m => [m.date, m.entry, m.sku, m.description, +m.qty, m.unit, m.job, m.collected_by_name, m.status]) },
  ].concat(a.type === 'Outdoor unit' ? [{ name: 'Readings', head: ['Month', 'Running', 'Amps', 'Low psi', 'High psi', 'Superheat', 'Subcooling', 'Checked on', 'Checked by', 'Status'],
      rows: (d.outdoor || []).map(r => [String(r.month).slice(0, 7), r.running ? 'yes' : 'no', r.amps, r.low_psi, r.high_psi, r.superheat, r.subcooling, r.checked_on, r.checked_by, r.status]) }] : []));
}

// where a machine's PM failures come from (026): the floor app, the daily packaging report, or breakdown jobs only
const FAIL_SRC = { floor: 'Floor app', report: 'Daily report', jobs: 'Breakdown jobs only' };
const FAIL_FROM = { floor: 'failures from the floor app', report: 'failures from the daily report', jobs: 'failures from breakdown jobs only' };
const OEE_STAGE_LIST = ['Granulation/Mixing', 'Compression', 'Primary Packaging', 'Secondary Packaging'];
function eqOpen(code){
  const a = code ? eqByCode(code) : null, isNew = !a, canEdit = canEditHere(), dis = canEdit ? '' : 'disabled';
  const v = a || { code: '', name: '', type: 'Machine', area: '', parent: '', eq_no: '', floor_code: '', pm_interval_days: '', status: 'Active', notes: '', nicknames: [], oee_stage: '', oee_group: '',
    make: '', location: '', pm_form_no: '', temp_check_ahu: '', serves: '' };
  const makes = Array.from(new Set((EQ.list || []).map(x => x.make).filter(Boolean))).sort();
  const tcs = (EQ.temp_checks || []).filter(t => !t.linked || t.linked === v.code);
  const srv = (EQ.list || []).filter(x => x.status === 'Active' && x.code !== v.code && ['AHU', 'Room', 'Line', 'Building', 'Utility'].includes(x.type)).sort((p, q) => p.name.localeCompare(q.name));
  const groups = Array.from(new Set((EQ.list || []).map(x => x.oee_group).filter(Boolean))).sort();
  const parents = (EQ.list || []).filter(x => x.code !== v.code && x.status === 'Active').sort((p, q) => p.name.localeCompare(q.name));
  const kids = a ? (EQ.list || []).filter(x => x.parent === a.code) : [];
  const areas = Array.from(new Set((EQ.list || []).map(x => x.area).filter(Boolean))).sort();
  openModal({
    title: isNew ? 'Add equipment' : v.name, size:'wide', sub: isNew ? 'The code cannot be changed later.' : v.code + ' - ' + v.type,
    body: `<form id="eqForm" novalidate>
      ${a && a.review ? `<div class="notice warn" style="margin-bottom:12px">${I.alert}<div><b>To check:</b> ${esc(a.notes.replace(/^check:\s*/i, ''))}<br>Correct anything wrong, then clear the "Check:" note and save.</div></div>` : ''}
      <div class="grid g2">
        <div class="field"><label for="eqCode">Code</label><input class="inp mono" id="eqCode" maxlength="40" value="${esc(v.code)}" ${isNew ? '' : 'disabled'} placeholder="e.g. AIR_COMPRESSOR_2">
          <div class="hint">${I.info}<span>Capital letters, digits, dots, dashes, underscores. A shop floor machine uses its floor code.</span></div></div>
        <div class="field"><label for="eqName">Name</label><input class="inp" id="eqName" maxlength="80" value="${esc(v.name)}" ${dis}></div>
        <div class="field"><label for="eqTypeSel">Type</label><select class="inp" id="eqTypeSel" ${dis}>${ASSET_TYPES.map(t => `<option ${t === v.type ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
        <div class="field"><label for="eqMake">Make (optional)</label><input class="inp" id="eqMake" maxlength="60" list="eqMakes" value="${esc(v.make || '')}" ${dis} placeholder="Midea, Daikin..."><datalist id="eqMakes">${makes.map(x => `<option value="${esc(x)}">`).join('')}</datalist></div>
        <div class="field"><label for="eqAreaIn">Area</label><input class="inp" id="eqAreaIn" maxlength="40" list="eqAreas" value="${esc(v.area || '')}" ${dis}><datalist id="eqAreas">${areas.map(x => `<option value="${esc(x)}">`).join('')}</datalist></div>
        <div class="field"><label for="eqLoc">Location (optional)</label><input class="inp" id="eqLoc" maxlength="120" value="${esc(v.location || '')}" ${dis} placeholder="where it is, e.g. roof above the Dispensary"></div>
        <div class="field" data-eq-for="ahu"><label for="eqTca">On the AHU temperature checks as</label><select class="inp" id="eqTca" ${dis}><option value="">(not on the temperature checks)</option>${tcs.map(t => `<option value="${esc(t.ahu)}" ${t.ahu === v.temp_check_ahu ? 'selected' : ''}>${esc(t.ahu)} (${(t.rooms || []).length} rooms)</option>`).join('')}</select>
          <div class="hint">${I.info}<span>The rooms this AHU serves come from the temperature checks; they are not changed here.</span></div></div>
        <div class="field" data-eq-for="pc"><label for="eqServes">Serves</label><select class="inp" id="eqServes" ${dis}><option value="">(not known)</option>${srv.map(x => `<option value="${esc(x.code)}" ${x.code === v.serves ? 'selected' : ''}>${esc(x.name)} (${esc(x.code)})</option>`).join('')}</select>
          <div class="hint">${I.info}<span>The AHU or room the pre-cooler feeds. It is not a part of it: it has its own PM.</span></div></div>
        <div class="field" data-eq-for="nopc"><label for="eqParent">Part of</label><select class="inp" id="eqParent" ${dis}><option value="">(nothing)</option>${parents.map(x => `<option value="${esc(x.code)}" ${x.code === v.parent ? 'selected' : ''}>${esc(x.name)} (${esc(x.code)})</option>`).join('')}</select></div>
        <div class="field"><label for="eqEq">EQ/PD number</label><input class="inp mono" id="eqEq" maxlength="30" value="${esc(v.eq_no || '')}" ${dis} placeholder="EQ/PD/021"></div>
        <div class="field" data-eq-for="pm"><label for="eqForm1">PM form number</label><input class="inp mono" id="eqForm1" maxlength="40" value="${esc(v.pm_form_no || '')}" ${dis} placeholder="${esc(v.pm_form_default || 'e.g. OKL/ENG/002/F1:00')}">
          <div class="hint">${I.info}<span data-eq-formhint>Printed on the PM report.</span></div></div>
        <div class="field" data-eq-for="floor"><label for="eqFloor">Shop floor machine code</label><input class="inp mono" id="eqFloor" maxlength="40" value="${esc(v.floor_code || '')}" ${dis} placeholder="only for machines on the floor app">
          <div class="hint">${I.info}<span>Floor stops and maintenance calls for this code come to this equipment.</span></div></div>
        <div class="field" data-eq-for="pm"><label for="eqPm">PM interval (days)</label><input class="inp" id="eqPm" type="number" min="1" max="730" value="${esc(v.pm_interval_days || '')}" ${dis} placeholder="default from Settings"></div>
        <div class="field"><label for="eqStatusSel">Status</label><select class="inp" id="eqStatusSel" ${dis}><option ${v.status === 'Active' ? 'selected' : ''}>Active</option><option ${v.status === 'Inactive' ? 'selected' : ''}>Inactive</option></select></div>
        <div class="field" data-eq-for="pm"><label for="eqFail">PM failures come from</label><select class="inp" id="eqFail" ${dis}>
          <option value="" ${v.failure_source ? '' : 'selected'}>Automatic${a && !a.failure_source && a.failure_from ? ' (' + esc(FAIL_SRC[a.failure_from]) + ')' : ''}</option>
          ${Object.entries(FAIL_SRC).map(([k, l]) => `<option value="${k}" ${v.failure_source === k ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>
          <div class="hint">${I.info}<span>Floor app: only for lines the floor app logs (Zaiki, Mintacid). Daily report: production machines. Breakdown jobs only: AHUs, utilities and the like.</span></div></div>
      </div>
      <div class="field"><label for="eqNick">Also written as</label><textarea class="inp" id="eqNick" rows="2" ${dis} placeholder="one per line, as the daily report, the Engineering report or the OEE file writes it">${esc((v.nicknames || []).join('\n'))}</textarea>
        <div class="hint">${I.info}<span>Every spelling here means this machine everywhere: Machine issues, the OEE dashboard, Process Improvement. A spelling belongs to one machine only.${(v.by_product || []).length ? ' By product: ' + esc(v.by_product.map(r => r.name + ' + ' + r.product).join(', ')) + '.' : ''}</span></div></div>
      <div class="grid g2" data-eq-for="floor">
        <div class="field"><label for="eqOeeStage">OEE stage</label><select class="inp" id="eqOeeStage" ${dis}><option value="">(not in the OEE files)</option>${OEE_STAGE_LIST.map(t => `<option ${t === v.oee_stage ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
        <div class="field"><label for="eqOeeGroup">OEE group</label><input class="inp" id="eqOeeGroup" maxlength="40" list="eqOeeGroups" value="${esc(v.oee_group || '')}" ${dis} placeholder="Stripping, Cartoning, FBD..."><datalist id="eqOeeGroups">${groups.map(x => `<option value="${esc(x)}">`).join('')}</datalist></div>
      </div>
      <div class="field"><label for="eqNotes">Notes</label><textarea class="inp" id="eqNotes" rows="2" maxlength="500" ${dis}>${esc(v.notes || '')}</textarea></div>
      ${kids.length ? `<div class="small"><b>Parts (${kids.length}):</b> ${kids.map(k => `<a href="javascript:void 0" onclick="eqSwitch('${esc(k.code)}')">${esc(k.name)}</a>`).join(', ')}</div>` : ''}
      <div class="err-msg hide" data-err="eqName" style="margin-top:8px"></div>
    </form>`,
    footer: canEdit ? `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} ${isNew ? 'Add' : 'Save'}</button>` : `<button class="btn btn-ghost" data-close>Close</button>`,
    onMount: (w, close) => {
      // 132: show only what applies to the type (pre-cooler: serves, no "part of"; AHU: temperature checks; units of an AHU: no PM of their own)
      const PM_FORM = { AHU: 'OKL/ENG/010/F1-01', 'Pre-cooling unit': 'OKL/ENG/010/F2-01' };
      const shape = () => { const t = $('#eqTypeSel', w).value, unit = ['Indoor unit', 'Outdoor unit'].includes(t), util = UTIL_TYPES.includes(t);
        const on = { ahu: t === 'AHU', pc: t === 'Pre-cooling unit', nopc: t !== 'Pre-cooling unit', pm: !unit, floor: !util || !!(v.floor_code || v.oee_stage) };
        $$('[data-eq-for]', w).forEach(el => { el.style.display = on[el.dataset.eqFor] ? '' : 'none'; });
        // 133 (user 12 Dec 2026): one form number for every piece of equipment of the same type
        const tf = eqTypeForm(t, v.code), f = $('#eqForm1', w);
        if (f) { f.placeholder = tf.form || PM_FORM[t] || 'e.g. OKL/ENG/002/F1:00'; if (isNew && !f.value && tf.form) f.value = tf.form; }
        const h = $('[data-eq-formhint]', w);
        if (h) h.textContent = 'Printed on the PM report. The same for every ' + t + (tf.n ? ' (' + tf.n + ' more): changing it here changes all of them.' : '.'); };
      $('#eqTypeSel', w).addEventListener('change', shape); shape();
      const sv = $('[data-save]', w); if (!sv) return;
      sv.onclick = async () => {
        clearErrors(w);
        const ty = $('#eqTypeSel', w).value;
        const asset = { is_new: isNew, code: ($('#eqCode', w).value || '').trim().toUpperCase(), name: $('#eqName', w).value.trim(), type: $('#eqTypeSel', w).value,
          area: $('#eqAreaIn', w).value.trim(), parent: $('#eqParent', w).value, eq_no: $('#eqEq', w).value.trim(), floor_code: $('#eqFloor', w).value.trim().toUpperCase(),
          pm_interval_days: $('#eqPm', w).value.trim(), status: $('#eqStatusSel', w).value, notes: $('#eqNotes', w).value.trim(), failure_source: $('#eqFail', w).value,
          nicknames: $('#eqNick', w).value.split(/\n|,/).map(x => x.trim()).filter(Boolean), oee_stage: $('#eqOeeStage', w).value, oee_group: $('#eqOeeGroup', w).value.trim(),
          make: $('#eqMake', w).value.trim(), location: $('#eqLoc', w).value.trim(), pm_form_no: $('#eqForm1', w).value.trim(),
          temp_check_ahu: ty === 'AHU' ? $('#eqTca', w).value : '', serves: ty === 'Pre-cooling unit' ? $('#eqServes', w).value : '' };
        if (ty === 'Pre-cooling unit') asset.parent = '';
        const tf = eqTypeForm(ty, v.code);   // 133: the form of the whole type
        if (asset.pm_form_no && tf.n && asset.pm_form_no !== (tf.form || '')
            && !(await confirmDialog('Change the form for every ' + ty + '?', `The PM form number is the same for every ${esc(ty)}. Saving <b>${esc(asset.pm_form_no)}</b> changes it on ${tf.n} more.`, 'Change all'))) return;
        if (asset.oee_stage && !asset.oee_group) return setErr('eqName', 'Give the OEE group (for example Stripping, Cartoning, FBD).', w);
        if (asset.failure_source === 'floor' && !asset.floor_code) return setErr('eqName', 'Failures can only come from the floor app when it has a shop floor machine code.', w);
        if (isNew && !/^[A-Z0-9][A-Z0-9_.-]{1,39}$/.test(asset.code)) return setErr('eqName', 'The code must be 2 to 40 capital letters, digits, dots, dashes or underscores.', w);
        if (asset.name.length < 2) return setErr('eqName', 'Give it a name.', w);
        sv.disabled = true;
        const send = async () => { await api('/webhook/engineering/api/equipment/save', { method:'POST', body:{ asset } }); close(); toast(isNew ? 'Added' : 'Saved', asset.name, 'ok'); AP = {}; await eqLoad(true); };
        try { await send(); }
        catch (err) {
          // a spelling another machine has: say so, and take it over only when asked (112)
          if (/^Already the name of another machine/.test(err.message) && confirm(err.message.replace(' Remove it here, or take it over.', '') + '\n\nMove these names to ' + asset.name + '?')) {
            asset.take_names = true;
            try { await send(); return; } catch (e2) { err = e2; }
          }
          setErr('eqName', err.message, w); sv.disabled = false;
        }
      };
    },
  });
}
function eqSwitch(code){ $$('#layers .overlay').forEach(o => o.remove()); eqOpen(code); }

/* ---- filters by equipment type, area or one piece of equipment (Overview, job history, PM, actions). F = { type, area, asset } */
function fltHtml(F, id){
  const all = (EQ.list || []).filter(a => a.status === 'Active');
  const types = Array.from(new Set(all.map(a => a.type))).sort(), areas = Array.from(new Set(all.map(a => a.area).filter(Boolean))).sort();
  const opt = (v, cur, l) => `<option value="${esc(v)}" ${cur === v ? 'selected' : ''}>${esc(l)}</option>`;
  const a = F.asset ? eqByCode(F.asset) : null;
  return `<select class="inp" id="${id}Type" style="width:auto" aria-label="Equipment type">${opt('', F.type || '', 'All equipment types')}${types.map(t => opt(t, F.type, t)).join('')}</select>
    <select class="inp" id="${id}Area" style="width:auto" aria-label="Area">${opt('', F.area || '', 'All areas')}${areas.map(t => opt(t, F.area, t)).join('')}</select>
    <input class="inp flt-asset" id="${id}Asset" list="${id}Assets" placeholder="One piece of equipment" aria-label="One piece of equipment" value="${esc(a ? a.name + ' (' + a.code + ')' : (F.asset || ''))}"><datalist id="${id}Assets">${spAssetOptions()}</datalist>`;
}
function fltBind(F, id, onChange){
  const t = $('#' + id + 'Type'), ar = $('#' + id + 'Area'), as = $('#' + id + 'Asset');
  if (t) t.onchange = e => { F.type = e.target.value; onChange(); };
  if (ar) ar.onchange = e => { F.area = e.target.value; onChange(); };
  if (as) as.onchange = e => { const v = e.target.value.trim(), c = v ? spAssetFrom(v) : ''; if (c && !eqByCode(c)) return; F.asset = c; onChange(); };
}
function fltMatch(F, code){
  F = F || {};
  if (!F.type && !F.area && !F.asset) return true;
  const a = eqByCode(code); if (!a) return false;
  return (!F.type || a.type === F.type) && (!F.area || a.area === F.area) && (!F.asset || a.code === F.asset || a.parent === F.asset);
}
const fltOn = F => !!(F.type || F.area || F.asset);

/* ============================================================
   PM plan (migration 024), under Equipment and parts: the parts each machine needs on PM and how often each is changed,
   and each machine's PM checklist. The Engineering Manager (Preventive maintenance: edit) changes them.
   GET /webhook/engineering/api/pm/plan; POST /pm/parts/save, /pm/checklist/save.
   A part is changed at a PM when it falls due no later than pm_part_window_days after the PM (Settings).
   ============================================================ */
let PP = { data: null, f: { type: '', area: '', asset: '' }, q: '', ck: null };
const EVERY_UNIT = { day: ['day', 'days'], week: ['week', 'weeks'], month: ['month', 'months'] };
const everyText = p => p.every_n ? 'every ' + p.every_n + ' ' + (EVERY_UNIT[p.every_unit] || ['', ''])[+p.every_n === 1 ? 0 : 1] : '--';   // 132: optional
const ppCanEdit = () => levelOf('engineering.pm') === 'edit';
async function ppLoad(){
  try { PP.data = await api('/webhook/engineering/api/pm/plan'); } catch (err) { PP.data = { error: err.message }; }
  render();
}
function eqTabs(cur){
  return `<div class="tabs" style="margin-bottom:14px">${[['list', 'Equipment' + (canEq() ? tabN(todo('missing')) : ''), '/equipment'], ['parts', 'Parts', '/equipment/parts'], ['checklists', 'PM checklists', '/equipment/checklists']]
    .filter(t => engTabOk(t[2])).map(([k, l, h]) => `<a class="tab ${k === cur ? 'on' : ''}" href="#${h}">${l}</a>`).join('')}</div>`;
}
function ppParts(){ return ((PP.data || {}).parts || []).filter(p => fltMatch(PP.f, p.asset)); }
function viewPmParts(){
  if (!EQ.list && !EQ.loading) eqLoad();
  if (!SP.list && !SP.loading) spLoad();
  if (!PP.data) { PP.data = 'loading'; ppLoad(); }
  const d = PP.data, ready = d && d !== 'loading' && !d.error, edit = ppCanEdit();
  const head = pageHead('Equipment and parts', `The parts used on each machine: every store part handed over for it in the last year, and the parts added by hand. "How often" is optional; when it is given, a part falls due at a PM no more than ${num((ready && d.window_days) || 14)} days after it (Settings). The PM list checks the stock of all of a machine's parts.`,
    (ready ? dlButton('ppDownload()') : '') + (edit ? `<button class="btn btn-primary" onclick="ppOpen(null)">${I.plus} Add parts</button>` : '')) + eqTabs('parts');
  if (!ready) return { title:'Parts', crumb:'Setup', html: head + `<div class="card"><div class="card-b ${d && d.error ? '' : 'small muted'}">${d && d.error ? emptyState('alert', 'Could not load', esc(d.error)) : 'Loading...'}</div></div>` };
  const rows = ppParts(), today = todayIso();
  return { title:'Parts', crumb:'Setup', keepScroll: true,
    html: head + `<div class="row filter-bar" style="gap:8px;margin-bottom:12px;flex-wrap:wrap">${fltHtml(PP.f, 'ppf')}</div>
    <div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Equipment</th><th>Part</th><th>From</th><th style="text-align:right">Qty</th><th>How often</th><th>Last changed</th><th>Next change</th><th style="text-align:right">In stock</th></tr></thead>
      <tbody>${rows.map(p => `<tr ${edit && p.id ? `class="clickable" onclick="ppOpen(${p.id})"` : ''}><td data-label="Equipment"><a class="strong" href="#/equipment/${esc(p.asset)}?tab=pmparts" onclick="event.stopPropagation()">${esc(p.asset_name)}</a><div class="tiny muted">${esc(p.area || '')}</div></td>
        <td data-label="Part">${p.sku ? `<span class="mono strong">${esc(p.sku)}</span> ` : ''}${esc(p.name)}${p.note ? `<div class="tiny muted">${esc(p.note)}</div>` : ''}</td>
        <td data-label="From" class="small">${ppFrom(p)}</td>
        <td data-label="Qty" style="text-align:right">${num(p.qty)} ${esc(p.unit || '')}</td><td data-label="How often">${esc(everyText(p))}</td>
        <td data-label="Last changed or used" class="small">${esc(p.last_change || p.last_used || 'not known')}</td>
        <td data-label="Next change" class="small">${p.next_change ? (p.next_change < today ? `<span class="badge b-danger">${esc(p.next_change)}</span>` : esc(p.next_change)) : p.every_n ? '<span class="badge b-warn">at the next PM</span>' : '<span class="muted">--</span>'}</td>
        <td data-label="In stock" style="text-align:right">${p.sku ? (+p.stock < +p.qty ? `<span class="badge b-danger">${num(p.stock)}</span>` : num(p.stock)) : '<span class="tiny muted">not a store item</span>'}</td></tr>`).join('')
        || `<tr><td colspan="8" class="muted" style="padding:16px">${(d.parts || []).length ? 'Nothing matches.' : 'No parts yet.' + (edit ? ' Parts handed over for a machine show here by themselves; add others by hand.' : '')}</td></tr>`}</tbody></table></div>
      <div class="small muted" style="padding:12px 18px">${rows.length} of ${(d.parts || []).length} lines. "Used" = handed over for that machine in the last year (open the store to change it); "Added" = added here by hand. The last change is the date set here, or the last time the part was issued for that machine, whichever is later.</div></div>`,
    bind(){ fltBind(PP.f, 'ppf', render); } };
}
function ppDownload(){
  downloadXlsx('Parts', [{ name: 'Parts', head: ['Code', 'Equipment', 'Area', 'SKU', 'Part', 'From', 'Qty', 'Unit', 'How often', 'Last changed', 'Last used', 'Times used (1 year)', 'Next change', 'In stock', 'Note'],
    rows: ppParts().map(p => [p.asset, p.asset_name, p.area, p.sku, p.name, p.from === 'used' ? 'Used' : 'Added', +p.qty, p.unit, p.every_n ? everyText(p) : '', p.last_change, p.last_used, p.times, p.next_change, p.sku ? +p.stock : '', p.note]) }]);
}
/* several parts for several machines at once (043): tick the machines, one line per part (store part or a material's
   name, quantity, how often). A part already on a machine's plan is updated. The server saves everything or nothing. */
const ppLineNew = () => ({ text: '', qty: '', every_n: '', every_unit: 'month' });   // 132: how often is optional
function ppLinesHtml(L){
  return L.map((l, i) => { const it = spBySku(spSkuFrom(l.text));
    return `<div class="pl-row pp-line">
      <div class="pl-part"><input class="inp" data-pp-part="${i}" list="ppmSkus" value="${esc(l.text)}" placeholder="Store part (SKU or name), or a material's name" aria-label="Part ${i + 1}">
        <div class="tiny muted" data-pp-info="${i}">${it ? spDetail(it, l.text) : l.text.trim() ? 'Not a store item: kept by its name.' : ''}</div></div>
      <input class="inp pl-qty" type="number" min="0" step="any" data-pp-qty="${i}" value="${esc(l.qty)}" placeholder="Qty" aria-label="Quantity ${i + 1}">
      <div class="pp-every"><span class="tiny muted">every</span><input class="inp" type="number" min="1" max="520" step="1" data-pp-n="${i}" value="${esc(l.every_n)}" placeholder="--" aria-label="Every how many ${i + 1} (optional)">
        <select class="inp" data-pp-unit="${i}" aria-label="Unit ${i + 1}">${Object.keys(EVERY_UNIT).map(k => `<option value="${k}" ${l.every_unit === k ? 'selected' : ''}>${EVERY_UNIT[k][1]}</option>`).join('')}</select></div>
      <button type="button" class="btn btn-ghost btn-sm" data-pp-rm="${i}" ${L.length === 1 ? 'disabled' : ''} aria-label="Remove line ${i + 1}">${I.x}</button></div>`; }).join('');
}
function ppOpenMany(asset){
  const picked = new Set(asset ? [asset] : []), L = [ppLineNew()];
  let q = '';
  const eqs = (EQ.list || []).filter(a => a.status === 'Active').sort((a, b) => a.name.localeCompare(b.name));
  const listHtml = () => { const t = q.trim().toLowerCase();
    const shown = eqs.filter(a => !t || (a.name + ' ' + a.code + ' ' + (a.area || '') + ' ' + a.type).toLowerCase().includes(t)).slice(0, 200);
    return shown.map(a => `<label class="check pp-eq"><input type="checkbox" data-pp-eq="${esc(a.code)}" ${picked.has(a.code) ? 'checked' : ''}><span>${esc(a.name)}<span class="hint">${esc([a.type, a.area].filter(Boolean).join(' · '))}</span></span></label>`).join('')
      || '<div class="small muted" style="padding:8px">Nothing matches.</div>'; };
  openModal({ title:'Add parts to machines', size:'wide', sub:'Pick the machines, then one line per part with its quantity. How often it is changed is optional. Every machine picked gets every part.',
    body: `<form novalidate>
      <div class="field"><span class="lbl">Machines <span class="muted" style="font-weight:500" id="ppmN">(${picked.size} picked)</span></span>
        <input class="inp" id="ppmQ" placeholder="Search: Kunlong, compressor, AHU..." style="margin-bottom:6px">
        <div class="pp-eqs" id="ppmList">${listHtml()}</div>
        <div class="row" style="gap:6px;margin-top:6px"><button type="button" class="btn btn-ghost btn-sm" id="ppmAll">Tick all shown</button><button type="button" class="btn btn-ghost btn-sm" id="ppmNone">Clear</button></div></div>
      <div class="field"><span class="lbl">Parts</span><div id="ppmLines">${ppLinesHtml(L)}</div>
        <button type="button" class="btn btn-ghost btn-sm" id="ppmAdd" style="margin-top:6px">${I.plus} Add another part</button>
        <datalist id="ppmSkus">${spSkuOptions()}</datalist></div>
      <div class="grid g2">
        <div class="field"><label for="ppmLast">Last changed on (if known, for all)</label><input class="inp" id="ppmLast" type="date" max="${todayIso()}"></div>
        <div class="field"><label for="ppmNote">Note (optional)</label><input class="inp" id="ppmNote" maxlength="300"></div></div>
      <div class="err-msg hide" data-err="ppm"></div></form>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Save to the plan</button>`,
    onMount: (w, close) => {
      const count = () => { $('#ppmN', w).textContent = '(' + picked.size + ' picked)'; };
      const wireEq = () => $$('[data-pp-eq]', w).forEach(c => c.onchange = () => { if (c.checked) picked.add(c.dataset.ppEq); else picked.delete(c.dataset.ppEq); count(); });
      const redrawEq = () => { $('#ppmList', w).innerHTML = listHtml(); wireEq(); };
      $('#ppmQ', w).oninput = e => { q = e.target.value; redrawEq(); };
      $('#ppmAll', w).onclick = () => { $$('[data-pp-eq]', w).forEach(c => picked.add(c.dataset.ppEq)); redrawEq(); count(); };
      $('#ppmNone', w).onclick = () => { picked.clear(); redrawEq(); count(); };
      const wireLines = () => {
        $$('[data-pp-part]', w).forEach(el => { el.oninput = el.onchange = e => { const l = L[+el.dataset.ppPart], it = spBySku(spSkuFrom(el.value));
          if (e && e.type === 'change') spFullText(el, it);
          l.text = el.value; $(`[data-pp-info="${el.dataset.ppPart}"]`, w).innerHTML = it ? spDetail(it, l.text) : l.text.trim() ? 'Not a store item: kept by its name.' : ''; }; });
        $$('[data-pp-qty]', w).forEach(el => { el.oninput = () => { L[+el.dataset.ppQty].qty = el.value; }; });
        $$('[data-pp-n]', w).forEach(el => { el.oninput = () => { L[+el.dataset.ppN].every_n = el.value; }; });
        $$('[data-pp-unit]', w).forEach(el => { el.onchange = () => { L[+el.dataset.ppUnit].every_unit = el.value; }; });
        $$('[data-pp-rm]', w).forEach(el => { el.onclick = () => { L.splice(+el.dataset.ppRm, 1); $('#ppmLines', w).innerHTML = ppLinesHtml(L); wireLines(); }; });
      };
      $('#ppmAdd', w).onclick = () => { L.push(ppLineNew()); $('#ppmLines', w).innerHTML = ppLinesHtml(L); wireLines(); const ins = $$('[data-pp-part]', w); ins[ins.length - 1].focus(); };
      wireEq(); wireLines();
      const sv = $('[data-save]', w);
      sv.onclick = async () => {
        clearErrors(w);
        if (!picked.size) return setErr('ppm', 'Tick at least one machine.', w);
        if (picked.size > 60) return setErr('ppm', 'At most 60 machines at once.', w);
        const lines = [], seen = {};
        for (let i = 0; i < L.length; i++) {
          const l = L[i], n = L.length > 1 ? 'Part ' + (i + 1) + ': ' : '', t = l.text.trim();
          if (!t && !String(l.qty).trim()) continue;
          const it = spBySku(spSkuFrom(t)), key = it ? it.sku : 'n:' + t.toLowerCase();
          if (!it && t.length < 2) return setErr('ppm', n + 'pick the part from the store list, or type the material\'s name.', w);
          if (seen[key]) return setErr('ppm', n + 'this part is listed twice.', w);
          seen[key] = 1;
          if (!(+l.qty > 0)) return setErr('ppm', n + 'enter the quantity.', w);
          const en = String(l.every_n).trim();
          if (en && !(+en >= 1 && +en <= 520 && +en === Math.floor(+en))) return setErr('ppm', n + 'how often must be every 1 to 520, or empty.', w);
          lines.push(it ? { sku: it.sku, qty: String(l.qty).trim(), every_n: en, every_unit: en ? l.every_unit : '' }
                        : { name: t, qty: String(l.qty).trim(), every_n: en, every_unit: en ? l.every_unit : '' });
        }
        if (!lines.length) return setErr('ppm', 'Add at least one part.', w);
        sv.disabled = true;
        try {
          const r = await api('/webhook/engineering/api/pm/parts/save', { method:'POST', body:{ part:{ assets: Array.from(picked), lines, last_changed_on: $('#ppmLast', w).value, note: $('#ppmNote', w).value.trim() } } });
          close(); toast('Parts saved', (r.added ? r.added + ' added' : '') + (r.added && r.updated ? ', ' : '') + (r.updated ? r.updated + ' updated (already on the plan)' : ''), 'ok', 6000);
          PP.data = null; AP = {}; PM.data = null; render();
        } catch (e) { setErr('ppm', e.message, w); sv.disabled = false; }
      };
    } });
}
function ppOpen(id, asset){
  if (!id) return ppOpenMany(asset);     // adding: several parts and machines at once (043); an existing line opens on its own
  const all = (PP.data && PP.data.parts) || [], fromPage = Object.values(AP).flatMap(x => (x && x.pm_parts) || []);
  const p = id ? (all.find(x => x.id === id) || fromPage.find(x => x.id === id)) : null;
  const v = p || { asset: asset || '', sku: '', name: '', qty: '', every_n: '', every_unit: 'month', last_changed_on: '', note: '' };
  const a = v.asset ? eqByCode(v.asset) : null, it = v.sku ? spBySku(v.sku) : null;
  openModal({ title: p ? 'Part: ' + (p.asset_name || p.asset) : 'Add a part to a machine', size:'wide', sub: 'A part used on this machine. How often it is changed is optional.',
    body: `<form novalidate><div class="grid g2">
      <div class="field" style="grid-column:1/-1"><label for="ppAsset">Machine or equipment</label><input class="inp" id="ppAsset" list="ppAssets" value="${esc(a ? a.name + ' (' + a.code + ')' : v.asset)}" placeholder="Type to search"><datalist id="ppAssets">${spAssetOptions()}</datalist></div>
      <div class="field" style="grid-column:1/-1"><label for="ppPart">Part from the store</label><input class="inp" id="ppPart" list="ppSkus" value="${esc(it ? spLabel(it) : (v.sku || ''))}" placeholder="Type the SKU or the part name"><datalist id="ppSkus">${spSkuOptions()}</datalist>
        <div class="hint">${I.info}<span>Not a store item (grease, oil...)? Leave this empty and type its name below.</span></div></div>
      <div class="field" style="grid-column:1/-1"><label for="ppName">Or the material's name</label><input class="inp" id="ppName" maxlength="120" value="${esc(v.sku ? '' : (v.name || ''))}"></div>
      <div class="field"><label for="ppQty">Quantity each time</label><input class="inp" id="ppQty" type="number" min="0" step="any" value="${esc(num(v.qty))}"></div>
      <div class="field"><span class="lbl">Changed every (optional)</span><div class="row" style="gap:6px;flex-wrap:nowrap"><input class="inp" id="ppN" type="number" min="1" max="520" step="1" value="${esc(v.every_n || '')}" placeholder="--" style="width:90px" aria-label="Every how many (optional)">
        <select class="inp" id="ppUnit" style="width:auto" aria-label="Unit">${Object.keys(EVERY_UNIT).map(k => `<option value="${k}" ${(v.every_unit || 'month') === k ? 'selected' : ''}>${EVERY_UNIT[k][1]}</option>`).join('')}</select></div></div>
      <div class="field"><label for="ppLast">Last changed on (if known)</label><input class="inp" id="ppLast" type="date" max="${todayIso()}" value="${esc(v.last_changed_on || '')}">
        <div class="hint">${I.info}<span>Issuing the part for this machine later moves it on by itself.</span></div></div>
      <div class="field"><label for="ppNote">Note (optional)</label><input class="inp" id="ppNote" maxlength="300" value="${esc(v.note || '')}"></div>
      </div><div class="err-msg hide" data-err="ppAsset"></div></form>`,
    footer: `${p ? `<button class="btn btn-danger" data-rm style="margin-right:auto">Take off the list</button>` : ''}<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Save</button>`,
    onMount: (w, close) => {
      const done = async r => { close(); toast('Saved', '', 'ok'); PP.data = null; AP = {}; PM.data = null; render(); return r; };
      const rm = $('[data-rm]', w);
      if (rm) rm.onclick = async () => { try { await api('/webhook/engineering/api/pm/parts/save', { method:'POST', body:{ part:{ id: p.id, active: false } } }); done(); } catch (e) { setErr('ppAsset', e.message, w); } };
      $('[data-save]', w).onclick = async () => {
        clearErrors(w);
        const part = { id: p ? p.id : '', asset: spAssetFrom($('#ppAsset', w).value), sku: spSkuFrom($('#ppPart', w).value), name: $('#ppName', w).value.trim(),
          qty: $('#ppQty', w).value.trim(), every_n: $('#ppN', w).value.trim(), every_unit: $('#ppUnit', w).value, last_changed_on: $('#ppLast', w).value, note: $('#ppNote', w).value.trim() };
        if (!eqByCode(part.asset)) return setErr('ppAsset', 'Choose the machine or equipment from the list.', w);
        if (part.sku && !spBySku(part.sku)) return setErr('ppAsset', 'Pick the part from the store list.', w);
        if (!part.sku && part.name.length < 2) return setErr('ppAsset', 'Pick the part from the store list, or type the material\'s name.', w);
        if (!(+part.qty > 0)) return setErr('ppAsset', 'Enter the quantity.', w);
        if (part.every_n && !(+part.every_n >= 1 && +part.every_n <= 520)) return setErr('ppAsset', 'How often must be every 1 to 520, or empty.', w);
        if (!part.every_n) part.every_unit = '';
        try { await api('/webhook/engineering/api/pm/parts/save', { method:'POST', body:{ part } }); done(); } catch (e) { setErr('ppAsset', e.message, w); }
      };
    } });
}

/* ---- PM checklists: each machine's items (seeded from "PM Checklist Maintenance 2025 Rev.2"). /equipment/checklists?asset= */
const CK_SECTIONS = ['Mechanics', 'Electric & air', 'Auxiliary'];
// 132: AHUs and pre-coolers use the PM form's sections (F1-01 / F2-01); an AHU's Outdoor items are once per outdoor unit
const ckSectionsOf = type => ['AHU', 'Pre-cooling unit', 'Indoor unit', 'Outdoor unit'].includes(type) ? ['Indoor', 'Outdoor', 'Auxiliary'] : CK_SECTIONS;
const ckUnitsOf = code => (EQ.list || []).filter(x => x.parent === code && x.type === 'Outdoor unit' && x.status === 'Active').sort((a, b) => a.code.localeCompare(b.code));
function viewChecklists(){
  if (!EQ.list && !EQ.loading) eqLoad();
  if (!PP.data) { PP.data = 'loading'; ppLoad(); }
  const d = PP.data, ready = d && d !== 'loading' && !d.error, edit = ppCanEdit();
  const code = ((new URLSearchParams(currentPath().split('?')[1] || '')).get('asset') || '').toUpperCase();
  const head = pageHead('Equipment and parts', 'The checklist a technician goes through on each PM. Every item is answered OK, Not OK or Not done; the last two need a comment.',
    edit && !code ? `<button class="btn btn-primary" onclick="ckPick()">${I.plus} Make a checklist</button>` : '') + eqTabs('checklists');
  if (!ready || !EQ.list) return { title:'PM checklists', crumb:'Setup', html: head + `<div class="card"><div class="card-b ${d && d.error ? '' : 'small muted'}">${d && d.error ? emptyState('alert', 'Could not load', esc(d.error)) : 'Loading...'}</div></div>` };
  const lists = d.checklists || [];
  if (!code) {
    const shown = lists.filter(c => fltMatch(PP.f, c.asset) && (!PP.q || (c.name + ' ' + c.asset).toLowerCase().includes(PP.q.toLowerCase())));
    return { title:'PM checklists', crumb:'Setup', keepScroll: true,
      html: head + `<div class="row filter-bar" style="gap:8px;margin-bottom:12px;flex-wrap:wrap">${fltHtml(PP.f, 'ckf')}</div>
      <div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Equipment</th><th>Area</th><th style="text-align:right">Items</th></tr></thead>
        <tbody>${shown.map(c => `<tr class="clickable" onclick="go('/equipment/checklists?asset=${esc(c.asset)}')"><td data-label="Equipment" class="strong">${esc(c.name)}<div class="tiny muted mono">${esc(c.asset)}</div></td>
          <td data-label="Area" class="small">${esc(c.area || '')}</td><td data-label="Items" style="text-align:right">${c.items.length}</td></tr>`).join('')
          || `<tr><td colspan="3" class="muted" style="padding:16px">No checklists here.</td></tr>`}</tbody></table></div>
        <div class="small muted" style="padding:12px 18px">${shown.length} of ${lists.length} machines have a checklist. A machine without one is recorded on PM with what was done only.</div></div>`,
      bind(){ fltBind(PP.f, 'ckf', render); } };
  }
  const a = eqByCode(code), list = lists.find(c => c.asset === code);
  if (!a) return { title:'PM checklists', crumb:'Setup', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'No such equipment', '')}</div></div>` };
  if (!PP.ck || PP.ck.asset !== code) PP.ck = { asset: code, items: ((list && list.items) || []).map(x => Object.assign({}, x)) };
  PP.ck.sections = ckSectionsOf(a.type); PP.ck.units = a.type === 'AHU' ? ckUnitsOf(code) : [];
  const back = `<a class="btn btn-ghost btn-sm" href="#/equipment/checklists">${I.chevL} All checklists</a>`;
  if (!edit) return { title: a.name, crumb:'Setup', html: back + pageHead('PM checklist: ' + a.name, '') + `<div class="card"><div class="tbl-wrap"><table class="tbl" data-nosort><thead><tr><th>Section</th><th>Item</th><th>Standard</th></tr></thead>
    <tbody>${PP.ck.items.map(c => `<tr><td class="small">${esc(c.group || c.section)}</td><td class="strong">${esc(c.item)}</td><td class="small">${esc(c.standard || '')}</td></tr>`).join('') || '<tr><td colspan="3" class="muted" style="padding:16px">No checklist yet.</td></tr>'}</tbody></table></div></div>` };
  const others = lists.filter(c => c.asset !== code);
  return { title: a.name, crumb:'Setup', keepScroll: true,
    html: `<div class="row between" style="margin-bottom:12px">${back}<a class="small" href="#/equipment/${esc(code)}">See ${esc(a.name)}</a></div>` + pageHead('PM checklist: ' + a.name, 'Items in the order a technician goes through them. Items taken off stay on the PMs already done.')
      + `<div class="card"><div class="card-b" id="ckRows">${ckRows()}</div>
      <div class="card-b row" style="gap:10px;flex-wrap:wrap;border-top:1px solid var(--line-2)">
        <button class="btn btn-ghost btn-sm" id="ckAdd">${I.plus} Add an item</button>
        ${PP.ck.units.length > 1 ? `<button class="btn btn-ghost btn-sm" id="ckUnits" title="The Outdoor items of the first outdoor unit are added for every other outdoor unit that does not have them">Repeat the Outdoor items for every outdoor unit</button>` : ''}
        ${others.length ? `<select class="inp" id="ckCopy" style="width:auto"><option value="">Copy the items of another machine...</option>${others.map(c => `<option value="${esc(c.asset)}">${esc(c.name)} (${c.items.length})</option>`).join('')}</select>` : ''}
        <span style="flex:1"></span><span class="err-msg hide" data-err="ckSave"></span><button class="btn btn-primary" id="ckSave">${I.check} Save the checklist</button></div></div>`,
    bind(){
      const box = $('#ckRows');
      const keep = () => $$('[data-ck]', box).forEach(el => { const [i, k] = el.dataset.ck.split(':'); PP.ck.items[+i][k] = el.value; });
      const redraw = () => { box.innerHTML = ckRows(); wire(); };
      const wire = () => {
        $$('[data-ck]', box).forEach(el => { el.oninput = keep; el.onchange = () => { keep(); if (/:section$/.test(el.dataset.ck)) { const it = PP.ck.items[+el.dataset.ck.split(':')[0]]; if (it.section === 'Outdoor' && !it.unit && PP.ck.units.length) it.unit = PP.ck.units[0].code; redraw(); } }; });
        $$('[data-ck-mv]', box).forEach(b => b.onclick = () => { keep(); const [i, dir] = b.dataset.ckMv.split(':').map(Number), j = i + dir, L = PP.ck.items; if (j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; redraw(); });
        $$('[data-ck-rm]', box).forEach(b => b.onclick = () => { keep(); PP.ck.items.splice(+b.dataset.ckRm, 1); redraw(); });
      };
      wire();
      const cu = $('#ckUnits'); if (cu) cu.onclick = () => { keep(); const U = PP.ck.units.map(u => u.code), L = PP.ck.items;
        const base = L.filter(x => x.section === 'Outdoor' && (x.unit || '') === (L.find(y => y.section === 'Outdoor') || {}).unit);
        let n = 0; U.forEach(u => base.forEach(b => { if (!L.some(x => x.section === 'Outdoor' && x.unit === u && String(x.item).trim().toLowerCase() === String(b.item).trim().toLowerCase())) { L.push({ section: 'Outdoor', unit: u, item: b.item, standard: b.standard }); n++; } }));
        redraw(); toast('Outdoor items repeated', n + ' added. Save the checklist to keep them.', 'ok'); };
      $('#ckAdd').onclick = () => { keep(); const last = PP.ck.items[PP.ck.items.length - 1]; PP.ck.items.push({ section: last ? last.section : PP.ck.sections[0], unit: last ? last.unit || '' : '', item: '', standard: '' }); redraw(); const ins = $$('[data-ck$=":item"]', box); if (ins.length) ins[ins.length - 1].focus(); };
      const cp = $('#ckCopy'); if (cp) cp.onchange = () => { const src = lists.find(c => c.asset === cp.value); if (!src) return; keep();
        const secs = PP.ck.sections, U = PP.ck.units;
        PP.ck.items = PP.ck.items.concat(src.items.map(x => ({ section: secs.includes(x.section) ? x.section : secs[0], unit: x.section === 'Outdoor' && U.length ? (U.find(u => u.code === x.unit) ? x.unit : (U[0] || {}).code || '') : '', item: x.item, standard: x.standard }))); cp.value = ''; redraw(); toast('Copied', src.items.length + ' items from ' + src.name + '. Change what differs, then save.', 'ok'); };
      $('#ckSave').onclick = async () => {
        keep(); clearErrors(document);
        const items = PP.ck.items.filter(x => String(x.item || '').trim() || String(x.standard || '').trim());
        const bad = items.findIndex(x => String(x.item || '').trim().length < 2);
        if (bad >= 0) return setErr('ckSave', 'Line ' + (bad + 1) + ': name the item.');
        $('#ckSave').disabled = true;
        try { const r = await api('/webhook/engineering/api/pm/checklist/save', { method:'POST', body:{ checklist:{ asset: code, items: items.map(x => ({ id: x.id || '', section: x.section, unit: x.section === 'Outdoor' ? x.unit || '' : '', item: x.item.trim(), standard: String(x.standard || '').trim() })) } } });
              toast('Checklist saved', r.items.length + ' items', 'ok'); PP.data = null; PP.ck = null; AP = {}; render(); }
        catch (e) { setErr('ckSave', e.message); $('#ckSave').disabled = false; }
      };
    } };
}
function ckRows(){
  const L = PP.ck.items;
  if (!L.length) return '<div class="small muted">No items yet. Add them, or copy another machine\'s list.</div>';
  return `<div class="ck-head tiny muted"><span>Section</span><span>Item</span><span>Standard (what good looks like)</span><span></span></div>` + L.map((x, i) => `<div class="ck-row">
    <div class="row" style="gap:4px;flex-wrap:nowrap"><select class="inp" data-ck="${i}:section" aria-label="Section ${i + 1}">${(PP.ck.sections || CK_SECTIONS).map(s => `<option ${s === x.section ? 'selected' : ''}>${s}</option>`).join('')}</select>
      ${x.section === 'Outdoor' && (PP.ck.units || []).length ? `<select class="inp" data-ck="${i}:unit" aria-label="Outdoor unit ${i + 1}" title="Which outdoor unit">${PP.ck.units.map((u, n) => `<option value="${esc(u.code)}" ${u.code === x.unit ? 'selected' : ''}>#${n + 1}</option>`).join('')}</select>` : ''}</div>
    <input class="inp" data-ck="${i}:item" maxlength="80" value="${esc(x.item || '')}" placeholder="e.g. Gear box" aria-label="Item ${i + 1}">
    <input class="inp" data-ck="${i}:standard" maxlength="200" value="${esc(x.standard || '')}" placeholder="e.g. No leak, oil level max" aria-label="Standard ${i + 1}">
    <div class="row" style="gap:2px;flex-wrap:nowrap"><button type="button" class="btn btn-ghost btn-sm" data-ck-mv="${i}:-1" ${i === 0 ? 'disabled' : ''} aria-label="Move up">&uarr;</button>
      <button type="button" class="btn btn-ghost btn-sm" data-ck-mv="${i}:1" ${i === L.length - 1 ? 'disabled' : ''} aria-label="Move down">&darr;</button>
      <button type="button" class="btn btn-ghost btn-sm" data-ck-rm="${i}" aria-label="Remove">${I.x}</button></div></div>`).join('');
}
function ckPick(){
  const have = new Set(((PP.data || {}).checklists || []).map(c => c.asset));
  openModal({ title:'Make a checklist', size:'narrow', sub:'For a machine that has none yet.',
    body:`<div class="field"><label for="ckWhich">Machine or equipment</label><input class="inp" id="ckWhich" list="ckWhichL" placeholder="Type to search"><datalist id="ckWhichL">${(EQ.list || []).filter(a => a.status === 'Active' && !have.has(a.code)).map(a => `<option value="${esc(a.name + ' (' + a.code + ')')}">`).join('')}</datalist></div><div class="err-msg hide" data-err="ckWhich"></div>`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>Next</button>`,
    onMount: (w, close) => { $('[data-save]', w).onclick = () => { const c = spAssetFrom($('#ckWhich', w).value); if (!eqByCode(c)) return setErr('ckWhich', 'Choose it from the list.', w); close(); go('/equipment/checklists?asset=' + encodeURIComponent(c)); }; } });
}

/* ---- the checklist on a PM job (150): OK = done and fine (stored 'done'), Not OK ('not_ok') = done but there is a problem, Not done ('not_done')
   with a reason. Not OK and Not done need a comment. S = { [item id]: {result, reason, note} } */
const CHK_HOW = '<b>OK</b>: done, and it is fine. <b>Not OK</b>: done, but there is a problem. <b>Not done</b>: it was not done. Not OK and Not done need a comment.';
const chkNeedsNote = r => r === 'not_ok' || r === 'not_done';
// "28 of 30 done", with what needs attention; a = {done (OK + Not OK), total, notOk, notDone}
function chkCount(a){ return `${a.done} of ${a.total} done${a.notOk ? ` <span class="badge b-warn">${a.notOk} not OK</span>` : ''}${a.notDone ? ` <span class="badge b-danger">${a.notDone} not done</span>` : ''}`; }
const CHK_REASONS = [['no_material', 'Material not available'], ['no_time', 'No time (production running)'], ['not_needed', 'Not needed this time'], ['other', 'Other']];
const CHK_REASON = Object.fromEntries(CHK_REASONS);
function chkState(items){ const S = {}; (items || []).forEach(x => { S[x.id] = { result: x.result || '', reason: x.reason || '', note: x.note || '' }; }); return S; }
function chkHtml(items, S, dis){
  const done = items.filter(x => S[x.id] && S[x.id].result).length;
  const row = x => { const s = S[x.id] || {};
    return `<div class="chk-row ${s.result ? 'chk-' + s.result : ''}">
      <div class="chk-what"><div class="strong">${esc(x.item)}</div>${x.standard ? `<div class="tiny muted">${esc(x.standard)}</div>` : ''}</div>
      <div class="chk-btns"><button type="button" class="btn btn-sm ${s.result === 'done' ? 'btn-primary' : 'btn-ghost'}" aria-pressed="${s.result === 'done'}" data-chk-res="${x.id}:done" ${dis}>${I.check} OK</button>
        <button type="button" class="btn btn-sm ${s.result === 'not_ok' ? 'btn-notok' : 'btn-ghost'}" aria-pressed="${s.result === 'not_ok'}" data-chk-res="${x.id}:not_ok" ${dis}>Not OK</button>
        <button type="button" class="btn btn-sm ${s.result === 'not_done' ? 'btn-danger' : 'btn-ghost'}" aria-pressed="${s.result === 'not_done'}" data-chk-res="${x.id}:not_done" ${dis}>Not done</button></div>
      ${chkNeedsNote(s.result) ? `<div class="chk-why ${s.result === 'not_ok' ? 'chk-why-1' : ''}">${s.result === 'not_done' ? `<select class="inp" data-chk-reason="${x.id}" ${dis} aria-label="Why not done"><option value="">Why not?</option>${CHK_REASONS.map(([k, l]) => `<option value="${k}" ${s.reason === k ? 'selected' : ''}>${l}</option>`).join('')}</select>` : ''}
        <input class="inp" data-chk-note="${x.id}" maxlength="300" value="${esc(s.note || '')}" ${dis} aria-label="Comment (needed)" placeholder="${s.result === 'not_ok' ? 'What is not OK? (needed)' : s.reason === 'no_material' ? 'Which material? (needed)' : 'Comment (needed)'}"></div>` : ''}</div>`; };
  return `<div class="row between" style="margin-bottom:8px"><span class="small"><b>${done}</b> of ${items.length} answered</span>
      ${dis ? '' : `<button type="button" class="btn btn-ghost btn-sm" data-chk-all>Mark the rest OK</button>`}</div>`
    + ckGroups(items).map(([g, L]) => `<div class="chk-sec">${esc(g)}</div>` + L.map(row).join('')).join('');
}
// 132: the headings in the order the server sends them: Mechanics / Electric & air / Auxiliary, or Indoor / Outdoor (one per outdoor unit) / Auxiliary
function ckGroups(items){
  const m = new Map();
  (items || []).forEach(x => { const g = x.group || x.section; if (!m.has(g)) m.set(g, []); m.get(g).push(x); });
  return Array.from(m.entries());
}
// wires the checklist inside box (re-draws itself on each tap); onChange(S) after every change
function chkBind(box, items, S, dis, onChange){
  if (!box) return;
  const redraw = () => { box.innerHTML = chkHtml(items, S, dis); wire(); if (onChange) onChange(S); };
  const wire = () => {
    $$('[data-chk-res]', box).forEach(b => b.onclick = () => { const [id, r] = b.dataset.chkRes.split(':'); const s = S[id] || (S[id] = {}); s.result = s.result === r ? '' : r; if (s.result !== 'not_done') s.reason = ''; if (!chkNeedsNote(s.result)) s.note = ''; redraw(); });
    $$('[data-chk-reason]', box).forEach(el => el.onchange = () => { S[el.dataset.chkReason].reason = el.value; redraw(); });
    $$('[data-chk-note]', box).forEach(el => el.oninput = () => { S[el.dataset.chkNote].note = el.value; });
    const all = $('[data-chk-all]', box); if (all) all.onclick = () => { items.forEach(x => { const s = S[x.id] || (S[x.id] = {}); if (!s.result) s.result = 'done'; }); redraw(); };
  };
  wire();
}
// what to send: answered items; { error } when a comment or reason is missing, or (all) when items are left
function chkCheck(items, S, all){
  const out = [];
  for (const x of items) {
    const s = S[x.id] || {};
    if (!s.result) { if (all) return { error: 'Answer every checklist item: OK, Not OK or Not done (' + items.filter(y => !(S[y.id] || {}).result).length + ' left).' }; out.push({ id: x.id, result: '' }); continue; }
    if (s.result === 'not_done' && !s.reason) return { error: x.item + ': say why it was not done.' };
    if (chkNeedsNote(s.result) && String(s.note || '').trim().length < 3) return { error: x.item + (s.result === 'not_ok' ? ': write what is not OK.' : ': write a comment on why it was not done.') };
    out.push({ id: x.id, result: s.result, reason: s.result === 'not_done' ? s.reason : '', note: chkNeedsNote(s.result) ? String(s.note || '').trim() : '' });
  }
  return { checks: out };
}

/* ============================================================
   Engineering settings (migration 017: OKL_ENG_settings)
   The numbers Engineering can change; each has a lowest and highest value. GET /webhook/engineering/api/settings.
   ============================================================ */
let ES = { list: null, loading: false, error: '' };
async function esLoad(force){
  if (ES.loading || (ES.list && !force)) return;
  ES.loading = true; ES.error = '';
  try { const r = await api('/webhook/engineering/api/settings'); ES.list = r.settings || []; }
  catch (err) { ES.error = err.message; }
  finally { ES.loading = false; render(); }
}
// 22 Nov 2026 (user): one sub-tab per job the settings do, so the page stays easy to use as settings grow.
// A setting not placed here shows under "Other" (never hidden).
const ENG_SET_TABS = [
  ['jobs', 'Jobs and calls', ['failure_categories', 'call_expire_hours', 'parts_add_days_after_close', 'handover_reminder_days', 'recent_stops_min_minutes', 'recent_stops_days']],
  ['rca', 'Root cause (RCA)', ['ca_long_stop_minutes', 'ca_repeat_count', 'ca_repeat_days']],
  ['pm', 'Preventive maintenance', ['pm_default_interval_days', 'pm_part_window_days', 'pm_failure_minutes', 'pm_notice_cc']],
  ['spares', 'Spares: stock and ordering', ['store_locations', 'usage_weeks', 'usage_min_issue_days', 'lead_time_weeks', 'safety_weeks', 'order_qty_percent', 'trend_percent']],
  ['count', 'Spares: weekly count', ['count_items_per_week', 'count_escalate_weekday', 'count_diff_approval_units']],
  ['report', 'Daily report', ['report_issue_minutes', 'report_open_days']],
  ['watch', 'Weekly machine watch', ['weekly_watch_cc', 'weekly_watch_top']],
];
const engSetTab = key => { const t = ENG_SET_TABS.find(x => x[2].includes(key)); return t ? t[0] : 'other'; };
function settingsTabs(cur){
  const n = rpWaitingCount(), other = (ES.list || []).some(x => engSetTab(x.key) === 'other');
  const tabs = ENG_SET_TABS.filter(t => !(RCA_MOVED && t[0] === 'rca')).map(t => [t[0], t[1]]).concat(other ? [['other', 'Other']] : [])
    .filter(([k]) => engTabOk('/settings' + (k === 'jobs' ? '' : '/' + k)));   // 098: RCA rules are in Process Improvement; 128: tab lines
  return `<div class="tabs" style="margin-bottom:14px">${tabs.map(([k, l]) => `<a class="tab ${cur === k ? 'on' : ''}" href="#/settings${k === 'jobs' ? '' : '/' + k}">${esc(l)}</a>`).join('')}`
    + (levelOf('engineering.jobs') === 'edit' ? `<a class="tab ${cur === 'names' ? 'on' : ''}" href="#/settings/report-names">Daily report machine names${n ? ` <span class="badge b-warn" style="padding:1px 7px">${n}</span>` : ''}</a>` : '') + '</div>';
}
function viewSettings(cur){
  cur = cur || 'jobs';
  if (!ES.list && !ES.error) esLoad();
  const canEdit = canEditHere(), dis = canEdit ? '' : 'disabled';
  const head = pageHead('Settings', 'The numbers behind the Engineering rules. Changes apply from the next check.' + (canEdit ? '' : ' Only people with edit access can change them.')) + settingsTabs(cur);
  if (ES.error) return { title:'Settings', crumb:'Setup', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load the settings', esc(ES.error), `<button class="btn btn-primary" onclick="esLoad(true)">Try again</button>`)}</div></div>` };
  if (!ES.list) return { title:'Settings', crumb:'Setup', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>` };
  const when = iso => iso ? new Date(iso).toLocaleString('en-GB', { timeZone:'Africa/Lagos', dateStyle:'medium', timeStyle:'short' }) : '';
  const about = x => `<div class="strong">${esc(x.label)}</div><div class="small muted">${esc(x.help || '')}</div>
          ${x.updated_by ? `<div class="tiny muted">Changed by ${esc(x.updated_by)}, ${esc(when(x.updated_at))}</div>` : ''}`;
  // number settings in the table; list settings (one entry per line) each get their own block below it, so no row grows tall
  const isList = x => x.unit === 'list' || x.unit === 'emails';
  const listMin = x => x.key === 'store_locations' ? 1 : 2;   // one store is enough (041)
  const off = x => /^recent_stops_/.test(x.key);   // they only drive the removed Machine stops page
  const here = ES.list.filter(x => engSetTab(x.key) === cur);
  const nums = here.filter(x => !isList(x) && !off(x)), lists = here.filter(isList);
  return {
    title:'Settings', crumb:'Setup',
    html: head + `<div class="card">${nums.length ? `<div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Setting</th><th style="width:170px">Value</th><th>Allowed</th></tr></thead>
      <tbody>${nums.map(x => `<tr>
        <td data-label="Setting">${about(x)}</td>
        <td data-label="Value"><div class="row" style="gap:6px;flex-wrap:nowrap"><input class="inp" type="number" data-set="${esc(x.key)}" min="${Number(x.min)}" max="${Number(x.max)}" step="1" value="${Number(x.value)}" style="width:90px" ${dis}><span class="small muted">${esc(x.unit || '')}</span></div></td>
        <td data-label="Allowed" class="small muted">${Number(x.min)} to ${Number(x.max)}</td>
      </tr>`).join('')}</tbody></table></div>` : ''}
      ${lists.map(x => `<div class="card-b" style="border-top:1px solid var(--line-2)">${about(x)}
        <textarea class="inp" data-list="${esc(x.key)}" rows="${Math.max(2, Math.min(10, (x.list || []).length + 1))}" style="width:100%;max-width:460px;margin-top:8px" ${dis}>${esc((x.list || []).join('\n'))}</textarea>
        <div class="tiny muted" style="margin-top:4px">${x.unit === 'emails' ? 'One e-mail address per line, up to 10.' : 'One per line, ' + listMin(x) + ' to 20.'}</div></div>`).join('')}
      ${canEdit ? `<div class="card-b row" style="gap:10px;border-top:1px solid var(--line-2)"><button class="btn btn-primary" id="esSave">${I.check} Save changes</button><span class="err-msg hide" data-err="esSave"></span></div>` : ''}
    </div>`,
    bind(){
      const b = $('#esSave'); if (!b) return;
      b.onclick = async () => {
        clearErrors(document);
        const values = {};
        for (const el of $$('[data-set]')) {
          const x = ES.list.find(s => s.key === el.dataset.set), v = el.value.trim();
          if (!/^\d+$/.test(v) || +v < +x.min || +v > +x.max) { setErr('esSave', x.label + ': enter a whole number from ' + Number(x.min) + ' to ' + Number(x.max) + '.'); el.focus(); return; }
          if (+v !== +x.value) values[x.key] = +v;
        }
        for (const el of $$('[data-list]')) {
          const x = ES.list.find(s => s.key === el.dataset.list), items = el.value.split('\n').map(s => s.trim()).filter(Boolean);
          if (x.unit === 'emails') {
            if (items.length > 10 || items.some(e => !/^[^@\s|,;]+@[^@\s|,;]+\.[^@\s|,;]+$/.test(e))) { setErr('esSave', x.label + ': one e-mail address per line, up to 10.'); el.focus(); return; }
          } else if (items.length < listMin(x) || items.length > 20) { setErr('esSave', x.label + ': give ' + listMin(x) + ' to 20 entries, one per line.'); el.focus(); return; }
          if (items.join('|') !== (x.list || []).join('|')) values[x.key] = items;
        }
        if (!Object.keys(values).length) { toast('Nothing changed', '', 'ok'); return; }
        b.disabled = true;
        try { const r = await api('/webhook/engineering/api/settings/save', { method:'POST', body:{ values } }); toast('Settings saved', r.changed + ' changed', 'ok'); await esLoad(true); }
        catch (err) { setErr('esSave', err.message); b.disabled = false; }
      };
    },
  };
}
route('/settings', () => viewSettings('jobs'));
route('/settings/report-names', () => viewReport());
for (const k of ENG_SET_TABS.map(t => t[0]).concat(['other'])) if (k !== 'jobs') route('/settings/' + k, () => (RCA_MOVED && k === 'rca') ? (location.replace(RCA_NEW_HOME), { title:'RCA', crumb:'Settings', html:'' }) : viewSettings(k));


/* ============================================================
   Spares (migration 018): the catalogue with live stock, receipts (Inbound), issues (Outbound), hand-overs of parts that
   technicians recorded on jobs, and the weekly counts. Nothing is deleted: a mistake is reversed with a reason.
   Stock = the last count (or the opening stock from the old workbook) + receipts - issues since.
   ============================================================ */
const SP_TYPES = { MP:'Mechanical', EP:'Electrical', PP:'Pneumatic', AP:'Accessories', CH:'Chemical', TG:'Tooling' };
const SP_UNITS = ['pcs', 'set', 'pair', 'box', 'pack', 'roll', 'can', 'tube', 'bottle', 'm', 'L', 'kg'];
let SP = { list: null, people: [], loading: false, error: '', q: '', type: '', status: '', noLoc: false,
           moves: { receipt: null, issue: null }, movesErr: '', from: '', to: '', handovers: null, counts: null, week: '' };
const num = v => v == null || v === '' ? '' : String(+v);
const money = v => v == null || v === '' ? '' : Number(v).toLocaleString('en-GB', { maximumFractionDigits: 2 });
const todayIso = () => new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 10);   // Lagos is UTC+1
async function spLoad(force){
  if (SP.loading || (SP.list && !force)) return;
  SP.loading = true; SP.error = '';
  try { const r = await api('/webhook/engineering/api/spares'); SP.list = r.spares || []; SP.people = r.people || []; SP.locations = r.locations || []; }
  catch (err) { SP.error = err.message; }
  finally { SP.loading = false; render(); }
  if (!EQ.list && !EQ.loading) eqLoad();
}
async function spLoadMoves(kind, force){
  if (SP.moves[kind] && !force) return;
  try { const q = '?kind=' + kind + (SP.from ? '&from=' + SP.from : '') + (SP.to ? '&to=' + SP.to : '');
        const r = await api('/webhook/engineering/api/spares/moves' + q); SP.moves[kind] = r.moves || []; SP.movesErr = ''; }
  catch (err) { SP.movesErr = err.message; }
  render();
}
async function spLoadHandovers(force){
  if (SP.handovers && !force) return;
  try { const r = await api('/webhook/engineering/api/spares/handovers'); SP.handovers = r.handovers || []; } catch (err) { SP.movesErr = err.message; }
  render();
}
async function spLoadCounts(force){
  if (SP.counts && !force) return;
  try { SP.counts = await api('/webhook/engineering/api/spares/counts' + (SP.week ? '?week=' + SP.week : '')); } catch (err) { SP.movesErr = err.message; }
  render();
}
async function spRefresh(){ await Promise.all([spLoad(true), SP.moves.receipt && spLoadMoves('receipt', true), SP.moves.issue && spLoadMoves('issue', true),
                                               SP.handovers && spLoadHandovers(true), SP.counts && spLoadCounts(true)]); }
const spBySku = sku => (SP.list || []).find(x => x.sku === sku);
const spLabel = x => x.sku + ' - ' + x.description;
// 067 (13 Nov 2026): the reorder level is worked out from use; five statuses, the same colours as the Production store
const SP_STATUS = [['Out of stock', 'out', 'Out of stock: nothing left.'], ['Reorder now', 'reorder', 'Reorder now: at or below the reorder level.'],
  ['Order soon', 'soon', 'Order soon: within one more week of use above the reorder level.'], ['Not moving', 'idle', 'Not moving: on the shelf, nothing issued in the weeks looked back. Check it is still needed.'],
  ['OK', 'ok', 'OK: enough for now.']];
const spCls = st => (SP_STATUS.find(x => x[0] === st) || [0, 'ok'])[1];
const spRank = st => { const i = SP_STATUS.findIndex(x => x[0] === st); return i < 0 ? 9 : i; };
const spStatusBadge = st => `<span class="sb sb-${spCls(st)}">${esc(st)}</span>`;
const spInfo = (t, l) => window.oklInfo ? window.oklInfo(t, l) : '';
(function spStyle(){
  if (document.getElementById('spStyle')) return;
  const el = document.createElement('style'); el.id = 'spStyle';
  el.textContent = '.sb{display:inline-block;padding:2px 9px;border-radius:12px;font-size:12px;font-weight:600;white-space:nowrap;border:1px solid}'
    + '.sb-out{background:#B3261E;color:#fff;border-color:#B3261E}.sb-reorder{background:#FFE4CC;color:#9A3412;border-color:#FB9F5A}'
    + '.sb-soon{background:#FEF3C0;color:#7A4A06;border-color:#EBC94A}.sb-ok{background:#E3F3E7;color:#1E6B35;border-color:#A9D8B6}.sb-idle{background:#EEF0F2;color:#4B5563;border-color:#D0D5DB}'
    + '.tbl tr.st-out td:first-child{box-shadow:inset 4px 0 0 #B3261E}.tbl tr.st-reorder td:first-child{box-shadow:inset 4px 0 0 #EA6A12}'
    + '.tbl tr.st-soon td:first-child{box-shadow:inset 4px 0 0 #D9A400}.tbl tr.st-ok td:first-child{box-shadow:inset 4px 0 0 #2E8B4A}.tbl tr.st-idle td:first-child{box-shadow:inset 4px 0 0 #9AA3AD}'
    + '.wl-out,.wl-reorder{color:#B3261E;font-weight:700}.wl-soon{color:#8A5A00;font-weight:700}.trend{font-weight:700;margin-left:3px}.trend.up{color:#B3261E}.trend.down{color:#2E6DB4}'
    + '.st-why{background:var(--bg-2,#f6f7f9);border:1px solid var(--line-2,#eef0f2);border-radius:8px;padding:10px 12px;font-size:13px;line-height:1.55}';
  document.head.appendChild(el);
})();
// the rules in words, with the numbers in use (the settings come with every part, in its "basis")
function spRules(){
  const b = ((SP.list || [])[0] || {}).basis || {}, wk = b.weeks || 26, md = b.min_days || 3, lead = b.lead || 4, sf = b.safety == null ? 1 : b.safety, pct = b.pct || 150, tr = b.trend_pct || 33;
  return {
    module: 'The spare parts in the store and how many of each are on the shelf.\n'
      + 'Nobody types the stock: the system starts from the last count, adds what is received and takes away what is issued.\n'
      + 'A mistake is reversed with a reason, never deleted.',
    status: SP_STATUS.map(x => x[2]).join('\n') + '\nThe worst come first.',
    use: 'How many are used in a normal week.\n'
      + 'Use per week = issued in the last ' + wk + ' weeks / the weeks the part was in stock (weeks it ran out are left out).\n'
      + 'It needs issues on ' + md + ' or more days; an arrow shows the last 4 weeks are over ' + tr + '% higher (↑) or lower (↓).',
    left: 'How many weeks the stock on the shelf will last.\nWeeks left = stock / use per week.',
    reorder: 'When the stock is down to this number, ask for more.\n'
      + 'Reorder level = use per week x (lead time ' + lead + ' + safety ' + sf + ' weeks), never below the minimum.\n'
      + 'With too little use, the minimum is the reorder level.',
    order: 'How many to ask for on a request.\nOrder quantity = reorder level x ' + pct + '%.',
    min: 'The lowest the reorder level can ever be (until 13 Nov 2026 this was the reorder level).\nWhen there is too little use to work one out, this is the reorder level.',
    lead: 'How many weeks a delivery takes, from the request to the store.\nEmpty means the default, ' + lead + ' weeks.',
    receipt: 'Record what arrived in the store, so the stock goes up.\n'
      + 'Under each part, confirm the open request it came for, or "No, not on a request".\nArrived over 7 days ago: give the reason (up to 60 days back), and if it was counted since, say whether that count already has it.',
  };
}
function spWhy(x){
  const b = x.basis || {}, u = x.unit;
  if (!(+b.issue_days)) return 'Nothing was issued in the last ' + b.weeks + ' weeks: the reorder level is the typed minimum, ' + num(x.min_level) + ' ' + u + '.';
  const lines = ['Issued ' + num(b.used) + ' ' + u + ' in the last ' + b.weeks + ' weeks, on ' + b.issue_days + ' different day' + (+b.issue_days === 1 ? '' : 's') + '.',
    'In stock ' + b.in_stock_weeks + ' of those weeks' + (+b.out_weeks ? ' (out of stock about ' + b.out_weeks + ' weeks, left out)' : '') + '.'];
  if (!x.trusted) return lines.concat(['Fewer than ' + b.min_days + ' issue days: not enough to trust a rate. The reorder level is the typed minimum, ' + num(x.min_level) + ' ' + u + '.']).join('\n');
  const raw = Math.ceil(x.use_per_week * (+b.lead + +b.safety) - 1e-9);
  return lines.concat(['Use per week = ' + num(b.used) + ' / ' + b.in_stock_weeks + ' = ' + x.use_per_week + ' ' + u + '.',
    'Reorder level = ' + x.use_per_week + ' x (' + b.lead + ' lead + ' + b.safety + ' safety weeks) = about ' + raw + (+x.min_level > raw ? ', below the minimum ' + num(x.min_level) + ', so ' + num(x.reorder_level) : '') + ' ' + u + '.',
    'Order quantity = ' + num(x.reorder_level) + ' x ' + b.pct + '% = ' + num(x.order_qty) + ' ' + u + '.',
    'Weeks left = ' + num(x.stock) + ' / ' + x.use_per_week + ' = ' + x.weeks_left + '.']).join('\n');
}
const spUseCell = x => x.trusted ? `${esc(x.use_per_week)}${x.trend === 'up' ? '<span class="trend up" title="the last 4 weeks are higher">↑</span>' : x.trend === 'down' ? '<span class="trend down" title="the last 4 weeks are lower">↓</span>' : ''}`
  : +((x.basis || {}).issue_days) ? '<span class="small muted">not enough use</span>' : '<span class="small muted">--</span>';
function spTabs(cur){
  const n = (SP.handovers || []).length, tabs = [['/spares', 'Inventory'], ['/spares/inbound', 'Inbound'], ['/spares/outbound', 'Outbound'],
    ['/spares/handovers', 'Hand-overs', n || todo('handovers')], ['/spares/counts', 'Weekly count']].filter(([h]) => engTabOk(h));   // 128; 133: the number as a badge
  return `<div class="tabs" style="margin-bottom:14px">${tabs.map(([h, l, c]) => `<a class="tab ${h === cur ? 'on' : ''}" href="#${h}">${esc(l)}${tabN(c)}</a>`).join('')}</div>`;
}
function spHead(sub, actions){ return pageHead('Spares', sub + (sub ? ' ' + spInfo(spRules().module, 'How the stock works') : ''), actions); }
function spWait(cur){
  if (SP.error) return { title:'Spares', crumb:'Store', html: spHead('') + spTabs(cur) + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load the spares', esc(SP.error), `<button class="btn btn-primary" onclick="spLoad(true)">Try again</button>`)}</div></div>` };
  return { title:'Spares', crumb:'Store', html: spHead('') + spTabs(cur) + `<div class="card"><div class="card-b small muted">Loading...</div></div>` };
}
function spActions(){
  if (!canEditHere()) return '';
  return `<button class="btn btn-ghost" onclick="spReceive()">${I.arrowDown} Receive</button><button class="btn btn-ghost" onclick="spIssue()">${I.arrowUp} Issue</button>
    <button class="btn btn-primary" onclick="spOpen('')">${I.plus} Add part</button>`;
}

/* ---- Inventory */
function spFiltered(){
  const q = SP.q.trim().toLowerCase();
  return (SP.list || []).filter(x => (!SP.type || x.sku.slice(0, 2) === SP.type) && (!SP.status || x.status === SP.status) && (!SP.noLoc || !x.location)
    && (!q || [x.sku, x.description, x.part_number, x.brand, x.supplier, x.location, (x.used_on_names || []).join(' '), x.used_for_old].join(' ').toLowerCase().includes(q)));
}
// lists cut to their first few hundred rows: sort the whole list by the column chosen on the table (../tablesort.js)
const sortedList = (list, key, getters) => window.oklTableSort ? window.oklTableSort.rows(list, key, getters) : list;
document.addEventListener('tablesort', e => { if (e.detail && /^eng-/.test(e.detail.key || '')) render(); });
function viewSpares(){
  if (!SP.list) { spLoad(); return spWait('/spares'); }
  if (!SP.handovers) spLoadHandovers();
  if (window.oklRequests && oklRequests.mayRaise) oklRequests.mayRaise('Engineering', { redraw: () => {} });   // asked once: "Request more" on a part
  const mark = window.oklRequestMark ? window.oklRequestMark() : null;
  const worst = spFiltered().slice().sort((a, b) => (b.active - a.active) || (mark ? window.oklRequestFirst(mark, a.sku) - window.oklRequestFirst(mark, b.sku) : 0) || spRank(a.status) - spRank(b.status) || a.sku.localeCompare(b.sku));
  const all = SP.list.filter(x => x.active), rows = sortedList(worst, 'eng-spares', [x => spRank(x.status), x => x.sku, x => x.description, x => +x.stock,
    x => x.trusted ? +x.use_per_week : -1, x => x.weeks_left == null ? 9999 : +x.weeks_left, x => +x.reorder_level, x => +x.order_qty]), shown = rows.slice(0, 300);
  const out = all.filter(x => x.status === 'Out of stock').length, reo = all.filter(x => x.status === 'Reorder now').length, soon = all.filter(x => x.status === 'Order soon').length;
  const R = spRules();
  const noLoc = all.filter(x => !x.location).length, never = all.filter(x => !x.last_count_at).length;
  const opt = (v, cur, l) => `<option value="${esc(v)}" ${cur === v ? 'selected' : ''}>${esc(l)}</option>`;
  return {
    title:'Spares', crumb:'Store', keepScroll: true,
    html: spHead('Engineering spare parts with live stock. Stock changes only through receipts, issues and counts.', dlButton("spDownload('inventory')") + spActions()) + spTabs('/spares')
      + (mark ? window.oklRequestBanner(mark) : '') + `
    <div class="grid g4" style="margin-bottom:14px">
      <div class="stat"><div class="lbl">Parts</div><div class="val">${all.length}</div><div class="meta">in the catalogue</div></div>
      <div class="stat"><div class="lbl">Never counted ${spInfo('Parts that have not had a stock count yet, so their stock has not been checked against the shelf.\nEach part comes up in the weekly count.')}</div><div class="val">${never}</div><div class="meta">the stock is checked in the weekly count</div></div>
      <div class="stat"><div class="lbl">Out of stock / reorder now</div><div class="val">${out} / ${reo}</div><div class="meta">${soon} more to order soon</div></div>
      <div class="stat"><div class="lbl">Up to standard ${spInfo('A part is up to standard when the machines it is used on and its store location are both recorded.\nBoth are confirmed in the weekly count.')}</div><div class="val">${all.filter(x => x.up_to_standard).length} of ${all.length}</div><div class="meta">machines and location known · ${never} never counted</div></div>
    </div>
    <div class="card">
      <div class="card-b filter-bar" style="border-bottom:1px solid var(--line-2);padding:14px 18px"><div class="row" style="gap:10px;flex-wrap:wrap">
        <div class="search filter-search"><span class="ic">${I.search}</span><input class="inp" id="spQ" style="padding-left:34px;border-radius:20px" placeholder="SKU, part, brand, machine" value="${esc(SP.q)}"></div>
        <select class="inp" id="spType" style="width:auto">${opt('', SP.type, 'All types')}${Object.entries(SP_TYPES).map(([k, v]) => opt(k, SP.type, k + ' ' + v)).join('')}</select>
        <select class="inp" id="spStatus" style="width:auto">${opt('', SP.status, 'Any status')}${SP_STATUS.map(x => opt(x[0], SP.status, x[0] + ' (' + all.filter(y => y.status === x[0]).length + ')')).join('')}</select>
        <label class="row small" style="gap:6px"><input type="checkbox" id="spNoLoc" ${SP.noLoc ? 'checked' : ''}> No location</label>
      </div></div>
      <div class="tbl-wrap"><table class="tbl" data-sort-key="eng-spares">
        <thead><tr><th>Status ${spInfo(R.status)}</th><th>SKU</th><th>Part</th><th style="text-align:right">Stock</th><th style="text-align:right">Use / week ${spInfo(R.use)}</th>
          <th style="text-align:right">Weeks left ${spInfo(R.left)}</th><th style="text-align:right">Reorder at ${spInfo(R.reorder)}</th><th style="text-align:right">Order qty ${spInfo(R.order)}</th></tr></thead>
        <tbody>${shown.length ? shown.map(x => `<tr class="clickable st-${spCls(x.status)}${mark && mark.codes.includes(x.sku) ? ' req-item' : ''}" onclick="spOpen('${esc(x.sku)}')">
          <td data-label="Status">${spStatusBadge(x.status)}${x.active ? '' : ' <span class="badge b-slate">Off</span>'}</td>
          <td class="mono small" data-label="SKU">${esc(x.sku)}</td>
          <td data-label="Part"><div class="strong">${esc(x.description)}</div><div class="tiny muted">${esc([x.part_number, x.brand].filter(Boolean).join(' - '))}${x.location ? '' : ' <span class="badge b-warn">location not set</span>'}</div></td>
          <td data-label="Stock" style="text-align:right" class="strong">${num(x.stock)} <span class="small muted">${esc(x.unit)}</span>${+x.waiting ? `<div class="tiny muted">${num(x.waiting)} waiting hand-over</div>` : ''}</td>
          <td data-label="Use / week" style="text-align:right">${spUseCell(x)}</td>
          <td data-label="Weeks left" style="text-align:right">${x.weeks_left == null ? '<span class="small muted">--</span>' : `<span class="wl-${spCls(x.status)}">${esc(x.weeks_left)}</span>`}</td>
          <td data-label="Reorder at" style="text-align:right">${num(x.reorder_level)}${x.trusted ? '' : ' <span class="tiny muted">min</span>'}</td>
          <td data-label="Order qty" style="text-align:right">${+x.order_qty ? num(x.order_qty) : '--'}</td>
        </tr>`).join('') : `<tr><td colspan="8" class="muted" style="padding:16px">Nothing matches.</td></tr>`}</tbody>
      </table></div>
      <div class="small muted" style="padding:12px 18px">${rows.length} of ${SP.list.length} shown${rows.length > shown.length ? ' (first ' + shown.length + ')' : ''}.</div>
    </div>`,
    bind(){
      const q = $('#spQ'); if (q) q.addEventListener('input', debounce(e => { SP.q = e.target.value; render(); const el = $('#spQ'); if (el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 200));
      const t = $('#spType'); if (t) t.onchange = e => { SP.type = e.target.value; render(); };
      const st = $('#spStatus'); if (st) st.onchange = e => { SP.status = e.target.value; render(); };
      const nl2 = $('#spNoLoc'); if (nl2) nl2.onchange = e => { SP.noLoc = e.target.checked; render(); };
    },
  };
}
route('/spares', viewSpares);
// the list on screen as an Excel file (inventory as filtered; inbound / outbound for the dates picked)
function spDownload(what){
  const mv = m => [m.entry, m.date, m.sku, m.description, (m.reversal ? -1 : 1) * +m.qty, m.unit];
  const sheets = {
    inventory: () => [{ name: 'Inventory', head: ['SKU', 'Part', 'Part number', 'Brand', 'Supplier', 'Location', 'Stock', 'Unit', 'Use per week', 'Weeks left', 'Minimum', 'Reorder at', 'Order qty', 'Status', 'Used on', 'Last counted', 'Active'],
      rows: spFiltered().map(x => [x.sku, x.description, x.part_number, x.brand, x.supplier, x.location, +x.stock, x.unit, x.trusted ? +x.use_per_week : 'not enough use', x.weeks_left == null ? '' : +x.weeks_left,
        +x.min_level, +x.reorder_level, +x.order_qty, x.status, x.common_use ? 'Common use' : (x.used_on_names || []).join(', '), x.last_count_at ? x.last_count_at.slice(0, 10) : '', x.active ? 'yes' : 'no']) }],
    receipt: () => [{ name: 'Inbound', head: ['Entry', 'Date', 'SKU', 'Part', 'Qty', 'Unit', 'Request', 'Received by', 'Note'],
      rows: (SP.moves.receipt || []).map(m => mv(m).concat([m.request_ref || '', m.received_by_name, m.reason || m.note])) }],
    issue: () => [{ name: 'Outbound', head: ['Entry', 'Date', 'SKU', 'Part', 'Qty', 'Unit', 'Equipment', 'Collected by', 'Job', 'Status', 'Note'],
      rows: (SP.moves.issue || []).map(m => mv(m).concat([m.asset_name || m.purpose_text, m.collected_by_name, m.job, m.status, m.reason || m.decision_reason || m.note])) }],
    handovers: () => [{ name: 'Hand-overs', head: ['Entry', 'Job', 'SKU', 'Part', 'Qty', 'Unit', 'Taken by', 'Equipment', 'Working days waiting'],
      rows: (SP.handovers || []).map(m => [m.entry, m.job, m.sku, m.description, +m.qty, m.unit, m.collected_by_name, m.asset_name, m.working_days]) }],
    counts: () => [{ name: 'Weekly count', head: ['Week', 'SKU', 'Part', 'Location', 'System', 'Counted', 'Difference', 'Reason', 'Status'],
      rows: ((SP.counts || {}).items || []).map(i => [(SP.counts || {}).week, i.sku, i.description, i.location, i.system_qty == null ? '' : +i.system_qty, i.counted_qty == null ? '' : +i.counted_qty,
        i.difference == null ? '' : +i.difference, i.reason, i.status]) }],
  }[what]();
  downloadXlsx('Spares ' + { inventory: 'inventory', receipt: 'inbound', issue: 'outbound', handovers: 'hand-overs', counts: 'weekly count' }[what], sheets);
}

function spAssetOptions(){ return (EQ.list || []).filter(a => a.status === 'Active').sort((a, b) => a.name.localeCompare(b.name)).map(a => `<option value="${esc(a.name + ' (' + a.code + ')')}">`).join(''); }
const spAssetFrom = v => { const m = /\(([A-Z0-9_.-]+)\)\s*$/.exec(String(v || '')); return m ? m[1] : String(v || '').trim().toUpperCase(); };
// "MP 113 - ...", "mp113" or "MP 113" all give MP 113
const spSkuFrom = v => { const m = /^\s*([A-Z]{2}) ?(\d{3,4})\b/.exec(String(v || '').toUpperCase()); return m ? m[1] + ' ' + m[2] : ''; };
// each option says what the part is, so a code is never picked blind: part number, brand, stock
const spOptLabel = x => [x.part_number && 'PN ' + x.part_number, x.brand, num(x.stock) + ' ' + x.unit + ' in stock'].filter(Boolean).join(' · ');
function spSkuOptions(){ return (SP.list || []).filter(x => x.active).map(x => `<option value="${esc(spLabel(x))}" label="${esc(spOptLabel(x))}">`).join(''); }
// what a picked part is, under the box: the name in full, part number, brand, stock, location and what it is used on
function spDetail(it, typed){
  if (!it) return String(typed || '').trim() ? '<span style="color:var(--danger)">Not in the list: pick the part from the list.</span>' : '';
  const used = it.common_use ? 'Common use' : (it.used_on_names || []).join(', ');
  return `<b>${esc(it.description)}</b>${it.part_number ? ' · PN ' + esc(it.part_number) : ''}${it.brand ? ' · ' + esc(it.brand) : ''}`
    + `<br>${esc('In stock: ' + num(it.stock) + ' ' + it.unit + (it.location ? ' · ' + it.location : '') + (used ? ' · used on ' + used : ''))}`;
}
// the picked part written out in full ("MP 113 - Sealing Roller shaft") once a bare SKU is typed
const spFullText = (el, it) => { if (it && el.value.trim() !== spLabel(it)) el.value = spLabel(it); };
// locations come from Settings (store_locations, 041); the part's own one stays selected
const spLocations = () => (SP.locations && SP.locations.length ? SP.locations : ['Engineering store']);
function spLocSelect(id, cur, dis){
  const L = spLocations(), sel = L.find(l => l.toLowerCase() === String(cur || '').toLowerCase()) || (L.length === 1 ? L[0] : '');
  return `<select class="inp" id="${id}" ${dis || ''}>${sel ? '' : '<option value="">Choose...</option>'}${L.map(l => `<option ${l === sel ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
}
// letters in a text, as the server counts them (041): a brand or supplier of only "6" has none
const letters = v => String(v || '').replace(/[^A-Za-zÀ-ɏ]/g, '').length;

/* ---- several parts at once: one line per part (part, quantity, and the unit price on a receipt). Used by Receive,
   Issue, parts on a job and Start a job. The server saves all the lines or none (migration 023).
   L = [{ text, sku, qty, price }]; opt = { id, price: bool, stock: bool (stop above the stock) } */
const plNew = sku => { const it = sku ? spBySku(sku) : null; return { text: it ? spLabel(it) : '', sku: it ? it.sku : '', qty: '', price: it && it.unit_price ? num(it.unit_price) : '' }; };
const plStock = l => spDetail(spBySku(l.sku), l.text);
function plRows(L, opt){
  return L.map((l, i) => `<div class="pl-row">
    <div class="pl-part"><input class="inp" data-pl-sku="${i}" list="${opt.id}Skus" value="${esc(l.text)}" placeholder="Type the SKU or the part name" aria-label="Part ${i + 1}">
      <div class="tiny muted" data-pl-stock="${i}">${plStock(l)}</div>${opt.sug ? opt.sug.slot(l, spSugInfo) : ''}</div>
    <input class="inp pl-qty" type="number" min="0" step="any" data-pl-qty="${i}" value="${esc(l.qty)}" placeholder="Qty" aria-label="Quantity ${i + 1}">
    ${opt.price ? `<input class="inp pl-price" type="number" min="0" step="any" data-pl-price="${i}" value="${esc(l.price)}" placeholder="Unit price" aria-label="Unit price ${i + 1}">` : ''}
    <button type="button" class="btn btn-ghost btn-sm" data-pl-rm="${i}" ${L.length === 1 ? 'disabled' : ''} aria-label="Remove line ${i + 1}">${I.x}</button></div>`).join('');
}
function plHtml(L, opt){
  return `<div class="pl" id="${opt.id}"><div class="pl-head tiny muted"><span class="pl-part">Part</span><span class="pl-qty">Quantity</span>${opt.price ? '<span class="pl-price">Unit price (NGN)</span>' : ''}<span style="width:34px"></span></div>
    <div data-pl-rows>${plRows(L, opt)}</div>
    <button type="button" class="btn btn-ghost btn-sm" data-pl-add style="margin-top:6px">${I.plus} Add another part</button>
    <datalist id="${opt.id}Skus">${spSkuOptions()}</datalist></div>`;
}
// wires the lines inside root; keeps L in step with what is typed
function plBind(root, L, opt){
  const box = $('#' + opt.id, root); if (!box) return;
  const rows = $('[data-pl-rows]', box);
  const wire = () => {
    $$('[data-pl-sku]', box).forEach(el => { el.oninput = el.onchange = e => { const l = L[+el.dataset.plSku]; l.sku = spSkuFrom(el.value);
      const it = spBySku(l.sku), pr = $(`[data-pl-price="${el.dataset.plSku}"]`, box);
      if (e && e.type === 'change') spFullText(el, it);
      l.text = el.value;
      if (it && pr && !pr.value && it.unit_price) { pr.value = num(it.unit_price); l.price = pr.value; }
      $(`[data-pl-stock="${el.dataset.plSku}"]`, box).innerHTML = plStock(l);
      if (opt.sug) opt.sug.refresh(box, l); }; });
    $$('[data-pl-qty]', box).forEach(el => { el.oninput = () => { const l = L[+el.dataset.plQty]; l.qty = el.value; if (opt.sug) opt.sug.refresh(box, l); }; });
    $$('[data-pl-price]', box).forEach(el => { el.oninput = () => { L[+el.dataset.plPrice].price = el.value; }; });
    $$('[data-pl-rm]', box).forEach(el => { el.onclick = () => { L.splice(+el.dataset.plRm, 1); rows.innerHTML = plRows(L, opt); wire(); if (opt.sug) opt.sug.refreshAll(); }; });
  };
  $('[data-pl-add]', box).onclick = () => { L.push(plNew()); rows.innerHTML = plRows(L, opt); wire(); const ins = $$('[data-pl-sku]', box); ins[ins.length - 1].focus(); };
  wire();
}
// the lines to send, or { error }. Empty lines are skipped; at least one part is needed unless opt.optional.
function plCheck(L, opt){
  const out = [], seen = {};
  for (let i = 0; i < L.length; i++) {
    const l = L[i], n = L.length > 1 ? 'Line ' + (i + 1) + ': ' : '';
    if (!String(l.text || '').trim() && !String(l.qty || '').trim()) continue;
    const it = spBySku(l.sku);
    if (!it) return { error: n + 'pick the part from the list.' };
    if (seen[it.sku]) return { error: it.sku + ' is listed twice. Put it on one line with the total quantity.' };
    seen[it.sku] = 1;
    const whole = !['m', 'L', 'kg'].includes(it.unit);
    if (!(+l.qty > 0) || (whole && +l.qty !== Math.floor(+l.qty))) return { error: n + 'enter a quantity above 0' + (whole ? ', in whole ' + it.unit + '.' : '.') };
    if (opt.stock && +l.qty > +it.stock) return { error: n + 'only ' + num(it.stock) + ' ' + it.unit + ' of ' + it.sku + ' in stock. Count it first if the shelf has more.' };
    if (opt.price && !(+l.price > 0)) return { error: n + 'enter the unit price from the invoice.' };
    out.push(Object.assign({ sku: it.sku, qty: String(l.qty).trim(), description: it.description, unit: it.unit }, opt.price ? { unit_price: String(l.price).trim() } : {}, opt.sug ? opt.sug.link(l) : {}));
  }
  if (!out.length && !opt.optional) return { error: 'Add at least one part.' };
  return { lines: out };
}

function spOpen(sku){
  const x = sku ? spBySku(sku) : null, isNew = !x, canEdit = canEditHere(), dis = canEdit ? '' : 'disabled';
  const v = x || { description: '', part_number: '', brand: '', supplier: '', unit: 'pcs', location: '', min_level: 0, lead_time_weeks: '', used_on: [], common_use: false, active: true, notes: '' };
  const R = spRules(), facts = isNew ? '' : `<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:10px">${spStatusBadge(x.status)}
      <span class="small">Stock <b>${num(x.stock)} ${esc(x.unit)}</b>${x.weeks_left != null ? ' · ' + esc(x.weeks_left) + ' weeks left' : ''} · reorder at <b>${num(x.reorder_level)}</b> · order <b>${+x.order_qty ? num(x.order_qty) : '--'}</b></span></div>
    <div class="st-why" style="margin-bottom:12px"><b>How these numbers were worked out</b> ${spInfo(R.reorder)}<div style="white-space:pre-line;margin-top:4px">${esc(spWhy(x))}</div></div>`;
  const usedNames = (v.used_on || []).map(c => { const a = (EQ.list || []).find(e => e.code === c); return a ? a.name + ' (' + c + ')' : c; });
  openModal({
    title: isNew ? 'Add a part' : v.sku + ' - ' + v.description, size:'wide',
    sub: isNew ? 'The SKU is given automatically from the type.' : (SP_TYPES[v.sku.slice(0, 2)] + ' - stock ' + num(v.stock) + ' ' + v.unit),
    body: facts + `<form novalidate>
      <div class="grid g2">
        ${isNew ? `<div class="field"><label for="spPrefix">Type</label><select class="inp" id="spPrefix">${Object.entries(SP_TYPES).map(([k, t]) => `<option value="${k}">${k} - ${t}</option>`).join('')}</select></div>` : ''}
        <div class="field"><label for="spDesc">Part</label><input class="inp" id="spDesc" maxlength="160" value="${esc(v.description)}" ${dis}></div>
        <div class="field"><label for="spPn">Part number</label><input class="inp" id="spPn" maxlength="80" value="${esc(v.part_number || '')}" ${dis}></div>
        <div class="field"><label for="spBrand">Brand</label><input class="inp" id="spBrand" maxlength="80" value="${esc(v.brand || '')}" ${dis}></div>
        <div class="field"><label for="spSup">Supplier</label><input class="inp" id="spSup" maxlength="80" value="${esc(v.supplier || '')}" ${dis}></div>
        <div class="field"><label for="spUnit">Unit</label><select class="inp" id="spUnit" ${dis}>${SP_UNITS.map(u => `<option ${u === v.unit ? 'selected' : ''}>${u}</option>`).join('')}</select></div>
        <div class="field"><label for="spLoc">Location</label>${spLocSelect('spLoc', v.location, dis)}</div>
        <div class="field"><label for="spReo">Minimum (reorder level floor) ${spInfo(R.min)}</label><input class="inp" id="spReo" type="number" min="0" step="1" value="${num(v.min_level)}" ${dis}></div>
        <div class="field"><label for="spLead">Lead time, weeks ${spInfo(R.lead)}</label><input class="inp" id="spLead" type="number" min="1" max="52" step="1" placeholder="default" value="${esc(v.lead_time_weeks == null ? '' : v.lead_time_weeks)}" ${dis}></div>
      </div>
      <div class="field"><label>Used on</label>
        <label class="row small" style="gap:6px;margin-bottom:6px"><input type="checkbox" id="spCommon" ${v.common_use ? 'checked' : ''} ${dis}> Common use (fits anything)</label>
        <div id="spUsedList" class="row" style="gap:6px;flex-wrap:wrap">${usedNames.map(n => `<span class="chip" data-used="${esc(spAssetFrom(n))}">${esc(n)} ${canEdit ? '<b style="cursor:pointer" data-rm>&times;</b>' : ''}</span>`).join('')}</div>
        ${canEdit ? `<div class="row" style="gap:6px;margin-top:6px"><input class="inp" id="spUsedAdd" list="spAssets" placeholder="Add a machine or equipment" style="max-width:360px"><button type="button" class="btn btn-ghost btn-sm" id="spUsedBtn">Add</button></div><datalist id="spAssets">${spAssetOptions()}</datalist>` : ''}
        ${v.used_for_old ? `<div class="hint">${I.info}<span>The old workbook said: "${esc(v.used_for_old)}"</span></div>` : ''}
      </div>
      ${isNew ? '' : `<label class="row small" style="gap:6px"><input type="checkbox" id="spActive" ${v.active ? 'checked' : ''} ${dis}> In use (untick to switch the part off)</label>`}
      <div class="field"><label for="spNotes">Notes</label><textarea class="inp" id="spNotes" rows="2" maxlength="500" ${dis}>${esc(v.notes || '')}</textarea></div>
      ${isNew ? '' : `<div class="small muted">Last received ${esc(v.last_in || 'never')}, last issued ${esc(v.last_out || 'never')}, last counted ${esc(v.last_count_at ? v.last_count_at.slice(0, 10) : 'never')}.</div>`}
      <div class="err-msg hide" data-err="spDesc" style="margin-top:8px"></div></form>`,
    footer: (!isNew && spCanAsk() ? `<button class="btn btn-ghost" data-req style="margin-right:auto">${I.box} Request more</button>` : '')
      + (canEdit ? `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} ${isNew ? 'Add part' : 'Save'}</button>` : `<button class="btn btn-ghost" data-close>Close</button>`),
    onMount: (w, close) => {
      const rq = $('[data-req]', w); if (rq) rq.onclick = () => { close(); spRequestMore(v.sku); };
      const list = $('#spUsedList', w);
      list.addEventListener('click', e => { if (e.target.matches('[data-rm]')) e.target.closest('[data-used]').remove(); });
      const addBtn = $('#spUsedBtn', w);
      if (addBtn) addBtn.onclick = () => { const inp = $('#spUsedAdd', w), code = spAssetFrom(inp.value); const a = (EQ.list || []).find(e => e.code === code);
        if (!a) { setErr('spDesc', 'Pick the equipment from the list.', w); return; }
        if (!$(`[data-used="${code}"]`, w)) list.insertAdjacentHTML('beforeend', `<span class="chip" data-used="${esc(code)}">${esc(a.name + ' (' + code + ')')} <b style="cursor:pointer" data-rm>&times;</b></span>`);
        inp.value = ''; };
      const sv = $('[data-save]', w); if (!sv) return;
      sv.onclick = async () => {
        clearErrors(w);
        const spare = { sku: isNew ? '' : v.sku, prefix: isNew ? $('#spPrefix', w).value : '', description: $('#spDesc', w).value.trim(), part_number: $('#spPn', w).value.trim(),
          brand: $('#spBrand', w).value.trim(), supplier: $('#spSup', w).value.trim(), unit: $('#spUnit', w).value, location: $('#spLoc', w).value.trim(),
          min_level: $('#spReo', w).value.trim() || '0', lead_time_weeks: $('#spLead', w).value.trim(), common_use: $('#spCommon', w).checked, used_on: $$('[data-used]', w).map(e => e.dataset.used),
          active: isNew ? true : $('#spActive', w).checked, notes: $('#spNotes', w).value.trim() };
        if (spare.description.length < 2 || letters(spare.description) < 2) return setErr('spDesc', 'Describe the part in words, not only a number.', w);
        if (spare.part_number && !/[A-Za-z0-9]/.test(spare.part_number)) return setErr('spDesc', 'The part number needs letters or digits (leave it empty if there is none).', w);
        if (spare.brand && letters(spare.brand) < 1) return setErr('spDesc', 'The brand needs letters, not only a number (leave it empty if not known).', w);
        if (spare.supplier && letters(spare.supplier) < 2) return setErr('spDesc', 'The supplier needs a name, not only a number (leave it empty if not known).', w);
        if (!spare.location) return setErr('spDesc', 'Choose the location.', w);
        if (!/^\d+(\.\d{1,2})?$/.test(spare.min_level) || +spare.min_level > 10000) return setErr('spDesc', 'The minimum must be a number from 0 to 10 000.', w);
        if (spare.lead_time_weeks && !(/^\d+$/.test(spare.lead_time_weeks) && +spare.lead_time_weeks >= 1 && +spare.lead_time_weeks <= 52)) return setErr('spDesc', 'The lead time is 1 to 52 weeks (empty = the default).', w);
        if (!isNew && v.unit && spare.unit !== v.unit) {
          if (!(await confirmDialog('Change the unit', `Change the unit of <b>${esc(v.sku)}</b> from <b>${esc(v.unit)}</b> to <b>${esc(spare.unit)}</b>? The stock and the past moves keep their numbers (${num(v.stock || 0)} ${esc(v.unit)} becomes ${num(v.stock || 0)} ${esc(spare.unit)}).`, 'Change the unit'))) return;
          spare.confirm_unit = true;
        }
        sv.disabled = true;
        try { const r = await api('/webhook/engineering/api/spares/save', { method:'POST', body:{ spare } }); close(); toast(isNew ? 'Added ' + r.sku : 'Saved', spare.description, 'ok'); await spLoad(true); }
        catch (err) { setErr('spDesc', err.message, w); sv.disabled = false; }
      };
    },
  });
}

/* ---- Request more (16 Dec 2026): opens Overtime & Requests with the part and its order quantity filled in (Engineering's requesters) */
function spCanAsk(){ return !!(window.oklRequests && oklRequests.mayRaise && oklRequests.mayRaise('Engineering', { redraw: () => {} }) === true); }
function spRequestMore(sku){
  const x = spBySku(sku); if (!x || !window.oklRequests) return;
  oklRequests.handOff('Engineering', [oklRequests.engItem(x, 'Store: ' + num(x.stock) + ' ' + x.unit + ' left' + (x.weeks_left != null ? ', about ' + x.weeks_left + ' weeks' : '') + ' (' + x.status + ')')]);
}

/* ---- Receive / issue forms */
// one delivery: the invoice, supplier and date once, then one line per part
// a part that is not in the catalogue, typed on a receipt (043): its name, type and unit; the server adds it with the next
// number of its type and receives it in the same step. The same name next time is the part already there.
const nlNew = () => ({ name: '', prefix: '', unit: 'pcs', qty: '', confirm: false });
const nameKey = t => String(t || "").toLowerCase().replace(/[^a-z0-9]/g, "");     // the same name, whatever the case, spacing or punctuation
function nameWords(t){ return Array.from(new Set(String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean)
  .map(w => w.length > 3 && /[a-z]s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : w))); }
function namesAlike(a, b){
  const wa = nameWords(a), wb = nameWords(b), ka = String(a || '').toLowerCase().replace(/[^a-z0-9]/g, ''), kb = String(b || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!wa.length || !wb.length) return false;
  if (ka === kb) return true;
  // the words with digits (sizes, part numbers) must be the same: "Bearing 6205" and "Bearing 6206" are two parts
  const nums = l => l.filter(x => /[0-9]/.test(x)).sort().join(' ');
  if (nums(wa) !== nums(wb)) return false;
  if ((wa.every(x => wb.includes(x)) && wb.every(x => wa.includes(x)))) return true;
  if (Math.min(ka.length, kb.length) >= 6 && (ka.includes(kb) || kb.includes(ka))) return true;
  return Math.min(wa.length, wb.length) >= 2 && wa.filter(x => wb.includes(x)).length / Math.max(wa.length, wb.length) >= 0.75;
}
const spAlike = nm => (SP.list || []).filter(x => x.active && nameKey(x.description) !== nameKey(nm) && namesAlike(x.description, nm)).slice(0, 3);
function spNextSku(prefix){ if (!prefix) return ''; const n = Math.max(0, ...(SP.list || []).filter(x => x.sku.slice(0, 2) === prefix).map(x => +x.sku.slice(3) || 0)); return prefix + ' ' + String(n + 1).padStart(3, '0'); }
function eqNextOther(){ const n = Math.max(0, ...(EQ.list || []).map(a => (/^OTH-(\d+)$/.exec(a.code) || [0, 0])[1] * 1)); return 'OTH-' + String(n + 1).padStart(3, '0'); }
// 15 Nov 2026 (user): enter what arrived; under each line the open requests that look like it are suggested (shared.js oklReqSuggest)
function spSugInfo(l){
  if ('prefix' in l) return { key: '', name: l.name, qty: l.qty, unit: l.unit };
  const it = spBySku(l.sku);
  return it ? { key: it.sku, name: [it.description, it.part_number, it.brand].filter(Boolean).join(' '), qty: l.qty, unit: it.unit } : { key: '', name: l.text, qty: l.qty, unit: '' };
}
function nlRows(N, sug){
  return N.map((l, i) => `<div class="pl-row nl-row">
    <div class="pl-part"><input class="inp" data-nl-name="${i}" maxlength="160" value="${esc(l.name)}" placeholder="Name of the new part, e.g. Bearing 6205 2RS" aria-label="New part ${i + 1}">
      <div class="row" style="gap:6px;margin-top:6px;flex-wrap:nowrap"><select class="inp" data-nl-prefix="${i}" aria-label="Type ${i + 1}"><option value="">Type...</option>${Object.entries(SP_TYPES).map(([k, v]) => `<option value="${k}" ${l.prefix === k ? 'selected' : ''}>${k} ${v}</option>`).join('')}</select>
        <select class="inp" data-nl-unit="${i}" style="width:auto" aria-label="Unit ${i + 1}">${SP_UNITS.map(u => `<option ${l.unit === u ? 'selected' : ''}>${u}</option>`).join('')}</select></div>
      <div class="tiny muted" data-nl-info="${i}">${nlInfo(l)}</div>
      <label class="row small ${l.name && spAlike(l.name.trim()).length ? '' : 'hide'}" data-nl-newwrap="${i}" style="gap:6px;margin-top:4px"><input type="checkbox" data-nl-new="${i}" ${l.confirm ? 'checked' : ''}> It is a new part (not one of those)</label>${sug ? sug.slot(l, spSugInfo) : ''}</div>
    <input class="inp pl-qty" type="number" min="0" step="any" data-nl-qty="${i}" value="${esc(l.qty)}" placeholder="Qty" aria-label="Quantity ${i + 1}">
    <button type="button" class="btn btn-ghost btn-sm" data-nl-rm="${i}" aria-label="Remove new part ${i + 1}">${I.x}</button></div>`).join('');
}
// what happens to a typed name: the same part (reused), like a part already there (confirm), or new with its code
function nlInfo(l){
  const nm = String(l.name || '').trim().replace(/\s+/g, ' '); if (!nm) return 'New: added to the catalogue with the next number of its type.';
  const same = (SP.list || []).find(x => x.active && nameKey(x.description) === nameKey(nm));
  if (same) return 'Already in the catalogue as <b>' + esc(same.sku) + '</b>: it is received on that part (next time pick ' + esc(same.sku) + ' from the list).';
  const alike = spAlike(nm);
  if (alike.length) return '<span style="color:var(--warn-ink, #92400e)">Looks like ' + alike.map(x => '<b>' + esc(x.sku) + '</b> ' + esc(x.description)).join(', ') + '. If it is one of those, remove this line and pick it in the list above.</span>';
  return 'New part: it gets the code <b>' + esc(spNextSku(l.prefix) || '(choose the type)') + '</b>. Next time pick it by that code.';
}
// 070 (user, 15 Nov 2026): enter what arrived (no invoice, supplier or price); each line suggests the open Engineering
// requests it could be for, and the one confirmed is linked (Procurement sees it as received).
async function spReceive(sku){
  let reqs = [];
  try { reqs = (await api('/webhook/engineering/api/spares/requests')).requests || []; } catch (e) { reqs = []; }
  const me = S.me.name, L = [plNew(sku)], N = [];
  const sug = window.oklReqSuggest({ requests: reqs, what: 'part', lines: () => L.concat(N) });
  const opt = { id: 'rcLines', sug };
  // 099: entered late (reason), already in a count, a second delivery
  let win = null;
  const late = window.oklLateReceipt({ date: () => (win && $('#rcDate', win) ? $('#rcDate', win).value : ''), manager: 'the Engineering Manager',
    lines: () => L.map(l => ({ l, it: spBySku(l.sku) })).filter(x => x.it).map(({ l, it }) => ({ code: it.sku, label: it.sku + ' ' + it.description,
      counted_at: it.last_count_at, stock: it.stock, unit: it.unit, qty: l.qty })) });
  openModal({
    title:'Receive parts', size:'wide', sub:'What arrived in the store: one line per part.',
    body: `<form novalidate><div class="grid g2">
      <div class="field"><label for="rcDate">Received on</label><input class="inp" id="rcDate" type="date" value="${todayIso()}" max="${todayIso()}"></div>
      <div class="field"><label for="rcBy">Received by</label><select class="inp" id="rcBy"><option value="">${esc(me)} (me)</option>${(SP.people || []).map(p => `<option value="${esc(p.enroll_id)}">${esc(p.name)}</option>`).join('')}</select></div>
    </div>
    <div class="field"><span class="lbl">Parts received ${spInfo(spRules().receipt)}</span>
      ${sug.count ? `<div class="tiny muted" style="margin-bottom:6px">Under each part, the requests it could be for are shown. Confirm the right one.</div>` : ''}
      ${plHtml(L, opt)}
      <div data-nl-rows>${nlRows(N, sug)}</div>
      <button type="button" class="btn btn-ghost btn-sm" data-nl-add style="margin-top:6px">${I.plus} A part not in the catalogue</button>
      ${late.html}</div>
    <div class="field"><label for="rcNote">Note (optional)</label><input class="inp" id="rcNote" maxlength="300"></div>
    <div class="err-msg hide" data-err="rcDate"></div></form>`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Receive</button>`,
    onMount: (w, close) => {
      win = w;
      plBind(w, L, opt);
      sug.bind($('form', w));
      late.bind($('form', w));
      const fail = msg => { setErr('rcDate', msg, w); late.failed(msg); };
      const nbox = $('[data-nl-rows]', w);
      const wireN = () => {
        $$('[data-nl-name]', w).forEach(el => { el.oninput = () => { const l = N[+el.dataset.nlName]; l.name = el.value; $(`[data-nl-info="${el.dataset.nlName}"]`, w).innerHTML = nlInfo(l);
          const wr = $(`[data-nl-newwrap="${el.dataset.nlName}"]`, w); if (wr) wr.classList.toggle('hide', !spAlike(el.value.trim()).length); sug.refresh(nbox, l); }; });
        $$('[data-nl-new]', w).forEach(el => { el.onchange = () => { N[+el.dataset.nlNew].confirm = el.checked; }; });
        $$('[data-nl-prefix]', w).forEach(el => { el.onchange = () => { const l = N[+el.dataset.nlPrefix]; l.prefix = el.value; $(`[data-nl-info="${el.dataset.nlPrefix}"]`, w).innerHTML = nlInfo(l); }; });
        $$('[data-nl-unit]', w).forEach(el => { el.onchange = () => { const l = N[+el.dataset.nlUnit]; l.unit = el.value; sug.refresh(nbox, l); }; });
        $$('[data-nl-qty]', w).forEach(el => { el.oninput = () => { const l = N[+el.dataset.nlQty]; l.qty = el.value; sug.refresh(nbox, l); }; });
        $$('[data-nl-rm]', w).forEach(el => { el.onclick = () => { N.splice(+el.dataset.nlRm, 1); nbox.innerHTML = nlRows(N, sug); wireN(); sug.refreshAll(); }; });
      };
      $('[data-nl-add]', w).onclick = () => { N.push(nlNew()); nbox.innerHTML = nlRows(N, sug); wireN(); const ins = $$('[data-nl-name]', w); ins[ins.length - 1].focus(); };
      const sv = $('[data-save]', w);
      sv.onclick = async () => {
        clearErrors(w);
        const chk = plCheck(L, Object.assign({}, opt, { optional: true }));
        if (chk.error) return fail(chk.error);
        const newLines = [];
        for (let i = 0; i < N.length; i++) {
          const l = N[i], n = 'New part ' + (i + 1) + ': ', nm = l.name.trim().replace(/\s+/g, ' ');
          if (!nm && !String(l.qty).trim()) continue;
          if (nm.length < 2 || letters(nm) < 2) return fail(n + 'type its name in words.');
          const same = (SP.list || []).find(x => x.active && nameKey(x.description) === nameKey(nm));
          if (!same && !l.prefix) return fail(n + 'choose its type (MP, EP, PP...).');
          if (!same && !l.confirm && spAlike(nm).length) return fail(n + '"' + nm + '" looks like ' + spAlike(nm).map(x => x.sku + ' ' + x.description).join(', ') + '. Pick that part, or tick "It is a new part".');
          const unit = same ? same.unit : l.unit, whole = !['m', 'L', 'kg'].includes(unit);
          if (!(+l.qty > 0) || (whole && +l.qty !== Math.floor(+l.qty))) return fail(n + 'enter a quantity above 0' + (whole ? ', in whole ' + unit + '.' : '.'));
          if (chk.lines.some(c => same && c.sku === same.sku) || newLines.some(c => nameKey(c.new.description) === nameKey(nm))) return fail(n + 'this part is listed twice.');
          newLines.push(Object.assign({ new: { description: nm, prefix: l.prefix, unit: l.unit, confirm: !!l.confirm }, qty: String(l.qty).trim() }, sug.link(l)));
        }
        const lv = late.values();
        if (lv.error) return fail(lv.error);
        const receipt = Object.assign({ date: $('#rcDate', w).value, received_by: $('#rcBy', w).value, note: $('#rcNote', w).value.trim(),
          lines: chk.lines.map(l => Object.assign({ sku: l.sku, qty: l.qty }, l.request_item_id ? { request_item_id: l.request_item_id, close_line: l.close_line } : {},
                                                  lv.in_count[l.sku] !== undefined ? { in_count: lv.in_count[l.sku] } : {})).concat(newLines) },
          lv.late_reason ? { late_reason: lv.late_reason } : {}, lv.repeat_ok ? { repeat_ok: true } : {});
        if (!receipt.lines.length) return fail('Add at least one part.');
        sv.disabled = true;
        try { const r = await api('/webhook/engineering/api/spares/receipt', { method:'POST', body:{ receipt } }); close();
              const linked = receipt.lines.filter(l => l.request_item_id).length;
              toast('Received ' + receipt.lines.length + ' part' + (receipt.lines.length === 1 ? '' : 's'), (r.moves || [r.move]).map(m => m && m.entry).filter(Boolean).join(', ')
                + (linked ? ' · ' + linked + ' on a request' : '')
                + ((r.added || []).length ? ' · new code' + (r.added.length === 1 ? '' : 's') + ' given: ' + r.added.map(a => a.sku + ' = ' + a.description).join(', ') + '. Pick ' + (r.added.length === 1 ? 'it' : 'them') + ' by that code next time.' : '')
                + (((r.moves || [r.move]).filter(m => m && m.in_count)).length ? ' · already in a count, stock unchanged: ' + (r.moves || [r.move]).filter(m => m && m.in_count).map(m => m.sku).join(', ') : ''), 'ok', 12000); await spRefresh(); }
        catch (err) { fail(err.message); toast('Not received', err.message, 'err', 10000); sv.disabled = false; }
      };
    },
  });
}
// parts leaving the store: the equipment and who collected them once, then one line per part
function spIssue(sku){
  const L = [plNew(sku)], opt = { id: 'isLines', stock: true };
  openModal({
    title:'Issue parts', size:'wide', sub:'Parts leaving the store for one piece of equipment: one line per part.',
    body: `<form novalidate><div class="grid g2">
      <div class="field" style="grid-column:1/-1"><label for="isAsset">For which equipment</label><input class="inp" id="isAsset" list="isAssets" placeholder="Type a machine, AHU, utility..."><datalist id="isAssets">${spAssetOptions()}</datalist>
        <label class="row small" style="gap:6px;margin-top:6px"><input type="checkbox" id="isOther"> Other: not in the list (an office AC, a fan...)</label>
        <div id="isOtherRow" class="hide" style="margin-top:6px"><input class="inp" id="isOtherName" maxlength="80" placeholder="Name it, e.g. Office AC, QA room">
          <div class="tiny muted" style="margin-top:4px" id="isOtherInfo">Kept as equipment of type "Other" with its own code: next time it is in the list.</div>
          <label class="row small hide" id="isOtherNewWrap" style="gap:6px;margin-top:4px"><input type="checkbox" id="isOtherNew"> It is new equipment (not one of those)</label></div></div>
      <div class="field"><label for="isWho">Collected by</label><select class="inp" id="isWho"><option value="">Choose...</option>${(SP.people || []).map(p => `<option value="${esc(p.enroll_id)}">${esc(p.name)}</option>`).join('')}</select></div>
      <div class="field"><label for="isDate">Date</label><input class="inp" id="isDate" type="date" value="${todayIso()}" max="${todayIso()}"></div>
    </div>
    <div class="field"><span class="lbl">Parts issued</span>${plHtml(L, opt)}</div>
    <div class="field"><label for="isNote">Note (optional)</label><input class="inp" id="isNote" maxlength="300"></div>
    <div class="err-msg hide" data-err="isAsset"></div></form>`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Issue</button>`,
    onMount: (w, close) => {
      plBind(w, L, opt);
      const other = $('#isOther', w);
      other.onchange = () => { $('#isOtherRow', w).classList.toggle('hide', !other.checked); $('#isAsset', w).disabled = other.checked; if (other.checked) $('#isOtherName', w).focus(); };
      // what the typed name becomes: the equipment already there (reused), like one there (confirm), or new with its code
      const eqAlike = nm => (EQ.list || []).filter(a => a.status === 'Active' && nameKey(a.name) !== nameKey(nm) && namesAlike(a.name, nm)).slice(0, 3);
      $('#isOtherName', w).oninput = e => {
        const nm = e.target.value.trim().replace(/\s+/g, ' '), same = (EQ.list || []).find(a => a.status === 'Active' && nameKey(a.name) === nameKey(nm)), al = nm ? eqAlike(nm) : [];
        $('#isOtherInfo', w).innerHTML = !nm ? 'Kept as equipment of type "Other" with its own code: next time it is in the list.'
          : same ? 'Already in the list as <b>' + esc(same.code) + '</b>: that one is used.'
          : al.length ? 'Looks like ' + al.map(a => '<b>' + esc(a.code) + '</b> ' + esc(a.name)).join(', ') + '. If it is one of those, untick "Other" and pick it.'
          : 'New: it gets the code <b>' + esc(eqNextOther()) + '</b>. Next time pick it from the list.';
        $('#isOtherNewWrap', w).classList.toggle('hide', !!same || !al.length);
      };
      const sv = $('[data-save]', w);
      sv.onclick = async () => {
        clearErrors(w);
        const chk = plCheck(L, opt);
        if (chk.error) return setErr('isAsset', chk.error, w);
        const issue = { collected_by: $('#isWho', w).value, date: $('#isDate', w).value, note: $('#isNote', w).value.trim(),
          lines: chk.lines.map(l => ({ sku: l.sku, qty: l.qty })) };
        if (other.checked) {
          const nm = $('#isOtherName', w).value.trim().replace(/\s+/g, ' ');
          if (nm.length < 2 || letters(nm) < 2) return setErr('isAsset', 'Name the equipment, e.g. "Office AC, QA room".', w);
          const same = (EQ.list || []).find(a => a.status === 'Active' && nameKey(a.name) === nameKey(nm));
          if (same) issue.asset = same.code;
          else {
            const al = (EQ.list || []).filter(a => a.status === 'Active' && namesAlike(a.name, nm));
            if (al.length && !$('#isOtherNew', w).checked) return setErr('isAsset', '"' + nm + '" looks like ' + al.slice(0, 3).map(a => a.name + ' (' + a.code + ')').join(', ') + '. Pick that one, or tick "It is new equipment".', w);
            issue.asset_other = nm; issue.asset_other_confirm = al.length > 0;
          }
        } else {
          issue.asset = spAssetFrom($('#isAsset', w).value);
          if (!(EQ.list || []).some(a => a.code === issue.asset)) return setErr('isAsset', 'Pick the equipment from the list, or tick "Other" and name it.', w);
        }
        if (!issue.collected_by) return setErr('isAsset', 'Choose who collected the parts.', w);
        sv.disabled = true;
        try { const r = await api('/webhook/engineering/api/spares/issue', { method:'POST', body:{ issue } }); close();
              toast('Issued ' + issue.lines.length + ' part' + (issue.lines.length === 1 ? '' : 's'), (r.moves || [r.move]).map(m => m && m.entry).filter(Boolean).join(', ')
                + (r.asset_created ? ' · new code ' + r.asset_created + ' given to "' + issue.asset_other + '". Next time pick ' + r.asset_created + ' from the list.' : ''), 'ok', r.asset_created ? 12000 : 5000);
              if (r.asset_created) eqLoad(true);
              await spRefresh(); }
        catch (err) { setErr('isAsset', err.message, w); sv.disabled = false; }
      };
    },
  });
}
function spReverse(id, kind){
  const m = (SP.moves[kind] || []).find(x => x.id === id); if (!m) return;
  openModal({
    title:'Reverse ' + m.entry, size:'narrow', sub: m.sku + ' x ' + num(m.qty) + ' ' + (m.unit || '') + ' on ' + m.date,
    body:`<div class="small" style="margin-bottom:8px">A reversal adds an opposite entry; nothing is deleted. ${kind === 'receipt' ? 'The parts come off the stock.' : 'The parts go back into stock.'}</div>
      <div class="field"><label for="rvWhy">Why?</label><input class="inp" id="rvWhy" maxlength="300" placeholder="e.g. entered on the wrong machine"></div><div class="err-msg hide" data-err="rvWhy"></div>`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-danger" data-save>Reverse</button>`,
    onMount: (w, close) => { const sv = $('[data-save]', w); sv.onclick = async () => {
      clearErrors(w); const reason = $('#rvWhy', w).value.trim(); if (reason.length < 5) return setErr('rvWhy', 'Say why.', w);
      sv.disabled = true;
      try { await api('/webhook/engineering/api/spares/reverse', { method:'POST', body:{ id, reason } }); close(); toast('Reversed', m.entry, 'ok'); await spRefresh(); }
      catch (err) { setErr('rvWhy', err.message, w); sv.disabled = false; } }; },
  });
}

/* ---- Inbound / Outbound */
function spMovesView(kind){
  const cur = kind === 'receipt' ? '/spares/inbound' : '/spares/outbound';
  if (!SP.list) { spLoad(); return spWait(cur); }
  if (!SP.moves[kind]) { spLoadMoves(kind); }
  const rows = SP.moves[kind], canEdit = canEditHere();
  const head = spHead(kind === 'receipt' ? 'Deliveries into the store, for which request, and who received them.' : 'Parts leaving the store, with the equipment and who collected them.', dlButton(`spDownload('${kind}')`) + spActions()) + spTabs(cur)
    + `<div class="row" style="gap:8px;margin-bottom:12px;flex-wrap:wrap"><label class="small">From <input class="inp" type="date" id="mvFrom" value="${esc(SP.from)}" style="width:auto"></label>
       <label class="small">to <input class="inp" type="date" id="mvTo" value="${esc(SP.to)}" style="width:auto"></label><span class="small muted">Default: the last 90 days.</span></div>`;
  const bind = () => { ['#mvFrom', '#mvTo'].forEach((id, i) => { const el = $(id); if (el) el.onchange = e => { SP[i ? 'to' : 'from'] = e.target.value; SP.moves = { receipt: null, issue: null }; render(); }; }); };
  if (SP.movesErr) return { title:'Spares', crumb:'Store', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(SP.movesErr), `<button class="btn btn-primary" onclick="spLoadMoves('${kind}', true)">Try again</button>`)}</div></div>`, bind };
  if (!rows) return { title:'Spares', crumb:'Store', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>`, bind };
  const stat = m => m.reversal ? '<span class="badge b-slate">Reversal</span>' : m.reversed_by ? '<span class="badge b-slate">Reversed</span>'
    : m.status === 'waiting' ? '<span class="badge b-warn">Waiting hand-over</span>' : m.status === 'cancelled' ? '<span class="badge b-slate">Cancelled</span>'
    : m.source === 'import' ? '<span class="badge">Old workbook</span>' : '<span class="badge b-ok">' + (kind === 'receipt' ? 'Received' : 'Issued') + '</span>';
  const canRev = m => canEdit && !m.reversal && !m.reversed_by && m.source !== 'import' && m.status === 'issued';
  const table = kind === 'receipt'
    ? `<thead><tr><th>Entry</th><th>Date</th><th>Part</th><th style="text-align:right">Qty</th><th>Request</th><th>Received by</th><th>Status</th><th></th></tr></thead>
       <tbody>${rows.map(m => `<tr><td class="mono small">${esc(m.entry)}</td><td class="small">${esc(m.date)}</td>
         <td><div class="strong">${esc(m.sku || '(no SKU)')}</div><div class="tiny muted">${esc(m.description || m.note || '')}</div></td>
         <td style="text-align:right">${m.reversal ? '-' : ''}${num(m.qty)} ${esc(m.unit || '')}</td>
         <td class="small">${esc(m.request_ref || '--')}${m.request_po ? `<div class="tiny muted">PO ${esc(m.request_po)}</div>` : ''}</td><td class="small">${esc(m.received_by_name || '')}</td>
         <td>${stat(m)}${m.in_count ? ' <span class="badge b-slate" title="Received before the part was counted: that count already has it, so the stock did not change.">In a count</span>' : ''}${m.reason ? `<div class="tiny muted">${esc(m.reason)}</div>` : ''}</td>
         <td style="text-align:right">${canRev(m) ? `<button class="btn btn-ghost btn-sm" onclick="spReverse(${m.id}, 'receipt')">Reverse</button>` : ''}</td></tr>`).join('')
         || `<tr><td colspan="8" class="muted" style="padding:16px">No receipts in this period.</td></tr>`}</tbody>`
    : `<thead><tr><th>Entry</th><th>Date</th><th>Part</th><th style="text-align:right">Qty</th><th>Equipment</th><th>Collected by</th><th>Job</th><th>Status</th><th></th></tr></thead>
       <tbody>${rows.map(m => `<tr><td class="mono small">${esc(m.entry)}</td><td class="small">${esc(m.date)}</td>
         <td><div class="strong">${esc(m.sku || '(no SKU)')}</div><div class="tiny muted">${esc(m.description || m.note || '')}</div></td>
         <td style="text-align:right">${m.reversal ? '-' : ''}${num(m.qty)} ${esc(m.unit || '')}</td>
         <td class="small">${esc(m.asset_name || '')}${!m.asset && m.purpose_text ? `<div class="tiny muted">old: ${esc(m.purpose_text)}</div>` : ''}</td>
         <td class="small">${esc(m.collected_by_name || '')}</td><td class="mono small">${esc(m.job || '')}</td>
         <td>${stat(m)}${m.reason || m.decision_reason ? `<div class="tiny muted">${esc(m.reason || m.decision_reason)}</div>` : ''}</td>
         <td style="text-align:right">${canRev(m) ? `<button class="btn btn-ghost btn-sm" onclick="spReverse(${m.id}, 'issue')">Reverse</button>` : ''}</td></tr>`).join('')
         || `<tr><td colspan="9" class="muted" style="padding:16px">No issues in this period.</td></tr>`}</tbody>`;
  return { title:'Spares', crumb:'Store', keepScroll: true, html: head + `<div class="card"><div class="tbl-wrap"><table class="tbl">${table}</table></div>
    <div class="small muted" style="padding:12px 18px">${rows.length} entries.</div></div>`, bind };
}
route('/spares/inbound', () => spMovesView('receipt'));
route('/spares/outbound', () => spMovesView('issue'));

/* ---- Hand-overs: parts technicians recorded on jobs, waiting for the storekeeper */
function viewHandovers(){
  if (!SP.list) { spLoad(); return spWait('/spares/handovers'); }
  if (!SP.handovers) { spLoadHandovers(); return spWait('/spares/handovers'); }
  const rows = SP.handovers, canEdit = canEditHere();
  return { title:'Spares', crumb:'Store', keepScroll: true,
    html: spHead('Parts technicians recorded on their jobs. Stock moves only when the hand-over is confirmed.', dlButton("spDownload('handovers')") + spActions()) + spTabs('/spares/handovers') + `
    <div class="card"><div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Entry</th><th>Job</th><th>Part</th><th style="text-align:right">Qty</th><th>Taken by</th><th>Equipment</th><th>Waiting</th><th></th></tr></thead>
      <tbody>${rows.map(m => `<tr><td class="mono small">${esc(m.entry)}</td><td class="mono small">${esc(m.job || '')}</td>
        <td><div class="strong">${esc(m.sku)}</div><div class="tiny muted">${esc(m.description || '')}</div></td><td style="text-align:right">${num(m.qty)} ${esc(m.unit || '')}</td>
        <td class="small">${esc(m.collected_by_name || '')}</td><td class="small">${esc(m.asset_name || '')}</td>
        <td>${m.working_days >= 2 ? `<span class="badge b-warn">${m.working_days} working days</span>` : `<span class="small">${m.working_days ? m.working_days + ' working day' + (m.working_days === 1 ? '' : 's') : 'today'}</span>`}</td>
        <td style="text-align:right">${canEdit ? `<div class="row" style="gap:6px;justify-content:flex-end"><button class="btn btn-primary btn-sm" onclick="spHandover(${m.id}, 'confirm')">Confirm</button>
          <button class="btn btn-ghost btn-sm" onclick="spHandover(${m.id}, 'correct')">Correct</button><button class="btn btn-ghost btn-sm" onclick="spHandover(${m.id}, 'cancel')">Cancel</button></div>` : ''}</td>
      </tr>`).join('') || `<tr><td colspan="8" class="muted" style="padding:16px">Nothing waiting.</td></tr>`}</tbody>
    </table></div></div>` };
}
route('/spares/handovers', viewHandovers);
function spHandover(id, action){
  const m = (SP.handovers || []).find(x => x.id === id); if (!m) return;
  const send = async (body, w, close) => {
    try { await api('/webhook/engineering/api/spares/handover', { method:'POST', body: Object.assign({ id, action }, body) }); close && close();
      toast(action === 'confirm' ? 'Confirmed' : action === 'correct' ? 'Corrected' : 'Cancelled', m.entry, 'ok'); await spRefresh(); }
    catch (err) { if (w) setErr('hoWhy', err.message, w); else toast('Could not do that', err.message, 'err', 7000); }
  };
  if (action === 'confirm') { confirmDialog('Confirm the hand-over', `${esc(m.collected_by_name)} took <b>${num(m.qty)} ${esc(m.unit)} of ${esc(m.sku)}</b> (${esc(m.description)}) for ${esc(m.asset_name)}. The stock goes down now.`, 'Confirm').then(ok => ok && send({})); return; }
  openModal({
    title: (action === 'correct' ? 'Correct ' : 'Cancel ') + m.entry, size:'narrow', sub: m.sku + ' x ' + num(m.qty) + ' ' + m.unit + ' recorded on ' + (m.job || 'a job'),
    body: `${action === 'correct' ? `<div class="field"><label for="hoSku">Part actually taken</label><input class="inp" id="hoSku" list="hoSkus" value="${esc(spLabel(spBySku(m.sku) || { sku: m.sku, description: m.description }))}"><datalist id="hoSkus">${spSkuOptions()}</datalist>
        <div class="tiny muted" id="hoDetail" style="margin-top:4px">${spDetail(spBySku(m.sku))}</div></div>
      <div class="field"><label for="hoQty">Quantity actually taken</label><input class="inp" id="hoQty" type="number" min="0" step="any" value="${num(m.qty)}"></div>` : '<div class="small" style="margin-bottom:8px">Nothing leaves the stock.</div>'}
      <div class="field"><label for="hoWhy">Why?</label><input class="inp" id="hoWhy" maxlength="300"></div><div class="err-msg hide" data-err="hoWhy"></div>`,
    footer:`<button class="btn btn-ghost" data-close>Back</button><button class="btn ${action === 'cancel' ? 'btn-danger' : 'btn-primary'}" data-save>${action === 'correct' ? 'Save the correction' : 'Cancel the hand-over'}</button>`,
    onMount: (w, close) => {
      const hs = $('#hoSku', w);
      if (hs) hs.oninput = hs.onchange = e => { const it = spBySku(spSkuFrom(hs.value)); if (e && e.type === 'change') spFullText(hs, it); $('#hoDetail', w).innerHTML = spDetail(it, hs.value); };
      $('[data-save]', w).onclick = () => {
      clearErrors(w); const reason = $('#hoWhy', w).value.trim(); if (reason.length < 5) return setErr('hoWhy', 'Say why.', w);
      const body = { reason }; if (action === 'correct') { body.sku = spSkuFrom($('#hoSku', w).value); body.qty = $('#hoQty', w).value; if (!spBySku(body.sku)) return setErr('hoWhy', 'Pick the part from the list.', w); }
      send(body, w, close); }; },
  });
}

/* ---- Weekly count: 15 parts a week, 3 a working day (033). Counting a part also checks it: the machines it is used on and its location. */
const spDayName = iso => iso ? new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday:'short', timeZone:'UTC' }) : '';
function viewCounts(){
  if (!SP.list) { spLoad(); return spWait('/spares/counts'); }
  if (!SP.counts) { spLoadCounts(); return spWait('/spares/counts'); }
  const c = SP.counts, items = c.items || [], canEdit = canEditHere(), canApprove = levelOf('engineering.approvals') === 'edit';
  const today = c.today || todayIso(), thisWeek = !SP.week;
  const done = items.filter(i => i.status !== 'planned').length;
  const dueNow = items.filter(i => i.status === 'planned' && i.due_on && i.due_on <= today).length;
  const std = c.standard || {};
  const shift = d => { const t = new Date(c.week_start + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + d); return t.toISOString().slice(0, 10); };
  const label = { planned:'<span class="badge b-warn">Not counted yet</span>', matches:'<span class="badge b-ok">Matches</span>', adjusted:'<span class="badge b-ok">Adjusted</span>',
    waiting_approval:'<span class="badge b-warn">Waiting approval</span>', approved:'<span class="badge b-ok">Approved</span>', rejected:'<span class="badge b-danger">Rejected</span>' };
  const day = i => {
    if (!i.due_on) return '<span class="small muted">--</span>';
    const late = i.status === 'planned' && thisWeek && i.due_on < today;
    return (i.due_on === today && thisWeek ? '<span class="strong">Today</span>' : `<span class="small">${esc(spDayName(i.due_on))}</span>`)
      + (late ? ' <span class="badge b-warn">late</span>' : '') + (i.carried ? '<div class="tiny muted">from last week</div>' : '');
  };
  const used = i => i.common_use ? 'Common use' : (i.used_on_names || []).length ? esc(i.used_on_names.map(a => a.name).join(', '))
    : (i.suggested || []).length || i.suggest_common ? `<span class="muted">suggested: ${esc(i.suggest_common ? 'Common use' : i.suggested.map(a => a.name).join(', '))}</span>` : '<span class="muted">not set</span>';
  return { title:'Spares', crumb:'Store', keepScroll: true,
    html: spHead('Each working day a few parts to count. For each one, also confirm the machines it is used on and its location. What you count becomes the stock.', dlButton("spDownload('counts')") + spActions()) + spTabs('/spares/counts') + `
    <div class="grid g3" style="margin-bottom:14px">
      <div class="stat"><div class="lbl">${thisWeek ? 'To count today' : 'Week'}</div><div class="val">${thisWeek ? dueNow : esc(c.week)}</div><div class="meta">${thisWeek ? 'today\'s parts and any left from earlier days' : 'from ' + esc(c.week_start)}</div></div>
      <div class="stat"><div class="lbl">This week</div><div class="val">${done} of ${items.length}</div><div class="meta">counted. Count ahead if you have time.</div></div>
      <div class="stat"><div class="lbl">Parts up to standard ${spInfo('A part is up to standard when the machines it is used on and its store location are both recorded.\nConfirm both when you count it.')}</div><div class="val">${num(std.done) || 0} of ${num(std.parts) || 0}</div><div class="meta">machines and location known</div></div>
    </div>
    <div class="row between" style="margin-bottom:12px;flex-wrap:wrap;gap:8px">
      <div class="row" style="gap:8px"><button class="btn btn-ghost btn-sm" onclick="spWeek('${shift(-7)}')">${I.chevL} Previous week</button>
        <span class="strong">Week ${esc(c.week)} (from ${esc(c.week_start)})</span>
        ${thisWeek ? '' : `<button class="btn btn-ghost btn-sm" onclick="spWeek('')">This week</button>`}</div>
      <div class="small">A difference over ${num(c.threshold)} needs the Engineering Manager's approval.</div>
    </div>
    <div class="card"><div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Day</th><th>Part</th><th>Location</th><th>Used on</th><th style="text-align:right">Counted</th><th>Status</th><th></th></tr></thead>
      <tbody>${items.map(i => `<tr class="${i.status === 'planned' && thisWeek && i.due_on && i.due_on <= today ? 'row-today' : ''}">
        <td data-label="Day">${day(i)}</td>
        <td><div class="strong">${esc(i.sku)}</div><div class="tiny muted">${esc(i.description)}</div>${+i.waiting_handovers ? `<div class="tiny" style="color:var(--warn)">${num(i.waiting_handovers)} ${esc(i.unit)} waiting hand-over: confirm those first</div>` : ''}</td>
        <td data-label="Location" class="small">${esc(i.location || '') || '<span class="muted">not set</span>'}</td>
        <td data-label="Used on" class="small">${used(i)}</td>
        <td data-label="Counted" style="text-align:right">${i.counted_qty == null ? '--' : num(i.counted_qty) + ' ' + esc(i.unit)}${i.difference != null && +i.difference !== 0 ? `<div class="tiny muted">system ${num(i.system_qty)}, ${+i.difference > 0 ? '+' : ''}${num(i.difference)}</div>` : ''}
          ${i.reason ? `<div class="tiny muted">${esc(i.reason)}</div>` : ''}${i.decision_note ? `<div class="tiny muted">${esc(i.decided_by)}: ${esc(i.decision_note)}</div>` : ''}</td>
        <td>${label[i.status] || esc(i.status)}</td>
        <td style="text-align:right">${i.status === 'planned' && canEdit ? `<button class="btn ${i.due_on && i.due_on <= today ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="spCount(${i.id})">Count</button>` : ''}</td>
      </tr>`).join('') || `<tr><td colspan="7" class="muted" style="padding:16px">No count planned for this week.</td></tr>`}</tbody>
    </table></div></div>
    ${(c.waiting_approval || []).length ? `<div class="card" style="margin-top:14px"><div class="card-h"><h3>Counts waiting for approval</h3><div class="sub">The stock changes only when the Engineering Manager approves.</div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Part</th><th style="text-align:right">System</th><th style="text-align:right">Shelf</th><th>Reason</th><th>Counted by</th><th></th></tr></thead>
      <tbody>${c.waiting_approval.map(i => `<tr><td><div class="strong">${esc(i.sku)}</div><div class="tiny muted">${esc(i.description)}</div></td><td style="text-align:right">${num(i.system_qty)}</td>
        <td style="text-align:right" class="strong">${num(i.counted_qty)}</td><td class="small">${esc(i.reason || '')}</td><td class="small">${esc(i.counted_by || '')}</td>
        <td style="text-align:right">${canApprove ? `<div class="row" style="gap:6px;justify-content:flex-end"><button class="btn btn-primary btn-sm" onclick="spDecide(${i.id}, true)">Approve</button><button class="btn btn-ghost btn-sm" onclick="spDecide(${i.id}, false)">Reject</button></div>` : '<span class="small muted">waiting for the manager</span>'}</td></tr>`).join('')}</tbody></table></div></div>` : ''}` };
}
route('/spares/counts', viewCounts);
function spWeek(w){ SP.week = w; SP.counts = null; render(); }
// count and check one part: the number on the shelf, the location, the machines (filled in from what is known, or suggested from the old workbook)
function spCount(id){
  const i = ((SP.counts || {}).items || []).find(x => x.id === id); if (!i) return;
  const known = (i.used_on_names || []).length, start = known ? i.used_on_names : (i.suggested || []);
  const common = i.common_use || (!known && !!i.suggest_common);
  const chip = a => `<span class="chip" data-used="${esc(a.code)}">${esc(a.name)} <b style="cursor:pointer" data-rm aria-label="Remove">&times;</b></span>`;
  openModal({
    title: 'Count ' + i.sku, size:'narrow', sub: i.description + ((spBySku(i.sku) || {}).part_number ? ' · PN ' + spBySku(i.sku).part_number : '') + (i.location ? ' · ' + i.location : ''),
    body: `<form novalidate>
      <div class="field"><label for="cnQty">How many are on the shelf?</label>
        <div class="row" style="gap:8px"><input class="inp" id="cnQty" type="number" min="0" step="any" inputmode="decimal" style="max-width:140px"><span class="small muted">${esc(i.unit)}</span></div></div>
      ${+i.waiting_handovers ? `<div class="hint" style="margin-bottom:10px">${I.info}<span>${num(i.waiting_handovers)} ${esc(i.unit)} recorded on a job are waiting for you to confirm the hand-over. Confirm those first.</span></div>` : ''}
      <div class="field"><label for="cnWhy">If it differs from the system, why? <span class="muted">(only if asked)</span></label><input class="inp" id="cnWhy" maxlength="300"></div>
      <div class="field"><label for="cnLoc">Location</label>${spLocSelect('cnLoc', i.location)}</div>
      <div class="field"><label>Used on</label>
        <label class="row small" style="gap:6px;margin-bottom:6px"><input type="checkbox" id="cnCommon" ${common ? 'checked' : ''}> Common use (fits anything: bolts, cable ties ...)</label>
        <div id="cnUsed" class="row" style="gap:6px;flex-wrap:wrap${common ? ';display:none' : ''}">${common ? '' : start.map(chip).join('')}</div>
        <div class="row" id="cnAddRow" style="gap:6px;margin-top:6px${common ? ';display:none' : ''}"><input class="inp" id="cnAdd" list="cnAssets" placeholder="Add a machine or equipment"><button type="button" class="btn btn-ghost btn-sm" id="cnAddBtn">Add</button></div>
        <datalist id="cnAssets">${spAssetOptions()}</datalist>
        ${!known && !i.common_use && (start.length || i.suggest_common) ? `<div class="hint">${I.info}<span>Suggested from the old workbook${i.used_for_old ? ' ("' + esc(i.used_for_old) + '")' : ''}. Remove what is wrong, add what is missing.</span></div>`
          : !known && !i.common_use && i.used_for_old ? `<div class="hint">${I.info}<span>The old workbook said: "${esc(i.used_for_old)}"</span></div>` : ''}
      </div>
      <div class="err-msg hide" data-err="cnQty"></div></form>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Save</button>`,
    onMount: (w, close) => {
      const list = $('#cnUsed', w), cb = $('#cnCommon', w);
      list.addEventListener('click', e => { if (e.target.matches('[data-rm]')) e.target.closest('[data-used]').remove(); });
      cb.onchange = () => { list.style.display = $('#cnAddRow', w).style.display = cb.checked ? 'none' : ''; };
      $('#cnAddBtn', w).onclick = () => { const inp = $('#cnAdd', w), code = spAssetFrom(inp.value), a = (EQ.list || []).find(e => e.code === code);
        if (!a) return setErr('cnQty', 'Pick the machine or equipment from the list.', w);
        if (!$(`[data-used="${code}"]`, w)) list.insertAdjacentHTML('beforeend', chip(a));
        inp.value = ''; clearErrors(w); };
      const sv = $('[data-save]', w);
      sv.onclick = async () => {
        clearErrors(w);
        const body = { id, counted: $('#cnQty', w).value.trim(), reason: $('#cnWhy', w).value.trim(), location: $('#cnLoc', w).value.trim(),
          common_use: cb.checked, used_on: cb.checked ? [] : $$('[data-used]', w).map(e => e.dataset.used) };
        if (!/^\d+(\.\d{1,2})?$/.test(body.counted)) return setErr('cnQty', 'Enter the number on the shelf (0 or more).', w);
        if (+body.counted > 100000) return setErr('cnQty', 'That count is too big. Check the number.', w);
        if (!['m', 'L', 'kg'].includes(i.unit) && +body.counted !== Math.floor(+body.counted)) return setErr('cnQty', 'Whole ' + i.unit + ' only.', w);
        if (!body.location) return setErr('cnQty', 'Choose the location.', w);
        if (!body.common_use && !body.used_on.length) return setErr('cnQty', 'Add the machines it is used on, or tick "Common use".', w);
        sv.disabled = true;
        try { const r = await api('/webhook/engineering/api/spares/count', { method:'POST', body }); close();
          toast(r.status === 'matches' ? 'Matches the system' : r.status === 'adjusted' ? 'Stock adjusted' : 'Sent for approval', i.sku + ' checked: machines and location saved', 'ok'); await spRefresh(); }
        catch (err) { setErr('cnQty', err.message, w); sv.disabled = false; if (/why/i.test(err.message)) $('#cnWhy', w).focus(); }
      };
      setTimeout(() => { const q = $('#cnQty', w); q && q.focus(); }, 30);
    },
  });
}
function spDecide(id, approve){
  const i = ((SP.counts || {}).waiting_approval || []).find(x => x.id === id); if (!i) return;
  openModal({ title: (approve ? 'Approve ' : 'Reject ') + i.entry, size:'narrow', sub: i.sku + ': system ' + num(i.system_qty) + ', shelf ' + num(i.counted_qty),
    body: `<div class="small" style="margin-bottom:8px">${approve ? 'The shelf count becomes the stock.' : 'The stock stays as it is; the part is counted again.'}</div>
      <div class="field"><label for="dcNote">${approve ? 'Note (optional)' : 'Why?'}</label><input class="inp" id="dcNote" maxlength="300"></div><div class="err-msg hide" data-err="dcNote"></div>`,
    footer:`<button class="btn btn-ghost" data-close>Back</button><button class="btn ${approve ? 'btn-primary' : 'btn-danger'}" data-save>${approve ? 'Approve' : 'Reject'}</button>`,
    onMount: (w, close) => { $('[data-save]', w).onclick = async () => {
      clearErrors(w); const note = $('#dcNote', w).value.trim(); if (!approve && note.length < 5) return setErr('dcNote', 'Say why.', w);
      try { await api('/webhook/engineering/api/spares/count/decide', { method:'POST', body:{ id, approve, note } }); close(); toast(approve ? 'Approved' : 'Rejected', i.sku, 'ok'); await spRefresh(); }
      catch (e) { setErr('dcNote', e.message, w); } }; } });
}


/* ============================================================
   Calls and jobs (migration 019: OKL_ENG_jobs)
   The floor calls maintenance from a stopped machine ("Call maintenance"); the call arrives here as a breakdown job.
   Technicians take it ("I'm coming"), report arrival, record what failed, what was done and the parts, and close it.
   Jobs without a call (preventive, corrective, inspection, improvement, or a breakdown found on a round) start here too.
   GET /webhook/engineering/api/jobs (the board), /jobs/one?id, /jobs/history; POST /jobs/action | start | parts.
   Phones get a push notification for each new call once notifications are turned on (sw.js).
   ============================================================ */
const JOB_TYPES = [['breakdown', 'Breakdown'], ['preventive', 'Preventive'], ['corrective', 'Corrective'], ['inspection', 'Inspection'], ['improvement', 'Improvement']];
const JOB_TYPE = Object.fromEntries(JOB_TYPES);
let JB = { board: null, error: '', loading: false, tab: 'calls', one: {}, history: null, histFrom: '', histTo: '', histType: '',
           timer: null, draft: null, push: { state: '', key: '' } };
const hm = iso => iso ? new Date(iso).toLocaleTimeString('en-GB', { timeZone:'Africa/Lagos', hour:'2-digit', minute:'2-digit' }) : '';
const dayHm = iso => iso ? new Date(iso).toLocaleString('en-GB', { timeZone:'Africa/Lagos', day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' }) : '';
const dayOnly = iso => iso ? new Date(iso).toLocaleDateString('en-GB', { timeZone:'Africa/Lagos', day:'numeric', month:'short' }) : '';
// issues from the daily report have a day, no clock time (030): show the day only, never a made-up 08:00
const whenText = (iso, noTime) => iso ? (noTime ? dayOnly(iso) + ', no time' : dayHm(iso)) : '';
const jbWhen = j => j.source === 'report' ? whenText(j.stopped_since || j.started_at, true) : dayHm(j.finished_at || j.created_at);
const minsBetween = (a, b) => (a ? Math.max(0, Math.round(((b ? new Date(b) : new Date()) - new Date(a)) / 60000)) : null);
function dur(m){ if (m == null) return '--'; if (m < 60) return m + ' min'; const h = Math.floor(m / 60); return h + ' h ' + String(m % 60).padStart(2, '0') + ' min'; }
function jbMe(){ return (JB.board && JB.board.me) || {}; }
// a clock that counts up on screen (7 Nov 2026: "Repair so far" should count): <span data-since=ISO [data-sec]>
function durSec(s){ s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60;
  return (h ? h + ' h ' + String(m).padStart(2, '0') + ' min ' : m + ' min ') + String(x).padStart(2, '0') + ' s'; }
const liveDur = (since, sec) => since ? `<span class="live-dur" data-since="${esc(since)}"${sec ? ' data-sec' : ''}>${sec ? durSec((Date.now() - new Date(since)) / 1000) : dur(minsBetween(since))}</span>` : '--';
setInterval(() => document.querySelectorAll('.live-dur[data-since]').forEach(el => {
  const t = new Date(el.dataset.since); if (isNaN(t)) return;
  el.textContent = el.hasAttribute('data-sec') ? durSec((Date.now() - t) / 1000) : dur(minsBetween(el.dataset.since));
}), 1000);
// when a card's clock started (null: the card shows a fixed figure)
function jbClockSince(j){
  if (j.status === 'called' || j.status === 'accepted') return j.called_at || j.created_at;
  if (j.status === 'waiting_part') return j.waiting_since;
  if (j.status === 'working') return j.started_at || j.arrived_at;
  return null;
}
function jbOnIt(j){ return (j.technicians || []).some(t => t.enroll_id === jbMe().enroll_id); }
/* Three tabs (043, user: fewer tabs for phones): Calls = the calls from the live floor app; Other jobs = everything else that
   is open (jobs started here, PMs, issues from the daily report to fill in); History. Jobs you are on come first in each,
   and "Only mine" narrows the list. Old links (?tab=mine, open, reports) land on Other jobs. */
function jbList(k){
  const b = JB.board || {};
  const l = k === 'calls' ? (b.calls || []) : k === 'fill' ? (b.reports || []) : (b.open || []);   // 114
  const mine = l.filter(jbOnIt), rest = l.filter(j => !jbOnIt(j));
  return JB.onlyMine ? mine : mine.concat(rest);
}
const jbCallsWaiting = () => ((JB.board || {}).calls || []).filter(j => j.status === 'called').length;
// 114: Calls (live from the floor) / To fill (the machine stops sent from Machine issues) / Open (everything else not finished) / History
function jbTabOf(){ const t = (new URLSearchParams(currentPath().split('?')[1] || '')).get('tab') || 'calls'; return t === 'history' ? 'history' : t === 'calls' ? 'calls' : t === 'fill' ? 'fill' : 'open'; }
function jbBadge(j){
  const who = j.accepted_by_name ? (j.accepted_by === jbMe().enroll_id ? 'you' : j.accepted_by_name) : '';
  const working = (j.technicians || []).map(t => t.enroll_id === jbMe().enroll_id ? 'you' : t.name).join(', ');
  switch (j.status) {
    case 'called': return '<span class="badge b-warn"><span class="dot"></span>Not accepted</span>';
    case 'accepted': return `<span class="badge b-warn"><span class="dot"></span>On the way${who ? ' · ' + esc(who) : ''}</span>`;
    case 'working': return j.outcome === 'monitoring' ? '<span class="badge b-info"><span class="dot"></span>Monitoring</span>' : `<span class="badge b-info"><span class="dot"></span>Working${working ? ' · ' + esc(working) : ''}</span>`;
    case 'waiting_part': return '<span class="badge b-slate"><span class="dot"></span>Waiting for part</span>';
    case 'to_report': return '<span class="badge b-warn"><span class="dot"></span>To fill in</span>';
    case 'done': return '<span class="badge b-ok">Done</span>';
    case 'cancelled': return '<span class="badge b-slate">Cancelled</span>';
  }
  return esc(j.status);
}
// minutes shown on a card: waiting for a technician, then repairing, then waiting for the part
function jbClock(j){
  if (j.status === 'called' || j.status === 'accepted') return minsBetween(j.called_at || j.created_at);
  if (j.status === 'waiting_part') return minsBetween(j.waiting_since);
  if (j.status === 'working') return minsBetween(j.started_at || j.arrived_at);
  if (j.source === 'report') return j.downtime_minutes;
  return j.labour_minutes;
}
async function jbLoad(force){
  if (JB.loading || (JB.board && !force)) return;
  JB.loading = true;
  try { JB.board = await api('/webhook/engineering/api/jobs'); JB.error = ''; }
  catch (err) { JB.error = err.message; }
  finally { JB.loading = false; render(); }
}
// the board refreshes itself while it is on screen (new calls appear without a reload)
function jbAutoRefresh(on){
  clearInterval(JB.timer); JB.timer = null;
  // only the board itself (/jobs, /jobs?tab=...): a job's own page has boxes to type in and the board's data does not change it (4 Nov 2026)
  if (on) JB.timer = setInterval(() => { if (currentPath().split('?')[0] === '/jobs' && !document.querySelector('#layers .overlay') && !JB.draft) jbLoad(true); else if (!/^\/jobs/.test(currentPath())) jbAutoRefresh(false); }, 30000);
}
// 133 (user 12 Dec 2026): "What failed?" takes one or more (Mechanical, Electrical, Utility); saved as "Mechanical, Electrical"
const catSplit = v => String(v || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
function catChips(cats, value, dis){
  const on = catSplit(value);
  return cats.map(c => `<button type="button" class="chip big-chip ${on.includes(c.toLowerCase()) ? 'on' : ''}" data-cat="${esc(c)}" ${dis || ''}>${esc(c)}</button>`).join('');
}
function catPicked(){ return $$('[data-cat].on').map(b => b.dataset.cat).join(', '); }
function jbTabs(cur){
  const b = JB.board || {}, nCalls = (b.calls || []).length, nFill = (b.reports || []).length, nOpen = (b.open || []).length;
  const tabs = [['calls', 'Calls', JB.board ? nCalls : null, jbCallsWaiting()], ['fill', 'To fill', JB.board ? nFill : null, nFill], ['open', 'Open', JB.board ? nOpen : null, 0], ['history', 'History']];
  return `<div class="tabs jb-tabs" style="margin-bottom:14px">${tabs.map(([k, l, c, warn]) => `<a class="tab ${k === cur ? 'on' : ''}" href="#/jobs${k === 'calls' ? '' : '?tab=' + k}">${esc(l)}${c != null ? ` <span class="badge ${warn ? 'b-warn' : ''}" style="padding:1px 7px">${c}</span>` : ''}</a>`).join('')}</div>`;
}
function jbCard(j){
  const me = jbMe(), mine = jbOnIt(j), canAct = levelOf('engineering.jobs') && ['submit', 'edit'].includes(levelOf('engineering.jobs')) && me.staff;
  let btn = '';
  if (canAct && j.status === 'called') btn = `<button class="btn btn-primary btn-block" onclick="event.stopPropagation(); jbDo('${esc(j.job_id)}', 'accept')">I'm coming</button>`;
  else if (canAct && j.status === 'accepted' && mine) btn = `<button class="btn btn-primary btn-block" onclick="event.stopPropagation(); jbDo('${esc(j.job_id)}', 'arrive')">Start job</button>`;
  else if (canAct && j.status === 'to_report') btn = `<button class="btn btn-primary btn-block" onclick="event.stopPropagation(); go('/jobs/${esc(j.job_id)}')">Fill it in</button>`;
  if (j.status === 'to_report') {
    const what = [j.area, j.report_product, 'down ' + dur(j.downtime_minutes), j.work_done ? 'their report is filled in: check it' : ''].filter(Boolean).map(esc).join(' · ');
    return `<div class="card job-card" onclick="go('/jobs/${esc(j.job_id)}')"><div class="card-b">
      <div class="row between" style="flex-wrap:nowrap;align-items:flex-start"><div class="strong" style="font-size:16px">${esc(j.machine_name || j.asset)}</div>
        <div class="mono small muted" style="white-space:nowrap">${esc(lagosDay(j.started_at).slice(0, 10))}</div></div>
      <div class="small" style="margin:4px 0 2px">${esc(j.call_note || j.stop_reason || '')}</div><div class="small muted" style="margin-bottom:10px">${what}</div>
      <div class="row" style="gap:10px;margin-bottom:${btn ? '12px' : '0'}">${jbBadge(j)}${mine ? '<span class="badge b-brand">You are on it</span>' : ''}<span class="mono tiny muted" style="margin-left:auto">${esc(j.job_id)}</span></div>${btn}</div></div>`;
  }
  const where = [j.area || j.stage, j.source === 'console' ? JOB_TYPE[j.type] : (j.stop_reason || JOB_TYPE[j.type]), j.called_by_name].filter(Boolean).map(esc).join(' · ');
  return `<div class="card job-card" onclick="go('/jobs/${esc(j.job_id)}')">
    <div class="card-b">
      <div class="row between" style="flex-wrap:nowrap;align-items:flex-start"><div class="strong" style="font-size:16px">${esc(j.machine_name || j.asset || j.machine_code)}</div>
        <div class="mono small muted" style="white-space:nowrap">${j.called_at ? 'called ' + hm(j.called_at) : 'started ' + hm(j.started_at || j.created_at)}</div></div>
      <div class="small muted" style="margin:4px 0 10px">${where}</div>
      <div class="row" style="gap:10px;margin-bottom:${btn ? '12px' : '0'}">${jbBadge(j)}${mine && j.status !== 'working' ? '<span class="badge b-brand">You are on it</span>' : ''}<span class="mono strong">${jbClockSince(j) ? liveDur(jbClockSince(j)) : dur(jbClock(j))}</span><span class="mono tiny muted" style="margin-left:auto">${esc(j.job_id)}</span></div>
      ${btn}
    </div></div>`;
}
function jbPushBanner(){
  const p = JB.push;
  if (p.state === 'on' || p.state === 'unsupported-quiet' || p.state === '') return '';
  if (p.state === 'ios') return `<div class="notice info" style="margin-bottom:14px">${I.info}<div>To get a notification for each new call on an iPhone: tap <b>Share</b>, then <b>Add to Home Screen</b>, open the console from the new icon and turn notifications on there.</div></div>`;
  if (p.state === 'denied') return `<div class="notice warn" style="margin-bottom:14px">${I.alert}<div>Notifications are blocked for this site in your browser settings. Allow them to hear about new calls.</div></div>`;
  if (p.state === 'unsupported') return `<div class="notice" style="margin-bottom:14px">${I.info}<div>This browser cannot show notifications. Keep this page open: new calls appear by themselves.</div></div>`;
  if (p.state === 'server') return '';
  return `<div class="notice info row between" style="margin-bottom:14px">${I.info}<div style="flex:1">Get a notification on this phone or computer for each new call.</div>
    <button class="btn btn-primary btn-sm" onclick="pushTurnOn()">Turn on notifications</button></div>`;
}
function viewJobs(){
  const tab = jbTabOf();
  JB.backTo = tab === 'calls' ? '/jobs' : '/jobs?tab=' + tab;     // a job opened from here goes back here when it is closed (043)
  if (tab === 'history') return viewJobsHistory();
  if (!JB.board && !JB.error) jbLoad();
  JB.draft = null; JB.cat = null; JB.techs = null; jbAutoRefresh(true); pushCheck();
  const canStart = ['submit', 'edit'].includes(levelOf('engineering.jobs'));
  const head = pageHead('Calls and jobs', 'Every machine downtime Engineering worked on: calls from the floor, the stops sent from Machine issues to fill in, and the jobs still open. This page refreshes by itself.',
    canStart ? `<button class="btn btn-primary" onclick="go('/jobs/new')">${I.plus} New job</button>` : '');
  if (JB.error) return { title:'Calls and jobs', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load the jobs', esc(JB.error), `<button class="btn btn-primary" onclick="jbLoad(true)">Try again</button>`)}</div></div>` };
  if (!JB.board) return { title:'Calls and jobs', crumb:'Maintenance', html: head + jbTabs(tab) + `<div class="card"><div class="card-b small muted">Loading...</div></div>` };
  const b = JB.board, list = jbList(tab);
  const me = b.me || {};
  const notStaff = canStart && !me.staff ? `<div class="notice warn" style="margin-bottom:14px">${I.alert}<div>Your account is not linked to an Engineering employee, so you can look but not take calls. Ask an admin to link it (Users).</div></div>` : '';
  const all = jbList(tab), mineN = all.filter(jbOnIt).length;
  const waiting = jbCallsWaiting(), toFill = (b.reports || []).length;
  const sum = `<div class="row jb-sum" style="gap:8px;margin-bottom:10px;flex-wrap:wrap">
      ${tab === 'calls' ? `<span class="badge ${waiting ? 'b-warn' : 'b-ok'}"><span class="dot"></span>${all.length} open call${all.length === 1 ? '' : 's'} · ${waiting} not accepted yet</span>`
        : tab === 'fill' ? `<span class="badge ${toFill ? 'b-warn' : 'b-ok'}" style="white-space:normal"><span class="dot"></span>${toFill} to fill in: what failed, the cause, what was done, the parts, how it was left</span>`
        : `<span class="badge"><span class="dot"></span>${all.length} open: being worked on, monitoring or waiting for a part</span>`}
      ${me.staff ? `<button type="button" class="chip ${JB.onlyMine ? 'on' : ''}" data-only-mine>Only mine (${mineN})</button>` : ''}
      <span class="small muted" style="margin-left:auto">updated ${hm(b.now)}</span></div>`;
  const empty = JB.onlyMine ? 'You are not on any of these. Clear "Only mine" to see them all.'
    : tab === 'calls' ? 'No open calls. New calls from the live floor app appear here.'
    : tab === 'fill' ? 'Nothing to fill in. The machine stops sent to Engineering from Machine issues appear here the day after.'
    : 'No open jobs. Jobs started here, PMs in progress and jobs left on monitoring or waiting for a part appear here.';
  return {
    title:'Calls and jobs', crumb:'Maintenance', keepScroll: true,
    html: head + jbPushBanner() + notStaff + jbTabs(tab) + sum
      + (list.length ? `<div class="grid g3 job-grid">${list.map(jbCard).join('')}</div>` : `<div class="card"><div class="card-b">${emptyState('wrench', empty, '')}</div></div>`),
    bind(){ const m = $('[data-only-mine]'); if (m) m.onclick = () => { JB.onlyMine = !JB.onlyMine; render(); }; },
  };
}
route('/jobs', viewJobs);

// where a job goes back to: the list it was opened from (Calls, Other jobs, PM...), else by its kind (043)
function jbBackPath(j){
  if (/^\/pm\/jobs\//.test(currentPath())) return JB.backTo && /^\/pm/.test(JB.backTo) ? JB.backTo : '/pm';
  if (JB.backTo) return JB.backTo;
  return j && j.source === 'call' ? '/jobs' : j && j.type === 'preventive' ? '/pm' : j && j.status === 'to_report' ? '/jobs?tab=fill' : '/jobs?tab=open';
}
const BACK_LABEL = p => /^\/pm\/effectiveness/.test(p) ? 'PM effectiveness' : /^\/pm\/history/.test(p) ? 'PM history' : /^\/pm/.test(p) ? 'Preventive maintenance' : /^\/equipment/.test(p) ? 'Equipment'
  : /^\/checks/.test(p) ? 'Periodic checks' : /^\/rca/.test(p) ? 'RCA' : /tab=fill/.test(p) ? 'To fill' : /tab=(other|open)/.test(p) ? 'Open' : /tab=history/.test(p) ? 'History' : 'Calls';
// leave: after closing, cancelling or "Save for later" the person is taken back to that list (043: staying on the job confused people)
async function jbDo(id, action, extra, leave){
  try {
    const r = await api('/webhook/engineering/api/jobs/action', { method:'POST', body: Object.assign({ id, action }, extra || {}) });
    JB.one[id] = r.job; RC.data = null;   // closing a job can start an RCA: load the list again
    if (['done', 'cancel', 'save'].includes(action)) { JB.cat = null; JB.techs = null; JB.pu = null; JB.oc = null; }
    const back = jbBackPath(r.job);
    toast({ accept: 'On your jobs', arrive: 'Started', wait: 'Waiting for the part', resume: 'Back on it', done: r.job.status === 'done' ? 'Job closed' : 'Saved: still open', cancel: 'Job cancelled', save: 'Saved', reopen: 'Reopened', not_machine: 'Closed: not a machine stop' }[action] || 'Done',
      r.job.job_id + (leave ? ' · back to ' + BACK_LABEL(back) : ''), 'ok');
    if (r.job.type === 'preventive') PM.data = null;
    if (leave) { JB.board = null; go(back); jbLoad(true); return r.job; }
    await jbLoad(true);
    if (action === 'accept' || action === 'arrive') go('/jobs/' + id);
    return r.job;
  } catch (err) { toast('Could not do that', err.message, 'err', 7000); throw err; }
}

/* ---- one job */
async function jbLoadOne(id){
  try { const r = await api('/webhook/engineering/api/jobs/one?id=' + encodeURIComponent(id)); JB.one[id] = r.job || false; if (r.failure_categories) JB.cats = r.failure_categories; if (r.reasons) JB.reasons = r.reasons; }
  catch (err) { JB.one[id] = { error: err.message }; }
  render();
}
function viewJob(params, ctx){
  const id = params.id;
  if (ctx && !(JB.backTo && /^\/pm/.test(JB.backTo))) JB.backTo = ctx.back;     // /pm/jobs/... opened from a link: back to PM effectiveness
  const from = { back: jbBackPath(JB.one[id]), label: BACK_LABEL(jbBackPath(JB.one[id])) };
  if (!SP.list && !SP.loading) spLoad();
  if (!EQ.list && !EQ.loading) eqLoad();
  if (!JB.board && !JB.loading) jbLoad();
  if (JB.one[id] === undefined) { JB.one[id] = null; jbLoadOne(id); }
  const j = JB.one[id];
  const back = `<a class="btn btn-ghost btn-sm" href="#${from.back}">${I.chevL} ${esc(from.label)}</a>`;
  if (j === false) return { title:'Job', crumb:'Maintenance', html: back + `<div class="card" style="margin-top:12px"><div class="card-b">${emptyState('alert', 'No such job', 'It may have been typed wrong.')}</div></div>` };
  if (!j) return { title:'Job', crumb:'Maintenance', html: back + `<div class="card" style="margin-top:12px"><div class="card-b small muted">Loading...</div></div>` };
  if (j.error) return { title:'Job', crumb:'Maintenance', html: back + `<div class="card" style="margin-top:12px"><div class="card-b">${emptyState('alert', 'Could not load the job', esc(j.error), `<button class="btn btn-primary" onclick="jbLoadOne('${esc(id)}')">Try again</button>`)}</div></div>` };
  const me = jbMe(), lvl = levelOf('engineering.jobs'), mgr = lvl === 'edit', can = ['submit', 'edit'].includes(lvl);
  const onIt = jbOnIt(j), closed = j.status === 'done' || j.status === 'cancelled', rep = j.status === 'to_report';
  // 131: a finished PM (preventive, or a non-breakdown job at a weekend) is changed only with Edit PM (a reason, the audit trail)
  const donePm = j.status === 'done' && (j.type === 'preventive' || (j.type !== 'breakdown' && [0, 6].includes(new Date(lagosDay(j.finished_at).slice(0, 10) + 'T12:00:00Z').getUTCDay())));
  const canWrite = can && (onIt || mgr || (rep && me.staff)) && (!closed || (mgr && j.status === 'done')) && !donePm;
  const checks = j.checks || [];
  if (!JB.chk || JB.chk.id !== id || JB.chk.at !== j.updated_at) JB.chk = { id, at: j.updated_at, S: chkState(checks) };
  const partsUntil = j.parts_until ? new Date(j.parts_until) : null;
  const canParts = can && (onIt || mgr) && j.status !== 'cancelled' && (j.status !== 'done' || mgr || (partsUntil && partsUntil > new Date()));
  const cats = (JB.board && JB.board.failure_categories) || JB.cats || [];
  const isCall = j.source === 'call';
  const waited = isCall ? minsBetween(j.called_at, j.arrived_at) : null;
  const repair = minsBetween(j.started_at || j.arrived_at, j.finished_at);
  const tl = [], fromRep = j.source === 'report';
  if (fromRep) { tl.push(['Report day', whenText(j.stopped_since || j.started_at, true)]); tl.push(['Machine down', dur(j.downtime_minutes)]); }
  else if (j.stopped_since) tl.push(['Machine stopped', dayHm(j.stopped_since)]);
  if (j.called_at) tl.push([`Called${j.called_by_name ? ' by ' + j.called_by_name : ''}`, hm(j.called_at)]);
  if (j.accepted_at) tl.push([`Accepted by ${j.accepted_by === me.enroll_id ? 'you' : (j.accepted_by_name || '')}`, hm(j.accepted_at)]);
  if (j.arrived_at) tl.push([`Arrived, ${j.arrival_by === 'operator' ? 'confirmed by the operator' : 'reported by the technician'}`, hm(j.arrived_at)]);
  if (!isCall && !fromRep && j.started_at) tl.push(['Started', dayHm(j.started_at)]);
  if (j.waiting_since) tl.push([`Waiting for part${j.waiting_note ? ': ' + j.waiting_note : ''}`, hm(j.waiting_since)]);
  if (j.resumed_at) tl.push(['Machine running again (floor)', dayHm(j.resumed_at)]);
  if (j.call_cancelled_at) tl.push(['Call cancelled on the floor', hm(j.call_cancelled_at)]);
  if (j.finished_at && !fromRep) tl.push([`Closed${j.closed_by ? ' by ' + j.closed_by : ''}`, dayHm(j.finished_at)]);
  else if (fromRep && j.status === 'done') tl.push(['Closed', j.closed_by ? 'by ' + j.closed_by : 'as history']);
  const dis = canWrite && j.status !== 'called' && j.status !== 'accepted' ? '' : 'disabled';
  // who worked on it (043): the people on the job, plus you on a daily-report issue; kept until the job is saved
  const people = (SP.people || []).slice().sort((a, b) => a.name.localeCompare(b.name));
  // (worked out again when "who I am" arrives late, until someone is tapped)
  if (!JB.techs || JB.techs.id !== id || JB.techs.at !== j.updated_at || (!JB.techs.touched && !JB.techs.me && me.enroll_id))
    JB.techs = { id, at: j.updated_at, me: !!me.enroll_id, list: (j.technicians || []).map(t => t.enroll_id).concat(rep && me.staff && !onIt ? [me.enroll_id] : []) };
  const techs = JB.techs.list;
  const pmParts = (j.pm_parts || []).filter(p => p.sku && ppDueAtPm(p) && !(j.parts || []).some(m => m.sku === p.sku && m.status !== 'cancelled'));
  const parts = (j.parts || []).filter(p => p.status !== 'cancelled');
  const partStatus = p => p.reversed_by ? '<span class="badge b-slate">Reversed</span>' : p.status === 'waiting' ? '<span class="badge b-warn">Waiting hand-over</span>' : '<span class="badge b-ok">Handed over</span>';
  let actions = '';
  if (can && me.staff && j.status === 'called') actions = `<button class="btn btn-primary btn-lg" onclick="jbDo('${esc(id)}', 'accept')">I'm coming</button>`;
  else if (can && me.staff && j.status === 'accepted' && !onIt) actions = `<button class="btn btn-primary btn-lg" onclick="jbDo('${esc(id)}', 'arrive')">Join this job</button>`;
  else if (can && me.staff && j.status === 'accepted') actions = `<button class="btn btn-primary btn-lg" onclick="jbDo('${esc(id)}', 'arrive')">Start job (I'm at the machine)</button>`;
  else if (canWrite && rep) actions = (j.source === 'report' ? `<button class="btn btn-ghost btn-lg" onclick="jbNotMachine('${esc(id)}')" title="It was not a machine stop: say what it was (operational, idle, planned, not a stop)">Not a machine stop</button>` : '')   // 132
    + `<button class="btn btn-primary btn-lg" onclick="jbSave('${esc(id)}', 'done')">${I.check} Save</button>`;
  else if (can && me.staff && !onIt && (j.status === 'working' || j.status === 'waiting_part')) actions = `<button class="btn btn-ghost btn-lg" onclick="jbDo('${esc(id)}', 'arrive')">Join this job</button>`;
  else if (canWrite && j.status === 'working') actions = `${isCall ? `<button class="btn btn-ghost btn-lg" onclick="jbWait('${esc(id)}')">Waiting for part</button>` : ''}<button class="btn btn-primary btn-lg" onclick="jbSave('${esc(id)}', 'done')">Job done</button>`;
  else if (canWrite && j.status === 'waiting_part') actions = `<button class="btn btn-ghost btn-lg" onclick="jbDo('${esc(id)}', 'resume')">Back on it</button><button class="btn btn-primary btn-lg" onclick="jbSave('${esc(id)}', 'done')">Job done</button>`;
  else if (donePm && pmCanEdit()) actions = `<button class="btn btn-primary" onclick="pmEditOpen('${esc(id)}')">${I.edit} Edit PM</button>`;   // 131
  else if (mgr && j.status === 'done' && !donePm) actions = `<button class="btn btn-ghost" onclick="jbDo('${esc(id)}', 'reopen')">Reopen</button><button class="btn btn-primary" onclick="jbSave('${esc(id)}', 'save')">${I.check} Save changes</button>`;
  return {
    title: j.machine_name || 'Job', crumb:'Maintenance', keepScroll: true,
    html: `<div class="row between" style="margin-bottom:12px">${back}<span class="row" style="gap:8px">${j.type === 'preventive' && j.status === 'done' && checks.length && typeof pmReportOpen === 'function'
        ? `<button class="btn btn-ghost btn-sm" onclick="pmReportOpen('${esc(id)}')" title="The PM report as the paper form (OKL/ENG/002): print it or save it as PDF">${I.arrowDown} PM report</button>` : ''}<span class="mono small muted">${esc(j.job_id)} · ${esc(JOB_TYPE[j.type] || j.type)}</span></span></div>
    <div class="card" style="margin-bottom:14px"><div class="card-b">
      <div class="row between" style="align-items:flex-start;flex-wrap:nowrap"><div><h2 style="font-size:20px;margin:0">${j.asset ? `<a href="#/equipment/${esc(j.asset)}" style="color:inherit">${esc(j.machine_name || j.asset_name || j.asset)}</a>` : esc(j.machine_name || j.machine_code)}</h2>
        <div class="small muted" style="margin-top:4px">${[j.area || j.stage, j.stop_reason, j.called_by_name ? 'called by ' + j.called_by_name : ''].filter(Boolean).map(esc).join(' · ')}</div></div>${jbBadge(j)}</div>
      ${!j.asset ? `<div class="notice warn" style="margin-top:12px">${I.alert}<div>The floor machine <b>${esc(j.machine_code)}</b> is not in the equipment register. Choose the equipment below before closing the job.</div></div>` : ''}
      ${j.source === 'report' ? `<div class="notice ${rep ? 'warn' : ''}" style="margin-top:12px">${I.info}<div><b>A machine stop sent from Machine issues</b>${j.report_product ? ' (' + esc(j.report_product) + ')' : ''}, ${esc(lagosDay(j.started_at).slice(0, 10))}:
          ${esc(j.call_note || '')}. Machine down ${dur(j.downtime_minutes)}.${rep ? (j.work_done ? ' What your daily report said is filled in below: check it, then add what is missing.' : '') + ' Say what failed, the cause, what was done, the parts used and how it was left, then save.' : ''}</div></div>`
        : j.call_note ? `<div class="small" style="margin-top:8px"><b>${j.source === 'call' ? 'Operator\'s note' : 'Note'}:</b> ${esc(j.call_note)}</div>` : ''}
      ${j.backfilled ? `<div class="small muted" style="margin-top:8px">Recorded from old records (no checklist).</div>`
        : donePm && pmLateDays(j) >= 1 ? `<div class="small muted" style="margin-top:8px">${esc(pmLateText(pmLateDays(j)))}: done on ${esc(lagosDate(j.finished_at))}, entered on ${esc(lagosDate(j.created_at))}.</div>` : ''}
      ${pmApprovalHtml(j)}
    </div></div>
    ${rcJobBanner(j.job_id)}
    <div class="grid g2" style="margin-bottom:14px">
      ${isCall ? `<div class="stat"><div class="lbl">${j.arrived_at ? 'Waited for a technician' : 'Waiting for a technician'} ${spInfo('From the operator\'s call to the technician arriving at the machine.')}</div><div class="val mono">${j.arrived_at || closed ? dur(waited) : liveDur(j.called_at, true)}</div></div>` : ''}
      ${fromRep ? `<div class="stat"><div class="lbl">Machine down (from the report) ${spInfo('The downtime written in the daily packaging report for this issue.\nThe report has no clock times, so only the day is known.')}</div><div class="val mono">${dur(j.downtime_minutes)}</div></div>`
        : `<div class="stat"><div class="lbl">${j.finished_at ? 'Repair time' : 'Repair so far'} ${spInfo('From the technician starting (or arriving) to the job being finished.')}</div><div class="val mono">${!(j.started_at || j.arrived_at) ? '--' : j.finished_at || closed ? dur(repair) : liveDur(j.started_at || j.arrived_at, true)}</div></div>`}
    </div>
    <div class="card" style="margin-bottom:14px"><div class="card-b">${tl.map(([a, b]) => `<div class="row between small" style="padding:4px 0;border-bottom:1px solid var(--line-2)"><span>${esc(a)}</span><span class="mono strong">${esc(b)}</span></div>`).join('') || '<span class="small muted">Nothing yet.</span>'}
      ${(j.technicians || []).length ? `<div class="small" style="margin-top:8px"><b>On the job:</b> ${j.technicians.map(t => esc(t.name)).join(', ')}</div>` : ''}</div></div>
    ${j.status === 'cancelled' ? `<div class="notice" style="margin-bottom:14px">${I.info}<div>Cancelled: ${esc(j.cancel_reason || '')}</div></div>` : ''}
    <form id="jbForm" novalidate>
      ${!j.asset || (mgr && closed) ? `<div class="field"><label for="jbAsset">Machine or equipment</label><input class="inp" id="jbAsset" list="jbAssets" value="${esc(j.asset ? (j.asset_name + ' (' + j.asset + ')') : '')}" ${dis} placeholder="Type to search the register"><datalist id="jbAssets">${spAssetOptions()}</datalist></div>` : ''}
      ${j.type === 'breakdown' ? `<div class="field"><span class="lbl">What failed? <span class="tiny muted">one or more</span></span><div class="row" style="gap:8px">${catChips(cats, JB.cat && JB.cat.id === id && JB.cat.at === j.updated_at ? JB.cat.c : j.failure_category, dis)}</div></div>` : ''}
      ${checks.length ? `<div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>PM checklist</h3><div class="sub">${CHK_HOW}</div></div></div>
        <div class="card-b" id="jbChk">${chkHtml(checks, JB.chk.S, dis)}</div></div>` : ''}
      <div class="field"><label for="jbDone">${checks.length ? 'Anything else done? (optional)' : 'What was done?'}</label><textarea class="inp" id="jbDone" rows="3" maxlength="2000" ${dis} placeholder="${checks.length ? 'e.g. Also changed the belt' : 'e.g. Replaced the seal kit and tested ten cycles'}">${esc(j.work_done === 'PM checklist completed.' ? '' : (j.work_done || ''))}</textarea></div>
      ${j.type === 'breakdown' ? `<div class="field"><label for="jbCause">Cause</label><input class="inp" id="jbCause" maxlength="1000" ${dis} placeholder="e.g. Air cylinder seal worn" value="${esc(j.cause || '')}"></div>` : ''}
      ${j.type === 'breakdown' ? `<div class="field"><span class="lbl">Parts used?</span><div class="row" style="gap:8px">${[['yes', 'Yes: add them below'], ['no', 'No parts']].map(([v, l]) => `<button type="button" class="chip big-chip ${jbPick('pu', j) === v ? 'on' : ''}" data-pu="${v}" ${dis}>${l}</button>`).join('')}</div></div>
        <div class="field"><span class="lbl">How was it left?</span><div class="row" style="gap:8px">${[['fixed', 'Fixed'], ['monitoring', 'Monitoring'], ['waiting_part', 'Waiting for part']].map(([v, l]) => `<button type="button" class="chip big-chip ${jbPick('oc', j) === v ? 'on' : ''}" data-oc="${v}" ${dis}>${l}</button>`).join('')}</div>
          <div class="tiny muted" style="margin-top:4px">Fixed closes the job. Monitoring or waiting for a part keeps it under Open until it is fixed.</div></div>` : ''}
      ${people.length && !dis ? `<div class="field"><span class="lbl">Who worked on it?</span><div class="row jb-people" style="gap:6px">${people.map(p => `<button type="button" class="chip big-chip ${techs.includes(p.enroll_id) ? 'on' : ''}" data-tech="${esc(p.enroll_id)}">${esc(p.name)}</button>`).join('')}</div>
        <div class="tiny muted" style="margin-top:4px">Optional: tap the others who worked on it (tap again to take someone off). Alone? Leave it as it is.</div></div>` : ''}
      <div class="err-msg hide" data-err="jbDone"></div>
    </form>
    <div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>Parts used <span class="muted" style="font-weight:500">(optional)</span></h3>
        <div class="sub">The storekeeper confirms the hand-over; stock moves then.${j.status === 'done' && partsUntil ? ' Parts can be added until ' + esc(dayHm(j.parts_until)) + (mgr ? ' (you can add later too).' : '.') : ''}</div></div>
        ${canParts ? `<button class="btn btn-ghost btn-sm" onclick="jbAddPart('${esc(id)}')">${I.plus} Add parts</button>` : ''}</div>
      ${pmParts.length ? `<div class="card-b" style="border-bottom:1px solid var(--line-2)"><div class="notice info">${I.info}<div style="flex:1">Due for change at this PM (the machine's Parts): ${pmParts.map(p => esc(p.sku + ' ' + p.name + ' x ' + num(p.qty))).join(', ')}.</div>
        ${canParts ? `<button class="btn btn-ghost btn-sm" onclick="jbAddPart('${esc(id)}', true)">Add these</button>` : ''}</div></div>` : ''}
      <div class="card-b">${parts.length ? parts.map(p => `<div class="row between" style="padding:6px 0;border-bottom:1px solid var(--line-2)">
          <div><span class="mono strong">${esc(p.sku)}</span> · ${esc(p.description || '')}<div class="tiny muted">${esc(p.collected_by_name || '')} · ${esc(p.entry)}</div></div>
          <div class="row" style="gap:8px"><span class="mono strong">× ${num(p.qty)}</span>${partStatus(p)}${p.status === 'waiting' && canParts ? `<button class="btn btn-ghost btn-sm" onclick="jbRemovePart('${esc(id)}', ${p.id})">Remove</button>` : ''}</div></div>`).join('')
        : '<span class="small muted">None added.</span>'}</div></div>
    ${isCall && !closed ? `<div class="small muted" style="margin-bottom:10px">The operator restarts the machine on the floor. Closing the job here does not.</div>` : ''}
    <div class="row job-actions" style="gap:10px">${actions}
      ${canWrite && !closed && j.status !== 'called' && j.status !== 'accepted' ? `<button class="btn btn-ghost" onclick="jbSave('${esc(id)}', 'save')">Save, finish later</button>` : ''}
      ${can && !closed && (onIt || mgr || j.status === 'called') && !(isCall && j.status !== 'called' && !mgr) ? `<button class="btn btn-ghost" style="margin-left:auto" onclick="jbCancel('${esc(id)}')">Cancel job</button>` : ''}
    </div>`,
    bind(){
      // the pick is kept until the job is saved (a redraw must not drop it)
      $$('[data-cat]').forEach(b => b.onclick = () => { if (b.disabled) return; b.classList.toggle('on'); JB.cat = { id, at: j.updated_at, c: catPicked() }; });   // 133: one or more
      ['pu', 'oc'].forEach(k => $$('[data-' + k + ']').forEach(b => b.onclick = () => { if (b.disabled) return; JB[k] = { id, at: j.updated_at, v: b.dataset[k] };
        $$('[data-' + k + ']').forEach(x => x.classList.toggle('on', x === b)); }));
      $$('.jb-people [data-tech]').forEach(b => b.onclick = () => { const k = b.dataset.tech, L = JB.techs.list; JB.techs.touched = true;
        JB.techs.list = L.includes(k) ? L.filter(x => x !== k) : L.concat(k); b.classList.toggle('on', JB.techs.list.includes(k)); });
      chkBind($('#jbChk'), checks, JB.chk.S, dis);
    },
  };
}
route('/jobs/:id', params => params.id === 'new' ? viewJobNew() : params.id === 'record' ? viewJobNew({ mode: 'record' })
  : params.id === 'report' ? (location.replace('#/settings/report-names'), { title:'Settings', crumb:'Setup', html:'' }) : viewJob(params));
route('/pm/jobs/:id', params => viewJob(params, { back: '/pm/effectiveness', label: 'PM effectiveness' }));

// 114: a pick on the job page (parts used, how it was left), kept until saved
function jbPick(k, j){ const x = JB[k]; return x && x.id === j.job_id && x.at === j.updated_at ? x.v : (k === 'pu' ? j.parts_used : j.outcome) || ''; }
function jbFormValues(){
  const a = $('#jbAsset'), pu = $('[data-pu].on'), oc = $('[data-oc].on');
  return { failure_category: catPicked(), cause: ($('#jbCause') || {}).value || '', work_done: ($('#jbDone') || {}).value || '',
           parts_used: pu ? pu.dataset.pu : undefined, outcome: oc ? oc.dataset.oc : undefined,
           asset: a ? spAssetFrom(a.value) : undefined, technicians: $('.jb-people') && JB.techs ? JB.techs.list.slice() : undefined };
}
async function jbSave(id, action, opts){
  const v = jbFormValues(), j = JB.one[id] || {};
  clearErrors(document);
  const checks = j.checks || [];
  if (checks.length && JB.chk && JB.chk.id === id) {
    const c = chkCheck(checks, JB.chk.S, action === 'done' && j.type === 'preventive' && !j.backfilled);
    if (c.error) return setErr('jbDone', c.error);
    v.checks = c.checks;
  }
  if (action === 'done') {
    if (j.type === 'breakdown' && !v.failure_category) return setErr('jbDone', 'Pick what failed.');
    if (j.type === 'breakdown' && j.status !== 'done') {
      if (v.cause.trim().length < 3) return setErr('jbDone', 'Say what caused it.');
      if (!v.parts_used) return setErr('jbDone', 'Say whether parts were used.');
      if (v.parts_used === 'yes' && !(j.parts || []).some(p => p.status !== 'cancelled')) return setErr('jbDone', 'Add the parts used (Add parts), or tap No parts.');
      if (!v.outcome) return setErr('jbDone', 'Say how it was left: fixed, monitoring or waiting for a part.');
    }
    if (v.work_done.trim().length < 5 && !(checks.length && j.type === 'preventive')) return setErr('jbDone', 'Say what was done.');
    if (!j.asset && !(EQ.list || []).some(x => x.code === v.asset)) return setErr('jbDone', 'Choose the machine or equipment from the list.');
    const waiting = (j.parts || []).filter(p => p.status === 'waiting').length;
    const keepOpen = j.type === 'breakdown' && v.outcome && v.outcome !== 'fixed';
    const ok = await confirmDialog(keepOpen ? 'Save, keep it open' : 'Close the job', keepOpen
      ? `<b>${esc(j.job_id)}</b> stays under Open as <b>${v.outcome === 'monitoring' ? 'monitoring' : 'waiting for a part'}</b> until it is fixed.`
      : `Close <b>${esc(j.job_id)}</b> on ${esc(j.machine_name || '')}?${waiting ? ` ${waiting} part${waiting === 1 ? ' is' : 's are'} still waiting for the storekeeper; that is fine.` : ''}`, keepOpen ? 'Save' : 'Job done');
    if (!ok) return;
  }
  if (v.asset === '') delete v.asset;
  if (!v.parts_used) delete v.parts_used; if (!v.outcome) delete v.outcome;
  if (v.technicians && !v.technicians.length) delete v.technicians;     // nobody picked: the people already on it stay (optional, 7 Nov)
  // closing and "Save for later" go back to the list the job came from (043)
  try { await jbDo(id, action, v, !(opts && opts.stay)); } catch (e) { setErr('jbDone', e.message); }
}
function jbWait(id){
  openModal({ title:'Waiting for part', size:'narrow', sub:'The floor sees "waiting for part" on the machine.',
    body:`<div class="field"><label for="jwNote">Which part? (optional)</label><input class="inp" id="jwNote" maxlength="300" placeholder="e.g. Seal kit from the store"></div>`,
    footer:`<button class="btn btn-ghost" data-close>Back</button><button class="btn btn-primary" data-save>Waiting for part</button>`,
    onMount: (w, close) => { $('[data-save]', w).onclick = async () => { const note = $('#jwNote', w).value.trim(); close(); try { await jbSave(id, 'save', { stay: true }); await jbDo(id, 'wait', { note }, true); } catch (e) { /* toast shown */ } }; } });
}
const CANCEL_WHY = ['Opened by mistake', 'Twice: another job covers it', 'Machine running again, nothing to fix', 'Not an Engineering job', 'Other'];
function jbCancel(id){
  let pick = '';
  openModal({ title:'Cancel job ' + id, size:'narrow', sub:'A cancelled job goes to History with its reason. Parts waiting for the hand-over are cancelled with it.',
    body:`<div class="field"><span class="lbl">Why is it cancelled?</span><div class="row" style="gap:6px">${CANCEL_WHY.map(r => `<button type="button" class="chip big-chip" data-why="${esc(r)}">${esc(r)}</button>`).join('')}</div></div>
      <div class="field"><label for="jcWhy">More detail <span class="muted" data-why-opt>(optional)</span></label><input class="inp" id="jcWhy" maxlength="250" placeholder="e.g. EJ-02480 is the same breakdown"></div><div class="err-msg hide" data-err="jcWhy"></div>`,
    footer:`<button class="btn btn-ghost" data-close>Back</button><button class="btn btn-danger" data-save>Cancel the job</button>`,
    onMount: (w, close) => {
      $$('[data-why]', w).forEach(b => b.onclick = () => { pick = b.dataset.why; $$('[data-why]', w).forEach(x => x.classList.toggle('on', x === b));
        $('[data-why-opt]', w).textContent = pick === 'Other' ? '(say why)' : '(optional)'; });
      $('[data-save]', w).onclick = async () => {
        clearErrors(w); const more = $('#jcWhy', w).value.trim();
        if (!pick) return setErr('jcWhy', 'Pick why it is cancelled.', w);
        if (pick === 'Other' && more.length < 5) return setErr('jcWhy', 'Say why it is cancelled.', w);
        const reason = pick === 'Other' ? more : pick + (more ? ': ' + more : '');
        try { await jbDo(id, 'cancel', { reason }, true); close(); } catch (e) { setErr('jcWhy', e.message, w); } }; } });
}
function jbAddPart(id, fromPlan){
  const j = JB.one[id] || {};
  const plan = fromPlan ? (j.pm_parts || []).filter(p => p.sku && spBySku(p.sku) && !(j.parts || []).some(m => m.sku === p.sku && m.status !== 'cancelled')) : [];
  const L = plan.length ? plan.map(p => Object.assign(plNew(p.sku), { qty: num(p.qty) })) : [plNew()], opt = { id: 'jpLines' };
  openModal({ title:'Parts used on ' + id, size:'wide', sub:'One line per part. The storekeeper confirms the hand-over before the stock changes.',
    body:`${plHtml(L, opt)}<div class="err-msg hide" data-err="jpLines"></div>`,
    footer:`<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.plus} Add the parts</button>`,
    onMount: (w, close) => {
      plBind(w, L, opt);
      const sv = $('[data-save]', w);
      sv.onclick = async () => {
        clearErrors(w);
        const chk = plCheck(L, opt);
        if (chk.error) return setErr('jpLines', chk.error, w);
        sv.disabled = true;
        try { const r = await api('/webhook/engineering/api/jobs/parts', { method:'POST', body:{ id, lines: chk.lines.map(l => ({ sku: l.sku, qty: l.qty })) } });
              JB.one[id] = r.job; close(); toast(chk.lines.length === 1 ? 'Part added' : chk.lines.length + ' parts added', chk.lines.map(l => l.sku + ' × ' + l.qty).join(', '), 'ok'); render(); }
        catch (e) { setErr('jpLines', e.message, w); sv.disabled = false; }
      };
    } });
}
async function jbRemovePart(id, moveId){
  if (!await confirmDialog('Remove the part', 'Take this part off the job? It has not been handed over yet.', 'Remove')) return;
  try { const r = await api('/webhook/engineering/api/jobs/parts', { method:'POST', body:{ remove: moveId } }); JB.one[id] = r.job; toast('Part removed', '', 'ok'); render(); }
  catch (e) { toast('Could not remove it', e.message, 'err', 7000); }
}

/* ---- 131 (user 11 Dec 2026): correct or delete a finished PM (Preventive maintenance > History, or the PM itself).
     Anyone with edit rights on Preventive maintenance. A reason is required: it goes into the audit trail with the old and
     new values. Another machine: the checklist answers move to its items of the same name, the rest are answered again.
     Delete: parts handed over on it are reversed (stock goes back) after the person has seen them.
     POST /webhook/engineering/api/pm/edit {pm}, /pm/delete {pm}. */
const pmCanEdit = () => levelOf('engineering.pm') === 'edit';
const pmLateDays = j => { if (!j || !j.created_at || !j.finished_at) return 0; const a = lagosDay(j.created_at).slice(0, 10), b = lagosDay(j.finished_at).slice(0, 10);
  return Math.max(0, Math.round((new Date(a + 'T00:00:00Z') - new Date(b + 'T00:00:00Z')) / 86400000)); };
const pmLateText = n => n >= 1 ? 'Entered ' + n + ' day' + (n === 1 ? '' : 's') + ' late' : '';
// the asset's checklist with the answers carried over: the same machine keeps its answers; another machine gets the answers of the items with the same name
function pmEditItems(j, code){
  const own = j.checks || [];
  if (code === j.asset) return { items: own.map(x => ({ id: x.id, section: x.section, item: x.item, standard: x.standard })), S: chkState(own) };
  const items = jnChecklist(code), S = {}, norm = t => String(t || '').trim().replace(/\s+/g, ' ').toLowerCase();
  items.forEach(x => { const m = own.find(o => o.result && norm(o.item) === norm(x.item) && o.section === x.section) || own.find(o => o.result && norm(o.item) === norm(x.item));
    S[x.id] = m ? { result: m.result, reason: m.reason || '', note: m.note || '' } : { result: '', reason: '', note: '' }; });
  return { items, S };
}
async function pmEditOpen(id){
  if (!pmCanEdit()) return toast('Not allowed', 'Only people with edit rights on Preventive maintenance can change a PM.', 'err');
  if (!SP.list && !SP.loading) spLoad();
  if (!EQ.list && !EQ.loading) eqLoad();
  if (!PP.data || PP.data === 'loading') { try { PP.data = await api('/webhook/engineering/api/pm/plan'); } catch (e) { return toast('Could not load the checklists', e.message, 'err', 7000); } }
  let j;
  try { const r = await api('/webhook/engineering/api/jobs/one?id=' + encodeURIComponent(id)); j = r.job; } catch (e) { return toast('Could not load the PM', e.message, 'err', 7000); }
  if (!j) return toast('No such PM', 'It may have been deleted. Reload the page.', 'err');
  JB.one[id] = j;
  const st = { code: j.asset, techs: (j.technicians || []).map(t => t.enroll_id), chk: pmEditItems(j, j.asset) };
  const people = () => { const L = (SP.people || []).slice(); (j.technicians || []).forEach(t => { if (!L.some(p => p.enroll_id === t.enroll_id)) L.push({ enroll_id: t.enroll_id, name: t.name }); });
    return L.sort((a, b) => a.name.localeCompare(b.name)); };
  const late = pmLateText(pmLateDays(j));
  const close = openModal({
    title: 'Edit PM ' + j.job_id, size: 'wide',
    sub: (j.asset_name || j.machine_name || '') + ' · ' + lagosDate(j.finished_at) + (late ? ' · ' + late : ''),
    body: `<div class="notice info" style="margin-bottom:12px">${I.info}<div>Change what was recorded wrongly, then say why. The old and new values and your reason go into the audit trail.</div></div>
      <div class="field"><label for="peAsset">Machine or equipment</label><input class="inp" id="peAsset" list="peAssets" value="${esc((j.asset_name || '') + ' (' + j.asset + ')')}"><datalist id="peAssets">${spAssetOptions()}</datalist>
        <div class="hint">${I.info}<span>Another machine: the checklist answers move to its items with the same name; answer the rest.</span></div></div>
      <div class="grid g3"><div class="field"><label for="peDate">Date</label><input class="inp" type="date" id="peDate" value="${esc(lagosDate(j.finished_at))}" max="${todayIso()}"></div>
        <div class="field"><label for="peT0">Started</label><input class="inp" type="time" id="peT0" value="${esc(j.started_at ? lagosTime(j.started_at) : '')}"></div>
        <div class="field"><label for="peT1">Finished</label><input class="inp" type="time" id="peT1" value="${esc(lagosTime(j.finished_at))}"><div class="hint">${I.info}<span>Earlier than the start? Then it is the next day.</span></div></div></div>
      <div class="field"><span class="lbl">Who did it?</span><div class="row" id="pePeople" style="gap:6px;flex-wrap:wrap"></div></div>
      <div id="peChkWrap"></div>
      <div class="field"><label for="peDone">What was done${(j.checks || []).length ? ' (besides the checklist)' : ''}</label><textarea class="inp" id="peDone" rows="3" maxlength="2000">${esc(j.work_done === 'PM checklist completed.' ? '' : (j.work_done || ''))}</textarea></div>
      <div class="field"><label for="peWhy">Why is it being changed? (needed)</label><input class="inp" id="peWhy" maxlength="300" placeholder="e.g. Wrong machine picked: it was the FBD 200"></div>
      <div class="err-msg hide" data-err="peWhy"></div>`,
    footer: `<button class="btn btn-danger" data-del style="margin-right:auto">Delete PM</button><button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Save changes</button>`,
    onMount(w){
      const drawPeople = () => { $('#pePeople', w).innerHTML = people().map(p => `<button type="button" class="chip ${st.techs.includes(p.enroll_id) ? 'on' : ''}" data-pe-tech="${esc(p.enroll_id)}">${esc(p.name)}</button>`).join('');
        $$('[data-pe-tech]', w).forEach(b => b.onclick = () => { const k = b.dataset.peTech; st.techs = st.techs.includes(k) ? st.techs.filter(x => x !== k) : st.techs.concat(k); b.classList.toggle('on'); }); };
      const drawChk = () => { const c = st.chk, box = $('#peChkWrap', w);
        box.innerHTML = c.items.length ? `<div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>PM checklist</h3><div class="sub">Change an answer, or answer the items the new machine adds.</div></div></div><div class="card-b" id="peChk"></div></div>`
          : `<div class="small muted" style="margin-bottom:12px">${st.code === j.asset ? 'This PM has no checklist answers.' : 'This machine has no PM checklist: say what was done below.'}</div>`;
        if (c.items.length) { $('#peChk', w).innerHTML = chkHtml(c.items, c.S, ''); chkBind($('#peChk', w), c.items, c.S, ''); } };
      drawPeople(); drawChk();
      if (!SP.people || !SP.people.length) setTimeout(drawPeople, 1500);   // the people arrive with the spares list
      $('#peAsset', w).onchange = () => { const code = spAssetFrom($('#peAsset', w).value);
        if (!(EQ.list || []).some(x => x.code === code && x.status === 'Active')) return;
        st.code = code; st.chk = pmEditItems(j, code); drawChk(); };
      $('[data-save]', w).onclick = async () => {
        clearErrors(w);
        const code = spAssetFrom($('#peAsset', w).value), date = $('#peDate', w).value, t0 = $('#peT0', w).value, t1 = $('#peT1', w).value, why = $('#peWhy', w).value.trim();
        if (!(EQ.list || []).some(x => x.code === code && x.status === 'Active')) return setErr('peWhy', 'Choose the machine or equipment from the list.', w);
        if (code !== st.code) { st.code = code; st.chk = pmEditItems(j, code); drawChk(); return setErr('peWhy', 'The checklist changed with the machine: check the answers, then save.', w); }
        if (!date || !t1) return setErr('peWhy', 'Enter the date and the finish time.', w);
        if (!st.techs.length) return setErr('peWhy', 'Pick who did the PM.', w);
        if (why.length < 10) return setErr('peWhy', 'Say why the PM is being changed (at least 10 characters).', w);
        const pm = { id: j.job_id, reason: why, asset: code, technicians: st.techs, work_done: $('#peDone', w).value.trim(),
                     started_at: t0 ? jnIso(date, t0) : jnIso(date, t1), finished_at: t0 ? jnFinishIso(date, t0, t1) : jnIso(date, t1) };
        if (new Date(pm.finished_at) > new Date(Date.now() + 5 * 60000)) return setErr('peWhy', 'The finish time is in the future.', w);
        if (st.chk.items.length) { const c = chkCheck(st.chk.items, st.chk.S, true); if (c.error) return setErr('peWhy', c.error, w); pm.checks = c.checks; }
        else if (pm.work_done.length < 5) return setErr('peWhy', 'Say what was done.', w);
        const b = $('[data-save]', w); b.disabled = true;
        try { const r = await api('/webhook/engineering/api/pm/edit', { method: 'POST', body: { pm } });
              close(); JB.one[j.job_id] = r.job; PM.data = null; JB.chk = null;
              toast(r.unchanged ? 'Nothing changed' : 'PM changed', r.unchanged ? '' : (r.changed || []).join('; '), r.unchanged ? '' : 'ok', 7000); render(); }
        catch (e) { setErr('peWhy', e.message, w); b.disabled = false; }
      };
      $('[data-del]', w).onclick = () => { close(); pmDeleteOpen(j); };
    }
  });
}
async function pmDeleteOpen(j, partsSeen, why0){
  const parts = partsSeen || [];
  const close = openModal({
    title: 'Delete PM ' + j.job_id, size: 'narrow',
    body: `<div>Delete <b>${esc(j.job_id)}</b> (${esc(j.asset_name || j.machine_name || '')}, ${esc(lagosDate(j.finished_at))})? It leaves PM history and PM effectiveness, and the next PM date goes back to the PM before it.
        The record is kept in the audit trail with your reason.</div>
      ${parts.length ? `<div class="notice warn" style="margin-top:12px">${I.alert}<div><b>These parts will be reversed</b> (handed over: the stock goes back; waiting for the storekeeper: cancelled):
        <ul style="margin:6px 0 0;padding-left:18px">${parts.map(p => `<li>${esc(p.sku + ' ' + (p.name || ''))} x ${num(p.qty)} ${esc(p.unit || '')} <span class="muted">(${esc(p.entry)}, ${p.status === 'issued' ? 'handed over' : 'waiting'})</span></li>`).join('')}</ul></div></div>` : ''}
      <div class="field" style="margin-top:12px"><label for="pdWhy">Why is it being deleted? (needed)</label><input class="inp" id="pdWhy" maxlength="300" placeholder="e.g. Entered twice by mistake" value="${esc(why0 || '')}"></div>
      <div class="err-msg hide" data-err="pdWhy"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-danger" data-ok>${parts.length ? 'Delete and reverse the parts' : 'Delete PM'}</button>`,
    onMount(w){
      $('[data-ok]', w).onclick = async () => {
        clearErrors(w);
        const why = $('#pdWhy', w).value.trim();
        if (why.length < 10) return setErr('pdWhy', 'Say why the PM is being deleted (at least 10 characters).', w);
        const b = $('[data-ok]', w); b.disabled = true;
        try { const r = await api('/webhook/engineering/api/pm/delete', { method: 'POST', body: { pm: { id: j.job_id, reason: why, parts_ok: parts.length > 0 } } });
              close(); delete JB.one[j.job_id]; PM.data = null; JB.board = null; SP.list = null;
              toast('PM deleted', j.job_id + (r.reversed ? ' · ' + r.reversed + ' part(s) reversed' : '') + (r.cancelled ? ' · ' + r.cancelled + ' hand-over(s) cancelled' : ''), 'ok', 7000);
              if (/^\/(pm\/)?jobs\//.test(currentPath())) go('/pm/history'); else render(); }
        catch (e) {
          if (e.data && e.data.needs_parts_ok && !parts.length) { close(); return pmDeleteOpen(j, e.data.parts || [], why); }   // show the parts first
          setErr('pdWhy', e.message, w); b.disabled = false;
        }
      };
    }
  });
}

/* ---- a job without a call: one page, "New job" (7 Nov 2026, user: the job types are a fix or a preventive maintenance).
     First what it is: a Fix (something broke: what failed, what was done) or Preventive (the checklist and the parts).
     Then when: Starting now (filled in on the job when you finish) or Already finished (everything here, in one go).
     A PM is usually written up afterwards, so Preventive starts on "Already finished" and its times are optional
     (the checklist and the parts are what matter); a fix needs its times (they give the repair time).
     /jobs/new (?type=preventive, ?asset=), /jobs/record (a fix already finished), /pm/record (a PM).
   A call from the floor is only ever started from the call itself ("I'm coming", then "Start job"). */
const lagosDate = iso => lagosDay(iso).slice(0, 10), lagosTime = iso => lagosDay(iso).slice(11, 16);
// a Lagos date and "HH:MM" -> ISO time; a finish time earlier than the start is the next day
const jnIso = (date, time) => date && time ? date + 'T' + time + ':00+01:00' : '';
function jnFinishIso(date, t0, t1){
  if (!date || !t1) return '';
  if (t0 && t1 < t0) { const d = new Date(date + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); return jnIso(d.toISOString().slice(0, 10), t1); }
  return jnIso(date, t1);
}
function jnChecklist(code){ const c = ((PP.data && PP.data.checklists) || []).find(x => x.asset === code); return c ? c.items : []; }
// 132: a machine's Parts list also holds every part handed over for it; a PM is filled in with the parts added by hand that are due
// (no "how often", or the next change within the window of Settings). The stock check still looks at all of them.
function ppDueAtPm(p, win){ if (p.from === 'used') return false; if (!p.every_n || !p.next_change) return true;
  const lim = new Date(todayIso() + 'T12:00:00Z'); lim.setUTCDate(lim.getUTCDate() + (+win || 14)); return p.next_change <= lim.toISOString().slice(0, 10); }
function jnPlanParts(code){ const x = ((PM.data && PM.data.due) || []).find(r => r.asset === code);
  return ((x && x.parts) || []).filter(p => p.sku && spBySku(p.sku) && ppDueAtPm(p, PM.data && PM.data.window_days)); }
function viewJobNew(ctx){
  ctx = ctx || {};
  const qs = new URLSearchParams(currentPath().split('?')[1] || '');
  if (!EQ.list && !EQ.loading) eqLoad();
  if (!SP.list && !SP.loading) spLoad();
  if (!JB.board && !JB.loading) jbLoad();
  const draftKey = currentPath().split('?')[0] + '?' + (qs.get('asset') || '');
  if (!JB.draft || JB.draft.key !== draftKey) {
    const kind = ctx.pm ? 'pm' : 'fix';   // 114: New job is a fix only
    JB.draft = { key: draftKey, kind, when: kind === 'pm' || ctx.mode === 'record' ? 'record' : 'start',
      cat: '', parts: [plNew()], partsFor: '', techs: [], asset: qs.get('asset') || '', note: '', work: '', chk: null, date: todayIso(), t0: '', t1: '' };
  }
  const d = JB.draft, cats = (JB.board && JB.board.failure_categories) || [], me = jbMe();
  const isPm = d.kind === 'pm', mode = d.when;
  if (isPm && !PP.data) { PP.data = 'loading'; ppLoad(); }
  if (isPm && !PM.data) { PM.data = 'loading'; pmLoad(); }
  const fromPm = ctx.pm || (JB.backTo && /^\/pm/.test(JB.backTo));
  const backPath = fromPm ? '/pm' : JB.backTo && /^\/(jobs|checks)/.test(JB.backTo) ? JB.backTo : '/jobs?tab=open';
  const where = { back: backPath, label: BACK_LABEL(backPath), crumb: fromPm ? 'Preventive maintenance' : 'Maintenance' };
  const back = `<a class="btn btn-ghost btn-sm" href="#${where.back}">${I.chevL} ${esc(where.label)}</a>`;
  const assetCode = spAssetFrom(d.assetText != null ? d.assetText : d.asset);
  const items = isPm && mode === 'record' && eqByCode(assetCode) ? jnChecklist(assetCode) : [];
  if (isPm && mode === 'record' && (!d.chk || d.chk.asset !== assetCode)) d.chk = { asset: assetCode, S: chkState(items) };
  if (isPm && mode === 'record' && eqByCode(assetCode) && d.partsFor !== assetCode && PM.data && PM.data !== 'loading' && !d.parts.some(l => l.sku)) {
    const due = jnPlanParts(assetCode); if (due.length) d.parts = due.map(p => Object.assign(plNew(p.sku), { qty: num(p.qty) })); d.partsFor = assetCode;
  }
  const title = ctx.pm ? 'Start or record a PM' : 'New job';
  const sub = 'Pick what it is and when. A call from the floor is taken from Calls, not here.';
  const people = (SP.people || []).filter(p => p.enroll_id !== me.enroll_id);
  const popt = { id: 'jnLines', optional: true };
  const timeBoxes = mode === 'record' ? `<div class="grid g3 jn-when">
      <div class="field"><label for="jnDate">Date</label><input class="inp" type="date" id="jnDate" value="${esc(d.date)}" max="${todayIso()}"></div>
      <div class="field"><label for="jnT0">Started${isPm ? ' (optional)' : ''}</label><input class="inp" type="time" id="jnT0" value="${esc(d.t0)}"></div>
      <div class="field"><label for="jnT1">Finished${isPm ? ' (optional)' : ''}</label><input class="inp" type="time" id="jnT1" value="${esc(d.t1)}"><div class="hint">${I.info}<span>Earlier than the start? Then it is the next day.</span></div></div></div>` : '';
  const pmLoading = isPm && mode === 'record' && (!PP.data || PP.data === 'loading');
  const seg = (k, opts) => `<div class="seg">${opts.map(([v, l]) => `<button type="button" class="${d[k] === v ? 'on' : ''}" data-${k}="${v}">${l}</button>`).join('')}</div>`;
  const what = isPm ? (mode === 'start' ? 'A PM starting now: the job opens with its checklist, fill it in as you go.' : 'A PM already done: answer the checklist and tick the parts used. The times are optional.')
                    : (mode === 'start' ? 'A fix starting now: the job opens, fill in what failed and what was done when you finish.' : 'A fix already done: what failed, what was done, and when.');
  return {
    title, crumb: where.crumb, keepScroll: true,
    html: back + pageHead(title, sub) + `
    <form id="jnForm" novalidate>
      ${ctx.pm ? '' : `<div class="small muted" style="margin-bottom:10px">A fix (something broke). A preventive maintenance is started or recorded in Preventive maintenance.</div>`}
      <div class="field"><span class="lbl">When?</span>${seg('when', [['start', 'Starting now'], ['record', 'Already finished']])}<div class="tiny muted" style="margin-top:6px">${esc(what)}</div></div>
      <div class="field"><label for="jnAsset">Which machine or equipment?</label><input class="inp" id="jnAsset" list="jnAssets" value="${esc(d.assetText != null ? d.assetText : (d.asset && eqByCode(d.asset) ? eqByCode(d.asset).name + ' (' + d.asset + ')' : ''))}" placeholder="Type to search: compressor, Kunlong, AHU 1.4..."><datalist id="jnAssets">${spAssetOptions()}</datalist></div>
      ${!isPm && mode === 'record' ? `<div class="field"><span class="lbl">What failed? <span class="tiny muted">one or more</span></span><div class="row" style="gap:8px">${catChips(cats, d.cat, '')}</div></div>` : ''}
      ${mode === 'start' && !isPm ? `<div class="field"><label for="jnNote">What is wrong? (optional)</label><input class="inp" id="jnNote" maxlength="500" value="${esc(d.note || '')}" placeholder="e.g. Belt slipping on the conveyor"></div>` : ''}
      ${pmLoading ? '<div class="small muted" style="margin-bottom:12px">Loading the checklist...</div>' : ''}
      ${isPm && mode === 'record' && !pmLoading && eqByCode(assetCode) && !items.length ? `<div class="small muted" style="margin-bottom:12px">This equipment has no PM checklist yet: say what was done below.</div>` : ''}
      ${items.length ? `<div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>PM checklist</h3><div class="sub">${CHK_HOW}</div></div></div><div class="card-b" id="jnChk">${chkHtml(items, d.chk.S, '')}</div></div>` : ''}
      ${!isPm && mode === 'record' ? `<div class="field"><label for="jnCause">Cause</label><input class="inp" id="jnCause" maxlength="1000" value="${esc(d.cause || '')}" placeholder="e.g. Air cylinder seal worn"></div>` : ''}
      ${mode === 'record' ? `<div class="field"><label for="jnDone">${items.length ? 'Anything else done? (optional)' : 'What was done?'}</label><textarea class="inp" id="jnDone" rows="3" maxlength="2000" placeholder="${isPm ? 'e.g. Greased the bearings, changed the belts' : 'e.g. Re-tensioned the belt and topped up the oil'}">${esc(d.work || '')}</textarea></div>` : ''}
      ${people.length ? `<div class="field"><span class="lbl">Who else ${mode === 'start' ? 'is working on it' : 'worked on it'}? (optional: leave it if it is only you)</span><div class="row" style="gap:6px">${people.map(p => `<button type="button" class="chip ${d.techs.includes(p.enroll_id) ? 'on' : ''}" data-tech="${esc(p.enroll_id)}">${esc(p.name)}</button>`).join('')}</div></div>` : ''}
      ${mode === 'record' ? `<div class="field"><span class="lbl">Parts used <span class="muted" style="font-weight:500">(optional; the storekeeper confirms the hand-over)</span></span>${plHtml(d.parts, popt)}
        ${isPm && d.partsFor === assetCode && d.parts.some(l => l.sku) ? `<div class="tiny muted" style="margin-top:4px">Filled in from the machine's Parts: change what was not used.</div>` : ''}</div>` : ''}
      ${timeBoxes}
      <div class="err-msg hide" data-err="jnDone"></div>
    </form>
    <div class="row job-actions" style="gap:10px"><button class="btn btn-primary btn-lg" id="jnGo">${mode === 'start' ? (isPm ? 'Start the PM' : 'Start the fix') : (isPm ? 'Save the PM' : 'Save the fix')}</button></div>`,
    bind(){
      $$('[data-kind]').forEach(b => b.onclick = () => { keep(); if (d.kind === b.dataset.kind) return; d.kind = b.dataset.kind; if (d.kind === 'pm') d.when = 'record'; d.chk = null; d.partsFor = ''; render(); });
      $$('[data-when]').forEach(b => b.onclick = () => { keep(); d.when = b.dataset.when; render(); });
      $$('[data-cat]').forEach(b => b.onclick = () => { b.classList.toggle('on'); d.cat = catPicked(); });   // 133: one or more
      $$('[data-tech]').forEach(b => b.onclick = () => { const k = b.dataset.tech; d.techs = d.techs.includes(k) ? d.techs.filter(x => x !== k) : d.techs.concat(k); b.classList.toggle('on'); });
      function keep(){ const a = $('#jnAsset'); if (a) d.assetText = a.value; [['#jnNote', 'note'], ['#jnDone', 'work'], ['#jnCause', 'cause'], ['#jnDate', 'date'], ['#jnT0', 't0'], ['#jnT1', 't1']].forEach(([id, k]) => { const el = $(id); if (el) d[k] = el.value; }); }
      ['#jnNote', '#jnDone', '#jnCause', '#jnDate', '#jnT0', '#jnT1'].forEach(id => { const el = $(id); if (el) el.addEventListener('input', keep); });
      const a = $('#jnAsset');
      if (a) { a.addEventListener('input', keep); if (isPm && mode === 'record') a.addEventListener('change', () => { keep(); render(); }); }
      if (items.length) chkBind($('#jnChk'), items, d.chk.S, '');
      if (mode === 'record') plBind(document, d.parts, popt);
      $('#jnGo').onclick = async () => {
        keep(); clearErrors(document);
        const asset = spAssetFrom(a ? a.value : '');
        if (!(EQ.list || []).some(x => x.code === asset && x.status === 'Active')) return setErr('jnDone', 'Choose the machine or equipment from the list.');
        const type = isPm ? 'preventive' : 'breakdown';
        const job = { asset, type, technicians: d.techs, done: mode === 'record' };
        if (mode === 'start') job.note = String(d.note || '').trim();
        else {
          if (!isPm && !d.cat) return setErr('jnDone', 'Pick what failed.');
          if (!isPm && String(d.cause || '').trim().length < 3) return setErr('jnDone', 'Say what caused it.');
          if (items.length) { const c = chkCheck(items, d.chk.S, true); if (c.error) return setErr('jnDone', c.error); job.checks = c.checks; }
          if (String(d.work || '').trim().length < 5 && !items.length) return setErr('jnDone', 'Say what was done.');
          if (!d.date) return setErr('jnDone', 'Enter the date.');
          if (!isPm && (!d.t0 || !d.t1)) return setErr('jnDone', 'Enter the start and finish times (they give the repair time).');
          if (!!d.t0 !== !!d.t1) return setErr('jnDone', 'Enter both times, or neither.');
          if (d.t0) { job.started_at = jnIso(d.date, d.t0); job.finished_at = jnFinishIso(d.date, d.t0, d.t1); }
          else { const t = d.date === todayIso() ? new Date().toISOString() : jnIso(d.date, '12:00'); job.started_at = t; job.finished_at = t; }     // a PM without times
          if (new Date(job.finished_at) > new Date(Date.now() + 5 * 60000)) return setErr('jnDone', 'The finish time is in the future.');
          const chk = plCheck(d.parts, popt);
          if (chk.error) return setErr('jnDone', 'Parts: ' + chk.error);
          Object.assign(job, { failure_category: isPm ? '' : d.cat, cause: isPm ? '' : String(d.cause || '').trim(), work_done: String(d.work || '').trim(), parts: chk.lines.map(p => ({ sku: p.sku, qty: p.qty })) });
        }
        $('#jnGo').disabled = true;
        try { let r;
              try { r = await api('/webhook/engineering/api/jobs/start', { method:'POST', body:{ job } }); }
              catch (e) {   // 133: the same job saved a moment ago (Back, then Save): ask before saving it again
                if (!/^Already saved/.test(e.message)) throw e;
                if (!(await confirmDialog('Saved already?', esc(e.message), 'Save again'))) { $('#jnGo').disabled = false; return; }
                r = await api('/webhook/engineering/api/jobs/start', { method:'POST', body:{ job: Object.assign({}, job, { again: true }) } });
              }
              JB.draft = null; JB.one[r.job.job_id] = r.job; AP = {};
              if (isPm) PM.data = null;
              toast(mode === 'record' ? (isPm ? 'PM recorded' : 'Fix recorded') : (isPm ? 'PM started' : 'Fix started'), r.job.job_id + (mode === 'record' ? ' · back to ' + where.label : ''), 'ok');
              JB.board = null; jbLoad(true);
              // 133: the filled form is replaced in the browser history, so Back does not open it again
              if (mode === 'record') goDone(where.back); else { JB.backTo = fromPm ? '/pm' : '/jobs?tab=open'; goDone((fromPm ? '/pm/jobs/' : '/jobs/') + r.job.job_id); } }
        catch (e) { setErr('jnDone', e.message); $('#jnGo').disabled = false; }
      };
    },
  };
}
route('/pm/record', () => viewJobNew({ pm: true }));

/* ---- past PMs from old records (Engineering Manager): one date, several machines at once. No checklist; marked "backfilled". */
let BF = { date: '', picked: [], f: { type: '', area: '', asset: '' }, q: '', work: '', techs: [] };
function viewBackfill(){
  if (!EQ.list && !EQ.loading) eqLoad();
  if (!SP.list && !SP.loading) spLoad();
  if (!PM.data) { PM.data = 'loading'; pmLoad(); }
  const back = `<a class="btn btn-ghost btn-sm" href="#/pm">${I.chevL} Preventive maintenance</a>`;
  if (levelOf('engineering.jobs') !== 'edit') return { title:'Record past PMs', crumb:'Preventive maintenance', html: back + `<div class="card" style="margin-top:12px"><div class="card-b">${emptyState('alert', 'Only the Engineering Manager records past PMs', '')}</div></div>` };
  const due = (PM.data && PM.data.due) || [];
  if (!EQ.list || PM.data === 'loading') return { title:'Record past PMs', crumb:'Preventive maintenance', html: back + `<div class="card" style="margin-top:12px"><div class="card-b small muted">Loading...</div></div>` };
  const q = BF.q.trim().toLowerCase();
  const shown = due.filter(x => fltMatch(BF.f, x.asset) && (!q || (x.name + ' ' + x.asset + ' ' + (x.area || '')).toLowerCase().includes(q)));
  return { title:'Record past PMs', crumb:'Preventive maintenance', keepScroll: true,
    html: back + pageHead('Record past PMs', 'PMs done before the system, from the old sheets or paper. Pick the date, tick every machine done that day, and save. Each becomes a finished PM (no checklist). Machines that already have a PM that day are skipped.') + `
    <div class="card" style="margin-bottom:14px"><div class="card-b"><div class="grid g2">
      <div class="field"><label for="bfDate">Date of the PM</label><input class="inp" type="date" id="bfDate" max="${todayIso()}" value="${esc(BF.date)}"></div>
      <div class="field"><label for="bfWork">What was done (optional)</label><input class="inp" id="bfWork" maxlength="500" value="${esc(BF.work)}" placeholder="PM done (recorded from old records)."></div></div>
      ${(SP.people || []).length ? `<div class="field"><span class="lbl">Who did it (optional)</span><div class="row" style="gap:6px">${SP.people.map(p => `<button type="button" class="chip ${BF.techs.includes(p.enroll_id) ? 'on' : ''}" data-bftech="${esc(p.enroll_id)}">${esc(p.name)}</button>`).join('')}</div></div>` : ''}
    </div></div>
    <div class="card"><div class="card-b filter-bar" style="border-bottom:1px solid var(--line-2);padding:14px 18px"><div class="row" style="gap:8px;flex-wrap:wrap">
        <div class="search filter-search"><span class="ic">${I.search}</span><input class="inp" id="bfQ" style="padding-left:34px;border-radius:20px" placeholder="Search" value="${esc(BF.q)}"></div>${fltHtml(BF.f, 'bff')}
        <button class="btn btn-ghost btn-sm" id="bfAll">Tick all shown</button><button class="btn btn-ghost btn-sm" id="bfNone">Clear</button></div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th style="width:40px"></th><th>Equipment</th><th>Type</th><th>Area</th><th>Last PM</th></tr></thead>
        <tbody>${shown.map(x => `<tr><td><input type="checkbox" data-bf="${esc(x.asset)}" ${BF.picked.includes(x.asset) ? 'checked' : ''} aria-label="${esc(x.name)}"></td>
          <td data-label="Equipment" class="strong">${esc(x.name)}<div class="tiny muted mono">${esc(x.asset)}</div></td><td data-label="Type" class="small">${esc(x.type)}</td>
          <td data-label="Area" class="small">${esc(x.area || '')}</td><td data-label="Last PM" class="small">${esc(x.last_pm || '--')}</td></tr>`).join('') || '<tr><td colspan="5" class="muted" style="padding:16px">Nothing matches.</td></tr>'}</tbody></table></div>
      <div class="card-b row between" style="border-top:1px solid var(--line-2);flex-wrap:wrap;gap:10px"><span class="small"><b id="bfN">${BF.picked.length}</b> ticked</span>
        <span class="err-msg hide" data-err="bfSave"></span><button class="btn btn-primary" id="bfSave">${I.check} Save the PMs</button></div></div>`,
    bind(){
      fltBind(BF.f, 'bff', render);
      const q = $('#bfQ'); if (q) q.addEventListener('input', debounce(e => { BF.q = e.target.value; render(); const el = $('#bfQ'); if (el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 200));
      $('#bfDate').onchange = e => { BF.date = e.target.value; };
      $('#bfWork').oninput = e => { BF.work = e.target.value; };
      $$('[data-bftech]').forEach(b => b.onclick = () => { const k = b.dataset.bftech; BF.techs = BF.techs.includes(k) ? BF.techs.filter(x => x !== k) : BF.techs.concat(k); b.classList.toggle('on'); });
      const count = () => { $('#bfN').textContent = BF.picked.length; };
      $$('[data-bf]').forEach(c => c.onchange = () => { const k = c.dataset.bf; BF.picked = c.checked ? BF.picked.concat(k) : BF.picked.filter(x => x !== k); count(); });
      $('#bfAll').onclick = () => { BF.picked = Array.from(new Set(BF.picked.concat(shown.map(x => x.asset)))); render(); };
      $('#bfNone').onclick = () => { BF.picked = []; render(); };
      $('#bfSave').onclick = async () => {
        clearErrors(document);
        if (!BF.date) return setErr('bfSave', 'Pick the date of the PM.');
        if (!BF.picked.length) return setErr('bfSave', 'Tick the machines done that day.');
        if (BF.picked.length > 80) return setErr('bfSave', 'At most 80 machines at once.');
        if (!await confirmDialog('Record past PMs', `Record a PM on <b>${esc(BF.date)}</b> for <b>${BF.picked.length}</b> machine${BF.picked.length === 1 ? '' : 's'}?`, 'Save')) return;
        $('#bfSave').disabled = true;
        try { const r = await api('/webhook/engineering/api/jobs/backfill', { method:'POST', body:{ backfill:{ date: BF.date, assets: BF.picked, work_done: BF.work.trim(), technicians: BF.techs } } });
              toast(r.added.length + ' PM' + (r.added.length === 1 ? '' : 's') + ' recorded', r.skipped.length ? r.skipped.length + ' already had a PM that day: ' + r.skipped.join(', ') : '', 'ok', 7000);
              BF.picked = []; PM.data = null; AP = {}; render(); }
        catch (e) { setErr('bfSave', e.message); $('#bfSave').disabled = false; }
      };
    } };
}
route('/pm/backfill', () => { location.replace('#/pm/record'); return { title: 'Record a PM', crumb: 'Preventive maintenance', html: '' }; });   // 4 Dec 2026: one way to record a PM (viewBackfill kept, unused)

/* ---- machine names from the daily packaging report (round 3; the upload and the hand entry were taken out 3 Nov 2026: the
   e-mail listener and Home > Daily production read the files). The report e-mail adds its machine stops by itself; a stop
   whose machine name the register does not know waits here until the manager chooses the machine once (remembered on the machine).
   GET /webhook/engineering/api/jobs/report/waiting, POST /jobs/report/machine {name, code}. */
/* 133 (user 12 Dec 2026): numbers on the menu and the tabs where something waits for someone to act.
   One call (engineering/api/todo, okl_eng_todo); looked up again after a minute, or 15 s after moving to another page. */
let TODO = { d: null, at: 0, busy: false };
function todoLoad(){
  if (TODO.busy) return; TODO.busy = true;
  api('/webhook/engineering/api/todo').then(d => { const was = JSON.stringify(TODO.d); TODO.d = d || {}; TODO.at = Date.now(); if (JSON.stringify(TODO.d) !== was) render(); })
    .catch(() => { TODO.at = Date.now(); }).finally(() => { TODO.busy = false; });
}
function todo(k, maxAge){
  if (!TODO.at || Date.now() - TODO.at > (maxAge || 60000)) todoLoad();
  return +((TODO.d || {})[k]) || 0;
}
window.addEventListener('hashchange', () => { if (TODO.at && Date.now() - TODO.at > 15000) todoLoad(); });
// a number on a tab: orange when something waits for action
const tabN = (n, warn) => n ? ` <span class="badge ${warn === false ? '' : 'b-warn'}" style="padding:1px 7px">${n}</span>` : '';
const canEq = () => levelOf('engineering.equipment') === 'edit';
const canSpEdit = () => levelOf('engineering.spares') === 'edit';
let RP = { waiting: null, waitPick: {}, at: 0, busy: false };     // waiting: issues from the e-mailed report whose machine name is unknown (028)
async function rpWaitingLoad(){ try { RP.waiting = (await api('/webhook/engineering/api/jobs/report/waiting')).waiting || []; } catch (e) { RP.waiting = []; } RP.at = Date.now(); render(); }
// how many machine names from the daily report wait for the manager (the badge on Settings); looked up again every 10 minutes
function rpWaitingCount(){
  if (levelOf('engineering.jobs') !== 'edit') return 0;
  if (RP.waiting === null || (RP.at && Date.now() - RP.at > 10 * 60000 && !RP.busy)) { if (RP.waiting === null) RP.waiting = []; RP.busy = true; rpWaitingLoad().finally(() => { RP.busy = false; }); }
  return new Set((RP.waiting || []).map(w => rpNorm(w.machine))).size;
}
const rpNorm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
function viewReport(){
  if (!EQ.list && !EQ.loading) eqLoad();
  rpWaitingCount();
  const back = settingsTabs('names');
  if (levelOf('engineering.jobs') !== 'edit') return { title:'Daily report machine names', crumb:'Setup', html: pageHead('Settings') + `<div class="card" style="margin-top:12px"><div class="card-b">${emptyState('alert', 'Only the Engineering Manager chooses machines for the daily report', '')}</div></div>` };
  const opts = cur => `<option value="">Choose the machine...</option>` + (EQ.list || []).filter(a => a.status === 'Active' && ['Machine', 'Line', 'Utility'].includes(a.type)).sort((a, b) => a.name.localeCompare(b.name))
    .map(a => `<option value="${esc(a.code)}" ${a.code === cur ? 'selected' : ''}>${esc(a.name)}</option>`).join('');
  // issues from the e-mail that wait for a machine: one row per machine name as the report writes it
  const groups = [];
  for (const w of RP.waiting || []) { const k = rpNorm(w.machine); let g = groups.find(x => x.key === k); if (!g) groups.push(g = { key: k, name: w.machine || '', items: [] }); g.items.push(w); }
  const waitCard = groups.length ? `<div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>From the e-mail: choose the machine</h3>
      <div class="sub">The OKL report names a machine the register does not know. Choose it once: the name is remembered and its issues are added.</div></div></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name in the report</th><th>Issues</th><th>Machine</th><th></th></tr></thead><tbody>${groups.map((g, i) => `<tr>
      <td data-label="Name in the report"><b>"${esc(g.name || '(none)')}"</b></td>
      <td data-label="Issues" class="small">${g.items.slice(0, 4).map(x => `${esc(String(x.day).slice(0, 10))} · ${esc(x.product)} · ${esc(x.text)} (${x.minutes} min)`).join('<br>')}${g.items.length > 4 ? `<br><span class="muted">and ${g.items.length - 4} more</span>` : ''}</td>
      <td data-label="Machine"><select class="inp" data-rp-wait="${i}" style="min-width:190px">${opts(RP.waitPick[g.key] || '')}</select></td>
      <td><button class="btn btn-primary btn-sm" data-rp-wait-save="${i}" ${RP.waitPick[g.key] ? '' : 'disabled'}>Save</button><span class="err-msg hide" data-err="rpWait${i}"></span></td></tr>`).join('')}</tbody></table></div></div>` : '';
  return { title:'Daily report machine names', crumb:'Setup', keepScroll: true,
    html: pageHead('Settings', 'The numbers behind the Engineering rules, and the machine names of the daily packaging report.') + back
      + `<div class="small muted" style="margin-bottom:12px">Since Machine issues started (Nov 2026), the OKL report's machine stops wait in My tasks (Machine issues) beside Engineering's daily activity report; they become jobs here when they are moved from there, filled from your report where it covers them. Before that, the e-mail added them by itself; a machine name of those earlier days that the register does not know waits here until you choose the machine once.</div>`
      + (waitCard || `<div class="card"><div class="card-b">${emptyState('check', 'No machine names waiting', 'Every machine in the report was recognised.')}</div></div>`),
    bind(){
      $$('[data-rp-wait]').forEach(sel => sel.onchange = () => { RP.waitPick[groups[+sel.dataset.rpWait].key] = sel.value; render(); });
      $$('[data-rp-wait-save]').forEach(b => b.onclick = async () => {
        const i = +b.dataset.rpWaitSave, g = groups[i], code = RP.waitPick[g.key];
        if (!code) return;
        clearErrors(document); b.disabled = true;
        try {
          const r = await api('/webhook/engineering/api/jobs/report/machine', { method:'POST', body:{ name: g.name, code } });
          const s = r.sync || {}, n = (s.added || 0) + (s.history || 0);
          toast('"' + g.name + '" is ' + ((eqByCode(code) || {}).name || code), n ? n + ' issue' + (n === 1 ? '' : 's') + ' added' + (s.added ? ', ' + s.added + ' for technicians to fill in' : ' as history') + '.' : 'Remembered.', 'ok', 6000);
          delete RP.waitPick[g.key]; JB.board = null; PM.data = null; await rpWaitingLoad();
        } catch (e) { setErr('rpWait' + i, e.message); b.disabled = false; }
      });
    } };
}

/* ---- history */
async function jbLoadHistory(){
  try { const q = new URLSearchParams(); if (JB.histFrom) q.set('from', JB.histFrom); if (JB.histTo) q.set('to', JB.histTo); if (JB.histType) q.set('type', JB.histType);
        const r = await api('/webhook/engineering/api/jobs/history?' + q.toString()); JB.history = r.jobs || []; }
  catch (err) { JB.history = { error: err.message }; }
  render();
}
function jbHistShown(){ return (Array.isArray(JB.history) ? JB.history : []).filter(j => fltMatch(JB.hf, j.asset)); }
function viewJobsHistory(){
  if (!JB.board && !JB.loading) jbLoad();
  if (!EQ.list && !EQ.loading) eqLoad();
  JB.hf = JB.hf || { type: '', area: '', asset: '' };
  if (!JB.history) { JB.history = 'loading'; jbLoadHistory(); }
  const h = JB.history, head = pageHead('Calls and jobs', 'Every job, newest first (the last 30 days unless you pick dates).', Array.isArray(h) ? dlButton('jbHistoryDownload()') : '') + jbTabs('history')
    + `<div class="row" style="gap:8px;margin-bottom:12px;flex-wrap:wrap"><label class="small">From <input class="inp" type="date" id="jhFrom" value="${esc(JB.histFrom)}" style="width:auto"></label>
       <label class="small">to <input class="inp" type="date" id="jhTo" value="${esc(JB.histTo)}" style="width:auto"></label>
       <select class="inp" id="jhType" style="width:auto"><option value="">All job types</option>${JOB_TYPES.map(([k, l]) => `<option value="${k}" ${JB.histType === k ? 'selected' : ''}>${l}</option>`).join('')}</select>${fltHtml(JB.hf, 'jf')}</div>`;
  const bind = () => { [['#jhFrom', 'histFrom'], ['#jhTo', 'histTo'], ['#jhType', 'histType']].forEach(([id, k]) => { const el = $(id); if (el) el.onchange = e => { JB[k] = e.target.value; JB.history = null; render(); }; }); fltBind(JB.hf, 'jf', render); };
  if (h === 'loading') return { title:'Calls and jobs', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>`, bind };
  if (h.error) return { title:'Calls and jobs', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(h.error))}</div></div>`, bind };
  return { title:'Calls and jobs', crumb:'Maintenance', keepScroll: true, bind,
    html: head + `<div class="card"><div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Job</th><th>Equipment</th><th>Type</th><th>What failed / what was done</th><th>Technicians</th><th>Time</th><th>Status</th></tr></thead>
      <tbody>${jbHistShown().map(j => `<tr class="clickable" onclick="go('/jobs/${esc(j.job_id)}')"><td class="mono small" data-label="Job">${esc(j.job_id)}<div class="tiny muted">${esc(jbWhen(j))}</div></td>
        <td data-label="Equipment"><div class="strong">${esc(j.machine_name || '')}</div><div class="tiny muted">${esc(j.stop_reason || '')}</div></td><td data-label="Type">${esc(JOB_TYPE[j.type] || j.type)}</td>
        <td data-label="Work" class="small">${j.failure_category ? `<b>${esc(j.failure_category)}</b>: ` : ''}${esc(j.work_done || j.cancel_reason || '')}</td>
        <td data-label="Technicians" class="small">${esc((j.technicians || []).map(t => t.name).join(', '))}</td><td data-label="Time" class="mono small">${j.labour_minutes != null ? dur(j.labour_minutes) : ''}</td>
        <td data-label="Status">${jbBadge(j)}</td></tr>`).join('') || `<tr><td colspan="7" class="muted" style="padding:16px">No jobs in this period.</td></tr>`}</tbody></table></div>
      <div class="small muted" style="padding:12px 18px">${jbHistShown().length} of ${h.length} jobs.</div></div>` };
}

function jbHistoryDownload(){
  downloadXlsx('Jobs' + (JB.histFrom ? ' from ' + JB.histFrom : '') + (JB.histTo ? ' to ' + JB.histTo : ''), [{ name: 'Jobs',
    head: ['Job', 'Type', 'Status', 'Equipment', 'Stop reason', 'Called', 'Accepted', 'Arrived', 'Started', 'Finished', 'What failed', 'Cause', 'What was done', 'Technicians', 'Labour (min)', 'Parts'],
    rows: jbHistShown().map(j => [j.job_id, JOB_TYPE[j.type] || j.type, j.status, j.machine_name || j.asset_name || j.asset, j.stop_reason,
      lagosDay(j.called_at), lagosDay(j.accepted_at), lagosDay(j.arrived_at), lagosDay(j.started_at), lagosDay(j.finished_at), j.failure_category, j.cause, j.work_done || j.cancel_reason,
      (j.technicians || []).map(t => t.name).join(', '), j.labour_minutes, (j.parts || []).filter(p => p.status !== 'cancelled').map(p => p.sku + ' x ' + num(p.qty)).join(', ')]) }]);
}

/* ---- messages with the floor system (Engineering Manager): delivery problems show here */
let FM = null;
async function fmLoad(){ try { FM = await api('/webhook/engineering/api/floor/messages'); } catch (err) { FM = { error: err.message }; } render(); }
function viewFloorMessages(){
  if (!FM) { FM = 'loading'; fmLoad(); }
  const head = pageHead('Floor messages', 'What the floor system sent us and what we send it (accepted, arrived, status, job closed). Undelivered messages are retried: 1 min, 5 min, 30 min, 2 h, 6 h, then daily for 7 days.',
    `<button class="btn btn-ghost" onclick="FM = null; render()">Refresh</button>`);
  if (FM === 'loading') return { title:'Floor messages', crumb:'Setup', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>` };
  if (FM.error) return { title:'Floor messages', crumb:'Setup', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(FM.error))}</div></div>` };
  const c = FM.configured || {}, yes = ok => ok ? '<span class="badge b-ok">set</span>' : '<span class="badge b-warn">not set</span>';
  const st = m => m.direction === 'in' ? (m.result === 'ok' ? '<span class="badge b-ok">applied</span>' : `<span class="badge b-slate">${esc(m.result)}</span>`)
    : ({ sent: '<span class="badge b-ok">delivered</span>', pending: '<span class="badge b-warn">waiting</span>', failed: '<span class="badge b-danger">failed</span>', gave_up: '<span class="badge b-danger">gave up</span>' }[m.state] || esc(m.state));
  return { title:'Floor messages', crumb:'Setup', keepScroll: true,
    html: head + `<div class="grid g4" style="margin-bottom:14px">
      <div class="stat"><div class="lbl">Receiving calls</div><div class="meta" style="margin-top:8px">${yes(c.receive)}</div></div>
      <div class="stat"><div class="lbl">Sending to the floor</div><div class="meta" style="margin-top:8px">${yes(c.send)}</div></div>
      <div class="stat"><div class="lbl">Push notifications</div><div class="meta" style="margin-top:8px">${yes(c.push)}</div></div>
      <div class="stat"><div class="lbl">Not delivered</div><div class="val">${num(FM.failed)}</div><div class="meta">${num(FM.waiting)} waiting</div></div></div>
    <div class="card"><div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>When</th><th>Way</th><th>Message</th><th>Call / job</th><th>Status</th><th></th></tr></thead>
      <tbody>${(FM.messages || []).map(m => `<tr><td class="small" data-label="When">${esc(dayHm(m.created_at))}</td><td data-label="Way">${m.direction === 'in' ? 'from the floor' : 'to the floor'}</td>
        <td data-label="Message"><span class="mono small">${esc(m.event_type)}</span>${m.body && m.body.status ? ` <span class="small">${esc(m.body.status)}</span>` : ''}</td>
        <td data-label="Call / job" class="small"><a href="#/jobs/${esc(m.job_id || '')}">${esc(m.job_id || '')}</a><div class="tiny muted">${esc(m.call_id || '')}</div></td>
        <td data-label="Status">${st(m)}${m.error || m.last_error ? `<div class="tiny muted">${esc(m.error || ((m.last_code ? m.last_code + ' ' : '') + m.last_error))}</div>` : ''}${m.direction === 'out' && m.attempts ? `<div class="tiny muted">${m.attempts} tries</div>` : ''}</td>
        <td style="text-align:right">${m.direction === 'out' && (m.state === 'failed' || m.state === 'gave_up') ? `<button class="btn btn-ghost btn-sm" onclick="fmRetry(${m.id})">Send again</button>` : ''}</td></tr>`).join('')
        || `<tr><td colspan="6" class="muted" style="padding:16px">No messages in the last 7 days.</td></tr>`}</tbody></table></div></div>` };
}
route('/floor', viewFloorMessages);
async function fmRetry(id){ try { await api('/webhook/engineering/api/floor/retry', { method:'POST', body:{ id } }); toast('Queued again', '', 'ok'); FM = null; render(); } catch (e) { toast('Could not', e.message, 'err'); } }

/* ---- push notifications: a service worker shows a notification for each new call (payloadless push; the worker fetches the text) */
function pushSupported(){ return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }
function isIosBrowser(){ return /iPhone|iPad|iPod/.test(navigator.userAgent) && !(window.navigator.standalone || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)); }
async function pushCheck(){
  if (JB.push.checked) return;
  JB.push.checked = true;
  if (!pushSupported()) { JB.push.state = isIosBrowser() ? 'ios' : 'unsupported'; render(); return; }
  if (Notification.permission === 'denied') { JB.push.state = 'denied'; render(); return; }
  try {
    const reg = await navigator.serviceWorker.register('sw.js');
    const sub = await reg.pushManager.getSubscription();
    const st = await api('/webhook/engineering/api/push');
    if (!st.public_key) { JB.push.state = 'server'; render(); return; }
    JB.push.publicKey = st.public_key;
    JB.push.state = sub && Notification.permission === 'granted' ? 'on' : 'off';
    if (sub && Notification.permission === 'granted') await pushRegister(sub);     // keep the server's copy linked to this person
  } catch (e) { JB.push.state = 'unsupported'; }
  render();
}
function b64urlToBytes(s){ const pad = '='.repeat((4 - s.length % 4) % 4), raw = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(raw, c => c.charCodeAt(0)); }
async function pushRegister(sub){
  const r = await api('/webhook/engineering/api/push/subscribe', { method:'POST', body:{ endpoint: sub.endpoint, device: (navigator.userAgent.match(/\(([^)]+)\)/) || [, 'browser'])[1].slice(0, 120) } });
  try { const c = await caches.open('okl-push'); await c.put('key', new Response(r.key)); } catch (e) { /* the worker then shows a plain notice */ }
}
async function pushTurnOn(){
  try {
    if (await Notification.requestPermission() !== 'granted') { JB.push.state = 'denied'; render(); return; }
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64urlToBytes(JB.push.publicKey) });
    await pushRegister(sub);
    JB.push.state = 'on'; toast('Notifications on', 'You will get one for each new call.', 'ok'); render();
  } catch (e) { toast('Could not turn notifications on', e.message, 'err', 7000); }
}


/* ============================================================
   Preventive maintenance (migrations 020, 023): two tabs. PM due = every maintained item (not rooms, buildings, lines
   or vehicles) on its own interval or the default one. PM effectiveness = how long each PM held (worked out, never typed):
   a PM is a preventive job, or any other job (not a breakdown) done on a Saturday or Sunday; the run ends at the first
   breakdown, or the first floor machine stop of pm_failure_minutes or more. GET /webhook/engineering/api/pm.
   A PM is recorded here (/pm/record) and opens here (/pm/jobs/<id>).
   ============================================================ */
let PM = { data: null, from: '', to: '', q: '', state: '', f: { type: '', area: '', asset: '' } };
async function pmLoad(){
  try { const q = new URLSearchParams(); if (PM.from) q.set('from', PM.from); if (PM.to) q.set('to', PM.to); PM.data = await api('/webhook/engineering/api/pm?' + q.toString()); }
  catch (err) { PM.data = { error: err.message }; }
  render();
}
function pmDueFiltered(){
  const q = PM.q.trim().toLowerCase();
  return ((PM.data || {}).due || []).filter(x => fltMatch(PM.f, x.asset) && (!PM.state || x.state === PM.state)
    && (!q || [x.asset, x.name, x.area, x.type].join(' ').toLowerCase().includes(q)));
}
function pmHistFiltered(){   // 130
  const q = String(PM.hq || '').trim().toLowerCase();
  return ((PM.data || {}).history || []).filter(x => fltMatch(PM.f, x.asset)
    && (!q || [x.job_id, x.asset, x.asset_name, x.area, x.technicians, x.closed_by, x.work_done, (x.parts || []).map(p => p.sku + ' ' + p.name).join(' ')].join(' ').toLowerCase().includes(q)));
}
function pmEffFiltered(){ return ((PM.data || {}).effectiveness || []).filter(x => fltMatch(PM.f, x.asset)); }
function viewPm(tab){
  if (!PM.data) { PM.data = 'loading'; pmLoad(); }
  if (!EQ.list && !EQ.loading) eqLoad();
  JB.backTo = tab === 'eff' ? '/pm/effectiveness' : tab === 'hist' ? '/pm/history' : '/pm';      // a PM opened from here comes back here when it is closed (043)
  if (tab === 'due' && levelOf('engineering.jobs') && !JB.board && !JB.loading && !JB.error) jbLoad();
  const canStart = ['submit', 'edit'].includes(levelOf('engineering.jobs')), mgr = levelOf('engineering.jobs') === 'edit';
  const d = PM.data, ready = d && d !== 'loading' && !d.error;
  const head = pageHead('Preventive maintenance', tab === 'due' ? 'What is due on every piece of equipment that is maintained. Set an interval per item in Equipment; the rest use the default.'
      : tab === 'hist' ? 'Every PM finished in the period, newest first: who did it, what was done, the checklist and the parts used.'
      : 'How long each PM held before the equipment broke down again.',
    (ready ? dlButton(`pmDownload('${tab}')`) : '')   // 4 Dec 2026: no "Record past PMs": Record a PM takes any past date
    + (canStart ? `<button class="btn btn-primary" onclick="go('/pm/record')">${I.plus} Record a PM</button>` : ''))
    + `<div class="tabs" style="margin-bottom:14px">${[['due', '/pm', 'PM due' + tabN(todo('pm_overdue'))], ['eff', '/pm/effectiveness', 'PM effectiveness'], ['hist', '/pm/history', 'History' + tabN(todo('pm_returned'))],
          ['sign', '/pm/sign', 'To sign' + (todo('pm_sign') ? tabN(todo('pm_sign')) : tabN(todo('pm_sign_all'), false))]].filter(t => engTabOk(t[1]))   // 128; 132: To sign; 133: numbers to act on
        .map(([k, h, l]) => `<a class="tab ${tab === k ? 'on' : ''}" href="#${h}">${l}</a>`).join('')}</div>`;
  if (!PS.data) { PS.data = 'loading'; psLoad(); }
  if (tab === 'sign') return pmSignView(head);
  if (d === 'loading') return { title:'Preventive maintenance', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>` };
  if (d.error) return { title:'Preventive maintenance', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(d.error))}</div></div>` };
  const due = d.due || [], eff = pmEffFiltered();
  if (tab === 'eff') {
    const scored = eff.filter(x => x.effectiveness != null), avg = scored.length ? Math.round(scored.reduce((s, x) => s + +x.effectiveness, 0) / scored.length) : null;
    const effBadge = s => s === 'Failed early' ? '<span class="badge b-danger">Failed early</span>' : s === 'Running' ? '<span class="badge b-info">Running</span>'
      : s === 'Waiting for the daily report' ? '<span class="badge b-warn">Waiting for the daily report</span>' : '<span class="badge b-ok">Held to the next PM</span>';
    const waiting = eff.filter(x => x.status === 'Waiting for the daily report').length, repTo = (eff.find(x => x.report_to) || {}).report_to;
    const fromReport = eff.some(x => x.failure_source === 'report');
    return { title:'Preventive maintenance', crumb:'Maintenance', keepScroll: true,
      html: head + `<div class="grid g4" style="margin-bottom:14px">
        <div class="stat"><div class="lbl">PM effectiveness ${spInfo('How well PMs keep machines running until the next PM is due.\nA PM that reaches its next PM date (or the next PM) with no failure scores 100%; one that fails early scores the days it held / the interval.\nA failure is a breakdown job or a floor stop (from the floor app or the daily report only when it is at least the minutes set in Settings). Only finished runs are averaged.', 'How PM effectiveness is worked out')}</div><div class="val">${avg == null ? '--' : avg + '%'}</div><div class="meta">${scored.length} finished PM runs</div></div>
        <div class="stat"><div class="lbl">PMs in the period</div><div class="val">${eff.length}</div></div>
        <div class="stat"><div class="lbl">Failed early ${spInfo('PMs after which the machine failed before its next PM was due.\nOpen the line to see the failure that ended the run.')}</div><div class="val">${eff.filter(x => x.status === 'Failed early').length}</div></div>
        <div class="stat"><div class="lbl">Still running ${spInfo('PMs whose run is not over: no failure so far and the next PM date is still ahead.\nThey count in the average only when they finish.\n"Waiting for the daily report": a machine judged from the report, and the report is not read up to the end of the run yet.')}</div><div class="val">${eff.filter(x => x.status === 'Running').length}</div>${waiting ? `<div class="meta">${waiting} waiting for the daily report</div>` : ''}</div></div>
      ${fromReport ? `<div class="notice ${waiting ? 'warn' : 'info'}" style="margin-bottom:12px">${I.info}<div>Machines the floor app does not cover are judged from the daily packaging report and breakdown jobs.
        ${repTo ? `The daily report is processed on Machine issues up to <b>${esc(repTo)}</b>.` : '<b>No daily report has been processed yet.</b>'}
        ${waiting ? ` ${waiting} PM${waiting === 1 ? '' : 's'} wait${waiting === 1 ? 's' : ''} for it: without it, "no failure" cannot be trusted.` : ''}</div></div>` : ''}
      <div class="row filter-bar" style="gap:8px;margin-bottom:12px;flex-wrap:wrap"><label class="small">From <input class="inp" type="date" id="pmFrom" value="${esc(PM.from)}" style="width:auto"></label>
        <label class="small">to <input class="inp" type="date" id="pmTo" value="${esc(PM.to)}" style="width:auto"></label>${fltHtml(PM.f, 'pe')}<span class="small muted">Default: the last 6 months.</span></div>
      <div class="card"><div class="card-h"><div><div class="sub">Target = days to the next PM date. Achieved = days until the first breakdown job, floor stop or daily report issue of ${num(d.failure_minutes)} min or more. Where failures come from is set on each machine (Equipment and parts).</div></div></div>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>PM</th><th>Equipment</th><th>PM date</th><th>Next PM</th><th style="text-align:right">Target</th><th>First failure</th><th style="text-align:right">Achieved</th><th style="text-align:right">%</th><th>Status</th></tr></thead>
        <tbody>${eff.map(x => `<tr class="clickable" onclick="go('/pm/jobs/${esc(x.job_id)}')"><td class="mono small" data-label="PM">${esc(x.job_id)}${x.weekend && x.type !== 'preventive' ? `<div class="tiny muted">weekend ${esc(x.type)}</div>` : ''}</td>
          <td data-label="Equipment">${esc(x.asset_name)}<div class="tiny muted">${esc(FAIL_FROM[x.failure_source] || '')}${x.backfilled ? ' · PM from old records' : ''}</div></td><td data-label="PM date" class="small">${esc(x.pm_date)}</td><td data-label="Next PM" class="small">${esc(x.next_pm_date)}</td>
          <td data-label="Target" style="text-align:right">${x.target_days} d</td><td data-label="First failure" class="small">${x.failure_date ? esc(x.failure_date) + `<div class="tiny muted">${esc(x.failure_ref || '')}${x.failure_minutes != null ? ', ' + x.failure_minutes + ' min' : ''}</div>` : '--'}</td>
          <td data-label="Achieved" style="text-align:right">${x.achieved_days == null ? '--' : x.achieved_days + ' d'}</td><td data-label="%" style="text-align:right" class="strong">${x.effectiveness == null ? '--' : x.effectiveness + '%'}</td><td data-label="Status">${effBadge(x.status)}</td></tr>`).join('')
          || `<tr><td colspan="9" class="muted" style="padding:16px">No PM recorded in this period.</td></tr>`}</tbody></table></div></div>`,
      bind(){ [['#pmFrom', 'from'], ['#pmTo', 'to']].forEach(([id, k]) => { const el = $(id); if (el) el.onchange = e => { PM[k] = e.target.value; PM.data = null; render(); }; }); fltBind(PM.f, 'pe', render); } };
  }
  if (tab === 'hist') {   // 130 (user 8 Dec 2026): PM history
    const hist = pmHistFiltered();
    const checks = x => !x.checks_total ? '<span class="muted small">no checklist</span>'
      : chkCount({ done: x.checks_done, total: x.checks_total, notOk: x.checks_not_ok, notDone: x.checks_not_done });
    return { title:'Preventive maintenance', crumb:'Maintenance', keepScroll: true,
      html: head + `<div class="row filter-bar" style="gap:8px;margin-bottom:12px;flex-wrap:wrap">
          <div class="search filter-search"><span class="ic">${I.search}</span><input class="inp" id="pmHQ" style="padding-left:34px;border-radius:20px" placeholder="Search PM, equipment, technician or work" value="${esc(PM.hq || '')}"></div>
          <label class="small">From <input class="inp" type="date" id="pmFrom" value="${esc(PM.from)}" style="width:auto"></label>
          <label class="small">to <input class="inp" type="date" id="pmTo" value="${esc(PM.to)}" style="width:auto"></label>${fltHtml(PM.f, 'ph')}<span class="small muted">Default: the last 6 months.</span></div>
        <div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>PM</th><th>Date</th><th>Equipment</th><th>Done by</th><th>What was done</th><th>Checklist</th><th>Parts used</th>${pmHistAct() ? '<th></th>' : ''}</tr></thead>
        <tbody>${hist.map(x => `<tr class="clickable" onclick="go('/pm/jobs/${esc(x.job_id)}')">
          <td class="mono small" data-label="PM">${esc(x.job_id)}${x.type !== 'preventive' ? `<div class="tiny muted">weekend ${esc(x.type)}</div>` : ''}${x.backfilled ? '<div class="tiny muted">from old records</div>' : ''}${!x.backfilled && +x.entered_late_days >= 1 ? `<div class="tiny muted" title="Done on ${esc(x.pm_date)}, entered in the system on ${esc(lagosDay(x.entered_at).slice(0, 10))}">${esc(pmLateText(+x.entered_late_days))}</div>` : ''}</td>
          <td class="small" data-label="Date">${esc(x.pm_date)}</td>
          <td data-label="Equipment"><span class="strong">${esc(x.asset_name)}</span><div class="tiny muted">${esc(x.area || '')}</div></td>
          <td class="small" data-label="Done by">${esc(x.technicians || x.closed_by || '--')}${pmApprovalBadge(x.approval)}</td>
          <td class="small" data-label="What was done" style="max-width:340px;white-space:pre-line">${esc(x.work_done || '--')}</td>
          <td class="small" data-label="Checklist">${checks(x)}</td>
          <td class="small" data-label="Parts used">${(x.parts || []).map(p => `<div>${esc((p.sku ? p.sku + ' ' : '') + p.name)} x ${num(p.qty)}</div>`).join('') || '<span class="muted">--</span>'}</td>
          ${pmHistAct() ? `<td style="text-align:right">${pmSigned(x) && typeof pmReportOpen === 'function'   // 133 (user 12 Dec 2026): a signed PM prints; it is not edited from the list
              ? `<button class="btn btn-ghost btn-sm" onclick="event.stopPropagation(); pmReportOpen('${esc(x.job_id)}')" title="The signed PM report: print it or save it as PDF">${I.arrowDown} Print report</button>`
              : pmCanEdit() ? `<button class="btn btn-ghost btn-sm" onclick="event.stopPropagation(); pmEditOpen('${esc(x.job_id)}')" title="Correct or delete this PM (a reason is asked)">${I.edit} Edit</button>` : ''}</td>` : ''}</tr>`).join('')
          || `<tr><td colspan="${pmHistAct() ? 8 : 7}" class="muted" style="padding:16px">No PM finished in this period.</td></tr>`}</tbody></table></div>
        <div class="small muted" style="padding:12px 18px">${hist.length} of ${(d.history || []).length} PMs shown. A PM = a preventive job, or a job that is not a breakdown done on a Saturday or Sunday. Open one to see it in full.${pmCanEdit() ? ' Edit corrects or deletes a PM; it asks why, and the change goes into the audit trail.' : ''}</div></div>`,
      bind(){
        [['#pmFrom', 'from'], ['#pmTo', 'to']].forEach(([id, k]) => { const el = $(id); if (el) el.onchange = e => { PM[k] = e.target.value; PM.data = null; render(); }; });
        const q = $('#pmHQ'); if (q) q.addEventListener('input', debounce(e => { PM.hq = e.target.value; render(); const el = $('#pmHQ'); if (el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 200));
        fltBind(PM.f, 'ph', render);
      } };
  }
  const n = k => due.filter(x => x.state === k).length, rows = pmDueFiltered();
  const opt = (v, cur, l) => `<option value="${esc(v)}" ${cur === v ? 'selected' : ''}>${esc(l)}</option>`;
  const going = (((JB.board || {}).open) || []).filter(j => j.type === 'preventive').sort((a, b) => jbOnIt(b) - jbOnIt(a));
  const goingHtml = going.length ? `<div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>PMs in progress <span class="badge" style="padding:1px 7px">${going.length}</span></h3>
      <div class="sub">Open one to tick the checklist, add parts and close it.</div></div></div>
    <div class="card-b"><div class="grid g3 job-grid">${going.map(jbCard).join('')}</div></div></div>` : '';
  return { title:'Preventive maintenance', crumb:'Maintenance', keepScroll: true,
    html: head + goingHtml + `<div class="grid g4" style="margin-bottom:14px">
      <div class="stat link ${n('overdue') ? 'acc-danger' : ''}" onclick="pmSet('state', 'overdue')"><div class="lbl">Overdue</div><div class="val">${n('overdue')}</div></div>
      <div class="stat link" onclick="pmSet('state', 'due')"><div class="lbl">Due this week</div><div class="val">${n('due')}</div></div>
      <div class="stat link" onclick="pmSet('state', 'ok')"><div class="lbl">On schedule</div><div class="val">${n('ok')}</div></div>
      <div class="stat link" onclick="pmSet('state', 'no_record')"><div class="lbl">No PM recorded yet</div><div class="val">${n('no_record')}</div><div class="meta">of ${due.length} items</div></div></div>
    <div class="card">
      <div class="card-b filter-bar" style="border-bottom:1px solid var(--line-2);padding:14px 18px"><div class="row" style="gap:10px;flex-wrap:wrap">
        <div class="search filter-search"><span class="ic">${I.search}</span><input class="inp" id="pmQ" style="padding-left:34px;border-radius:20px" placeholder="Search equipment or area" value="${esc(PM.q)}"></div>
        ${fltHtml(PM.f, 'pd')}
        <select class="inp" id="pmState" style="width:auto">${opt('', PM.state, 'Any status')}${Object.entries(PM_STATE_TEXT).map(([k, l]) => opt(k, PM.state, l)).join('')}</select>
      </div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Equipment</th><th>Type</th><th>Area</th><th style="text-align:right">Every</th><th>Last PM</th><th>Next due</th><th>Status</th><th>Parts for the next PM</th><th></th></tr></thead>
      <tbody>${rows.map(x => `<tr><td data-label="Equipment"><a class="strong" href="#/equipment/${esc(x.asset)}">${esc(x.name)}</a><div class="tiny muted mono">${esc(x.asset)}</div></td><td data-label="Type" class="small">${esc(x.type || '')}</td>
        <td data-label="Area" class="small">${esc(x.area || '')}</td><td data-label="Every" style="text-align:right">${x.interval_days} d</td><td data-label="Last PM" class="small">${esc(x.last_pm || '--')}</td><td data-label="Next due" class="small">${esc(x.due_date || '--')}</td>
        <td data-label="Status">${PM_STATE[x.state] || ''}${x.checklist_items ? '' : '<div class="tiny muted">no checklist</div>'}</td>
        <td data-label="Parts" class="small">${(x.parts || []).map(p => `<div>${esc((p.sku ? p.sku + ' ' : '') + p.name)} x ${num(p.qty)}${p.sku && +p.stock < +p.qty ? ' <span class="badge b-danger">short</span>' : ''}</div>`).join('') || '<span class="muted">--</span>'}</td>
        <td style="text-align:right">${canStart ? `<button class="btn ${x.state === 'overdue' || x.state === 'due' ? 'btn-primary' : 'btn-ghost'} btn-sm pm-go" onclick="go('/pm/record?asset=${encodeURIComponent(x.asset)}')">Start or record PM</button>` : ''}</td></tr>`).join('')
        || `<tr><td colspan="9" class="muted" style="padding:16px">Nothing matches.</td></tr>`}</tbody></table></div>
      <div class="small muted" style="padding:12px 18px">${rows.length} of ${due.length} shown. Default interval ${num(d.default_interval)} days (Settings). Parts come from each machine's <a href="#/equipment/parts">Parts</a> (added by hand, and handed over in the last year).</div></div>`,
    bind(){
      const q = $('#pmQ'); if (q) q.addEventListener('input', debounce(e => { PM.q = e.target.value; render(); const el = $('#pmQ'); if (el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 200));
      [['#pmState', 'state']].forEach(([id, k]) => { const el = $(id); if (el) el.onchange = e => pmSet(k, e.target.value); });
      fltBind(PM.f, 'pd', render);
    },
  };
}
route('/pm', () => viewPm('due'));
route('/pm/effectiveness', () => viewPm('eff'));
route('/pm/history', () => viewPm('hist'));   // 130
route('/pm/sign', () => viewPm('sign'));      // 132
function pmSet(k, v){ PM[k] = (k === 'state' && PM.state === v) ? '' : v; render(); }
function pmDownload(tab){
  const d = PM.data || {};
  if (tab === 'hist') return downloadXlsx('PM history', [{ name: 'PM history', head: ['PM', 'Date', 'Equipment code', 'Equipment', 'Area', 'Type', 'Done by', 'Closed by', 'What was done', 'Checklist done', 'Checklist items', 'Not OK', 'Not done', 'Parts used', 'From old records'],
    rows: pmHistFiltered().map(x => [x.job_id, x.pm_date, x.asset, x.asset_name, x.area, x.type, x.technicians || '', x.closed_by || '', x.work_done || '', x.checks_done, x.checks_total, x.checks_not_ok || 0, x.checks_not_done,
      (x.parts || []).map(p => (p.sku ? p.sku + ' ' : '') + p.name + ' x ' + num(p.qty)).join('; '), x.backfilled ? 'yes' : '']) }]);
  if (tab === 'eff') return downloadXlsx('PM effectiveness', [{ name: 'PM effectiveness', head: ['PM', 'Equipment code', 'Equipment', 'PM date', 'Next PM date', 'Target days', 'First failure', 'Failure', 'Failure minutes', 'Achieved days', 'Effectiveness %', 'Status', 'Failures from', 'Daily report read to'],
    rows: pmEffFiltered().map(x => [x.job_id, x.asset, x.asset_name, x.pm_date, x.next_pm_date, x.target_days, x.failure_date, x.failure_ref, x.failure_minutes, x.achieved_days, x.effectiveness, x.status,
      FAIL_FROM[x.failure_source] || '', x.report_to || '']) }]);
  downloadXlsx('PM due', [{ name: 'PM due', head: ['Code', 'Equipment', 'Type', 'Area', 'Every (days)', 'Last PM', 'Next due', 'Status', 'Checklist items', 'Parts for the next PM'],
    rows: pmDueFiltered().map(x => [x.asset, x.name, x.type, x.area, x.interval_days, x.last_pm, x.due_date, PM_STATE_TEXT[x.state] || x.state, x.checklist_items,
      (x.parts || []).map(p => (p.sku ? p.sku + ' ' : '') + p.name + ' x ' + num(p.qty)).join('; ')]) }]);
}

/* ---- 132 (user 11 Dec 2026): PM sign-off. Every PM (machines, AHUs, pre-coolers): the person who finished it -> an Engineering
   supervisor signs -> the Engineering Manager signs (a supervisor's own PM goes straight to the manager). Each step is a sign-off
   with the person's own password (Users: sign-offs "Engineering supervisor" / "Engineering Manager"), or a return with the reason
   (back to the people on it, open again). GET /pm/to-sign, POST /pm/signoff. */
let PS = { data: null };
async function psLoad(){
  try { PS.data = await api('/webhook/engineering/api/pm/to-sign'); } catch (err) { PS.data = { error: err.message }; }
  render();
}
const PM_STEP = { spv: 'Waiting for an Engineering supervisor', mgr: 'Waiting for the Engineering Manager', approved: 'Signed', returned: 'Returned' };
const pmSigned = x => !!(x && x.approval && x.approval.state === 'approved');
const pmHistAct = () => pmCanEdit() || typeof pmReportOpen === 'function';   // the last column: Edit, or Print report on a signed PM
function pmApprovalBadge(a){
  if (!a) return '';
  const cls = { spv: 'b-warn', mgr: 'b-warn', approved: 'b-ok', returned: 'b-danger' }[a.state] || 'b-slate';
  return `<div><span class="badge ${cls}" title="${esc(PM_STEP[a.state] || '')}">${esc({ spv: 'To sign: supervisor', mgr: 'To sign: manager', approved: 'Signed', returned: 'Returned' }[a.state] || a.state)}</span></div>`;
}
function pmMine(id){ return !!(((PS.data || {}).items || []).find(x => x.job_id === id && x.mine)); }
function pmApprovalHtml(j){
  const a = j.approval; if (!a) return '';
  if (a.state === 'returned') return `<div class="notice warn" style="margin-top:12px">${I.alert}<div><b>Returned by ${esc(a.returned_by || 'the approver')}</b>${a.returned_at ? ' on ' + esc(dayHm(a.returned_at)) : ''}: ${esc(a.return_reason || '')}<br>Correct it, then press <b>Job done</b>: it goes to the sign-offs again.</div></div>`;
  if (!PS.data) { PS.data = 'loading'; psLoad(); }
  const line = (who, val, wait) => `<div class="row between small" style="padding:4px 0;border-bottom:1px solid var(--line-2)"><span>${esc(who)}</span><span class="${wait ? 'muted' : 'strong'}">${val}</span></div>`;
  const spv = a.spv_by ? esc(a.spv_by) + (a.spv_filled ? ' (finished it)' : '') + (a.spv_at ? ' · ' + esc(dayHm(a.spv_at)) : '') : a.state === 'spv' ? 'waiting' : '--';
  const mgr = a.mgr_by ? esc(a.mgr_by) + (a.mgr_at ? ' · ' + esc(dayHm(a.mgr_at)) : '') : ['spv', 'mgr'].includes(a.state) ? 'waiting' : '--';
  const mine = pmMine(j.job_id);
  return `<div style="margin-top:12px"><div class="row between" style="margin-bottom:4px"><span class="small strong">Sign-off ${a.form_no ? '<span class="muted">· form ' + esc(a.form_no) + '</span>' : ''}</span>${pmApprovalBadge(a)}</div>
    ${line('Finished by', esc(a.filled_by || '--'))}${line('Engineering supervisor', spv, !a.spv_by)}${line('Engineering Manager', mgr, !a.mgr_by)}
    ${mine ? `<div class="row" style="gap:8px;margin-top:10px;justify-content:flex-end"><button class="btn btn-ghost" onclick="pmSignOpen('${esc(j.job_id)}', 'return')">Return it</button><button class="btn btn-primary" onclick="pmSignOpen('${esc(j.job_id)}', 'approve')">${I.check} Sign</button></div>` : ''}</div>`;
}
function pmSignView(head){
  const d = PS.data;
  if (!d || d === 'loading') return { title:'Preventive maintenance', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>` };
  if (d.error) return { title:'Preventive maintenance', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(d.error))}</div></div>` };
  const items = d.items || [], mine = items.filter(x => x.mine);
  const ck = x => { const c = x.checks || [], n = r => c.filter(k => k.result === r).length;
    return c.length ? chkCount({ done: n('done') + n('not_ok'), total: c.length, notOk: n('not_ok'), notDone: n('not_done') }) : '<span class="muted">no checklist</span>'; };
  return { title:'Preventive maintenance', crumb:'Maintenance', keepScroll: true,
    html: head + `<div class="notice info" style="margin-bottom:12px">${I.info}<div>Every PM is signed twice: an <b>Engineering supervisor</b>, then the <b>Engineering Manager</b> (a supervisor's own PM goes straight to the manager). Open a PM to check it, then sign with your password, or return it with the reason. ${mine.length ? `<b>${mine.length}</b> wait${mine.length === 1 ? 's' : ''} for you.` : 'Nothing waits for you.'}</div></div>
      <div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>PM</th><th>Equipment</th><th>Finished</th><th>Finished by</th><th>Checklist</th><th>Waiting for</th><th></th></tr></thead>
      <tbody>${items.map(x => `<tr class="clickable" onclick="go('/pm/jobs/${esc(x.job_id)}')"><td class="mono small" data-label="PM">${esc(x.job_id)}</td>
        <td data-label="Equipment" class="strong">${esc(x.machine_name || x.asset)}<div class="tiny muted">${esc(x.pm_form_no || '')}</div></td>
        <td data-label="Finished" class="small">${esc(dayHm(x.finished_at))}</td><td data-label="Finished by" class="small">${esc((x.approval || {}).filled_by || '')}</td>
        <td data-label="Checklist" class="small">${ck(x)}</td><td data-label="Waiting for" class="small">${esc(PM_STEP[(x.approval || {}).state] || '')}</td>
        <td style="text-align:right;white-space:nowrap">${x.mine ? `<button class="btn btn-ghost btn-sm" onclick="event.stopPropagation(); pmSignOpen('${esc(x.job_id)}', 'return')">Return</button> <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); pmSignOpen('${esc(x.job_id)}', 'approve')">Sign</button>` : ''}</td></tr>`).join('')
        || `<tr><td colspan="7" class="muted" style="padding:16px">No PM waits for a sign-off.</td></tr>`}</tbody></table></div>
      <div class="small muted" style="padding:12px 18px">PMs finished before 12 Dec 2026 need no sign-off. A changed PM (Edit PM) is signed again.</div></div>` };
}
function pmSignOpen(id, act){
  const x = ((PS.data || {}).items || []).find(i => i.job_id === id) || JB.one[id] || { job_id: id };
  const a = x.approval || {}, ret = act === 'return';
  openModal({ title: ret ? 'Return the PM' : 'Sign the PM', size:'narrow', sub: id + ' · ' + (x.machine_name || x.asset || '') + (a.state === 'mgr' ? ' · as Engineering Manager' : ' · as Engineering supervisor'),
    body: `<form novalidate>
      ${ret ? '<div class="small" style="margin-bottom:8px">It goes back to the people on it, open again. They correct it and press Job done: it comes back for the sign-offs.</div>'
            : '<div class="small" style="margin-bottom:8px">You confirm the PM was done as recorded. Your name and the time go on the PM report.</div>'}
      <div class="field"><label for="psWhy">${ret ? 'What is to be corrected' : 'Note (optional)'}</label><textarea class="inp" id="psWhy" rows="3" maxlength="300"></textarea></div>
      <div class="field"><label for="psPw">Your password</label><input class="inp" id="psPw" type="password" autocomplete="current-password"></div>
      <div class="err-msg hide" data-err="psPw"></div></form>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn ${ret ? 'btn-danger' : 'btn-primary'}" data-save>${ret ? 'Return it' : I.check + ' Sign'}</button>`,
    onMount: (w, close) => {
      const sv = $('[data-save]', w); setTimeout(() => $(ret ? '#psWhy' : '#psPw', w).focus(), 50);
      sv.onclick = async () => {
        clearErrors(w);
        const reason = $('#psWhy', w).value.trim(), password = $('#psPw', w).value;
        if (ret && reason.length < 10) return setErr('psPw', 'Say what is to be corrected (at least 10 characters).', w);
        if (!password) return setErr('psPw', 'Type your password.', w);
        sv.disabled = true;
        try {
          const r = await api('/webhook/engineering/api/pm/signoff', { method:'POST', body:{ pm:{ id, action: ret ? 'return' : 'approve', reason, password } } });
          close(); JB.one[id] = r.job; PS.data = null; PM.data = null;
          toast(ret ? 'Returned' : 'Signed', id + (ret ? ': back to the people on it' : (r.job.approval || {}).state === 'approved' ? ': signed by the Engineering Manager' : ': now with the Engineering Manager'), 'ok');
          render();
        } catch (e) { setErr('psPw', e.message, w); sv.disabled = false; }
      };
    } });
}

/* ---- 132: a job to fill from Machine issues that was not a machine stop: what it was. The stop takes that decision on Machine
   issues (it wins over the reason's usual kind) and the job is closed. A reason not in the list can be added here. */
function jbNotMachine(id){
  const reasons = JB.reasons || [], kinds = [['operational', 'Operational'], ['idle', 'Idle'], ['planned', 'Planned'], ['not_stop', 'Not a stop']];
  openModal({ title:'Not a machine stop', size:'narrow', sub: id + ': say what it was. Machine issues takes your answer and this job is closed.',
    body: `<form novalidate>
      <div class="field"><span class="lbl">What was it?</span><div class="row" style="gap:6px;flex-wrap:wrap">${kinds.map(([k, l], i) => `<label class="chip big-chip"><input type="radio" name="nmKind" value="${k}" ${i === 0 ? 'checked' : ''}> ${l}</label>`).join('')}</div></div>
      <div class="field"><label for="nmReason">Reason (Process Improvement &gt; Settings &gt; Downtime reasons)</label>
        <input class="inp" id="nmReason" list="nmReasons" placeholder="Type to search, or type a new one"><datalist id="nmReasons">${reasons.map(r => `<option value="${esc(r.value)}">${esc(r.grp)}</option>`).join('')}</datalist>
        <div class="tiny muted" id="nmNew" style="margin-top:4px"></div></div>
      <div class="err-msg hide" data-err="nmReason"></div></form>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Save</button>`,
    onMount: (w, close) => {
      const known = v => reasons.find(r => r.value.toLowerCase() === v.trim().toLowerCase());
      const kindOf = () => ($('input[name=nmKind]:checked', w) || {}).value;
      const hint = () => { const v = $('#nmReason', w).value.trim(); $('#nmNew', w).textContent = v && !known(v) ? 'Not in the list yet: it is added as a ' + (kinds.find(k => k[0] === kindOf()) || ['', 'Operational'])[1].toLowerCase() + ' reason.' : ''; };
      $('#nmReason', w).oninput = hint; $$('input[name=nmKind]', w).forEach(r => r.onchange = hint);
      const sv = $('[data-save]', w);
      sv.onclick = async () => {
        clearErrors(w);
        const kind = kindOf(), v = $('#nmReason', w).value.trim(), k = known(v);
        if (kind === 'operational' && !v) return setErr('nmReason', 'Choose the operational reason.', w);
        if (v && !k && v.length < 3) return setErr('nmReason', 'Give the new reason (3 characters or more).', w);
        const nk = { operational: 'Operational', idle: 'Idle', planned: 'Planned', not_stop: 'Operational' }[kind];
        sv.disabled = true;
        try { await jbDo(id, 'not_machine', { kind, reason: k ? k.value : v, new_kind: v && !k ? nk : '' }, true); close(); }
        catch (e) { setErr('nmReason', e.message, w); sv.disabled = false; }
      };
    } });
}

/* ============================================================
   RCA, root cause analysis (migration 038): replaces Corrective and preventive actions.
   /rca (the list), /rca/<RCA-0001> (one RCA on its own page, so it can be linked). An RCA starts by itself from long stops and
   repeats; the jobs and floor stops it came from are shown on it. GET /webhook/engineering/api/rca; POST /rca/save.
   ============================================================ */
let RC = { data: null, at: 0, filter: 'open', f: { type: '', area: '', asset: '' } };
const RC_STATUS = { open: ['Open', 'b-warn'], in_progress: ['In progress', 'b-info'], done: ['Done, to check', 'b-brand'], verified: ['Effective', 'b-ok'],
                    not_effective: ['Not effective', 'b-danger'], waived: ['Not needed', 'b-slate'] };
const rcOpenNow = r => ['open', 'in_progress', 'done'].includes(r.status);
async function rcLoad(){
  RC.busy = true;
  try { RC.data = await api('/webhook/engineering/api/rca'); } catch (err) { RC.data = { error: err.message }; }
  RC.at = Date.now(); RC.busy = false; render(); if (!EQ.list && !EQ.loading) eqLoad();
}
// load once; then refresh quietly when it is older than 30 seconds (opening the page also brings the RCAs up to date on the server)
function rcFresh(){
  if (!RC.data) { RC.data = 'loading'; rcLoad(); }
  else if (RC.data !== 'loading' && !RC.busy && Date.now() - RC.at > 30000) rcLoad();
}
function rcBadge(r){ const s = RC_STATUS[r.status] || [r.status, '']; return `<span class="badge ${s[1]}">${esc(s[0])}</span>${r.overdue ? ' <span class="badge b-danger">Overdue</span>' : ''}`; }
function rcList(){ return ((RC.data || {}).rcas || []).filter(r => (RC.filter === 'all' || (RC.filter === 'open' ? rcOpenNow(r) : !rcOpenNow(r))) && fltMatch(RC.f, r.asset)); }
function rcForJob(jobId){ return ((RC.data && RC.data.rcas) || []).find(r => (r.events || []).some(e => e.job_id === jobId)); }
// on a job page: the RCA this job belongs to (loads the list once)
function rcJobBanner(jobId){
  if (RCA_MOVED || !canOpen('/rca')) return '';
  if (!RC.data) { RC.data = 'loading'; rcLoad(); }   // once (not refreshed while someone may be typing on the job page)
  if (RC.data === 'loading' || RC.data.error) return '';
  const r = rcForJob(jobId); if (!r) return '';
  const todo = r.status === 'open' ? 'It needs a root cause and an action.' : r.status === 'in_progress' ? 'Its action is not done yet.' : '';
  return `<div class="card" style="margin-bottom:14px"><div class="card-b row between" style="gap:10px;flex-wrap:wrap"><div><div class="strong">${esc(r.rca_no)}: ${esc(r.trigger || '')}</div>
    <div class="small muted">${esc(todo)} ${r.times > 1 ? 'Happened ' + r.times + ' times.' : ''}</div></div><div>${rcBadge(r)} <a class="btn btn-primary btn-sm" href="#/rca/${esc(r.rca_no)}">Open the RCA</a></div></div></div>`;
}
function viewRcas(){
  rcFresh();
  const d = RC.data, ready = d && d !== 'loading' && !d.error;
  const head = pageHead('RCA: root cause analysis', 'Why a long stop or a repeated problem happened, and what stops it coming back. One starts by itself; later stops of the same kind are added to it while it is open.',
    ready ? dlButton('rcDownload()') : '');
  if (d === 'loading') return { title:'RCA', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>` };
  if (d.error) return { title:'RCA', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(d.error))}</div></div>` };
  const s = d.settings || {}, list = rcList();
  return { title:'RCA', crumb:'Maintenance', keepScroll: true,
    html: head + `<div class="small muted" style="margin:-6px 0 12px">An RCA starts when a machine is down ${num(s.long)} min or more, or stops for the same reason ${num(s.repeat)} times within ${num(s.days)} days. The limits are in Settings.</div>
    <div class="row filter-bar" style="gap:8px;margin-bottom:10px;flex-wrap:wrap">${[['open', 'Open'], ['closed', 'Closed'], ['all', 'All']].map(([k, l]) => `<button class="chip ${RC.filter === k ? 'on' : ''}" onclick="RC.filter='${k}'; render()">${l}</button>`).join('')}${fltHtml(RC.f, 'rcf')}</div>
    <div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>RCA</th><th>Equipment</th><th>What happened</th><th>Times</th><th>Owner</th><th>Due</th><th>Status</th></tr></thead>
      <tbody>${list.map(r => `<tr class="clickable" onclick="go('/rca/${esc(r.rca_no)}')"><td class="mono small" data-label="RCA">${esc(r.rca_no)}</td>
        <td data-label="Equipment">${esc(r.asset_name || r.asset)}</td><td data-label="What happened"><div class="strong">${esc(r.trigger || '')}</div>${r.came_after ? `<div class="tiny muted">Came back after ${esc(r.came_after.rca_no)}</div>` : ''}</td>
        <td data-label="Times" class="small">${num(r.times)}${r.minutes ? ' · ' + dur(r.minutes) : ''}</td><td data-label="Owner" class="small">${esc(r.owner_name || '')}</td><td data-label="Due" class="small">${esc(r.due_date || '')}</td>
        <td data-label="Status">${rcBadge(r)}</td></tr>`).join('')
        || `<tr><td colspan="7" class="muted" style="padding:16px">No RCAs here.</td></tr>`}</tbody></table></div></div>`,
    bind(){ fltBind(RC.f, 'rcf', render); } };
}
route('/rca', () => RCA_MOVED ? (location.replace(RCA_NEW_HOME), { title:'RCA', crumb:'Maintenance', html:'' }) : viewRcas());
// old links to the Actions page
route('/actions', () => { location.replace('#/rca'); return { title:'RCA', crumb:'Maintenance', html:'' }; });
function rcDownload(){
  downloadXlsx('RCA', [{ name: 'RCA', head: ['RCA', 'Status', 'Equipment code', 'Equipment', 'What happened', 'Times', 'Minutes down', 'Root cause', 'Action to take', 'Owner', 'Due', 'Overdue', 'Done', 'What was done', 'Checked by', 'Check note', 'Not needed because', 'Came back after', 'Jobs and stops'],
    rows: rcList().map(r => [r.rca_no, (RC_STATUS[r.status] || [r.status])[0], r.asset, r.asset_name, r.trigger, r.times, r.minutes, r.root_cause, r.action_to_take, r.owner_name, r.due_date, r.overdue ? 'yes' : '',
      lagosDay(r.done_at), r.done_note, r.checked_by, r.check_note, r.waive_reason, r.came_after ? r.came_after.rca_no : '', (r.events || []).map(e => e.job_id || ('stop ' + e.stop_id)).join(', ')]) }]);
}
function viewRca(no){
  if (!RC.data) { RC.data = 'loading'; rcLoad(); }
  const back = `<a class="btn btn-ghost btn-sm" href="#/rca">${I.chevL} RCA</a>`;
  const d = RC.data;
  if (d === 'loading') return { title:'RCA', crumb:'Maintenance', html: back + `<div class="card" style="margin-top:12px"><div class="card-b small muted">Loading...</div></div>` };
  if (d.error) return { title:'RCA', crumb:'Maintenance', html: back + `<div class="card" style="margin-top:12px"><div class="card-b">${emptyState('alert', 'Could not load', esc(d.error))}</div></div>` };
  const r = (d.rcas || []).find(x => x.rca_no === String(no).toUpperCase());
  if (!r) return { title:'RCA', crumb:'Maintenance', html: back + `<div class="card" style="margin-top:12px"><div class="card-b">${emptyState('alert', 'No such RCA', 'It may have been typed wrong.')}</div></div>` };
  const lvl = levelOf('engineering.actions'), can = ['submit', 'edit'].includes(lvl), mgr = lvl === 'edit';
  const closed = ['verified', 'not_effective', 'waived'].includes(r.status), dis = can && (!closed || mgr) ? '' : 'disabled';
  const people = d.people || [];
  const ev = r.events || [];
  const evRows = ev.map(e => `<tr><td data-label="When" class="small">${esc(dayHm(e.at))}</td>
      <td data-label="Job or stop">${e.job_id ? `<a href="#/jobs/${esc(e.job_id)}" class="mono small">${esc(e.job_id)}</a>` : '<span class="small">Floor stop</span>'}${e.job_status ? `<div class="tiny muted">${esc(e.job_status)}</div>` : ''}</td>
      <td data-label="Down" class="small">${e.minutes != null ? dur(e.minutes) : ''}</td>
      <td data-label="What failed" class="small">${esc(e.failure_category || e.reason || '')}${e.call_note ? `<div class="tiny muted">${esc(e.call_note)}</div>` : ''}</td>
      <td data-label="Cause" class="small">${esc(e.cause || '')}</td><td data-label="What was done" class="small">${esc(e.work_done || '')}</td><td data-label="Technicians" class="small">${esc(e.technicians || '')}</td></tr>`).join('');
  const ca = r.came_after;
  const sub = (r.trigger || '') + (r.created_at ? ' · raised ' + dayHm(r.created_at) : '');
  return { title: r.rca_no, crumb:'Maintenance', keepScroll: true,
    html: `<div class="row between" style="margin-bottom:12px">${back}${rcBadge(r)}</div>`
    + pageHead(r.rca_no + ': ' + (r.asset_name || r.asset), esc(sub)) + `
    ${ca ? `<div class="card" style="margin-bottom:14px;border-left:4px solid var(--warn, #d98a00)"><div class="card-b small"><b>It came back.</b> <a href="#/rca/${esc(ca.rca_no)}">${esc(ca.rca_no)}</a> (${esc((RC_STATUS[ca.status] || [ca.status])[0])}) looked at the same problem on this machine.
      ${ca.root_cause ? `<div><b>Root cause then:</b> ${esc(ca.root_cause)}</div>` : ''}${ca.action_to_take ? `<div><b>Action then:</b> ${esc(ca.action_to_take)}</div>` : ''}${ca.check_note ? `<div><b>Checked:</b> ${esc(ca.check_note)}</div>` : ''}</div></div>` : ''}
    ${(r.came_back || []).length ? `<div class="small" style="margin-bottom:10px"><b>It came back later:</b> ${r.came_back.map(c => `<a href="#/rca/${esc(c.rca_no)}">${esc(c.rca_no)}</a>`).join(', ')}</div>` : ''}
    ${r.since_done ? `<div class="card" style="margin-bottom:14px"><div class="card-b small"><b>${num(r.since_done)} stop${r.since_done === 1 ? '' : 's'} since the action was done.</b> Look at them below before saying whether it worked.</div></div>` : ''}
    <div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>What happened: ${num(r.times)} time${r.times === 1 ? '' : 's'}${r.minutes ? ', ' + dur(r.minutes) + ' down' : ''}</h3>
      <div class="sub">From the calls, jobs and floor stops. What the technicians recorded on each job shows here.</div></div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>When</th><th>Job or stop</th><th>Down</th><th>What failed</th><th>Cause</th><th>What was done</th><th>Technicians</th></tr></thead>
      <tbody>${evRows || `<tr><td colspan="7" class="muted" style="padding:16px">Nothing recorded.</td></tr>`}</tbody></table></div>
      <div class="small" style="padding:10px 18px"><a href="#/equipment/${esc(r.asset)}">See everything about ${esc(r.asset_name || r.asset)}</a></div></div>
    <form novalidate id="rcForm"><div class="card" style="margin-bottom:14px"><div class="card-b"><div class="grid g2">
      <div class="field" style="grid-column:1/-1"><label for="rcCause">Root cause</label><textarea class="inp" id="rcCause" rows="2" maxlength="2000" ${dis} placeholder="Why did it really happen? (ask why until the answer is something you can fix)">${esc(r.root_cause || '')}</textarea></div>
      <div class="field" style="grid-column:1/-1"><label for="rcTodo">Action to take</label><textarea class="inp" id="rcTodo" rows="2" maxlength="2000" ${dis} placeholder="What will stop it happening again?">${esc(r.action_to_take || '')}</textarea></div>
      <div class="field"><label for="rcOwner">Owner</label><select class="inp" id="rcOwner" ${dis}><option value="">Choose...</option>${people.map(p => `<option value="${esc(p.enroll_id)}" ${p.enroll_id === r.owner ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div>
      <div class="field"><label for="rcDue">Due date</label><input class="inp" type="date" id="rcDue" value="${esc(r.due_date || '')}" ${dis}></div>
    </div>
    ${r.done_note ? `<div class="small" style="margin-bottom:6px"><b>Done:</b> ${esc(r.done_note)}</div>` : ''}${r.check_note ? `<div class="small" style="margin-bottom:6px"><b>Checked by ${esc(r.checked_by || '')}:</b> ${esc(r.check_note)}</div>` : ''}
    ${r.waive_reason ? `<div class="small" style="margin-bottom:6px"><b>No RCA needed:</b> ${esc(r.waive_reason)}</div>` : ''}
    ${can && r.status === 'in_progress' ? `<div class="field"><label for="rcDoneNote">When the action is done: what was done?</label><input class="inp" id="rcDoneNote" maxlength="1000"></div>` : ''}
    ${mgr && r.status === 'done' ? `<div class="field"><label for="rcCheck">Did it work? How did you check?</label><input class="inp" id="rcCheck" maxlength="1000" placeholder="e.g. no stop for this reason in 4 weeks"></div>` : ''}
    ${mgr && ['open', 'in_progress'].includes(r.status) ? `<div class="field"><label for="rcWaive">Only to say no RCA is needed: why?</label><input class="inp" id="rcWaive" maxlength="300" placeholder="e.g. one-off: foreign object in the feeder"></div>` : ''}
    <div class="err-msg hide" data-err="rcCause"></div></div></div></form>
    <div class="row job-actions" style="gap:10px;flex-wrap:wrap">
      ${can && !closed ? `<button class="btn btn-ghost" data-act="">Save</button>` : ''}
      ${can && r.status === 'in_progress' ? `<button class="btn btn-primary" data-act="done">Action done</button>` : ''}
      ${mgr && r.status === 'done' ? `<button class="btn btn-danger" data-act="not_effective">Not effective</button><button class="btn btn-primary" data-act="verified">Effective</button>` : ''}
      ${mgr && closed ? `<button class="btn btn-ghost" data-act="in_progress">Reopen</button>` : ''}
      ${mgr && ['open', 'in_progress'].includes(r.status) ? `<button class="btn btn-ghost" style="margin-left:auto" data-act="waived">No RCA needed</button>` : ''}</div>`,
    bind(){ $$('[data-act]').forEach(b => b.onclick = async () => {
      clearErrors(document);
      const act = b.dataset.act, val = id => (($(id) || {}).value || '').trim();
      const body = { id: r.id };
      if (!closed) Object.assign(body, { root_cause: val('#rcCause'), action_to_take: val('#rcTodo'), owner: ($('#rcOwner') || {}).value || '', due_date: ($('#rcDue') || {}).value || '' });
      if (act) body.status = act;
      if (act === 'done') body.done_note = val('#rcDoneNote');
      if (['verified', 'not_effective'].includes(act)) body.check_note = val('#rcCheck');
      if (act === 'waived') body.waive_reason = val('#rcWaive');
      b.disabled = true;
      try { await api('/webhook/engineering/api/rca/save', { method:'POST', body:{ rca: body } });
            toast('Saved', r.rca_no, 'ok'); RC.data = null; AP = {}; render(); }
      catch (e) { setErr('rcCause', e.message); b.disabled = false; }
    }); },
  };
}
route('/rca/:no', params => RCA_MOVED ? (location.replace(RCA_NEW_HOME), { title:'RCA', crumb:'Maintenance', html:'' }) : viewRca(params.no));
route('/actions/:no', () => { location.replace('#/rca'); return { title:'RCA', crumb:'Maintenance', html:'' }; });

/* ============================================================
   Overview (migration 023): the manager's KPIs for a date range, on four tabs. GET /webhook/engineering/api/overview?from&to
     Reliability  failures, MTTR, MTBF, machine downtime, equipment ranked by downtime
     Response     calls, response and wait times, open jobs
     Preventive   PM on schedule, PMs done, PM effectiveness, planned work share
     Follow-up    corrective and preventive actions, the store
   A failure = a breakdown job, or a floor stop with a machine reason of pm_failure_minutes or more that no job covers.
   ============================================================ */
let OV = { data: null, preset: '30', from: '', to: '', f: { type: '', area: '', asset: '' } };
const OV_PRESETS = [['7', 'Last 7 days'], ['30', 'Last 30 days'], ['90', 'Last 90 days'], ['month', 'This month'], ['lastmonth', 'Last month'], ['custom', 'Pick dates']];
const OV_TABS = [['reliability', 'Reliability', '/overview'], ['response', 'Response', '/overview/response'], ['preventive', 'Preventive', '/overview/preventive'], ['followup', 'Store', '/overview/followup'], ['watch', 'Weekend watch', '/overview/watch']];
function ovRange(){
  const t = todayIso(), back = n => { const d = new Date(t + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - n); return d.toISOString().slice(0, 10); };
  if (OV.preset === 'custom') return { from: OV.from || back(29), to: OV.to || t };
  if (OV.preset === 'month') return { from: t.slice(0, 8) + '01', to: t };
  if (OV.preset === 'lastmonth') { const d = new Date(t.slice(0, 8) + '01T12:00:00Z'); d.setUTCDate(0); const end = d.toISOString().slice(0, 10); return { from: end.slice(0, 8) + '01', to: end }; }
  return { from: back((+OV.preset || 30) - 1), to: t };
}
async function ovLoad(){
  const r = ovRange();
  const f = ['type', 'area', 'asset'].filter(k => OV.f[k]).map(k => '&' + k + '=' + encodeURIComponent(OV.f[k])).join('');
  try { OV.data = await api('/webhook/engineering/api/overview?from=' + r.from + '&to=' + r.to + f); } catch (err) { OV.data = { error: err.message }; }
  render();
}
function ovSet(k, v){ OV[k] = v; if (k === 'preset' && v === 'custom') { const r = ovRange(); OV.from = r.from; OV.to = r.to; } OV.data = null; render(); }
const ovPct = (a, b) => b ? Math.round(100 * a / b) + '%' : '--';
const ovStat = (lbl, val, meta, link, kind, info) => `<div class="stat ${link ? 'link' : ''} ${kind ? 'acc-' + kind : ''}" ${link ? `onclick="go('${link}')"` : ''}><div class="lbl">${esc(lbl)}${info ? ' ' + spInfo(info) : ''}</div><div class="val">${val == null ? '--' : val}</div>${meta ? `<div class="meta">${meta}</div>` : ''}</div>`;
function viewOverview(tab){
  if (!EQ.list && !EQ.loading) eqLoad();
  if (!OV.data) { OV.data = 'loading'; ovLoad(); }
  const d = OV.data, r = ovRange();
  const filters = `<div class="row filter-bar" style="gap:8px;margin-bottom:12px;flex-wrap:wrap;align-items:flex-end">
      <div class="field" style="margin:0"><label for="ovPreset">Period</label><select class="inp" id="ovPreset" style="width:auto">${OV_PRESETS.map(([k, l]) => `<option value="${k}" ${OV.preset === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="field" style="margin:0"><label for="ovFrom">From</label><input class="inp" type="date" id="ovFrom" value="${esc(r.from)}" max="${todayIso()}" style="width:auto" ${OV.preset === 'custom' ? '' : 'disabled'}></div>
      <div class="field" style="margin:0"><label for="ovTo">To</label><input class="inp" type="date" id="ovTo" value="${esc(r.to)}" max="${todayIso()}" style="width:auto" ${OV.preset === 'custom' ? '' : 'disabled'}></div>
      <div class="field" style="margin:0"><span class="lbl">Equipment</span><div class="row" style="gap:8px;flex-wrap:wrap">${fltHtml(OV.f, 'ov')}${fltOn(OV.f) ? `<button class="btn btn-ghost btn-sm" onclick="OV.f = { type: '', area: '', asset: '' }; OV.data = null; render()">Clear</button>` : ''}</div></div></div>
      ${fltOn(OV.f) ? `<div class="tiny muted" style="margin:-4px 0 10px">Filtered to the equipment chosen. The store figures (Store) are for the whole store.</div>` : ''}`;
  const head = pageHead('Overview', 'Maintenance at a glance for the period you pick.', d && d !== 'loading' && !d.error ? dlButton('ovDownload()') : '') + filters
    + `<div class="tabs" style="margin-bottom:14px">${OV_TABS.filter(t => engTabOk(t[2])).map(([k, l, h]) => `<a class="tab ${k === tab ? 'on' : ''}" href="#${h}">${l}</a>`).join('')}</div>`;
  const bind = () => {
    const p = $('#ovPreset'); if (p) p.onchange = e => ovSet('preset', e.target.value);
    fltBind(OV.f, 'ov', () => { OV.data = null; render(); });
    [['#ovFrom', 'from'], ['#ovTo', 'to']].forEach(([id, k]) => { const el = $(id); if (el) el.onchange = e => { if (e.target.value) ovSet(k, e.target.value); }; });
  };
  if (d === 'loading') return { title:'Overview', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>`, bind };
  if (d.error) return { title:'Overview', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(d.error))}</div></div>`, bind };
  const warn = '';   // 133 (user 12 Dec 2026): the failed floor-messages notice is taken away; Floor messages keeps the list
  const html = { reliability: ovReliability, response: ovResponse, preventive: ovPreventive, followup: ovFollowup }[tab](d);
  return { title:'Overview', crumb:'Maintenance', keepScroll: true, html: head + warn + html, bind };
}
// is this machine's last failure an issue from the daily report (a day, no clock time)?
function ovNoTime(x, m){ const t = new Date(m.last_failure).getTime(), f = (x.failure_list || []).find(f => f.asset === m.asset && new Date(f.at).getTime() === t); return !!(f && f.no_time); }
function ovReliability(d){
  const x = d.reliability || {};
  return `<div class="grid g4" style="margin-bottom:14px">
      ${ovStat('Failures', num(x.failures) || 0, 'breakdown jobs Engineering worked on', '', '', 'Every breakdown job in the period: floor calls, jobs started here and jobs from the daily report (Machine issues).\nFloor stops nobody called in, and stops reconciled as not a breakdown, are left out; Process Improvement has all downtime.')}
      ${ovStat('MTTR', dur(x.mttr_min), 'mean time to repair: failure to running again', '', '', 'The average time down per failure in the period.\nEach failure runs from when the machine stopped (or the call) until it ran again or the job was finished.')}
      ${ovStat('MTBF', x.mtbf_days == null ? '--' : num(x.mtbf_days) + ' days', 'mean time between failures on the same equipment', '', '', 'The average number of days between two failures of the same equipment, in the period.\nEquipment that failed only once has no gap and is left out. Higher is better.')}
      ${ovStat('Machine downtime', dur(x.downtime_min), 'floor ' + dur(x.floor_downtime_min) + ' (' + num(x.stops) + ' jobs), daily report ' + dur(x.report_downtime_min) + ' (' + num(x.report_issues) + ' jobs)', '', '', 'Time the machines were down in those breakdown jobs.\nFloor = floor calls and jobs started here; daily report = jobs made on Machine issues. Once the OEE file is uploaded its minutes are used.')}</div>
    <div class="card"><div class="card-h"><div><h3>Equipment</h3><div class="sub">Most downtime first. Open one to see its history.</div></div></div><div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Equipment</th><th style="text-align:right">Failures</th><th style="text-align:right">Downtime</th><th style="text-align:right">Floor / report jobs</th><th style="text-align:right">MTTR</th><th style="text-align:right">MTBF</th><th>Last failure</th></tr></thead>
      <tbody>${(x.equipment || []).map(m => `<tr class="clickable" onclick="go('/equipment/${esc(m.asset)}')"><td data-label="Equipment"><div class="strong">${esc(m.name)}</div><div class="tiny muted">${esc(m.type || '')}</div></td>
        <td data-label="Failures" style="text-align:right">${m.failures}</td><td data-label="Downtime" style="text-align:right">${dur(m.downtime_min)}</td><td data-label="Floor / report jobs" style="text-align:right">${m.stops + (m.report_issues || 0)}</td>
        <td data-label="MTTR" style="text-align:right">${dur(m.mttr_min)}</td><td data-label="MTBF" style="text-align:right">${m.mtbf_days == null ? '--' : num(m.mtbf_days) + ' d'}</td>
        <td data-label="Last failure" class="small">${esc(whenText(m.last_failure, ovNoTime(x, m)))}</td></tr>`).join('') || '<tr><td colspan="7" class="muted" style="padding:16px">No breakdown jobs in this period.</td></tr>'}</tbody></table></div></div>`;
}
function ovResponse(d){
  const x = d.response || {};
  return `<div class="grid g4" style="margin-bottom:14px">
      ${ovStat('Calls from the floor', num(x.calls) || 0, (x.not_accepted_now || 0) + ' not accepted right now', '/jobs', x.not_accepted_now ? 'warn' : '', 'Calls for maintenance sent from the machines in the period.\n"Not accepted right now" = calls no technician has taken yet.')}
      ${ovStat('Response time', dur(x.response_min), 'called to accepted, average', '', '', 'How fast a technician takes a call: from the call to "accepted", averaged over the calls in the period.')}
      ${ovStat('Wait for maintenance', dur(x.wait_min), 'called to technician at the machine, average', '', '', 'How long the machine waits for help: from the call to the technician arriving at the machine, on average.')}
      ${ovStat('Open jobs', num(x.open_now) || 0, (x.open_over_day || 0) + ' open over 24 h, ' + (x.waiting_part || 0) + ' waiting for a part; ' + (x.to_report || 0) + ' report issues to fill in', '/jobs?tab=open', x.open_over_day ? 'warn' : '', 'Jobs not finished yet, now (not only the period).\nOver 24 h = open more than a day since the call or start. Report issues to fill in = daily report issues waiting for what failed and what was done.')}</div>
    <div class="card"><div class="card-h"><div><h3>Open jobs</h3><div class="sub">Oldest first.</div></div></div><div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Job</th><th>Equipment</th><th>Type</th><th>Since</th><th>Status</th></tr></thead>
      <tbody>${(x.open_jobs || []).map(j => `<tr class="clickable" onclick="go('/jobs/${esc(j.job_id)}')"><td class="mono small" data-label="Job">${esc(j.job_id)}</td>
        <td data-label="Equipment" class="strong">${esc(j.machine_name || j.asset_name || j.asset || '')}</td><td data-label="Type">${esc(JOB_TYPE[j.type] || j.type)}</td>
        <td data-label="Since" class="small">${esc(dayHm(j.called_at || j.started_at || j.created_at))}</td><td data-label="Status">${jbBadge(j)}</td></tr>`).join('') || '<tr><td colspan="5" class="muted" style="padding:16px">No open jobs.</td></tr>'}</tbody></table></div></div>`;
}
function ovPreventive(d){
  const x = d.preventive || {};
  return `<div class="grid g4" style="margin-bottom:14px">
      ${ovStat('PM on schedule', ovPct(x.on_schedule, x.tracked), (x.on_schedule || 0) + ' of ' + (x.tracked || 0) + ' items; ' + (x.no_record || 0) + ' with no PM yet', '/pm', '', 'The share of equipment whose PM is not overdue (OK or due this week).\nNext PM = the last finished PM + the interval. Equipment with no PM recorded yet is counted as not on schedule.')}
      ${ovStat('PM overdue', num(x.overdue) || 0, (x.due_week || 0) + ' due this week', '/pm', x.overdue ? 'danger' : '', 'Equipment whose next PM date has passed without a PM.\nDue this week = the next PM date is within 7 days.')}
      ${ovStat('PM effectiveness', x.effectiveness == null ? '--' : x.effectiveness + '%', (x.done || 0) + ' PMs in the period', '/pm/effectiveness', '', 'How well PMs keep machines running until the next PM is due: 100% when no failure came before it; less when one did (days held / the interval).\nThe average of finished PM runs in the period. Details in PM effectiveness.')}
      ${ovStat('Planned work', x.planned_pct == null ? '--' : x.planned_pct + '%', 'of labour hours: everything but breakdowns', '', '', 'The share of technicians\' recorded hours that went to planned work (PM, checks, projects) rather than breakdowns.\nHigher means less fire-fighting.')}</div>
    ${x.checks_not_ok || x.checks_not_done ? `<div class="notice warn" style="margin-bottom:14px">${I.alert}<div>PM checklist items in this period: ${[x.checks_not_ok ? `<b>${x.checks_not_ok}</b> not OK (done, but with a problem)` : '', x.checks_not_done ? `<b>${x.checks_not_done}</b> not done, ${x.checks_no_material || 0} for want of material` : ''].filter(Boolean).join('; ')}. The comments are on each PM (PM history).</div></div>` : ''}
    <div class="grid g2">
      <div class="card"><div class="card-h"><h3>Labour by type of job</h3></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Type</th><th style="text-align:right">Jobs</th><th style="text-align:right">Hours</th></tr></thead>
        <tbody>${(x.hours || []).map(t => `<tr><td>${esc(JOB_TYPE[t.type] || t.type)}</td><td style="text-align:right">${t.jobs}</td><td style="text-align:right">${num(t.hours)}</td></tr>`).join('') || '<tr><td colspan="3" class="muted" style="padding:16px">No jobs in this period.</td></tr>'}</tbody></table></div></div>
      <div class="card"><div class="card-h"><h3>PM to do</h3></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Equipment</th><th>Next due</th><th>Status</th></tr></thead>
        <tbody>${(x.attention || []).map(p => `<tr class="clickable" onclick="go('/equipment/${esc(p.asset)}')"><td data-label="Equipment" class="strong">${esc(p.name)}</td><td data-label="Next due" class="small">${esc(p.due_date || '')}</td><td data-label="Status">${PM_STATE[p.state] || ''}</td></tr>`).join('')
          || '<tr><td colspan="3" class="muted" style="padding:16px">Nothing overdue or due this week.</td></tr>'}</tbody></table></div></div></div>`;
}
function ovFollowup(d){
  const x = d.followup || {}, cw = x.count_week || {};
  return `<div class="grid g4" style="margin-bottom:16px">
      ${ovStat('Out of stock', num(x.out_of_stock) || 0, (x.reorder || 0) + ' more at or below the reorder level', '/spares', '', 'Spare parts with no stock left now.\nThe reorder level is worked out from how fast each part is used; details in Spares.')}
      ${ovStat('Hand-overs waiting', num(x.handovers_waiting) || 0, 'parts recorded on jobs, not confirmed', '/spares/handovers', x.handovers_waiting ? 'warn' : '', 'Parts a technician recorded on a job that the storekeeper has not confirmed handing over yet.\nThe stock changes only when it is confirmed.')}
      ${ovStat('Weekly count', (cw.done || 0) + ' of ' + (cw.items || 0), 'this week', '/spares/counts')}</div>`;
}
route('/overview', () => viewOverview('reliability'));
route('/overview/response', () => viewOverview('response'));
route('/overview/preventive', () => viewOverview('preventive'));
route('/overview/followup', () => viewOverview('followup'));
function ovDownload(){
  const d = OV.data || {}, rl = d.reliability || {}, rs = d.response || {}, pv = d.preventive || {}, fu = d.followup || {}, cw = fu.count_week || {};
  const fl = d.filter || {};
  const summary = [['Period', d.from + ' to ' + d.to], ['Equipment', [fl.type, fl.area, fl.asset].filter(Boolean).join(', ') || 'all'],
    ['Failures', rl.failures], ['MTTR (min)', rl.mttr_min], ['MTBF (days)', rl.mtbf_days], ['Machine downtime (min)', rl.downtime_min], ['Of which floor jobs (min)', rl.floor_downtime_min], ['Of which daily report jobs (min)', rl.report_downtime_min], ['Daily report jobs', rl.report_issues], ['Floor jobs', rl.stops],
    ['Calls from the floor', rs.calls], ['Response time (min)', rs.response_min], ['Wait for maintenance (min)', rs.wait_min], ['Open jobs now', rs.open_now], ['Open over 24 h', rs.open_over_day], ['Waiting for a part', rs.waiting_part],
    ['PM items tracked', pv.tracked], ['PM on schedule', pv.on_schedule], ['PM overdue', pv.overdue], ['PM due this week', pv.due_week], ['No PM recorded', pv.no_record], ['PMs in the period', pv.done],
    ['PM effectiveness %', pv.effectiveness], ['Planned work % of hours', pv.planned_pct],
    ['Out of stock', fu.out_of_stock], ['At or below reorder', fu.reorder], ['Hand-overs waiting', fu.handovers_waiting], ['Weekly count done', (cw.done || 0) + ' of ' + (cw.items || 0)]];
  downloadXlsx('Engineering overview ' + d.from + ' to ' + d.to, [
    { name: 'Summary', head: ['KPI', 'Value'], rows: summary },
    { name: 'Equipment', head: ['Code', 'Equipment', 'Type', 'Failures', 'Downtime (min)', 'Floor jobs', 'MTTR (min)', 'MTBF (days)', 'Last failure'],
      rows: (rl.equipment || []).map(m => [m.asset, m.name, m.type, m.failures, m.downtime_min, m.stops, m.mttr_min, m.mtbf_days, lagosDay(m.last_failure)]) },
    { name: 'Failures', head: ['When', 'Code', 'Equipment', 'What', 'Minutes down'], rows: (rl.failure_list || []).map(f => [lagosDay(f.at), f.asset, f.name, f.kind === 'job' ? f.ref + ' breakdown' : f.ref, f.minutes]) },
    { name: 'Open jobs', head: ['Job', 'Equipment', 'Type', 'Status', 'Since'], rows: (rs.open_jobs || []).map(j => [j.job_id, j.machine_name || j.asset_name || j.asset, JOB_TYPE[j.type] || j.type, j.status, lagosDay(j.called_at || j.started_at || j.created_at)]) },
    { name: 'Labour by type', head: ['Type', 'Jobs', 'Hours'], rows: (pv.hours || []).map(t => [JOB_TYPE[t.type] || t.type, t.jobs, +t.hours]) },
  ]);
}

/* ============================================================
   Outdoor units (migration 021): the monthly check, one month at a time. Filled in through the form link (WhatsApp
   reminder from the 25th); people with submit access can open the form from here. GET /webhook/engineering/api/outdoor/month.
   ============================================================ */
let OD = { month: '', data: null };
async function odLoad(){ try { OD.data = await api('/webhook/engineering/api/outdoor/month' + (OD.month ? '?month=' + OD.month : '')); } catch (err) { OD.data = { error: err.message }; } render(); }
function odShift(n){ const base = OD.data && OD.data.month ? OD.data.month : new Date().toISOString().slice(0, 7) + '-01'; const t = new Date(base + 'T12:00:00Z'); t.setUTCMonth(t.getUTCMonth() + n); OD.month = t.toISOString().slice(0, 7); OD.data = null; render(); }
async function odForm(){
  try { const r = await api('/webhook/engineering/api/outdoor/link', { method:'POST', body:{} }); window.open(API_BASE + '/webhook/engineering/outdoor?t=' + encodeURIComponent(r.token), '_blank'); }
  catch (e) { toast('Could not open the form', e.message, 'err'); }
}
function viewOutdoor(){
  if (!OD.data) { OD.data = 'loading'; odLoad(); }
  const canFill = ['submit', 'edit'].includes(levelOf('engineering.outdoor'));
  const head = pageHead('Outdoor units', 'The monthly check of every outdoor unit, due from the 25th to the end of the month. Superheat (T1 - Evap) should be 8-12 °C, subcooling (Cond - T2) 5-10 °C.',
    (OD.data && OD.data !== 'loading' && !OD.data.error ? dlButton('odDownload()') : '') + (canFill ? `<button class="btn btn-primary" onclick="odForm()">${I.externalLink} Open this month's form</button>` : ''));
  const d = OD.data;
  if (d === 'loading') return { title:'Outdoor units', crumb:'Logs', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>` };
  if (d.error) return { title:'Outdoor units', crumb:'Logs', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(d.error))}</div></div>` };
  const badge = s => s === 'OK' ? '<span class="badge b-ok">OK</span>' : s === 'Out of standard' ? '<span class="badge b-danger">Out of standard</span>' : s === 'Not running' ? '<span class="badge b-slate">Not running</span>' : s ? `<span class="badge">${esc(s)}</span>` : '<span class="badge b-warn">Not checked</span>';
  const cell = (v, lo, hi) => v == null ? '' : `<span class="${+v < lo || +v > hi ? 'strong' : ''}" style="${+v < lo || +v > hi ? 'color:var(--danger)' : ''}">${num(v)}</span>`;
  return { title:'Outdoor units', crumb:'Logs', keepScroll: true,
    html: head + `<div class="row between" style="margin-bottom:12px"><div class="eng-nav"><button class="btn btn-ghost btn-sm" onclick="odShift(-1)">${I.chevL}</button><span class="lbl">${esc(d.label)}</span><button class="btn btn-ghost btn-sm" onclick="odShift(1)">${I.chevR}</button></div>
      <div class="small">${d.logged} of ${d.total} units checked · ${d.out} out of standard · due ${esc(d.window_from)} to ${esc(d.window_to)}</div></div>
    <div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Unit</th><th style="text-align:right">Amps</th><th style="text-align:right">Low psi</th><th style="text-align:right">High psi</th>
      <th style="text-align:right">Superheat</th><th style="text-align:right">Subcooling</th><th>Checked</th><th>Status</th></tr></thead>
      <tbody>${(d.units || []).map(u => `<tr><td data-label="Unit"><div class="strong">${esc(u.name)}</div>${u.note ? `<div class="tiny muted">${esc(u.note)}</div>` : ''}</td>
        <td data-label="Amps" style="text-align:right">${num(u.amps)}</td><td data-label="Low psi" style="text-align:right">${num(u.low_psi)}</td><td data-label="High psi" style="text-align:right">${num(u.high_psi)}</td>
        <td data-label="Superheat" style="text-align:right">${cell(u.superheat, 8, 12)}${u.t1 != null ? `<div class="tiny muted">${num(u.t1)} - ${num(u.evap)}</div>` : ''}</td>
        <td data-label="Subcooling" style="text-align:right">${cell(u.subcooling, 5, 10)}${u.t2 != null ? `<div class="tiny muted">${num(u.cond)} - ${num(u.t2)}</div>` : ''}</td>
        <td data-label="Checked" class="small">${u.checked_on ? esc(u.checked_on) + `<div class="tiny muted">${esc(u.checked_by || '')}${u.timing && u.timing !== 'On time' ? ' · ' + esc(u.timing) : ''}</div>` : ''}</td>
        <td data-label="Status">${badge(u.status)}</td></tr>`).join('')}</tbody></table></div></div>` };
}
route('/outdoor', () => { location.replace('#/equipment'); return { title:'Equipment', crumb:'', html:'' }; });   // 115: Outdoor units removed (readings stay on each unit's page)
function odDownload(){
  const d = OD.data || {};
  downloadXlsx('Outdoor units ' + String(d.month || '').slice(0, 7), [{ name: 'Outdoor units', head: ['Unit', 'Code', 'Running', 'Amps', 'Low psi', 'High psi', 'T1', 'Evap', 'Superheat', 'T2', 'Cond', 'Subcooling', 'Checked on', 'Checked by', 'Timing', 'Status', 'Note'],
    rows: (d.units || []).map(u => [u.name, u.code, u.logged ? (u.running ? 'yes' : 'no') : '', u.amps, u.low_psi, u.high_psi, u.t1, u.evap, u.superheat, u.t2, u.cond, u.subcooling, u.checked_on, u.checked_by, u.timing, u.status || 'Not checked', u.note]) }]);
}

/* ============================================================
   043 (7 Nov 2026): Weekend watch, Periodic checks, Requests
   ============================================================ */

/* ---- Weekend watch: the machines with the most breakdown trouble of the last 7 days (the Friday 11:00 e-mail shows the
   same). GET /webhook/engineering/api/week-watch?to= */
let WW = { to: '', data: null };
async function wwLoad(){ try { WW.data = await api('/webhook/engineering/api/week-watch' + (WW.to ? '?to=' + WW.to : '')); } catch (e) { WW.data = { error: e.message }; } render(); }
function wwAdvice(x){
  const out = [], top = (x.categories || [])[0], pm = x.pm || {};
  if (pm.state === 'overdue') out.push('PM overdue (due ' + pm.due_date + '): do it this weekend.');
  else if (pm.state === 'due') out.push('PM due ' + pm.due_date + ': bring it forward to the weekend.');
  else if (pm.state === 'no_record') out.push('No PM recorded: plan one.');
  if (top && top.n >= 2) out.push(top.n + ' stops were ' + top.category.toLowerCase() + ': inspect those parts.');
  if (+x.failures >= 3 && +x.failures > +x.before) out.push('Stopped ' + x.failures + ' times (' + x.before + ' the week before): look for the root cause.');
  const sr = (x.stop_reasons || [])[0]; if (sr && sr.n >= 2) out.push('Floor: "' + sr.reason + '" ' + sr.n + ' times.');
  const wait = (x.open_jobs || []).filter(j => j.status === 'waiting_part'); if (wait.length) out.push('Waiting for a part: ' + wait.map(j => j.job).join(', ') + '.');
  if (!out.length) out.push('Check the repairs of the week hold.');
  return out;
}
function viewWatch(top){
  if (!WW.data) { WW.data = 'loading'; wwLoad(); }
  const d = WW.data;
  const head = (top || (pageHead('Overview', 'Maintenance at a glance.')
    + `<div class="tabs" style="margin-bottom:14px">${OV_TABS.filter(t => engTabOk(t[2])).map(([k, l, h]) => `<a class="tab ${k === 'watch' ? 'on' : ''}" href="#${h}">${l}</a>`).join('')}</div>`))
    + `<div class="row filter-bar" style="gap:8px;margin-bottom:12px;flex-wrap:wrap;align-items:flex-end"><div class="field" style="margin:0"><label for="wwTo">7 days up to</label>
       <input class="inp" type="date" id="wwTo" value="${esc(WW.to || todayIso())}" max="${todayIso()}" style="width:auto"></div>
       <div class="small muted">The machines with the most breakdown trouble, ranked by time lost (each stop also counts 30 min). Every Friday at 11:00 this goes by e-mail to the Engineering Manager (copies: Settings).</div></div>`;
  const bind = () => { const t = $('#wwTo'); if (t) t.onchange = e => { WW.to = e.target.value; WW.data = null; render(); }; };
  if (d === 'loading') return { title:'Weekend watch', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>`, bind };
  if (d.error) return { title:'Weekend watch', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(d.error))}</div></div>`, bind };
  const t = d.totals || {}, list = d.machines || [];
  return { title:'Weekend watch', crumb:'Maintenance', keepScroll: true, bind,
    html: head + `<div class="grid g4" style="margin-bottom:14px">
        <div class="stat"><div class="lbl">Breakdowns and stops ${spInfo('Breakdown jobs and machine stops in the 7 days shown, however short.\nThe line below compares with the 7 days before.')}</div><div class="val">${t.failures || 0}</div><div class="meta">${t.failures_before || 0} the 7 days before</div></div>
        <div class="stat"><div class="lbl">Time down</div><div class="val">${dur(t.minutes || 0)}</div></div>
        <div class="stat"><div class="lbl">Machines</div><div class="val">${t.machines || 0}</div></div>
        <div class="stat"><div class="lbl">PMs overdue or due ${spInfo('Equipment whose PM is overdue or due within 7 days.')}</div><div class="val">${(d.pm_due || []).length}</div></div></div>
      ${list.length ? list.map((x, i) => `<div class="card" style="margin-bottom:12px"><div class="card-b">
        <div class="row between" style="flex-wrap:nowrap;align-items:flex-start"><div><span class="badge ${i < 3 ? 'b-danger' : 'b-warn'}">${i + 1}</span> <a class="strong" style="font-size:16px" href="#/equipment/${esc(x.asset)}">${esc(x.name)}</a>
          <div class="small muted">${esc(x.area || '')}</div></div><div class="mono strong" style="white-space:nowrap">${x.failures} stop${+x.failures === 1 ? '' : 's'} · ${dur(+x.minutes)}</div></div>
        ${(x.categories || []).length ? `<div class="small" style="margin-top:6px">What failed: ${x.categories.map(k => esc(k.category) + ' ' + k.n).join(', ')}</div>` : ''}
        <ul class="small" style="margin:8px 0 6px;padding-left:18px">${wwAdvice(x).map(a => `<li>${esc(a)}</li>`).join('')}</ul>
        ${(x.events || []).slice(0, 4).map(e => `<div class="tiny muted" style="padding:3px 0;border-top:1px solid var(--line-2)"><a href="#/jobs/${esc(e.job)}">${esc(e.job)}</a> · ${esc(e.day)} · ${esc(e.note || '')}${e.work_done ? ' &rarr; ' + esc(e.work_done) : ''}</div>`).join('')}
      </div></div>`).join('') : `<div class="card"><div class="card-b">${emptyState('check', 'No breakdowns in these 7 days', '')}</div></div>`}` };
}
route('/overview/watch', () => viewWatch());

/* ---- Periodic checks (OKL_ENG_routines): the manager sets them (what, on which machines, which weekdays, reminder time,
   its owner, one person); the owner gets a WhatsApp reminder at that time with a link to mark it (or marks it here). 16:00: the manager hears of the
   checks of the day not marked. GET /checks, POST /checks/save {routine}, POST /checks/mark {check} */
const WEEKDAYS = [[1, 'Mon'], [2, 'Tue'], [3, 'Wed'], [4, 'Thu'], [5, 'Fri'], [6, 'Sat'], [7, 'Sun']];
let CK = { data: null, todayOpen: 0 };
async function ckLoad(){
  try { CK.data = await api('/webhook/engineering/api/checks'); CK.todayOpen = (CK.data.checks || []).filter(c => c.due_on === CK.data.today && c.status === 'due').length; }
  catch (e) { CK.data = { error: e.message }; }
  render();
}
const ckDays = r => (r.days || []).map(n => (WEEKDAYS.find(w => w[0] === n) || [0, ''])[1]).join(', ') + (r.every_weeks > 1 ? ', every ' + r.every_weeks + ' weeks' : '');
const CK_STATE = { due: '<span class="badge b-warn"><span class="dot"></span>To do</span>', done: '<span class="badge b-ok">Done</span>', not_done: '<span class="badge b-slate">Not done</span>', missed: '<span class="badge b-danger">Missed</span>' };
function ckDayLabel(iso, today){
  if (iso === today) return 'Today';
  const d = new Date(iso + 'T12:00:00Z'), t = new Date(today + 'T12:00:00Z'), diff = Math.round((d - t) / 864e5);
  return (diff === 1 ? 'Tomorrow, ' : diff === -1 ? 'Yesterday, ' : '') + d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short', timeZone: 'UTC' });
}
function viewChecks(){
  if (!CK.data) { CK.data = 'loading'; ckLoad(); }
  // 060 (11 Nov 2026): Periodic checks has its own page in Users; the owner of a check opens it with no setup (a duty).
  // People who only own checks have no Calls and jobs: no job board, no Weekend watch for them.
  const jobs = !!levelOf('engineering.jobs');
  if (jobs && !JB.board && !JB.loading && !JB.error) jbLoad();     // who "me" is (the board knows)
  JB.backTo = '/checks';
  const mgr = levelOf('engineering.checks') === 'edit', d = CK.data;
  // 115 (user 2 Dec 2026): checks only (PMs are in Preventive maintenance, the weekend watch in the Overview)
  const t0 = (new URLSearchParams(currentPath().split('?')[1] || '')).get('tab'), tab = t0 === 'all' || t0 === 'schedules' ? 'schedules' : t0 === 'history' ? 'history' : 'week';
  if (t0 === 'watch') { location.replace('#/overview/watch'); return { title:'Weekend watch', crumb:'', html:'' }; }
  const head = pageHead('Periodic checks', 'The checks done on set days (like cleaning the AHU pre-filters every Wednesday and Saturday). The owner of a check gets a WhatsApp reminder at its time and marks it from the link in it.',
      mgr ? `<button class="btn btn-ghost" onclick="ckAssign()">${I.users} Give checks to someone</button> <button class="btn btn-primary" onclick="ckOpen(null)">${I.plus} New periodic check</button>` : '')
    + `<div class="tabs" style="margin-bottom:14px">${[['week', '/checks', 'This week' + tabN(todo('checks'))], ['schedules', '/checks?tab=all', `All checks${d && d.routines ? ` <span class="badge" style="padding:1px 7px">${d.routines.filter(r => r.active).length}</span>` : ''}`], ['history', '/checks?tab=history', 'History']]
        .filter(t => engTabOk(t[1])).map(([k, h, l]) => `<a class="tab ${tab === k ? 'on' : ''}" href="#${h}">${l}</a>`).join('')}</div>`;   // 128: tab lines
  if (tab === 'history') return ckHistoryView(head, null);
  if (d === 'loading') return { title:'Periodic checks', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b small muted">Loading...</div></div>` };
  if (d.error) return { title:'Periodic checks', crumb:'Maintenance', html: head + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(d.error), `<button class="btn btn-primary" onclick="CK.data = null; render()">Try again</button>`)}</div></div>` };
  if (tab === 'schedules') {
    const rs = d.routines || [];
    return { title:'Periodic checks', crumb:'Maintenance', keepScroll: true,
      html: head + (rs.length ? `<div class="grid g2">${rs.map(r => `<div class="card job-card" onclick="go('/checks/r/${r.id}')" style="${r.active ? '' : 'opacity:.6'}"><div class="card-b">
          <div class="row between" style="flex-wrap:nowrap;align-items:flex-start"><div class="strong" style="font-size:15px">${esc(r.title)}</div>${r.active ? '' : '<span class="badge b-slate">Off</span>'}</div>
          <div class="small" style="margin-top:4px">${esc(ckDays(r))} at ${esc(r.remind_at)}${r.ends_on ? ' · until ' + esc(r.ends_on) : ''}</div>
          ${(r.asset_names || []).length ? `<div class="small muted">On: ${esc(r.asset_names.join(', '))}</div>` : ''}
          <div class="small muted">Owner: ${(r.people_names || []).map(p => esc(p.name) + (p.phone ? '' : ' (no WhatsApp number: marks it in the console)')).join(', ')}</div>
          ${r.next ? `<div class="tiny muted" style="margin-top:4px">Next: ${esc(ckDayLabel(r.next, d.today))}</div>` : ''}</div></div>`).join('')}</div>`
        : `<div class="card"><div class="card-b">${emptyState('check', 'No periodic checks yet', mgr ? 'Add one: what it is, the days, the time of the reminder and who does it.' : 'The Engineering Manager sets them.')}</div></div>`) };
  }
  // this week: today first, then the next days, then the last 7 days (what was missed)
  const all = d.checks || [], me = d.me || jbMe().enroll_id;
  const today = all.filter(c => c.due_on === d.today), next = all.filter(c => c.due_on > d.today), past = all.filter(c => c.due_on < d.today).reverse();
  // only the owner marks a check (7 Nov 2026); everyone else sees how it stands
  const card = c => { const open = c.status === 'due' || c.status === 'missed';
    const mine = !!me && (c.people || []).some(p => p.enroll_id === me), canMark = mine && c.due_on <= d.today && c.due_on >= addDaysIso(d.today, -7);
    return `<div class="card ck-card"><div class="card-b">
      <div class="row between" style="flex-wrap:nowrap;align-items:flex-start"><div><div class="strong" style="font-size:15px">${esc(c.title)}</div>
        <div class="small muted">${esc(c.remind_at)}${(c.asset_names || []).length ? ' · ' + esc(c.asset_names.join(', ')) : ''}</div></div>${CK_STATE[c.status] || ''}</div>
      ${c.details ? `<div class="small" style="margin-top:6px">${esc(c.details)}</div>` : ''}
      <div class="small muted" style="margin-top:4px">${(c.people || []).map(p => esc(p.name)).join(', ')}${mine ? ' <span class="badge b-brand">You</span>' : ''}</div>
      ${!open ? `<div class="small" style="margin-top:6px">${c.status === 'done' ? 'Done by ' + esc((c.done_by || []).join(', ') || c.recorded_by || '') : 'Not done: ' + esc(c.note || '')}${c.status === 'done' && c.note ? ' · ' + esc(c.note) : ''}${c.done_at ? ' <span class="tiny muted">' + esc(dayHm(c.done_at)) + '</span>' : ''}</div>` : ''}
      ${canMark && open ? `<div class="row ck-actions" style="gap:8px;margin-top:10px"><button class="btn btn-primary" onclick="ckMark(${c.routine_id}, '${esc(c.due_on)}', 'done')">${I.check} Done</button><button class="btn btn-ghost" onclick="ckMark(${c.routine_id}, '${esc(c.due_on)}', 'not_done')">I could not do it</button></div>`
        : canMark && !open ? `<button class="btn btn-ghost btn-sm" style="margin-top:8px" onclick="ckMark(${c.routine_id}, '${esc(c.due_on)}', '${c.status === 'done' ? 'not_done' : 'done'}')">Change</button>`
        : open && !mine && c.due_on <= d.today ? `<div class="tiny muted" style="margin-top:8px">${esc(((c.people || [])[0] || {}).name || 'The owner')} marks it (from the WhatsApp link or here).</div>` : ''}
    </div></div>`; };
  const group = (title, list) => list.length ? `<div class="strong" style="margin:14px 0 8px">${esc(title)}</div><div class="grid g3 job-grid">${list.map(card).join('')}</div>` : '';
  const days = arr => Array.from(new Set(arr.map(c => c.due_on)));
  const pm = [], canPm = false;   // 115: PMs are in Preventive maintenance
  const pmHtml = pm.length ? `<div class="strong" style="margin:18px 0 8px">PMs due <span class="muted" style="font-weight:500">(overdue, or due within 7 days)</span></div>
    <div class="card"><div class="card-b" style="padding:6px 14px">${pm.map(x => `<div class="row between" style="padding:8px 0;border-bottom:1px solid var(--line-2);gap:8px">
      <div><a class="strong" href="#/equipment/${esc(x.asset)}">${esc(x.name)}</a><div class="tiny muted">${esc(x.area || '')} · due ${esc(x.due_date || '')}${x.last_pm ? ' · last PM ' + esc(x.last_pm) : ''}</div></div>
      <div class="row" style="gap:8px">${x.state === 'overdue' ? '<span class="badge b-danger">Overdue</span>' : '<span class="badge b-warn">Due</span>'}
        ${canPm ? `<button class="btn btn-ghost btn-sm" onclick="JB.backTo = '/checks'; go('/pm/record?asset=${encodeURIComponent(x.asset)}')">Record PM</button>` : ''}</div></div>`).join('')}</div></div>` : '';
  const auto = `<div class="card" style="margin-top:18px"><div class="card-h"><div><h3>Sent by itself</h3><div class="sub">The reminders and messages Engineering gets without anyone sending them.</div></div></div><div class="card-b small" style="padding-top:4px">
    <div style="padding:5px 0;border-bottom:1px solid var(--line-2)"><b>Periodic checks</b>: a WhatsApp to the owner at the check's time, with a link to mark it done or say why not. At 16:00 the Engineering Manager hears of the checks of the day not marked.</div>
    <div style="padding:5px 0;border-bottom:1px solid var(--line-2)"><b>PM coming up</b>: an e-mail each morning (07:30) of the PMs due soon (Preventive maintenance), to the Engineering Manager and the technicians.</div>
    <div style="padding:5px 0"><b>Weekend watch</b>: Friday 11:00, an e-mail to the Engineering Manager and the technicians (Overview &gt; Weekend watch).</div></div></div>`;
  return { title:'Periodic checks', crumb:'Maintenance', keepScroll: true,
    html: head + (today.length ? group('Today', today) : `<div class="card"><div class="card-b">${emptyState('check', 'No periodic checks today', (d.routines || []).length ? '' : mgr ? 'Add one with "New periodic check".' : '')}</div></div>`)
      + days(next).map(day => group(ckDayLabel(day, d.today), next.filter(c => c.due_on === day))).join('')
      + pmHtml
      + (past.length ? `<div class="strong" style="margin:18px 0 8px">The last 7 days</div><div class="grid g3 job-grid">${past.map(card).join('')}</div>` : '') + auto };
}
// 115: the history of the checks for a month (all of them, or one check), with Excel. A check's own page: its schedule and history.
let CKH = { month: '', data: null, key: '' };
function ckMonthRange(m){ const [y, mo] = m.split('-').map(Number); const last = new Date(Date.UTC(y, mo, 0)).getUTCDate(); return [m + '-01', m + '-' + String(last).padStart(2, '0')]; }
function ckHistoryView(head, rid){
  if (!CKH.month) CKH.month = todayIso().slice(0, 7);
  const key = CKH.month;
  if (CKH.key !== key) { CKH.key = key; CKH.data = null; const [a, b] = ckMonthRange(CKH.month);
    api('/webhook/engineering/api/checks?from=' + a + '&to=' + (b > todayIso() ? todayIso() : b)).then(r => { if (CKH.key === key) { CKH.data = r; render(); } }).catch(e => { CKH.data = { error: e.message }; render(); }); }
  const d = CKH.data;
  const bar = `<div class="row filter-bar" style="gap:8px;margin-bottom:12px;flex-wrap:wrap;align-items:flex-end"><div class="field" style="margin:0"><label for="ckhM">Month</label>
      <input class="inp" type="month" id="ckhM" value="${esc(CKH.month)}" max="${todayIso().slice(0, 7)}" style="width:auto"></div>
      ${d && d.checks ? `<button class="btn btn-ghost" onclick="ckHistoryXlsx(${rid || 'null'})">${I.arrowDown} Excel</button>` : ''}</div>`;
  const bind = () => { const m = $('#ckhM'); if (m) m.onchange = e => { CKH.month = e.target.value || todayIso().slice(0, 7); render(); }; };
  if (!d) return { title:'Periodic checks', crumb:'Maintenance', html: head + bar + `<div class="card"><div class="card-b small muted">Loading...</div></div>`, bind };
  if (d.error) return { title:'Periodic checks', crumb:'Maintenance', html: head + bar + `<div class="card"><div class="card-b">${emptyState('alert', 'Could not load', esc(d.error))}</div></div>`, bind };
  const rows = (d.checks || []).filter(c => (!rid || c.routine_id === rid) && c.due_on <= d.today).sort((a, b) => b.due_on.localeCompare(a.due_on) || a.title.localeCompare(b.title));
  const n = k => rows.filter(c => c.status === k).length;
  return { title:'Periodic checks', crumb:'Maintenance', keepScroll: true, bind,
    html: head + bar + `<div class="row" style="gap:8px;margin-bottom:10px;flex-wrap:wrap"><span class="badge b-ok">Done ${n('done')}</span><span class="badge b-slate">Not done ${n('not_done')}</span><span class="badge b-danger">Missed ${n('missed')}</span>${n('due') ? `<span class="badge b-warn">To do ${n('due')}</span>` : ''}</div>
      <div class="card"><div class="tbl-wrap"><table class="tbl" style="min-width:720px"><thead><tr><th>Day</th>${rid ? '' : '<th>Check</th>'}<th>Status</th><th>Who</th><th>Note</th><th>Marked</th></tr></thead><tbody>
      ${rows.map(c => `<tr><td class="small" data-sort="${esc(c.due_on)}">${esc(ckDayLabel(c.due_on, d.today))}</td>${rid ? '' : `<td><a href="#/checks/r/${c.routine_id}" class="strong">${esc(c.title)}</a>${(c.asset_names || []).length ? `<div class="tiny muted">${esc(c.asset_names.join(', '))}</div>` : ''}</td>`}
        <td>${CK_STATE[c.status] || esc(c.status)}</td><td class="small">${esc((c.done_by || []).join(', ') || c.recorded_by || (c.people || []).map(p => p.name).join(', '))}</td>
        <td class="small">${esc(c.note || '')}</td><td class="small">${c.done_at ? esc(dayHm(c.done_at)) : ''}</td></tr>`).join('') || `<tr><td colspan="6" class="muted">Nothing in this month.</td></tr>`}</tbody></table></div></div>` };
}
function ckHistoryXlsx(rid){
  const d = CKH.data || {}, rows = (d.checks || []).filter(c => (!rid || c.routine_id === rid) && c.due_on <= d.today).sort((a, b) => a.due_on.localeCompare(b.due_on));
  downloadXlsx('Periodic checks ' + CKH.month + (rid && rows[0] ? ' ' + rows[0].title : ''), [{ name: 'Checks', head: ['Day', 'Check', 'Equipment', 'Owner', 'Status', 'Done by', 'Note', 'Marked'],
    rows: rows.map(c => [c.due_on, c.title, (c.asset_names || []).join(', '), (c.people || []).map(p => p.name).join(', '), c.status, (c.done_by || []).join(', ') || c.recorded_by || '', c.note || '', c.done_at ? dayHm(c.done_at) : '']) }]);
}
function viewCheckOne(params){
  const id = +params.id;
  if (!CK.data) { CK.data = 'loading'; ckLoad(); }
  const d = CK.data, mgr = levelOf('engineering.checks') === 'edit';
  const back = `<a class="btn btn-ghost btn-sm" href="#/checks?tab=all">${I.chevL} All checks</a>`;
  if (!d || d === 'loading') return { title:'Periodic checks', crumb:'Maintenance', html: back + `<div class="card" style="margin-top:12px"><div class="card-b small muted">Loading...</div></div>` };
  const r = (d.routines || []).find(x => x.id === id);
  if (!r) return { title:'Periodic checks', crumb:'Maintenance', html: back + `<div class="card" style="margin-top:12px"><div class="card-b">${emptyState('alert', 'No such check', '')}</div></div>` };
  const head = `<div class="row between" style="margin-bottom:12px">${back}${mgr ? `<button class="btn btn-ghost" onclick="ckOpen(${r.id})">${I.edit} Edit the schedule</button>` : ''}</div>
    <div class="card" style="margin-bottom:14px"><div class="card-b"><h2 style="font-size:20px;margin:0 0 6px">${esc(r.title)}</h2>
      <div class="small">${esc(ckDays(r))} at ${esc(r.remind_at)}${r.ends_on ? ' · until ' + esc(r.ends_on) : ''}${r.active ? '' : ' · <span class="badge b-slate">Off</span>'}</div>
      ${(r.asset_names || []).length ? `<div class="small muted">On: ${esc(r.asset_names.join(', '))}</div>` : ''}
      ${r.details ? `<div class="small" style="margin-top:6px">${esc(r.details)}</div>` : ''}
      <div class="small muted" style="margin-top:4px">Owner: ${(r.people_names || []).map(p => esc(p.name)).join(', ') || 'nobody'}${r.next ? ' · next: ' + esc(ckDayLabel(r.next, d.today)) : ''}</div></div></div>
    <div class="strong" style="margin-bottom:8px">History</div>`;
  const v = ckHistoryView(head, id); v.title = r.title; return v;
}
route('/checks/r/:id', viewCheckOne);
function addDaysIso(iso, n){ const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
route('/checks', viewChecks);
function ckMark(routineId, dueOn, status){
  const c = ((CK.data && CK.data.checks) || []).find(x => x.routine_id === routineId && x.due_on === dueOn) || {};
  openModal({ title: (status === 'done' ? 'Done: ' : 'Could not do it: ') + (c.title || ''), size:'narrow', sub: ckDayLabel(dueOn, CK.data.today),
    body: `<div class="field"><label for="ckNote">${status === 'done' ? 'Note (optional)' : 'Why could it not be done?'}</label><textarea class="inp" id="ckNote" rows="2" maxlength="500" placeholder="${status === 'done' ? 'e.g. Pre-filters very dusty, changed two' : 'e.g. No spare pre-filter in the store'}"></textarea></div>
      <div class="err-msg hide" data-err="ckNote"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Back</button><button class="btn btn-primary" data-save>${status === 'done' ? I.check + ' Mark done' : 'Save'}</button>`,
    onMount: (w, close) => {
      const sv = $('[data-save]', w);
      sv.onclick = async () => {
        clearErrors(w); const note = $('#ckNote', w).value.trim();
        if (status === 'not_done' && note.length < 5) return setErr('ckNote', 'Say why it was not done.', w);
        sv.disabled = true;
        try { await api('/webhook/engineering/api/checks/mark', { method:'POST', body:{ check:{ routine_id: routineId, due_on: dueOn, status, note } } });
              close(); toast(status === 'done' ? 'Check done' : 'Saved', c.title || '', 'ok'); CK.data = null; render(); }
        catch (e) { setErr('ckNote', e.message, w); sv.disabled = false; }
      };
    } });
}
function ckOpen(id){
  if (!EQ.list && !EQ.loading) eqLoad();
  const r = id ? ((CK.data && CK.data.routines) || []).find(x => x.id === id) : null;
  const v = r || { title: '', details: '', assets: [], days: [], every_weeks: 1, remind_at: '08:00', starts_on: todayIso(), ends_on: '', people: [] };
  const days = new Set(v.days), people = new Set((v.people || []).slice(0, 1)), assets = new Set(v.assets), staff = (CK.data && CK.data.people) || [];
  const assetChips = () => Array.from(assets).map(code => `<span class="chip on">${esc((eqByCode(code) || { name: code }).name)} <button type="button" class="btn-icon ck-x" data-ck-arm="${esc(code)}" aria-label="Remove">${I.x}</button></span>`).join('') || '<span class="tiny muted">None: a general check.</span>';
  openModal({ title: r ? 'Periodic check' : 'New periodic check', size:'wide', sub: 'What is checked, on which days, the time of the WhatsApp reminder and who does it.',
    body: `<form novalidate>
      <div class="field"><label for="ckT">What is the check?</label><input class="inp" id="ckT" maxlength="120" value="${esc(v.title)}" placeholder="e.g. Clean the AHU pre-filters"></div>
      <div class="field"><label for="ckD">Details (optional)</label><textarea class="inp" id="ckD" rows="2" maxlength="1000" placeholder="e.g. Vacuum and wash; change any torn filter">${esc(v.details || '')}</textarea></div>
      <div class="field"><span class="lbl">On which machines? (optional)</span><div class="row" style="gap:6px;margin-bottom:6px" id="ckAs">${assetChips()}</div>
        <input class="inp" id="ckA" list="ckAssets" placeholder="Type to add: AHU 1, compressor..."><datalist id="ckAssets">${spAssetOptions()}</datalist></div>
      <div class="field"><span class="lbl">Days</span><div class="row" style="gap:6px">${WEEKDAYS.map(([n, l]) => `<button type="button" class="chip big-chip ${days.has(n) ? 'on' : ''}" data-ck-day="${n}">${l}</button>`).join('')}</div></div>
      <div class="grid g2">
        <div class="field"><label for="ckW">Every</label><select class="inp" id="ckW">${[1, 2, 3, 4].map(n => `<option value="${n}" ${+v.every_weeks === n ? 'selected' : ''}>${n === 1 ? 'week' : n + ' weeks'}</option>`).join('')}</select></div>
        <div class="field"><label for="ckR">Reminder at</label><input class="inp" type="time" id="ckR" min="05:00" max="20:00" value="${esc(v.remind_at)}"></div>
        <div class="field"><label for="ckS">From</label><input class="inp" type="date" id="ckS" value="${esc(v.starts_on)}"></div>
        <div class="field"><label for="ckE">Until (optional)</label><input class="inp" type="date" id="ckE" value="${esc(v.ends_on || '')}"><div class="hint">${I.info}<span>Empty: it goes on until switched off.</span></div></div></div>
      <div class="field"><span class="lbl">Who owns it? (one person: they get the WhatsApp reminder and mark it)</span><div class="row" style="gap:6px">${staff.map(p => `<button type="button" class="chip big-chip ${people.has(p.enroll_id) ? 'on' : ''}" data-ck-who="${esc(p.enroll_id)}">${esc(p.name)}</button>`).join('')}</div></div>
      <div class="err-msg hide" data-err="ckT"></div></form>`,
    footer: `${r ? `<button class="btn btn-ghost" data-onoff style="margin-right:auto">${r.active ? 'Switch off' : 'Switch on'}</button>` : ''}<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Save</button>`,
    onMount: (w, close) => {
      const wireA = () => $$('[data-ck-arm]', w).forEach(b => b.onclick = () => { assets.delete(b.dataset.ckArm); $('#ckAs', w).innerHTML = assetChips(); wireA(); });
      const a = $('#ckA', w);
      a.onchange = () => { const code = spAssetFrom(a.value); if (eqByCode(code)) { assets.add(code); a.value = ''; $('#ckAs', w).innerHTML = assetChips(); wireA(); } };
      wireA();
      $$('[data-ck-day]', w).forEach(b => b.onclick = () => { const n = +b.dataset.ckDay; if (days.has(n)) days.delete(n); else days.add(n); b.classList.toggle('on', days.has(n)); });
      $$('[data-ck-who]', w).forEach(b => b.onclick = () => { const k = b.dataset.ckWho; const had = people.has(k); people.clear(); if (!had) people.add(k);
        $$('[data-ck-who]', w).forEach(x => x.classList.toggle('on', people.has(x.dataset.ckWho))); });
      const save = async body => { try { await api('/webhook/engineering/api/checks/save', { method:'POST', body:{ routine: body } }); close(); toast('Saved', body.title || '', 'ok'); CK.data = null; render(); }
                                   catch (e) { setErr('ckT', e.message, w); } };
      const oo = $('[data-onoff]', w); if (oo) oo.onclick = () => save({ id: r.id, active: !r.active });
      $('[data-save]', w).onclick = () => {
        clearErrors(w);
        const body = { id: r ? r.id : '', title: $('#ckT', w).value.trim(), details: $('#ckD', w).value.trim(), assets: Array.from(assets), days: Array.from(days).sort(),
                       every_weeks: +$('#ckW', w).value, remind_at: $('#ckR', w).value, starts_on: $('#ckS', w).value, ends_on: $('#ckE', w).value, people: Array.from(people) };
        if (body.title.length < 3) return setErr('ckT', 'Say what the check is.', w);
        if (!body.days.length) return setErr('ckT', 'Tap the days.', w);
        if (!body.remind_at) return setErr('ckT', 'Set the time of the reminder.', w);
        if (body.people.length !== 1) return setErr('ckT', 'Tap the one person who owns the check.', w);
        save(body);
      };
    } });
}

// Give several checks to one person at once (11 Nov 2026): pick the person, tick the checks, Save. Each ticked check gets that
// person as its owner (one owner per check); the rest of each check stays as it is. Same server call as the check's own Save.
function ckAssign(){
  const rs = ((CK.data && CK.data.routines) || []).filter(r => r.active), staff = (CK.data && CK.data.people) || [];
  if (!rs.length) { toast('No checks yet', 'Add one with "New periodic check".', 'warn'); return; }
  let who = '';
  const list = () => rs.map(r => { const owner = ((r.people_names || [])[0] || {}).name || 'nobody';
    return `<label class="row" style="gap:10px;padding:8px 0;border-bottom:1px solid var(--line-2);align-items:flex-start;cursor:pointer;flex-wrap:nowrap">
      <input type="checkbox" data-ck-pick="${r.id}" ${who && (r.people || [])[0] === who ? 'checked disabled' : ''} style="margin-top:3px">
      <span><span class="strong">${esc(r.title)}</span><span class="tiny muted" style="display:block">${esc(ckDays(r))} at ${esc(r.remind_at)}${(r.asset_names || []).length ? ' · ' + esc(r.asset_names.join(', ')) : ''} · now: ${esc(owner)}</span></span></label>`; }).join('');
  openModal({ title: 'Give checks to someone', size: 'wide', sub: 'Pick the person, tick the checks they will own. They get the WhatsApp reminders and mark them; in Users they need only Console access on.',
    body: `<div class="field"><span class="lbl">Who?</span><div class="row" style="gap:6px">${staff.map(p => `<button type="button" class="chip big-chip" data-ck-to="${esc(p.enroll_id)}">${esc(p.name)}</button>`).join('')}</div></div>
      <div class="field"><span class="lbl">Which checks?</span><div id="ckPick">${list()}</div></div><div class="err-msg hide" data-err="ckPick"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-save>${I.check} Save</button>`,
    onMount: (w, close) => {
      $$('[data-ck-to]', w).forEach(b => b.onclick = () => { who = b.dataset.ckTo; $$('[data-ck-to]', w).forEach(x => x.classList.toggle('on', x.dataset.ckTo === who)); $('#ckPick', w).innerHTML = list(); });
      $('[data-save]', w).onclick = async () => {
        clearErrors(w);
        if (!who) return setErr('ckPick', 'Tap the person first.', w);
        const ids = $$('[data-ck-pick]:checked:not(:disabled)', w).map(x => +x.dataset.ckPick);
        if (!ids.length) return setErr('ckPick', 'Tick at least one check.', w);
        const btn = $('[data-save]', w); btn.disabled = true;
        let done = 0;
        for (const r of rs.filter(x => ids.includes(x.id))) {
          const body = { id: r.id, title: r.title, details: r.details || '', assets: r.assets || [], days: r.days, every_weeks: r.every_weeks, remind_at: r.remind_at,
                         starts_on: r.starts_on, ends_on: r.ends_on || '', people: [who] };
          try { await api('/webhook/engineering/api/checks/save', { method:'POST', body:{ routine: body } }); done++; }
          catch (e) { btn.disabled = false; CK.data = null; render(); return setErr('ckPick', `${done} saved; "${r.title}" was not: ${e.message}`, w); }
        }
        close(); toast('Saved', `${done} check${done === 1 ? '' : 's'} given to ${(staff.find(p => p.enroll_id === who) || {}).name || who}.`, 'ok'); CK.data = null; render();
      };
    } });
}

/* ---- Requests: since 16 Dec 2026 (user) the procurement request (store parts list, Engineering Manager > Operations Manager >
   Plant Manager) and overtime are raised in Overtime & Requests (../requests/), for Engineering's requesters. An old link here opens it. */
function toRequests(kind){
  location.replace('../requests/#/' + (kind === 'overtime' ? 'overtime' : 'requests'));
  return { title:'Overtime & Requests', crumb:'Requests', html:`<div class="card"><div class="card-b small muted">Opening Overtime &amp; Requests...</div></div>` };
}
// My approvals: the same page in every console (../waiting.js), from the one server list (okl_waiting): requests to approve (a requisition
// at my approver seat), work assigned to me (jobs, calls, checks), things I raised that came back, overdue items in my area.
// A requisition opens its approval page in the Procurement console (sign in once, then the item).
function viewApprovals(){
  const pg = oklWaiting.page('engineering');
  return { title:'My approvals', crumb:'Mine', keepScroll: true, html: pageHead('My approvals', 'What waits for you: requests to approve, work assigned to you, things that came back and overdue items in your area. The number on the menu is this list.') + pg.html };
}
route('/requests/approvals', viewApprovals);
route('/requests', () => toRequests('item'));
route('/requests/overtime', () => toRequests('overtime'));

/* ---- How to use (7 Nov 2026, user: every new feature comes with a short manual for the people using it). Kept short:
   one card per task, the steps in the order they are done. Update it with every change people will notice. */
const HELP = [
  ['layers', 'Overview: the breakdowns Engineering worked on', [
    'Menu > <b>Overview</b> (the manager). Pick the period, and the equipment if you want one type, area or machine. <b>Reliability</b>: failures, MTTR, MTBF and machine downtime, then the equipment with the most downtime first.',
    'A failure is a <b>machine stop</b>: a floor call, a job started here, a stop sent to Engineering from My tasks &gt; Machine issues, or a machine stop the operator fixed (also from Machine issues). Operational stops never count here. Floor stops nobody called in are not counted, nor stops reconciled there as operational, idle, planned, not a stop or the same stop twice. Process Improvement shows all downtime.',
    'Minutes: as decided on Machine issues (your report&#39;s, else the daily production report&#39;s, or the figure typed there); a floor call from stopped to running again. <b>Download</b> gives the same as Excel.']],
  ['wrench', 'A call from the floor (live)', [
    'Calls and jobs > <b>Calls</b>. A new call shows "Not accepted".',
    'Tap <b>I\'m coming</b>, then <b>Start job</b> when you are at the machine. The clock counts while you work.',
    'Part needed from the store or a supplier? <b>Waiting for part</b>: the floor sees it on the machine. <b>Back on it</b> when it comes.',
    'Finished: pick what failed, the cause, what was done, <b>Parts used?</b> (Yes: <b>Add parts</b> from Spares; or No parts) and <b>How was it left?</b> Fixed, Monitoring or Waiting for part. <b>Job done</b>: Fixed closes it; the other two keep it under <b>Open</b> until it is fixed.',
    'A call nobody takes in 12 hours, or that the floor ends first, closes by itself and goes to History with the reason.']],
  ['edit', 'To fill: machine stops sent to Engineering', [
    'Calls and jobs > <b>To fill</b>: the machine stops the production report or your daily report had, sent to Engineering on Process Improvement &gt; Machine issues. When a day is processed, the people who wrote that shift&#39;s report (morning or night) get a WhatsApp: their open jobs grouped by what is left (everything, only the parts, only how it was left...), plus the ones waiting for a part or being watched. A job with no names goes to those with "Fill in breakdowns".',
    'Open one, <b>Fill it in</b>: what failed, the cause, what was done (what your daily report said is already there: check it), who worked on it, <b>Parts used?</b> and <b>How was it left?</b>, then <b>Job done</b>. Not all known yet (a part not handed over)? <b>Save, finish later</b>: the next WhatsApp says only what is left.',
    'The first of you to fill one completes it. Still not filled a day after the message: the Engineering Manager is told, once.']],
  ['plus', 'A fix without a call', [
    'Calls and jobs > <b>New job</b>: a fix (something broke). A preventive maintenance is started or recorded in <b>Preventive maintenance</b> only.',
    'Pick <b>Starting now</b> or <b>Already finished</b>. Already finished: what failed, the cause, what was done and the start and finish times, on that page.',
    'Starting now: the job opens under <b>Open</b>; fill it in and tap <b>Job done</b> when you finish, or <b>Save, finish later</b>.']],
  ['check', 'PM checklist: OK, Not OK or Not done', [
    'Every item on a PM gets one answer. <b>OK</b>: you did it and it is fine. <b>Not OK</b>: you did it, but there is a problem. <b>Not done</b>: you did not do it.',
    '<b>Not OK</b> and <b>Not done</b> need a comment: what is wrong, or why it was not done. Not done also needs a reason from the list (for example Material not available).',
    'Answer the items that need attention first, then <b>Mark the rest OK</b>. The PM closes when every item is answered.',
    'A Not OK does not open a job by itself: if it must be repaired, start one in Calls and jobs &gt; <b>New job</b>.',
    'The answers and comments show on the PM report, the PM History and the Overview. PMs done before this change keep their answers: Done shows as OK.']],
  ['arrowDown', 'PM report (print or PDF)', [
    'Open a finished PM job (Preventive maintenance &gt; <b>History</b>, Calls and jobs &gt; History, or PM effectiveness &gt; the PM). Top right: <b>PM report</b>.',
    'Preventive maintenance &gt; <b>History</b>: every PM finished in the period, newest first, with who did it, what was done, the checklist (how many items done) and the parts used. Search, filter by equipment, choose the dates, or <b>Excel</b>.',
    'It opens the PM report as the paper form OKL/ENG/002 in a new tab: the machine, its number and location, every checklist item with its standard and <b>OK</b>, <b>Not OK</b> or <b>Not done</b>, the start, finish and total time.',
    'Simpler than the paper: one result column, and a remark where an item was not OK or not done (the comment, and the reason). It is signed by the people on the job (<b>Who worked on it</b>), with the time the job was closed.',
    '<b>Print / Save as PDF</b> at the top. Choose "Save as PDF" as the printer to keep a file.']],
  ['edit', 'Correcting or deleting a PM', [
    'Preventive maintenance &gt; <b>History</b>: <b>Edit</b> on the PM (or open the PM, <b>Edit PM</b>). Only people with edit rights on Preventive maintenance see it.',
    'Change the machine, the date and times, who did it, what was done or a checklist answer. Then say <b>why</b> (needed): the old and new values and your reason go into the audit trail.',
    'Another machine (for example FBD 400 to FBD 200): the checklist answers move to the items with the same name; answer the items the new machine adds.',
    '<b>Delete PM</b> (in the same window): say why. If parts were recorded on it you see them first: handed-over parts are reversed (the stock goes back) and waiting hand-overs are cancelled.',
    'PM effectiveness and the next PM date follow at once. A PM typed in days after it was done shows <b>Entered N days late</b>; it is not "from old records".']],
  ['layers', 'Equipment: one name per machine', [
    'Setup > <b>Equipment and parts</b> is the one list of machines for the whole system: Machine issues, the OEE dashboard and Process Improvement use these names.',
    'Open a machine, <b>Edit</b>: <b>Also written as</b> = every spelling the daily report, the Engineering report or the OEE file uses for it, one per line ("kunglong 2", "duan kwei machine cc2"). A spelling belongs to one machine only; if another machine has it, you are asked before it moves.',
    '<b>OEE stage</b> and <b>OEE group</b> place the machine on the OEE dashboard (for example Primary Packaging · Stripping).',
    'One spelling for two machines is told apart by the product (FBD, Super Mixer, Tumbling Mixer: Zaiki, Cannon and Cypron run on the small ones; Wraptech and Coretamp: Mintacid runs on the liquid one). It shows as <b>By product</b> on the machine.']],
  ['users', 'Who worked on it', [
    'On a job, tap the others who worked with you. It is optional: working alone, leave it.']],
  ['x', 'Cancelling a job', [
    'Only a job opened by mistake, a double, or one with nothing to fix. Tap <b>Cancel job</b>, pick the reason (and say more if it is "Other"). It goes to History with the reason.']],
  ['check', 'Periodic checks', [
    'The manager sets a check: what, on which machines, the days, the reminder time and <b>one owner</b>. To give several checks to one person at once: <b>Give checks to someone</b>, tap the person, tick the checks, Save.',
    'The owner needs only <b>Console access</b> on in Users, no pages to tick: owning a check opens Periodic checks for them (only their own checks can be marked). It goes when the check is given to someone else.',
    'At that time the owner gets a WhatsApp with a link. Open it: <b>Done</b> (with a note if you want) or <b>I could not do it</b> (say why). If asked, sign in with your OKL e-mail and password.',
    'Or open Periodic checks in the console and mark it there (up to 7 days back). Only the owner marks it; others see how it stands.',
    'At 16:00 the manager gets the checks of the day not marked (WhatsApp).',
    '<b>All checks</b>: tap a check for its schedule and its history (pick the month; <b>Excel</b>). <b>History</b>: every check of a month, with Excel. PMs are in Preventive maintenance; the Weekend watch is in the Overview.']],
  ['layers', 'Weekend watch', [
    'Every Friday at 11:00 one Engineering e-mail: the week in numbers, the jobs done, the PMs done, the PMs overdue or due by the end of next week (with the parts to change and the stock), the periodic checks (AHU log days, temperatures, readings over the limit, the other checks done), then the machines to look at over the weekend.',
    'It goes to the Engineering Manager, the Engineering supervisors and the Plant Head, copied to the list in Engineering &gt; Settings. It is the only Engineering e-mail: the other reminders are on WhatsApp.',
    'Any time: Overview &gt; Weekend watch.']],
  ['box', 'Spares: use per week and reorder level', [
    'Spares > <b>Inventory</b> shows each part\'s <b>use per week</b>, <b>weeks left</b>, <b>reorder level</b> and <b>order quantity</b>. Tap the small <b>i</b> beside a heading for the rule and why.',
    'Use per week = what was issued in the last 26 weeks / the weeks the part was in stock. Fewer than 3 issue days: "not enough use".',
    'Reorder level = use per week x (lead time + safety weeks), never below the part\'s <b>minimum</b> (the reorder level typed until now). Order quantity = reorder level x 1.5.',
    'Status: <span class="sb sb-out">Out of stock</span> <span class="sb sb-reorder">Reorder now</span> <span class="sb sb-soon">Order soon</span> <span class="sb sb-ok">OK</span> <span class="sb sb-idle">Not moving</span>. The worst come first.',
    'Tap a part for how its own numbers were worked out. A part can have its own lead time. The numbers are in Settings.']],
  ['box', 'Parts: receive, issue, new names', [
    '<b>Receive</b>: the date, who received it, then one line per part that arrived and its quantity. No invoice number or price is asked.',
    'Under each part, the open requests it could be for are shown (the same SKU is picked for you). Tap the right one, or <b>No, not on a request</b>; <b>Another request...</b> finds one by number or name.',
    'Less came than asked and nothing more is coming? Tick <b>Nothing more is coming</b>: the request comes off the list. Procurement sees what arrived (Department Receival Status).',
    'A part not in the catalogue: <b>A part not in the catalogue</b>, type its name, type and unit. It gets the next code (e.g. MP 671), shown before you save: pick it by that code next time.',
    'It arrived a while ago (e.g. written on paper): put the real date it arrived. More than 7 days back, say why (e.g. "Received during the paper period"); more than 60 days back, the Engineering Manager enters it.',
    'If the part was counted on or after that date, the form asks: <b>was this delivery already on the shelf then?</b> Each answer shows the stock it gives. <b>Yes</b>: the count already has it, the stock stays (the receipt is kept, marked <b>In a count</b>). <b>No</b>: the delivery is added.',
    'The same part, quantity and day entered twice is stopped. If it really was a second delivery, tick <b>It is a second delivery</b> and save again. When something is not saved, the reason shows in red above the buttons.',
    'Issue for equipment not in the list: tick <b>Other</b> and name it. It gets a code (OTH-004...): pick it from the list next time.',
    'A name like one already there (e.g. "bearings 6205" and "Bearing 6205") is stopped: use the one there, or tick that it is new.',
    'Changing a part\'s unit after it has moved asks you to confirm: the numbers stay, only the unit changes.']],
  ['edit', 'Procurement requests and overtime', [
    'They are raised in <b>Overtime &amp; Requests</b> (the home page), no longer here. Only Engineering\'s <b>requesters</b> and the Engineering Manager can (Users &gt; Approvers and requesters).',
    'There, pick <b>Engineering</b>: the store parts list is the same, and the request goes to the Engineering Manager, the Operations Manager, then the Plant Manager, as before.',
    '<b>Request more</b> on a part in <b>Spares</b> opens that form with the part and its order quantity filled in.',
    '<b>My approvals</b> (here, the first menu item) still lists the requisitions and overtime waiting for your decision.']],
  ['check', 'My approvals', [
    'Menu > <b>My approvals</b> (the first item) lists everything waiting for you in this console.',
    '<b>Overtime</b> (Department Managers): when your department submits overtime it shows under <b>To approve</b>. <b>Review</b> opens it here with the pictures of the work: <b>Reject</b> anyone who did not work (with the reason), then <b>Approve all</b>. It goes to HR after you approve.',
    'Four groups: <b>To approve</b> (requests that need your decision), <b>Assigned to you</b> (work to do), <b>Returned to you</b> (things you raised that were returned or rejected) and <b>Overdue in your area</b>.',
    'The orange number on the menu is the number of items on this page. It falls as you act.',
    '<b>Open</b> takes you straight to the item. A link in an e-mail or WhatsApp message does the same: sign in once with your e-mail or staff number and your PIN and you land on that item.']],
  ['thermo', 'AHU temperature log', [
    'Every working day at 14:00 a WhatsApp reminder links to <b>Record readings</b>. Sign in once with your e-mail and password and you land on the form.',
    'Anyone with record access to AHU temperatures can fill it, not only the person reminded. Your name is taken from your sign-in.',
    'Take the readings between 2:00 and 4:00 pm, fill in every room (a note is needed above 25 °C), then <b>Submit</b>. The group is told.',
    'Missed a day? Pick it under <b>Day</b>: today and the last 3 working days can be recorded. A past day is marked <b>Backfilled</b> with your name. After 4:00 pm today is marked late.',
    'Made a mistake? Open the same day again, change the reading and submit again.']],
  ['check', 'PM sign-off', [
    'Every PM, once it is done, is signed off with your password: the <b>Engineering supervisor</b> first, then the <b>Engineering Manager</b>. A PM a supervisor filled goes straight to the Manager. A supervisor cannot sign a PM they filled or worked on.',
    'Preventive maintenance &gt; <b>To sign</b> lists the PMs waiting for you (also under <b>My approvals</b>, and one e-mail at 8:00 on working days). Open one, check it, then <b>Sign</b> with your password, or <b>Return</b> it with a reason: it goes back to the person who filled it, by WhatsApp, to correct and finish again.',
    'The PM report shows who did it and who approved it, with the form number. <b>Plain copy</b> prints empty signature lines for paper.',
    'In <b>History</b>, a PM signed by the Engineering Manager shows <b>Print report</b> in place of Edit. An Engineering supervisor can also record a PM (<b>Record a PM</b>): it goes straight to the Engineering Manager.']],
  ['layers', 'Parts of a machine', [
    'Equipment and parts &gt; <b>Parts</b> (and the <b>Parts</b> tab on a machine): every store part handed over for the machine in the last year (<b>Used</b>), and parts added by hand (<b>Added</b>).',
    'Add a part by hand to give it a quantity, and, if you know it, how often it is changed (optional). A PM is filled in with the added parts that are due; the PM list checks the stock of all of them.']],
  ['wrench', 'AHU and pre-cooler checklists', [
    'An AHU checklist follows form F1-01 and a pre-cooler&#39;s F2-01: <b>Indoor</b>, <b>Outdoor</b> and <b>Auxiliary</b>. On an AHU the Outdoor items are listed once for each outdoor unit (#1, #2...), each with its own results.',
    'PM checklists: pick an Outdoor line&#39;s unit, or <b>Repeat the Outdoor items for every outdoor unit</b>. The rooms an AHU serves come from the AHU temperature checks.']],
  ['alert', 'Equipment: details missing', [
    'Equipment on PM flashes <b>Details missing</b> until it has a PM checklist, a PM interval, parts and a PM form number. Open it: the red box says what is missing, with a link to fill each one in.',
    'No checklist? On PM checklists, <b>copy</b> one from a similar machine and change it.',
    'The PM form number is the same for every piece of equipment of one type (every Machine, every AHU...). Change it on one and you are asked to change it on all of them.']],
  ['alert', 'Numbers on the menu and tabs', [
    'An orange number on the menu or on a tab is work waiting for someone: calls and jobs to fill, PMs for you to sign or returned to you, overdue PMs, periodic checks not marked this week, equipment with details missing, parts hand-overs.',
    'Hover over a number on the menu to see what it counts. It updates by itself every minute.']],
  ['wrench', 'What failed: one or more', [
    'When you close a breakdown, <b>What failed?</b> takes one or more of <b>Mechanical</b>, <b>Electrical</b> and <b>Utility</b>: tap each that applies, tap again to take it off.',
    'Old jobs keep what they had. The list is in Settings &gt; Jobs and calls.']],
  ['edit', 'Not a machine stop', [
    'A To fill job that was not a machine stop (no operator, a material wait...)? Open it, <b>Not a machine stop</b>: pick what kind of stop it was and the reason. A reason that is not on the list is added as new.',
    'The job is closed and the stop moves to Process Improvement as that kind of stop.']],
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
const HELP_PAGE = { 'Overview: the breakdowns Engineering worked on': '/overview', 'A call from the floor (live)': '/jobs', 'PM report (print or PDF)': '/jobs', 'PM checklist: OK, Not OK or Not done': '/pm', 'A fix without a call': '/jobs', 'To fill: machine stops sent to Engineering': '/jobs', 'Who worked on it': '/jobs', 'Cancelling a job': '/jobs', 'Periodic checks': '/checks', 'Weekend watch': '/jobs', 'Correcting or deleting a PM': () => pmCanEdit(), 'PM sign-off': '/pm', 'Parts of a machine': '/equipment', 'AHU and pre-cooler checklists': '/equipment', 'Equipment: details missing': '/equipment', 'Numbers on the menu and tabs': true, 'What failed: one or more': '/jobs', 'Not a machine stop': '/jobs', 'Equipment: one name per machine': '/equipment', 'Spares: use per week and reorder level': '/spares', 'Parts: receive, issue, new names': '/spares', 'Procurement requests and overtime': true, 'AHU temperature log': '/ahu', 'My approvals': true, 'Phone or laptop': true, 'Suggestions': true , 'Long lists': true};
const HELP_MINE = () => HELP.filter(h => { const g = HELP_PAGE[h[1]]; return g === true || (!!g && (typeof g === 'function' ? g() : canOpen(g))); });
function viewHelp(){
  return { title:'How to use', crumb:'Help', html: pageHead('How to use', 'The short version of each task. Ask the Engineering Manager if something is not clear.')
    + `<div class="grid g2">${HELP_MINE().map(([ic, t, steps]) => `<div class="card"><div class="card-h"><div><h3>${I[ic] || ''} ${esc(t)}</h3></div></div>
        <div class="card-b"><ol class="small" style="margin:0;padding-left:18px;line-height:1.55">${steps.map(x => `<li style="margin-bottom:4px">${x}</li>`).join('')}</ol></div></div>`).join('')}</div>` };
}
route('/help', viewHelp);
