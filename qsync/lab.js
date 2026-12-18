"use strict";
/* ============================================================
   QSync Phase 2: QC laboratory screens (the "QSync Lab" workflow, /webhook/qsync/lab/api/...)
   Loaded after app.js and uses its helpers (api, render, route, openModal, toast, pageHead, esc, I, S ...).
   Every rule (roles, passwords, no self-review, locks, audit) is enforced by the server; these screens only
   show what each person can do and send what they typed. Calculations come from the server (live preview too).
   ============================================================ */
const LAB = '/webhook/qsync/lab/api';
const LAB_STATUS = {
  pending_qc_notify: { label:'Waiting for QC receipt', badge:'b-info' },
  sent_to_qc:        { label:'Waiting for QC receipt', badge:'b-info' },
  qc_received:       { label:'In the QC lab',          badge:'b-warn' },
  qc_released:       { label:'Reviewed by QC: released', badge:'b-ok' },     // 102: the QC Manager's decision is "Reviewed by"
  qc_not_released:   { label:'Reviewed by QC: not released', badge:'b-danger' },
  qa_acknowledged:   { label:'Closed (approved by QA)', badge:'b-slate' },     // 102: the QA Manager "Approved by" (was acknowledged)
  returned_to_qa:    { label:'With the QA Supervisor (request correction)', badge:'b-danger' },   // 126
};
const WS_STATUS = { in_progress:['In progress','b-warn'], submitted:['Waiting for check','b-info'], returned:['Returned for correction','b-danger'], checked:['Checked','b-ok'] };
const TEST_TYPES = { assay:'Assay', dissolution:'Dissolution', content_uniformity:'Content uniformity', identification:'Identification', microbiology:'Microbiology',
                     weight_variation:'Weight variation', ph:'pH' };   // weight variation and pH: 058, engine 1.5.0
const CALCULATED_TESTS = Object.keys(TEST_TYPES);   // every test type has a calculation
const NEW_TESTS = ['weight_variation', 'ph'];       // offered only for a product that has an approved method for them

function labRoles(){ return (S && S.lab && S.lab.roles) || (S && S.signRoles) || []; }
// 143: who starts what. Method templates, working standards, equipment and product details: the QC Supervisor (approved by the QC Manager).
// Products and specs: the QA Supervisor (approved by the QA Manager). "Supervisor" = Supervisor / Assistant Manager.
function isStarter(){ return hasLabRole('qc_supervisor'); }
function isProductStarter(){ return hasLabRole('qa_supervisor'); }
function chgStarter(kind){ return kind === 'product' ? isProductStarter() : isStarter(); }
function chgApprover(kind){ return kind === 'product' ? 'QA Manager' : 'QC Manager'; }
function starterTitle(kind){ return kind === 'product' ? 'QA Supervisor / Assistant QA Manager' : 'QC Supervisor / Assistant QC Manager'; }   // 134: fixed titles
function hasLabRole(r){ return labRoles().includes(r); }
// 091: QC Analyst, QC Supervisor or QC Manager approve for production, except Finished Product: the QA Manager's acknowledgement approves it
const QA_APPROVES = ['Finished Product'];
function canApproveProduction(r){ return (hasLabRole('qc_supervisor') || hasLabRole('qc_analyst') || hasLabRole('qc_manager')) && !(r && (QA_APPROVES.includes(r.stage) || NO_TEST_STAGES.includes(r.stage))); }   // 143: Compression = the close
function productionRoleTitle(){ return hasLabRole('qc_supervisor') ? 'QC Supervisor' : hasLabRole('qc_analyst') ? 'QC Analyst' : 'QC Manager'; }
function labProductionApproval(r){
  if (r.qc_approved_at) return `<div class="small" data-production-approved="${Number(r.id)}"><b>Production approved</b><div class="tiny">${esc(r.qc_approved_by || '')} - ${fmtDateTime(r.qc_approved_at)}</div>
    ${r.floor_note ? `<div class="tiny">${esc(r.floor_note)}</div>` : ''}
    ${r.approval_notification ? `<div class="tiny">${esc(r.approval_notification.message)}</div>` : ''}</div>`;
  if (QA_APPROVES.includes(r.stage)) return `<span class="small muted" data-production-qa="${Number(r.id)}">The QA Manager approves it after the QC Manager's review (released)</span>`;
  if (canApproveProduction(r) && ['qc_received', 'qc_released'].includes(r.status))
    return `<button class="btn btn-primary btn-sm" data-production-approve="${Number(r.id)}" onclick="event.stopPropagation();labApprove(${Number(r.id)})">Approve for production</button>`;
  return `<span class="small muted">${['pending_qc_notify', 'sent_to_qc'].includes(r.status) ? 'Receive the sample first' : 'Not available'}</span>`;
}
function labStatusBadge(s){ const x = LAB_STATUS[s] || { label:s, badge:'b-slate' }; return `<span class="badge ${x.badge}"><span class="dot"></span>${esc(x.label)}</span>`; }
function wsBadge(s){ const x = WS_STATUS[s] || [s || 'Not started', 'b-slate']; return `<span class="badge ${x[1]}">${esc(x[0])}</span>`; }
function verdictBadge(pass, oos){
  if (pass === true) return `<span class="badge b-ok">${I.check} Pass</span>`;
  if (pass === false) return `<span class="badge b-danger">${I.x} Out of spec${oos ? ' (OOS ' + esc(oos) + ')' : ''}</span>`;
  return `<span class="badge b-slate">--</span>`;
}
const fmtDate = d => (d ? fmtDateTime(d).split(',')[0] : '--');
const num1 = v => (v === null || v === undefined || v === '' ? '--' : Number(v).toFixed(1));
/* A result is shown to its method's "Reported to (decimal places)" (16 Nov 2026: a Cypron method set to 2 still showed 99.6, not 99.65).
   TPL_DP: method template id -> decimal places, noted whenever methods load; a result whose method is not loaded takes the fewest
   decimals (at least 1) that its full value rounds to its reported value. */
const TPL_DP = {};
function noteTplDp(list){ (Array.isArray(list) ? list : []).forEach(t => { const P = (t && t.parameters) || {}; if (t && t.id != null && P.dp != null && P.dp !== '') TPL_DP[t.id] = Number(P.dp); }); }
const pdp = P => (P && P.dp != null && P.dp !== '' && !isNaN(Number(P.dp)) ? Number(P.dp) : 1);
const numDp = (v, dp) => (v === null || v === undefined || v === '' || isNaN(Number(v)) ? '--' : Number(v).toFixed(dp == null ? 1 : dp));
function resDp(x){
  if (!x) return 1;
  if (TPL_DP[x.template_id] != null) return TPL_DP[x.template_id];
  const full = Number(x.value_full), rep = Number(x.value_reported);
  if (x.value_full == null || !isFinite(full) || !isFinite(rep)) return 1;
  for (let d = 1; d <= 4; d++){ const r = Number(Math.round(Number(full.toPrecision(12) + 'e' + d)) + 'e-' + d); if (Math.abs(Math.abs(r) - Math.abs(rep)) < 1e-9) return d; }
  return 1;
}
function limitDisplayDp(text){
  const values = String(text || '').match(/\d+(?:\.\d+)?/g) || [];
  return values.reduce((dp, value) => Math.max(dp, (value.split('.')[1] || '').length), -1);
}

/* ---- data: one cached GET per path; actions clear the cache ---- */
// labGen: an answer that left before the cache was cleared (an action, Refresh) is dropped, never shown as the new state:
// QC inbox kept showing the list from before an action until the whole page was reloaded (suggestion of 9 Nov 2026)
let labCache = {}, labLoading = {}, labGen = 0;
function labGet(path){
  if (labCache[path]) return labCache[path];
  if (!labLoading[path]){
    const gen = labGen;
    labLoading[path] = gen + 1;
    api(LAB + path).then(d => { if (gen !== labGen) return; labCache[path] = d; noteTplDp(d && d.templates); if (d && d.pending) S.pending = d.pending; })
      .catch(e => { if (gen === labGen) labCache[path] = { error: e.message }; })
      .finally(() => { if (labLoading[path] === gen + 1) delete labLoading[path]; render(); });
  }
  return null;
}
function labClear(){ labGen++; labCache = {}; labLoading = {}; }
// the server time a page's data was read: sent with a sign-off, so one on a page opened before a recall is refused (058)
function labSeen(path){ return ((labCache[path] || {}).now) || ''; }
function labRefresh(){ labClear(); if (typeof refreshPending === 'function') refreshPending();
  if (currentPath().startsWith('/lab/master')) api('/webhook/admin/api/bootstrap').then(b => { S.products = b.products || S.products; render(); }).catch(() => {});
  render(); }
// a tab's number: brand colour when something there waits for this person (042)
function tabCount(n, mine){ return `<span class="badge ${mine ? 'b-brand' : 'b-slate'}" style="margin-left:6px" ${mine ? `title="${mine} waiting for you"` : ''}>${mine ? mine : n}</span>`; }
async function labPost(path, body){ return api(LAB + path, { method:'POST', body }); }
function labWait(title, crumb){
  return { title, crumb, html: `${pageHead(title, '')}<div class="card"><div class="card-b">${emptyState('clock', 'Loading...', '')}</div></div>` };
}
function labFail(title, crumb, msg){
  return { title, crumb, html: `${pageHead(title, '')}<div class="card"><div class="card-b">${emptyState('alert', 'Could not load this page', esc(msg),
    `<button class="btn btn-primary" onclick="labRefresh()">Try again</button>`)}</div></div>` };
}

/* ---- sign-off dialog: password (+ reason/comments), the server checks the role ---- */
function signDialog(o){
  return openModal({
    title: o.title, sub: o.sub, size: o.size || 'narrow',
    body: `${o.body || ''}
      ${o.reason ? `<div class="field"><label for="sgReason">${esc(o.reason)}</label><textarea class="inp" id="sgReason" rows="3"></textarea></div>` : ''}
      <div class="field"><label for="sgPw">Your password</label><input type="text" autocomplete="username" tabindex="-1" aria-hidden="true" data-okl-ac="1" value="${esc((S && S.me && S.me.name) || '')}" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;border:0;padding:0"><input class="inp" id="sgPw" type="password" autocomplete="current-password">
        <div class="hint">${I.lock}<span>${esc(o.meaning || 'Signing records your name, the date and time, and what you signed.')}</span></div></div>
      <div class="err-msg hide" id="sgErr" style="color:var(--danger);font-size:12.5px"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button>${o.alternate ? `<button class="btn btn-primary" id="sgAlternate">${esc(o.alternate)}</button>` : ''}<button class="btn ${o.danger ? 'btn-danger' : 'btn-primary'}" id="sgOk">${esc(o.ok || 'Sign')}</button>`,
    onMount: (w, close) => {
      if (o.onMount) o.onMount(w);
      const pw = $('#sgPw', w); setTimeout(() => pw.focus(), 30);
      let signing = false;
      const submit = async (alternate = false) => {
        if (signing) return;
        const err = $('#sgErr', w), btn = $('#sgOk', w);
        err.classList.add('hide');
        const reason = o.reason ? $('#sgReason', w).value.trim() : '';
        if (o.reasonRequired && !reason){ err.textContent = 'Please give a reason.'; err.classList.remove('hide'); return; }
        if (!pw.value){ err.textContent = 'Enter your password to sign.'; err.classList.remove('hide'); return; }
        signing = true; btn.disabled = true;
        const other = $('#sgAlternate', w); if (other) other.disabled = true;
        try { await o.submit({ password: pw.value, reason, wrap: w, alternate }); close(); }
        catch (e) { err.textContent = e.message; err.classList.remove('hide'); signing = false; btn.disabled = false; if (other) other.disabled = false; }
      };
      $('#sgOk', w).onclick = () => submit();
      const other = $('#sgAlternate', w); if (other) other.onclick = () => submit(true);
      pw.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
    }
  });
}

function testTypesFromRequest(r){
  const t = String(r.test_required || '').toLowerCase(), out = [], has = x => (r.methods || []).includes(x);
  if (/assay/.test(t)) out.push('assay');
  if (/dissol/.test(t)) out.push('dissolution');
  if (/uniform/.test(t)) out.push('content_uniformity');
  if (/ident/.test(t)) out.push('identification');
  if (/micro/.test(t)) out.push('microbiology');
  if (/weight/.test(t) && has('weight_variation')) out.push('weight_variation');
  if (r.qc_ph && !out.includes('ph')) out.push('ph');   // Mintacid: "QC also tests pH" is on (Products and specs)
  return out.length ? out : ['assay'];
}
function analystOptions(analysts, sel){ return analysts.map(a => `<option value="${a.id}" ${String(sel) === String(a.id) ? 'selected' : ''}>${esc(a.name)}</option>`).join(''); }
function testOptions(sel, methods){
  return Object.entries(TEST_TYPES).filter(([k]) => !NEW_TESTS.includes(k) || k === sel || (methods || []).includes(k))
    .map(([k, v]) => `<option value="${k}" ${sel === k ? 'selected' : ''}>${esc(v)}</option>`).join('');
}
function testRowHtml(analysts, test, analyst, methods){
  return `<div class="row lab-test-row" style="gap:8px;margin-bottom:8px;flex-wrap:nowrap">
    <select class="inp" data-f="test_type" style="flex:1.2">${testOptions(test, methods)}</select>
    <select class="inp" data-f="analyst_id" style="flex:1.2"><option value="">Analyst...</option>${analystOptions(analysts, analyst)}</select>
    <button class="btn-icon" type="button" data-rm title="Remove">${I.x}</button></div>`;
}
function readTestRows(w){
  return $$('.lab-test-row', w).map(r => ({ test_type: $('[data-f=test_type]', r).value, analyst_id: Number($('[data-f=analyst_id]', r).value) || null }));
}
function bindTestRows(w, analysts, methods){
  const box = $('#rcTests', w);
  const wire = () => $$('[data-rm]', box).forEach(b => b.onclick = () => { b.closest('.lab-test-row').remove(); });
  $('#rcAdd', w).onclick = () => { box.insertAdjacentHTML('beforeend', testRowHtml(analysts, 'assay', '', methods)); wire(); };
  wire();
}

/* ============================================================ QC inbox ============================================================ */
/* ---- Recall (058): the person who sent something takes it back, with a reason, until the next person signs. The server decides
   who may and when; a sign-off on a page opened before the recall is refused. IPQA and QA Supervisor steps need no password. ---- */
const RECALL_WHAT = { ipqa:'your IPQA sheet', qa_review:'your QA approval', receipt:'your receipt of this sample', approval:'your approval for production',
  worksheet:'this worksheet', check:'your check of this worksheet', decision:'your decision', change:'this change request', template:'this method template' };
function labRecall(kind, id, label, after){
  const pw = !['ipqa', 'qa_review'].includes(kind);
  openModal({ title: 'Recall ' + (RECALL_WHAT[kind] || ''), sub: label || '', size: 'narrow',
    body: `<div class="notice" style="margin-bottom:12px">${I.info} It comes back to you to correct, and the person who was waiting is told by e-mail. You can recall only until they sign.</div>
      <div class="field"><label for="rcWhy">Why are you recalling it?</label><textarea class="inp" id="rcWhy" rows="3" placeholder="e.g. wrong dilution entered"></textarea></div>
      ${pw ? `<div class="field"><label for="rcPw">Your password</label><input type="text" autocomplete="username" tabindex="-1" aria-hidden="true" data-okl-ac="1" value="${esc((S && S.me && S.me.name) || '')}" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;border:0;padding:0"><input class="inp" id="rcPw" type="password" autocomplete="current-password"></div>` : ''}
      <div class="err-msg hide" id="rcErr" style="color:var(--danger);font-size:12.5px"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-danger" id="rcOk">Recall</button>`,
    onMount: (w, close) => {
      setTimeout(() => $('#rcWhy', w).focus(), 30);
      $('#rcOk', w).onclick = async () => {
        const err = $('#rcErr', w), btn = $('#rcOk', w), why = $('#rcWhy', w).value.trim(), p = pw ? $('#rcPw', w).value : '';
        err.classList.add('hide');
        if (!why){ err.textContent = 'Say why you are recalling it.'; err.classList.remove('hide'); return; }
        if (pw && !p){ err.textContent = 'Enter your password.'; err.classList.remove('hide'); return; }
        btn.disabled = true;
        try {
          await labPost('/recall', { kind, id, reason: why, password: p });
          close(); toast('Recalled', 'It is back with you. The person who was waiting has been told.', 'ok');
          labRefresh();
          if (after) go(after);   // e.g. straight to the IPQA sheet to correct it
        } catch (e) { err.textContent = e.message; err.classList.remove('hide'); btn.disabled = false; }
      };
    } });
}
/* 079: void a request raised by mistake. QA Supervisor or QA Manager, with a reason and their password, until QC receives the
   sample. It goes through the Recall endpoint (kind 'void'); the server checks the role, the stage and the password. */
const VOIDABLE = ['pending_ipqa', 'returned_to_ipqa', 'pending_qa_review', 'pending_qc_notify', 'sent_to_qc'];
function canVoid(status){ return VOIDABLE.includes(status) && (hasLabRole('qa_supervisor') || hasLabRole('qa_manager')); }
function labVoid(id, label, after){
  openModal({ title: 'Void this request', sub: label || '', size: 'narrow',
    body: `<div class="notice warn" style="margin-bottom:12px">${I.info} Use this only when the request was raised by mistake (e.g. twice for the same batch, or the wrong product).
        It stays in the records as <b>Void</b> and is no longer counted. It cannot be undone; if the batch still needs testing, raise a new request.</div>
      <div class="field"><label for="vdWhy">Why is it void?</label><textarea class="inp" id="vdWhy" rows="3" placeholder="e.g. raised twice for batch I26055"></textarea></div>
      <div class="field"><label for="vdPw">Your password</label><input type="text" autocomplete="username" tabindex="-1" aria-hidden="true" data-okl-ac="1" value="${esc((S && S.me && S.me.name) || '')}" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;border:0;padding:0"><input class="inp" type="password" id="vdPw" autocomplete="current-password"></div>
      <div class="err-msg hide" id="vdErr" style="color:var(--danger);font-size:12.5px"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-danger" id="vdOk">Void request</button>`,
    onMount: (w, close) => {
      setTimeout(() => $('#vdWhy', w).focus(), 30);
      $('#vdOk', w).onclick = async () => {
        const err = $('#vdErr', w), btn = $('#vdOk', w), why = $('#vdWhy', w).value.trim(), p = $('#vdPw', w).value;
        err.classList.add('hide');
        if (why.length < 10){ err.textContent = 'Say why it is void (at least 10 characters).'; err.classList.remove('hide'); return; }
        if (!p){ err.textContent = 'Enter your password.'; err.classList.remove('hide'); return; }
        btn.disabled = true;
        try {
          await labPost('/recall', { kind: 'void', id, reason: why, password: p, seen: labSeen('/inbox') });
          close(); toast('Request void', (label || 'The request') + ' is void. The person who raised it, IPQA and QA have been told.', 'ok');
          const r = ((S && S.requests) || []).find(x => Number(x.id) === Number(id));   // the records list shows it as Void straight away
          if (r) Object.assign(r, { status: 'void', voidReason: why, voidedBy: (S.me && S.me.name) || '' });
          labRefresh();
          if (after) go(after);
        } catch (e) { err.textContent = e.message; err.classList.remove('hide'); btn.disabled = false; }
      };
    } });
}
function voidBtn(id, label, small, after){
  return `<button class="btn btn-ghost${small ? ' btn-sm' : ''}" style="color:var(--danger)" onclick="event.stopPropagation();labVoid(${Number(id)}, ${esc(JSON.stringify(label || ''))}, ${esc(JSON.stringify(after || ''))})">Void</button>`;
}
function recallBtn(kind, id, label, small, after){
  return `<button class="btn btn-ghost${small ? ' btn-sm' : ''}" onclick="event.stopPropagation();labRecall('${kind}', ${Number(id)}, ${esc(JSON.stringify(label || ''))}, ${esc(JSON.stringify(after || ''))})">${I.undo || I.chevL} Recall</button>`;
}

let inboxTab = 'waiting', inboxQ = '';
const IPQA_STATUS = { pending_ipqa: ['With IPQA', 'b-info'], returned_to_ipqa: ['Returned to IPQA', 'b-danger'], pending_qa_review: ['Waiting for QA review', 'b-warn'],
  returned_to_qa: ['Returned by QC: correct the request', 'b-danger'] };   // 126
const INBOX_TABS = [
  ['ipqa', 'With IPQA', null],   // 058: what is coming; IPQA opens the sheet from here
  ['waiting', 'Waiting for receipt', r => ['pending_qc_notify', 'sent_to_qc'].includes(r.status)],
  ['lab', 'In the lab', r => r.status === 'qc_received'],
  ['returned', 'With QA for correction', r => r.status === 'returned_to_qa'],   // 126: returned by QC, the QA Supervisor corrects the request
  ['check', 'Worksheets to check', r => r.status === 'qc_received' && (r.assignments || []).some(a => !a.cancelled && a.analysis_status === 'submitted')],
  ['qcm', 'Waiting for QC Manager', r => labWaitsForQcm(r)],
  ['decided', 'Waiting for QA', r => ['qc_released', 'qc_not_released'].includes(r.status)],
  ['closed', 'Closed', r => r.status === 'qa_acknowledged'],
];
// the QC Manager's turn: every test checked (or a stage QC does not test), open OOS entries to close, then Released / Not released
// 126: the open return of a batch (one at most), from okl_qcl_request_rows
function labOpenReturn(r){ return ((r && r.returns) || []).find(x => !x.resolved_at) || null; }
function labWaitsForQcm(r){
  if (r.status !== 'qc_received') return false;
  const ret = labOpenReturn(r);
  if (ret && ret.kind !== 'qa_manager') return false;   // 126: with the QC Supervisor (or the QA Supervisor) until it is back
  if (r.all_checked != null) return !!r.all_checked;
  const live = (r.assignments || []).filter(a => !a.cancelled);
  return live.length ? live.every(a => a.analysis_status === 'checked') : false;   // 143: Compression is closed by the QC Supervisor, no QC Manager review
}
function testsCell(r){
  const live = (r.assignments || []).filter(a => !a.cancelled);
  if (!live.length) return '<span class="muted small">--</span>';
  return live.map(a => `<div class="tiny" style="margin:2px 0">${esc(TEST_TYPES[a.test_type] || a.test_type)} - ${esc(a.analyst)} ${a.analysis_id ? wsBadge(a.analysis_status) : '<span class="muted">(not started)</span>'}</div>`).join('');
}
// rows the search hides: say so, with the search and a button to clear it
function hiddenBySearch(n){
  return `<div class="card-b">${emptyState('search', 'No match for "' + esc(inboxQ.trim()) + '"', n + ' in this list ' + (n === 1 ? 'is' : 'are') + ' hidden by the search.',
    `<button class="btn btn-primary" onclick="inboxQ='';render()">Clear the search</button>`)}</div>`;
}
function viewLabInbox(){
  const d = labGet('/inbox');
  if (!d) return labWait('QC inbox', 'QC Laboratory');
  if (d.error) return labFail('QC inbox', 'QC Laboratory', d.error);
  const q = inboxQ.trim().toLowerCase();
  const tab = INBOX_TABS.find(t => t[0] === inboxTab) || INBOX_TABS[1];
  const match = r => !q || [r.request_no, r.batch_no, r.product_name, r.qc_number].join(' ').toLowerCase().includes(q);
  const showQc = !['ipqa', 'waiting'].includes(tab[0]);   // the QC number column: from In the lab on (QC request)
  const rows = tab[2] ? d.requests.filter(tab[2]).filter(match) : [];
  const isSup = hasLabRole('qc_supervisor');
  const me = S && S.me ? S.me.id : null;
  // With IPQA (058): samples IPQA still has, or waiting for the QA Supervisor. IPQA fills the sheet from here; the QA Supervisor reviews.
  const ipqaRows = (d.ipqa || []).filter(match);
  const ipqaBody = ipqaRows.length ? `<div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Request</th><th>Product / Batch</th><th>Stage</th><th>Tests for QC</th><th>Status</th><th></th></tr></thead>
      <tbody>${ipqaRows.map(r => { const st = IPQA_STATUS[r.status] || [r.status, 'b-slate'];
        const act = (d.ipqa_role && ['pending_ipqa', 'returned_to_ipqa'].includes(r.status)) ? `<button class="btn btn-primary btn-sm" onclick="event.stopPropagation();go('/ipqa/${esc(r.request_no)}')">${r.status === 'returned_to_ipqa' ? 'Correct the sheet' : 'Fill the sheet'}</button>`
          : (d.qas_role && r.status === 'pending_qa_review') ? `<button class="btn btn-primary btn-sm" onclick="event.stopPropagation();go('/qa/${esc(r.request_no)}')">Review</button>`
          : (d.qas_role && r.status === 'returned_to_qa') ? `<button class="btn btn-primary btn-sm" onclick="event.stopPropagation();go('/sheet/${r.id}')">Correct the request</button>` : '';
        const rec = r.status === 'pending_qa_review' && String(r.ipqa_signed_by_id) === String(me) ? recallBtn('ipqa', r.id, r.request_no, true, '/ipqa/' + r.request_no) : '';
        return `<tr class="clickable" onclick="go('/sheet/${r.id}')">
        <td data-label="Request"><div class="req-no">${esc(r.request_no)}</div><div class="tiny muted">raised ${relTime(r.created_at)}${r.requested_by ? ' by ' + esc(r.requested_by) : ''}</div></td>
        <td data-label="Product / Batch"><div class="strong">${esc(r.product_name)}</div><div class="tiny muted mono">${esc(r.batch_no)}</div></td>
        <td data-label="Stage"><span class="chip">${esc(r.stage)}</span></td>
        <td data-label="Tests for QC" class="small">${esc(r.test_required || '--')}</td>
        <td data-label="Status"><span class="badge ${st[1]}">${esc(st[0])}</span>${r.ipqa_signed_at ? `<div class="tiny muted" style="margin-top:3px">IPQA signed: ${esc(r.ipqa_signed_by || '')}, ${fmtDateTime(r.ipqa_signed_at)}</div>` : ''}${r.returns ? `<div class="tiny" style="color:var(--danger)">returned ${r.returns}x</div>` : ''}</td>
        <td style="text-align:right;white-space:nowrap">${act} ${rec} ${canVoid(r.status) ? voidBtn(r.id, r.request_no, true) : ''}</td></tr>`; }).join('')}</tbody></table></div>`
    : (d.ipqa || []).length ? hiddenBySearch((d.ipqa || []).length)
    : `<div class="card-b">${emptyState('inbox', 'Nothing with IPQA', 'Samples appear here from the moment they are raised until the QA Supervisor approves them.')}</div>`;
  const body = !tab[2] ? ipqaBody : rows.length ? `<div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Request</th>${showQc ? '<th>QC number</th>' : ''}<th>Product / Batch</th><th>Stage</th><th>Tests</th><th>OOS ${qInfo('Out of specification (OOS) results still open on this request.\nOpen the request to see each one and its investigation.')}</th><th>Status</th><th></th></tr></thead>
      <tbody>${rows.map(r => `<tr class="clickable" onclick="go('/lab/request/${r.id}')">
        <td data-label="Request"><div class="req-no">${esc(r.request_no)}</div><div class="tiny muted">${r.qa_signed_at ? 'QA approved ' + relTime(r.qa_signed_at) : r.ipqa_signed_at ? 'IPQA sampled ' + relTime(r.ipqa_signed_at) + ', no QA review (' + esc(r.stage) + ')' : 'sent straight to QC (' + esc(r.stage) + ')'}</div></td>
        ${showQc ? `<td data-label="QC number">${r.qc_number ? `<span class="mono strong">${esc(r.qc_number)}</span>` : '<span class="muted small">Not assigned</span>'}</td>` : ''}
        <td data-label="Product / Batch"><div class="strong">${esc(r.product_name)}</div><div class="tiny muted mono">${esc(r.batch_no)}</div></td>
        <td data-label="Stage"><span class="chip">${esc(r.stage)}</span></td>
        <td data-label="Tests">${testsCell(r)}</td>
        <td data-label="OOS">${r.open_oos ? `<span class="badge b-danger">${r.open_oos} open</span>` : '<span class="muted small">--</span>'}</td>
        <td data-label="Status">${labStatusBadge(r.status)}${r.qc_approved_at ? `<div class="tiny" style="margin-top:4px;color:var(--ok, #16794C)">${I.check || ''} Approved ${relTime(r.qc_approved_at)}</div>` : ''}</td>
        <td style="text-align:right;white-space:nowrap">${isSup && inboxTab === 'waiting'
          ? `<button class="btn btn-primary btn-sm" onclick="event.stopPropagation();labReceive(${r.id})">Receive</button>`
          : hasLabRole('qc_manager') && inboxTab === 'qcm'
          ? (r.open_oos ? `<span class="badge b-danger" title="An open OOS blocks the review">OOS open</span> <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();go('/lab/oos')">OOS log</button>`
              : `<button class="btn btn-primary btn-sm" onclick="event.stopPropagation();go('/lab/request/${r.id}')">Open to decide</button>`)
          : isSup && inboxTab === 'check'
          ? [...new Set(r.assignments.filter(a => !a.cancelled && a.analysis_status === 'submitted').map(a => a.analysis_id))]
              .map(w => `<button class="btn btn-primary btn-sm" onclick="event.stopPropagation();go('/lab/worksheet/${w}')">Check #${w}</button>`).join(' ')
          : I.chevR}
          ${canApproveProduction(r) || r.qc_approved_at ? `<div style="margin-top:8px;white-space:normal">${labProductionApproval(r)}</div>` : ''}</td>
      </tr>`).join('')}</tbody></table></div>`
    : tab[2] && d.requests.filter(tab[2]).length ? hiddenBySearch(d.requests.filter(tab[2]).length)
    : `<div class="card-b">${emptyState('inbox', 'Nothing here', 'No requests in this list.')}</div>`;
  const qcmNote = '';   // method templates and changes are counted on Lab master data (042): the inbox is samples only
  return {
    title:'QC inbox', crumb:'QC Laboratory',
    html: `${pageHead('QC inbox', 'Batches QA approved for QC: receive the sample, assign the tests, follow them to release.',
              `<button class="btn btn-ghost" onclick="labRefresh()">${I.play} Refresh</button>`)}
      <div class="tabs">${INBOX_TABS.map(t => { const all = t[2] ? d.requests.filter(t[2]).length : (d.ipqa || []).length, mine = Number((((S.pending || {}).inbox) || {})[t[0]] || 0);
        return `<div class="tab ${t[0] === inboxTab ? 'active' : ''}" onclick="inboxTab='${t[0]}';render()">${esc(t[1])}${tabCount(all, mine)}</div>`; }).join('')}</div>
      <div class="card">
        <div class="card-b filter-bar" style="border-bottom:1px solid var(--line-2);padding:14px 18px"><div class="row">
          <div class="search filter-search"><span class="ic">${I.search}</span>
            <input class="inp" id="inboxQ" autocomplete="off" name="okl-inbox-search" style="padding-left:34px;border-radius:20px" placeholder="Search request, QC number, batch or product" value="${esc(inboxQ)}"></div>
          ${!isSup ? `<div class="hint">${I.info}<span>Receiving and assigning needs the QC Supervisor sign-off.</span></div>` : ''}
        </div></div>
        ${qcmNote}${body}
      </div>`,
    bind(){
      const el = $('#inboxQ');
      if (el) el.addEventListener('input', debounce(e => { inboxQ = e.target.value; render(); const x = $('#inboxQ'); if (x){ x.focus(); x.setSelectionRange(x.value.length, x.value.length); } }, 260));
    }
  };
}

// stages QC receives but does not test (QC, 29 Oct 2026)
const NO_TEST_STAGES = ['Compression'];
// 126: first the batch details, then Receive (opens the assignment step) or Return to QA Supervisor
function labReceive(id){
  if (!labCache['/inbox'] || labCache['/inbox'].error){
    api(LAB + '/inbox').then(dd => { labCache['/inbox'] = dd; labReceive(id); }).catch(e => toast('Could not load the analysts', e.message, 'err'));
    return;
  }
  const r = ((labCache['/inbox'] || {}).requests || []).find(x => x.id === id) || (labCache['/request?id=' + id] || {}).request;
  if (!r) return;
  const kv = (k, v) => `<div class="kv-item"><div class="k">${k}</div><div class="v small">${esc(v == null || v === '' ? '--' : v)}</div></div>`;
  openModal({
    title: 'Receive sample', sub: `${r.request_no} - check the batch details first`, size: 'wide',
    body: `<div class="kv-grid">${kv('Product', r.product_name)}${kv('Stage', r.stage)}${kv('Batch number', r.batch_no)}${kv('Batch size', [r.batch_size, r.batch_size_unit].filter(Boolean).join(' '))}
        ${kv('Mfg date', r.mfg_date)}${kv('Exp date', r.exp_date)}${kv('Tests required', r.test_required)}${kv('Sample sent by IPQA', r.sample_qty ? r.sample_qty + ' ' + (r.sample_qty_unit || '') : '')}
        ${kv('IPQA', r.ipqa_signed_by)}${kv('QA Supervisor', r.qa_supervisor_signed_by)}</div>
      <div class="hint" style="margin-top:12px">${I.info}<span>If a batch detail is wrong, return it to the QA Supervisor to correct; otherwise receive it and assign the tests.</span></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-ghost" id="rcBack">Return to QA Supervisor</button><button class="btn btn-primary" id="rcGo">Receive</button>`,
    onMount: (w, close) => {
      $('#rcGo', w).onclick = () => { close(); labReceiveSign(id); };
      $('#rcBack', w).onclick = () => { close(); labReturnToQa(id); };
    }
  });
}
function labReceiveSign(id){
  // the analyst list comes with the inbox: load it first when the dialog is opened from the batch page
  if (!labCache['/inbox'] || labCache['/inbox'].error){
    api(LAB + '/inbox').then(dd => { labCache['/inbox'] = dd; labReceive(id); }).catch(e => toast('Could not load the analysts', e.message, 'err'));
    return;
  }
  const d = labCache['/inbox'];
  const r = (d.requests || []).find(x => x.id === id) || (labCache['/request?id=' + id] || {}).request;
  const analysts = d.analysts || [];
  if (!r) return;
  const noTest = NO_TEST_STAGES.includes(r.stage);   // QC receives it, does not test it
  const received = r.status === 'qc_received';   // 143: Compression received under the old flow, or waiting for the OOS log
  signDialog({
    title: noTest ? (received ? `Close ${r.stage}` : `Receive and close ${r.stage}`) : 'Receive sample and assign tests', sub: `${r.request_no} - ${r.product_name} batch ${r.batch_no} (${r.stage})`, size: 'wide',
    ok: noTest ? (received ? 'Sign: closed' : 'Sign: received and closed') : 'Sign as received and assigned',
    meaning: noTest ? `You sign as QC Supervisor: ${received ? '' : 'the sample is received and '}${r.stage} is closed. The shop floor pass and the WhatsApp notice go out now. This cannot be undone.` : 'You sign as "Received by" and "Assigned by" (QC Supervisor).',
    body: `<div class="field"><label for="rcQcNumber">QC number${noTest ? '' : ' (optional now)'}</label><input class="inp" id="rcQcNumber" maxlength="100" value="${esc(r.qc_number || '')}" ${r.qc_number ? 'readonly' : ''} autocomplete="off"><div class="tiny muted">${noTest ? `Needed: ${esc(r.stage)} is not closed without it.` : 'Shared by all tests for this product, batch and stage. You can assign it later; the batch cannot go from QC to QA without it.'}</div></div>
      <div class="small muted" style="margin-bottom:10px">Sample sent by IPQA: <b>${r.sample_qty ? esc(r.sample_qty + ' ' + (r.sample_qty_unit || '')) : '--'}</b></div>
      ${noTest ? `<div class="notice">${I.info} QC does not test ${esc(r.stage)}. There is no QC Manager review and no QA Manager approval for it: your signature closes it. If IPQA recorded a result out of specification, the sample is received and you close it once the IPQA OOS entries are closed or invalidated.</div>`
      : `<div class="field"><label>Tests to assign</label><div id="rcTests">${testTypesFromRequest(r).map(t => testRowHtml(analysts, t, '', r.methods)).join('')}</div>
        ${r.qc_ph ? `<div class="tiny muted" style="margin:-2px 0 8px">${I.info} pH is added because "QC also tests pH" is on for ${esc(r.product_name)} (Lab master data).</div>` : ''}
        <button class="btn btn-ghost btn-sm" type="button" id="rcAdd">${I.plus} Add a test</button>
        ${analysts.length ? '' : `<div class="hint">${I.alert}<span>No one has the analyst sign-off yet: give it in the Users console.</span></div>`}</div>`}`,
    onMount: w => { if (!noTest) bindTestRows(w, analysts, r.methods); },
    submit: async ({ password, wrap, alternate }) => {
      const tests = noTest ? [] : readTestRows(wrap);
      if (!noTest && !tests.length) throw new Error('Assign at least one test.');
      if (tests.some(t => !t.analyst_id)) throw new Error('Choose an analyst for every test.');
      const qc_number = $('#rcQcNumber', wrap).value.trim();   // 102: optional at receipt; 143: needed to close Compression
      if (noTest && !qc_number) throw new Error(`Enter the QC number: ${r.stage} is not closed without it.`);
      const res = await labPost('/receive', { request_id: id, password, qc_number, assignments: tests, seen: labSeen('/request?id=' + id) || labSeen('/inbox') });
      if (res.closed === false) toast('Received, not closed', res.message || '', 'warn', 12000);
      else if (res.received_and_approved) labApprovalOutcome(res, r.request_no, received ? 'Closed' : 'Received and closed');
      else if (res.closed) toast('Closed', `${r.request_no}: ${r.stage} closed.`, 'ok');
      else toast('Received', `${r.request_no}: ${tests.length} test(s) assigned.`, 'ok');
      labRefresh();
    }
  });
}

// 127: "Start it" on the batch page starts the worksheet for that test and opens it
async function labStartHere(assignmentId){
  try {
    const res = await labPost('/worksheet/create', { assignment_ids: [assignmentId] });
    labClear(); if (typeof refreshPending === 'function') refreshPending();
    if (res && res.analysis_id) go('/lab/worksheet/' + res.analysis_id); else render();
  } catch (e) { toast('Could not start the worksheet', e.message, 'err'); }
}

/* ============================================================ Batch (request) view ============================================================ */
// whose turn it is on a batch, in plain words, with a button when the turn is the signed-in person's
function labNextSteps(r){
  const st = r.status, me = S && S.me ? S.me.id : null, out = [];
  const step = (text, btn) => out.push(`<div class="next-step">${I.info}<span>${text}</span>${btn || ''}</div>`);
  const btn = (label, href) => `<a class="btn btn-primary btn-sm" href="#${href}">${esc(label)}</a>`;
  const noTest = NO_TEST_STAGES.includes(r.stage);   // 143
  if (['pending_qc_notify', 'sent_to_qc'].includes(st)) step(noTest ? `Next: the <b>QC Supervisor</b> receives the sample and closes ${esc(r.stage)} in one signature (QC number needed). That gives the shop floor pass.`
    : 'Next: the <b>QC Supervisor</b> receives the sample and assigns the tests.');
  if (noTest && st === 'qc_received') step(r.open_oos ? `Received. The IPQA OOS entries are closed or invalidated in the OOS log; then the <b>QC Supervisor</b> closes ${esc(r.stage)}.`
    : `Received. The <b>QC Supervisor</b> closes ${esc(r.stage)} (QC number needed). That gives the shop floor pass if it was not given yet.`,
    hasLabRole('qc_supervisor') && !r.open_oos ? `<button class="btn btn-primary btn-sm" onclick="labReceive(${r.id})">Close ${esc(r.stage)}</button>` : '');
  const ret = labOpenReturn(r);   // 126
  if (st === 'returned_to_qa') step(`Returned to the <b>QA Supervisor</b> by ${esc(ret ? ret.by : 'QC')} to correct the request${ret ? ': <i>' + esc(ret.comment) + '</i>' : ''}. They correct it and send it to QC again${ret && ret.from_status === 'qc_received' ? ' (back into the lab with its tests)' : ''}.`);
  if (QA_APPROVES.includes(r.stage) && ['qc_received', 'qc_released'].includes(st) && !r.qc_approved_at)
    step('For Finished Product, the <b>QA Manager</b> approves for production when approving the batch after the QC Manager\'s review (<b>released</b>). That updates the shop floor app (Secondary packing) and notifies the supervisors on WhatsApp.');
  else if (['qc_received', 'qc_released'].includes(st) && !r.qc_approved_at)
    step('A <b>QC Analyst, QC Supervisor or QC Manager</b> approves the batch for production (before or after the tests). This one-way decision attempts to update the shop floor app and notify the supervisors on WhatsApp.',
      canApproveProduction(r) ? `<button class="btn btn-primary btn-sm" onclick="labApprove(${r.id})">Approve for production</button>` : '');
  if (st === 'qc_received'){
    const live = r.assignments.filter(a => !a.cancelled), seen = new Set();
    live.forEach(a => {
      const w = a.analysis_id, mine = String(a.analyst_id) === String(me);
      if (!w){ step(`<b>${esc(a.analyst)}</b> (analyst) starts the ${esc(TEST_TYPES[a.test_type] || a.test_type)} worksheet (here, or from My analyses to put several batches in one run).`,
        mine ? `<button class="btn btn-primary btn-sm" onclick="labStartHere(${a.id})">Start it</button>` : ''); return; }
      if (seen.has(w)) return; seen.add(w);
      if (['in_progress', 'returned'].includes(a.analysis_status))
        step(`<b>${esc(a.analyst)}</b> (analyst) ${a.analysis_status === 'returned' ? 'corrects the returned' : 'completes and submits'} worksheet #${w}.`, mine ? btn('Open worksheet #' + w, '/lab/worksheet/' + w) : '');
      else if (a.analysis_status === 'submitted')
        step(`The <b>QC Supervisor</b> checks worksheet #${w} against the chromatograms / results, then signs it or returns it.`, hasLabRole('qc_supervisor') && !mine ? btn('Check worksheet #' + w, '/lab/worksheet/' + w) : '');
    });
    const allChecked = live.length && live.every(a => a.analysis_status === 'checked');
    if (allChecked && !r.qc_number) step('Every worksheet is checked. The <b>QC Supervisor or an analyst</b> assigns the QC number: the batch cannot go from QC to QA without one.', hasLabRole('qc_supervisor') || hasLabRole('qc_analyst') ? `<button class="btn btn-primary btn-sm" onclick="labAssignQcNumber(${r.id})">Assign QC number</button>` : '');
    if (ret && ret.kind === 'qc_manager')
      step(`Returned by the <b>QC Manager</b> ${esc(ret.by)}: <i>${esc(ret.comment)}</i>. ${(ret.analysis_ids || []).length ? 'The <b>QC Supervisor</b> checks worksheet ' + ret.analysis_ids.map(x => '#' + x).join(', ') + ' again (or returns it to the analyst); then it goes back to the QC Manager by itself.' : 'The <b>QC Supervisor</b> sorts it out and signs "Send back to QC Manager" (button at the top).'}`);
    else if (allChecked && r.open_oos) step('Every worksheet is checked. The open OOS entries are closed or invalidated (QC Supervisor or QC Manager) in the OOS log; then the <b>QC Manager</b> reviews.', (hasLabRole('qc_manager') || hasLabRole('qc_supervisor')) ? btn('Open the OOS log', '/lab/oos') : '');
    else if (allChecked) step('Every worksheet is checked. The <b>QC Manager</b> reviews: released or not released, or returns it to the QC Supervisor (button at the top).');
  }
  if (['qc_released', 'qc_not_released'].includes(st)) step('Next: the <b>QA Manager</b> approves after the QC Manager\'s review, or returns it to the QC Manager (buttons at the top).');
  if (st === 'qc_received' && ret && ret.kind === 'qa_manager') step(`Returned by the <b>QA Manager</b> ${esc(ret.by)}: <i>${esc(ret.comment)}</i>. The QC Manager reviews it again (or returns it to the QC Supervisor).`);
  if (st === 'qa_acknowledged') step(noTest && !r.qa_manager_signed_at ? 'Closed by the QC Supervisor at receipt.' : 'Closed: reviewed by the QC Manager and approved by the QA Manager.');
  return out.length ? `<div class="card" style="margin-bottom:16px"><div class="card-h"><h3>What happens next</h3></div><div class="card-b">${out.join('')}</div></div>` : '';
}
function viewLabRequest(id){
  labLastBatch = String(id);   // 129: a check signed on a worksheet comes back here
  const d = labGet('/request?id=' + id);
  if (!d) return labWait('Batch', 'QC Laboratory');
  if (d.error) return labFail('Batch', 'QC Laboratory', d.error);
  const r = d.request, st = r.status;
  const acts = [];
  if (hasLabRole('qc_supervisor') && ['pending_qc_notify', 'sent_to_qc'].includes(st)){
    if (!labCache['/inbox']) labGet('/inbox');
    acts.push(`<button class="btn btn-primary" onclick="labReceive(${r.id})">${NO_TEST_STAGES.includes(r.stage) ? 'Receive and close' : 'Receive and assign'}</button>`);
  }
  if (hasLabRole('qc_supervisor') && st === 'qc_received' && NO_TEST_STAGES.includes(r.stage) && !r.open_oos){   // 143
    if (!labCache['/inbox']) labGet('/inbox');
    acts.push(`<button class="btn btn-primary" onclick="labReceive(${r.id})">Close ${esc(r.stage)}</button>`);
  }
  if (hasLabRole('qc_supervisor') && st === 'qc_received'){
    [...new Set(r.assignments.filter(a => !a.cancelled && a.analysis_status === 'submitted' && String(a.analyst_id) !== String(S.me && S.me.id)).map(a => a.analysis_id))]
      .forEach(w => acts.push(`<a class="btn btn-primary" href="#/lab/worksheet/${w}">Check worksheet #${w}</a>`));
    if (!NO_TEST_STAGES.includes(r.stage)) acts.push(`<button class="btn btn-ghost" onclick="labChangeTests(${r.id})">${I.edit} Change tests</button>`);
  }
  if ((hasLabRole('qc_supervisor') || hasLabRole('qc_analyst')) && !r.qc_number && st === 'qc_received')   // 134: analysts too
    acts.push(`<button class="btn ${hasLabRole('qc_manager') ? 'btn-ghost' : 'btn-primary'}" onclick="labAssignQcNumber(${r.id})">Assign QC number</button>`);
  if (canApproveProduction(r) && ['qc_received', 'qc_released'].includes(st) && !r.qc_approved_at)
    acts.push(`<button class="btn btn-primary" onclick="labApprove(${r.id})">${I.check || ''} Approve for production</button>`);
  // 126: the review button exists only once the QC Supervisor has checked every test (and the batch is not returned)
  if (hasLabRole('qc_manager') && labWaitsForQcm(r)) acts.push(`<button class="btn btn-primary" onclick="labDecide(${r.id})">Review (QC Manager)</button>`);
  if (hasLabRole('qa_manager') && ['qc_released', 'qc_not_released'].includes(st)){
    acts.push(`<button class="btn btn-primary" onclick="labQaAck(${r.id})">${qaApproves(r) ? 'Approve, and approve for production' : 'Approve'} (QA Manager)</button>`);
    acts.push(`<button class="btn btn-ghost" onclick="labQamReturn(${r.id})">Return to QC Manager</button>`);
  }
  const openRet = labOpenReturn(r);
  if (hasLabRole('qc_supervisor') && openRet && openRet.kind === 'qc_manager' && !(openRet.analysis_ids || []).length && r.all_checked)
    acts.push(`<button class="btn btn-primary" onclick="labQcsResend(${r.id})">Send back to QC Manager</button>`);
  if (hasLabRole('qc_supervisor') && labCanReturnToQa(r)) acts.push(`<button class="btn btn-ghost" onclick="labReturnToQa(${r.id})">Return to QA Supervisor</button>`);
  if (typeof paperBtn === 'function' && r.status !== 'void' && paperBtn(r)) acts.push(paperBtn(r));   // 129: the scan of the paper kept during a downtime
  // Recall (058): only the person who signed, only until the next person signs (the server checks again)
  const me = S && S.me ? String(S.me.id) : '', ids = r.ids || {}, mine = k => ids[k] != null && String(ids[k]) === me;
  const label = `${r.request_no} - ${r.product_name} ${r.batch_no}`;
  if (mine('received') && st === 'qc_received' && !r.qc_approved_at && !r.assignments.some(a => !a.cancelled && a.analysis_id)) acts.push(recallBtn('receipt', r.id, label));
  if (mine('decided') && ['qc_released', 'qc_not_released'].includes(st)) acts.push(recallBtn('decision', r.id, label));
  if (mine('qa') && ['pending_qc_notify', 'sent_to_qc'].includes(st)) acts.push(recallBtn('qa_review', r.id, label));

  const live = r.assignments.filter(a => !a.cancelled), cancelled = r.assignments.filter(a => a.cancelled);
  const results = r.results || [];
  // one line per step: "Name, 07 Nov 2026 06:29" (suggestion of 9 Nov 2026: the IPQA log date sits with the others)
  const one = (k, who, at, extra) => `<div class="kv-item"><div class="k">${k}</div><div class="v" style="font-size:13.5px">${who ? esc(who) + (at ? `<span class="muted">, ${fmtDateTime(at)}</span>` : '') : '--'}</div>${extra || ''}</div>`;
  const dec = r.qc_decision ? (r.qc_decision === 'released' ? 'Released' : 'Not released') + ': ' : '';
  return {
    title: r.request_no, crumb:'QC Laboratory',
    html: `${pageHead(`${r.request_no} - QC lab view`, `${esc(r.product_name)} - batch <span class="mono">${esc(r.batch_no)}</span> - ${esc(r.stage)} - QC number: <b>${esc(r.qc_number || 'Not assigned')}</b>${labCanChangeQc(r) ? ` <a href="javascript:void 0" onclick="labChangeQcNumber(${r.id})" title="Change this QC number (a mistake). Allowed until the QC Manager approves the results." style="white-space:nowrap">${I.edit} Change</a>` : ''}`, batchNav(r.id, 'lab', r.stage) + acts.join(''))}
      <div class="card" style="margin-bottom:16px"><div class="card-b"><div class="kv-grid">
        <div class="kv-item"><div class="k">Status</div><div class="v">${r.qc_closed_at ? '<span class="badge b-slate">Closed (by the QC Supervisor)</span>' : labStatusBadge(st)}</div></div>
        ${one(r.stage === 'Granulation' ? 'Sample taken by (IPQA)' : 'Checks done by (IPQA)', r.ipqa_signed_by, r.ipqa_signed_at, `<div class="tiny muted">Sample: ${r.sample_qty ? esc(r.sample_qty) + ' ' + esc(r.sample_qty_unit || '') : r.qc_received_qty != null ? esc(r.qc_received_qty) + ' ' + esc(r.qc_received_qty_unit || '') : '--'}</div>`)}
        ${one('Reviewed by (QA Supervisor)', r.qa_supervisor_signed_by, r.qa_supervisor_signed_at || r.qa_signed_at)}
        ${one('Received by QC', r.qc_received_by, r.qc_received_at)}
        ${one('Approved for production', r.qc_approved_by, r.qc_approved_at, (r.qc_approval_comments ? `<div class="tiny muted">${esc(r.qc_approval_comments)}</div>` : '')
          + (r.floor_note ? `<div class="tiny" style="margin-top:2px;color:${['ok', 'already_passed'].includes(r.floor_status) ? 'var(--ok, #16794C)' : r.floor_status === 'no_floor_stage' ? 'inherit' : 'var(--danger)'}">${esc(r.floor_note)}</div>` : '')
          + (r.approval_notification ? `<div class="tiny">${esc(r.approval_notification.message)}</div>` : ''))}
        ${NO_TEST_STAGES.includes(r.stage) && !r.qc_decision ? one('Closed by (QC Supervisor)', r.qc_closed_by, r.qc_closed_at, r.qc_comments ? `<div class="tiny muted">${esc(r.qc_comments)}</div>` : '')   /* 143 */
        : `${one('Reviewed by (QC Manager)', r.qc_decision ? dec + r.qc_manager : '', r.qc_manager_signed_at, r.qc_comments ? `<div class="tiny muted">${esc(r.qc_comments)}</div>` : '')}
        ${one('Approved by (QA Manager)', r.qa_manager, r.qa_manager_signed_at, r.qa_manager_comments ? `<div class="tiny muted">${esc(r.qa_manager_comments)}</div>` : '')}`}
      </div>${r.open_oos ? `<div class="notice" style="margin-top:14px;color:var(--danger)">${I.alert} <span>${r.open_oos} open OOS entr${r.open_oos === 1 ? 'y' : 'ies'}: until ${r.open_oos === 1 ? 'it is' : 'they are'} closed or invalidated in the <a href="#/lab/oos">OOS log</a>, this batch cannot be approved for production or reviewed by the QC Manager.</span></div>` : ''}
      ${labReturnBanner(r)}
      </div></div>
      ${labNextSteps(r)}
      ${typeof paperList === 'function' ? paperList(r) : ''}
      <div class="grid g2" style="margin-bottom:16px;align-items:start">
        <div class="card"><div class="card-h"><h3>Tests</h3></div>
          ${live.length ? `<div class="tbl-wrap"><table class="tbl" style="min-width:0"><thead><tr><th>Test</th><th>Analyst</th><th>Worksheet</th></tr></thead><tbody>
            ${live.map(a => `<tr><td>${esc(TEST_TYPES[a.test_type] || a.test_type)}${a.due_date ? `<div class="tiny muted">due ${fmtDate(a.due_date)}</div>` : ''}</td><td>${esc(a.analyst)}</td>
              <td>${a.analysis_id ? `<a href="#/lab/worksheet/${a.analysis_id}">#${a.analysis_id}</a> ${wsBadge(a.analysis_status)}` : '<span class="muted small">not started</span>'}</td></tr>`).join('')}
            ${cancelled.map(a => `<tr class="muted"><td><s>${esc(TEST_TYPES[a.test_type] || a.test_type)}</s></td><td>${esc(a.analyst)}</td><td class="tiny">cancelled: ${esc(a.cancel_reason || '')}</td></tr>`).join('')}
            </tbody></table></div>` : `<div class="card-b">${emptyState('inbox', 'No tests yet', 'The QC Supervisor assigns them when the sample is received.')}</div>`}
        </div>
        <div class="card"><div class="card-h"><h3>QC results</h3><div class="sub">Current results (corrected ones replace older ones)</div></div>
          ${results.length ? `<div class="tbl-wrap"><table class="tbl" style="min-width:0"><thead><tr><th>API</th><th>Sample</th><th>Result</th><th>Limit</th><th></th></tr></thead><tbody>
            ${results.map(x => `<tr><td>${esc(x.api)}</td><td class="mono small">${esc(x.sample_label)}</td><td class="strong tnum">${esc(resShown(x, true))}</td>
              <td class="small muted">${esc(specShown(x))}</td><td>${verdictBadge(x.pass, x.oos_status)}</td></tr>`).join('')}</tbody></table></div>`
            : `<div class="card-b">${emptyState('chart', 'No results yet', 'Results appear when the analyst submits the worksheet.')}</div>`}
        </div>
      </div>
      ${d.ipqa && d.ipqa.length ? `<div class="card" style="margin-bottom:16px"><div class="card-h"><h3>IPQA (Phase 1)</h3></div><div class="tbl-wrap"><table class="tbl" style="min-width:0">
        <thead><tr><th>Parameter</th><th>Observed</th><th>Specification</th><th>Status</th><th>OOS</th></tr></thead><tbody>
        ${d.ipqa.map(p => `<tr><td>${esc(p.parameter)}</td><td>${p.readings && p.readings.length && p.average != null && !/weights/.test(p.value || '') ? esc(p.average) + ' ' + esc(p.unit || '') + `<div class="tiny muted">average of ${p.readings.length}: ${esc(p.readings.join(', '))}</div>` : esc(p.value) + ' ' + esc(p.unit || '')}</td><td class="small">${esc(ipqaSpec(p))}</td><td>${esc(String(p.status || '').toUpperCase())}</td><td>${labIpqaOosBadge(r, p.parameter)}</td></tr>`).join('')}
        </tbody></table></div></div>` : ''}
      <div class="card" style="margin-bottom:16px"><div class="card-h"><h3>History</h3><div class="sub">The life of this batch, from the request to the end: one line per step</div></div>
        <div class="card-b">${(d.history || []).length ? `<div class="tbl-wrap"><table class="tbl" style="min-width:0"><tbody>
          ${d.history.map(h => `<tr><td class="small muted" style="white-space:nowrap;width:1%">${fmtDateTime(h.at)}</td><td><span class="strong">${esc(h.what)}</span>${h.who ? ` <span class="muted">- ${esc(h.who)}</span>` : ''}${h.note ? `<div class="tiny muted">${esc(h.note)}</div>` : ''}</td></tr>`).join('')}
          </tbody></table></div>` : emptyState('activity', 'No history yet', '')}</div></div>`
  };
}

function labChangeTests(id){
  const r = (labCache['/request?id=' + id] || {}).request; if (!r) return;
  const go2 = analysts => signDialog({
    title: 'Change tests', sub: `${r.request_no} - batch ${r.batch_no}`, size: 'wide', ok: 'Sign changes',
    reason: 'Reason for the change', reasonRequired: true,
    body: `${r.assignments.filter(a => !a.cancelled).map(a => `<div class="row lab-cur" data-id="${a.id}" style="gap:8px;margin-bottom:8px;flex-wrap:nowrap">
        <div style="flex:1" class="small strong">${esc(TEST_TYPES[a.test_type] || a.test_type)}</div>
        ${a.analysis_id ? `<div style="flex:2" class="small muted">${esc(a.analyst)} - in worksheet #${a.analysis_id} (cannot change)</div>`
          : `<select class="inp" data-f="analyst" style="flex:1.4">${analystOptions(analysts, a.analyst_id)}</select>
             <label class="small" style="flex:0.8;display:flex;gap:6px;align-items:center"><input type="checkbox" data-f="cancel"> Cancel</label>`}</div>`).join('')}
      <div class="field" style="margin-top:12px"><label>Add tests</label><div id="rcTests"></div>
        <button class="btn btn-ghost btn-sm" type="button" id="rcAdd">${I.plus} Add a test</button></div>`,
    onMount: w => bindTestRows(w, analysts, r.methods),   // 4 Dec 2026: the product's approved methods (pH, weight variation) were left out here
    submit: async ({ password, reason, wrap }) => {
      const reassign = [], cancel = [];
      $$('.lab-cur', wrap).forEach(row => {
        const a = r.assignments.find(x => String(x.id) === row.dataset.id), sel = $('[data-f=analyst]', row), cx = $('[data-f=cancel]', row);
        if (cx && cx.checked) cancel.push({ assignment_id: a.id, reason });
        else if (sel && String(sel.value) !== String(a.analyst_id)) reassign.push({ assignment_id: a.id, analyst_id: Number(sel.value) });
      });
      const add = readTestRows(wrap);
      if (add.some(t => !t.analyst_id)) throw new Error('Choose an analyst for every new test.');
      if (!add.length && !reassign.length && !cancel.length) throw new Error('Nothing changed.');
      await labPost('/assign', { request_id: id, password, reason, add, reassign, cancel });
      toast('Tests updated', r.request_no, 'ok'); labRefresh();
    }
  });
  const inbox = labCache['/inbox'];
  if (inbox && inbox.analysts) go2(inbox.analysts);
  else api(LAB + '/inbox').then(dd => { labCache['/inbox'] = dd; go2(dd.analysts || []); }).catch(e => toast('Could not load analysts', e.message, 'err'));
}

function labDecide(id){
  const r = (labCache['/request?id=' + id] || {}).request; if (!r) return;
  const fails = (r.results || []).filter(x => x.pass === false).length;
  const sheets = [...new Map(r.assignments.filter(a => !a.cancelled && a.analysis_id).map(a => [a.analysis_id, a])).values()];
  const last = (r.returns || []).filter(x => x.resolved_at && ['qc_manager', 'qa_manager'].includes(x.kind)).slice(-1)[0];
  // 126: what changed since the last return (worksheets submitted or checked after it)
  const since = last ? sheets.filter(a => [a.performed_at, a.checked_at].some(t => t && new Date(t) > new Date(last.at))) : [];
  signDialog({
    title: 'QC Manager review', sub: `${r.request_no} - ${r.product_name} batch ${r.batch_no}`, ok: 'Sign',
    meaning: 'Released or not released: you sign as "Reviewed by" (QC Manager) and it goes to the QA Manager. Return: it goes back to the QC Supervisor with your comment.',
    body: `${r.qc_number ? '' : `<div class="notice" style="margin-bottom:12px;color:var(--danger)">${I.alert} <span>This batch has no QC number yet. The QC Supervisor or an analyst assigns it on the QC lab view; your review cannot be signed until then.</span></div>`}<div class="small" style="margin-bottom:12px">${(r.results || []).length} result(s), ${fails ? `<b style="color:var(--danger)">${fails} out of specification</b>` : 'all within specification'}.</div>
      ${last ? `<div class="notice info" style="margin-bottom:12px">${I.info}<div><b>Since the return of ${fmtDateTime(last.at)}</b> (${esc(last.comment)}):
        ${since.length ? since.map(a => `worksheet <a href="#/lab/worksheet/${a.analysis_id}">#${a.analysis_id}</a> (${esc(TEST_TYPES[a.test_type] || a.test_type)}) ${a.performed_at && new Date(a.performed_at) > new Date(last.at) ? 'corrected by ' + esc(a.performed_by || a.analyst) + ' and ' : ''}checked by ${esc(a.checked_by || '')}`).join('; ') : 'no worksheet changed'}${last.resolution ? '. ' + esc(last.resolution) : ''}.</div></div>` : ''}
      <div class="radio-cards" style="margin-bottom:14px">
        <label class="radio-card"><input type="radio" name="dec" value="released" ${fails ? '' : 'checked'}> Released for further processing</label>
        <label class="radio-card"><input type="radio" name="dec" value="not_released" ${fails ? 'checked' : ''}> Not released</label>
        <label class="radio-card"><input type="radio" name="dec" value="return"> Return to QC Supervisor</label></div>
      <div id="dcRet" class="hide" style="margin-bottom:12px"><div class="small" style="margin-bottom:6px">Tick the tests it concerns (optional). Ticked tests go back to the QC Supervisor to check again; the others stay checked.</div>
        ${sheets.map(a => { const lk = (r.ws_locked || {})[a.analysis_id];   // 129: a worksheet shared with a batch already reviewed is locked
          return `<label class="small" style="display:flex;gap:8px;align-items:flex-start;margin:4px 0${lk ? ';opacity:.75' : ''}"><input type="checkbox" data-ret="${a.analysis_id}" ${lk ? 'disabled' : ''} style="margin-top:2px"> <span>${esc(TEST_TYPES[a.test_type] || a.test_type)} - worksheet #${a.analysis_id} (${esc(a.analyst)})${lk
            ? `<br><span class="tiny muted">Cannot be ticked: this one worksheet was also used for batch ${esc(lk)}, which you have already reviewed, so its results are locked. If something is wrong in it, write it in the comment.</span>` : ''}</span></label>`; }).join('')}</div>
      <div class="field"><label for="dcCom" id="dcComL">Comments</label><textarea class="inp" id="dcCom" rows="2"></textarea></div>`,
    onMount: w => { const sync = () => { const ret = ($('input[name=dec]:checked', w) || {}).value === 'return';
        $('#dcRet', w).classList.toggle('hide', !ret); $('#dcComL', w).textContent = ret ? 'What should the QC Supervisor look at? (needed)' : 'Comments'; };
      $$('input[name=dec]', w).forEach(x => x.onchange = sync); },
    submit: async ({ password, wrap }) => {
      const dec = ($('input[name=dec]:checked', wrap) || {}).value;
      if (!dec) throw new Error('Choose released, not released or return.');
      if (dec === 'return'){
        const comment = $('#dcCom', wrap).value.trim();
        if (!comment) throw new Error('Write what the QC Supervisor should look at.');
        await labPost('/return/qc-manager', { request_id: id, password, comment, analysis_ids: $$('input[data-ret]:checked', wrap).map(x => Number(x.dataset.ret)), seen: labSeen('/request?id=' + id) });
        toast('Returned to the QC Supervisor', r.request_no, 'ok'); labAfterReturn(); return;
      }
      await labPost('/decide', { request_id: id, password, decision: dec, comments: $('#dcCom', wrap).value, seen: labSeen('/request?id=' + id) });
      toast('Review signed', `${r.request_no}: ${dec === 'released' ? 'released' : 'not released'}.`, 'ok'); labRefresh();
    }
  });
}

function labAssignQcNumber(id){
  const r = (labCache['/request?id=' + id] || {}).request; if (!r) return;
  signDialog({
    title: 'Assign QC number', sub: `${r.product_name} - ${r.batch_no} - ${r.stage}`, ok: 'Assign QC number',
    body: '<div class="field"><label for="qcNumber">QC number (shared by all tests for this product, batch and stage)</label><input class="inp" id="qcNumber" maxlength="100" autocomplete="off"></div>',
    submit: async ({ password, wrap }) => {
      const qc_number = $('#qcNumber', wrap).value.trim();
      if (!qc_number) throw new Error('Enter the QC number.');
      await labPost('/qc-number', { request_id: id, password, qc_number });
      toast('QC number assigned', qc_number, 'ok'); labRefresh();
    }
  });
}
// 096 (23 Nov 2026, suggestion): a QC number given by mistake can be changed by the QC Supervisor or the QC Manager, until the
// QC Manager approves the results of that product, batch and stage. The server checks the same rule and that the number is unused.
function labCanChangeQc(r){
  return !!r.qc_number && (hasLabRole('qc_supervisor') || hasLabRole('qc_manager')) && !r.qc_manager_signed_at
    && !['qc_released', 'qc_not_released', 'qa_acknowledged', 'void'].includes(r.status);
}
function labChangeQcNumber(id){
  const r = (labCache['/request?id=' + id] || {}).request; if (!r) return;
  signDialog({
    title: 'Change QC number', sub: `${r.product_name} - ${r.batch_no} - ${r.stage}`, ok: 'Change QC number',
    body: `<div class="field"><label>Now</label><div class="mono strong" style="padding:6px 0">${esc(r.qc_number)}</div></div>
      <div class="field"><label for="qcNumberNew">New QC number</label><input class="inp" id="qcNumberNew" maxlength="100" autocomplete="off" value="${esc(r.qc_number)}"></div>
      <div class="notice info">${I.info}<div>This changes the QC number of every test of <b>${esc(r.product_name)}</b>, batch <b>${esc(r.batch_no)}</b>, ${esc(r.stage)}: on their worksheets and on the report. The audit trail keeps the old number.</div></div>`,
    submit: async ({ password, wrap }) => {
      const qc_number = $('#qcNumberNew', wrap).value.trim();
      if (!qc_number) throw new Error('Enter the new QC number.');
      if (qc_number === r.qc_number) throw new Error('That is the QC number it already has.');
      await labPost('/qc-number', { request_id: id, password, qc_number, change: true });
      toast('QC number changed', r.qc_number + ' to ' + qc_number, 'ok'); labRefresh();
    }
  });
}
// Production approval is irreversible, independently of shop floor delivery.
async function labApprove(id){
  const path = '/request?id=' + id;
  let d;
  try { d = await api(LAB + path); if (d.error) throw new Error(d.error); }
  catch (e) { toast('Could not load production approval', e.message, 'err'); return; }
  labCache[path] = d;
  const r = d.request;
  if (r.qc_approved_at){ toast('Already approved for production', `${r.request_no}: ${r.qc_approved_by || ''} - ${fmtDateTime(r.qc_approved_at)}`, 'warn'); labRefresh(); return; }
  const fails = (r.results || []).filter(x => x.pass === false).length, open = (r.assignments || []).filter(a => !a.cancelled && a.analysis_status !== 'checked').length;
  const floor = { Granulation: 'Granulation', Compression: 'Compression', Mixing: 'Mixing', 'Finished Product': 'Secondary packing' }[r.stage];
  signDialog({
    title: 'Approve for production', sub: `${r.request_no} - ${r.product_name} batch ${r.batch_no} (${r.stage})`, ok: 'Sign production approval',
    reason: 'Comment (optional)', meaning: `You sign as ${productionRoleTitle()} that this batch is approved for production. This cannot be recalled or sent again. The QC Manager's Released / Not released stays as it is.`,
    body: `<div class="small" style="margin-bottom:12px">${(r.results || []).length} result(s) so far${fails ? `, <b style="color:var(--danger)">${fails} out of specification</b>` : ''}${open ? `; ${open} test(s) not finished yet` : ''}.</div>
      <div class="notice" style="margin-bottom:12px">${I.info} ${floor ? `QSync attempts to mark the batch <b>Quality Passed</b> at ${floor} in the shop floor app, and` : 'QSync'} sends "QC approved" to the supervisors' WhatsApp group. The approval is final even if delivery fails; there is no resend.</div>`,
    submit: async ({ password, reason }) => {
      const res = await labPost('/approve', { request_id: id, password, comments: reason, seen: labSeen('/request?id=' + id) || labSeen('/inbox') });
      labApprovalOutcome(res, r.request_no);
      labRefresh();
    }
  });
}

function labApprovalOutcome(res, requestNo, okTitle){
  const f = res.floor || {};
  const delivered = ['ok', 'already_passed', 'no_floor_stage'].includes(f.status);
  toast(delivered ? (okTitle || (res.received_and_approved ? 'Received and approved' : 'Approved')) : 'Approved, but shop floor app was not updated',
    `${requestNo}: ${f.message || (delivered ? 'approved.' : 'No delivery confirmation received.')}`, delivered ? 'ok' : 'warn', 12000);
  if (!res.notification || res.notification.status !== 'accepted')
    toast('Approved, but group notification was not confirmed', (res.notification || {}).message || 'No delivery confirmation received. The approval remains final.', 'warn', 12000);
}

// 091: a Released Finished Product not yet approved: the QA Manager's approval is also its one-way production approval
function qaApproves(r){ return QA_APPROVES.includes(r.stage) && r.status === 'qc_released' && !r.qc_approved_at; }
function labQaAck(id){
  const r = (labCache['/request?id=' + id] || {}).request; if (!r) return;
  const approves = qaApproves(r);
  signDialog({
    title: approves ? 'QA Manager approval and production approval' : 'QA Manager approval',
    sub: `${r.request_no} - reviewed by the QC Manager ${r.qc_manager}: ${r.qc_decision === 'released' ? 'released' : 'not released'}`,
    ok: approves ? 'Sign and approve for production' : 'Sign as approved', reason: 'Comments (optional)',
    meaning: approves ? 'You sign as "Approved by" (QA Manager) after the QC Manager\'s review, and approve this Finished Product batch for production. This cannot be recalled or sent again.'
      : 'You sign as "Approved by" (QA Manager) after the QC Manager\'s review. It does not change the QC result.',
    body: approves ? `<div class="notice" style="margin-bottom:12px">${I.info} QSync attempts to mark the batch <b>Quality Passed</b> at Secondary packing in the shop floor app, and sends "QA approved for production" to the supervisors' WhatsApp group. The approval is final even if delivery fails; there is no resend.</div>` : '',
    submit: async ({ password, reason }) => {
      const res = await labPost('/qa-ack', { request_id: id, password, comments: reason, seen: labSeen('/request?id=' + id) || labSeen('/inbox') });
      if (res && res.production_approved) labApprovalOutcome(res, r.request_no, 'Approved, and approved for production');
      else toast('Approved', r.request_no, 'ok');
      labRefresh();
    }
  });
}

/* ---- 126: returns between the gates ---- */
// after a return the person goes back where they were (or to the inbox)
let labLastBatch = null;
function labAfterReturn(){ labClear(); if (typeof refreshPending === 'function') refreshPending(); if (history.length > 1) history.back(); else go('/lab/inbox'); }
function labCanReturnToQa(r){
  if (labOpenReturn(r) || r.qa_decision === 'rejected') return false;
  if (['pending_qc_notify', 'sent_to_qc'].includes(r.status)) return true;
  return r.status === 'qc_received' && !r.qc_approved_at && !r.assignments.some(a => !a.cancelled && ['submitted', 'checked'].includes(a.analysis_status));
}
function labReturnBanner(r){
  const x = labOpenReturn(r); if (!x) return '';
  const who = { qc_manager: 'Returned to the QC Supervisor by the QC Manager', qa_manager: 'Returned to the QC Manager by the QA Manager', qc_to_qa: 'Returned to the QA Supervisor by QC (request details)' }[x.kind] || 'Returned';
  return `<div class="notice warn" style="margin-top:14px">${I.undo || I.alert} <span><b>${who}</b>: ${esc(x.by)}, ${fmtDateTime(x.at)}. <i>${esc(x.comment)}</i>${(x.analysis_ids || []).length ? ` - worksheet ${x.analysis_ids.map(i => `<a href="#/lab/worksheet/${i}">#${i}</a>`).join(', ')}` : ''}</span></div>`;
}
function labIpqaOosBadge(r, param){
  const o = (r.ipqa_oos || []).find(x => String(x.parameter).toLowerCase() === String(param).toLowerCase());
  if (!o) return '<span class="muted small">--</span>';
  return o.status === 'open' ? `<a class="badge b-danger" href="#/lab/oos">OOS open</a>` : `<span class="badge b-slate" title="${esc(o.reason || '')}">OOS ${esc(o.status)}</span>`;
}
function labReturnToQa(id){
  const r = (labCache['/request?id=' + id] || {}).request || ((labCache['/inbox'] || {}).requests || []).find(x => x.id === id); if (!r) return;
  signDialog({
    title: 'Return to QA Supervisor', sub: `${r.request_no} - ${r.product_name} batch ${r.batch_no} (${r.stage})`, ok: 'Sign and return', reason: 'What should the QA Supervisor correct?', reasonRequired: true,
    meaning: 'The QA Supervisor corrects the batch details and sends it to QC again' + (r.status === 'qc_received' ? ' (back into the lab with its tests; nothing is redone).' : '.'),
    body: `<div class="kv-grid" style="margin-bottom:12px">${[['Batch number', r.batch_no], ['Batch size', [r.batch_size, r.batch_size_unit].filter(Boolean).join(' ')], ['Mfg date', r.mfg_date], ['Exp date', r.exp_date], ['Tests required', r.test_required]]
      .map(([k, v]) => `<div class="kv-item"><div class="k">${k}</div><div class="v small">${esc(v || '--')}</div></div>`).join('')}</div>`,
    submit: async ({ password, reason }) => {
      await labPost('/return/to-qa', { request_id: id, password, comment: reason, seen: labSeen('/request?id=' + id) || labSeen('/inbox') });
      toast('Returned to the QA Supervisor', r.request_no, 'ok'); labAfterReturn();
    }
  });
}
function labQcsResend(id){
  const r = (labCache['/request?id=' + id] || {}).request; if (!r) return;
  const x = labOpenReturn(r) || {};
  signDialog({
    title: 'Send back to QC Manager', sub: `${r.request_no} - returned: ${x.comment || ''}`, ok: 'Sign and send back', reason: 'What was done (optional)',
    meaning: 'The batch goes back to the QC Manager for review.',
    submit: async ({ password, reason }) => {
      await labPost('/return/resend', { request_id: id, password, comment: reason });
      toast('Sent back to the QC Manager', r.request_no, 'ok'); labRefresh();
    }
  });
}
function labQamReturn(id){
  const r = (labCache['/request?id=' + id] || {}).request; if (!r) return;
  signDialog({
    title: 'Return to QC Manager', sub: `${r.request_no} - reviewed by ${r.qc_manager}: ${r.qc_decision === 'released' ? 'released' : 'not released'}`, ok: 'Sign and return',
    reason: 'What should the QC Manager look at?', reasonRequired: true,
    meaning: 'The QC Manager\'s review is undone and the batch goes back to them. They review it again or return it to the QC Supervisor.',
    submit: async ({ password, reason }) => {
      await labPost('/return/qa-manager', { request_id: id, password, comment: reason, seen: labSeen('/request?id=' + id) });
      toast('Returned to the QC Manager', r.request_no, 'ok'); labAfterReturn();
    }
  });
}

/* ============================================================ My analyses ============================================================ */
let mySel = new Set();
let myQ = '';   // 134: My analyses search (request, batch, QC number, product, worksheet no.)
function viewLabMy(){
  const d = labGet('/my');
  if (!d) return labWait('My analyses', 'QC Laboratory');
  if (d.error) return labFail('My analyses', 'QC Laboratory', d.error);
  const q = myQ.trim().toLowerCase(), hit = t => !q || String(t).toLowerCase().includes(q);
  const waiting = (d.waiting || []).filter(w => hit([w.request_no, w.batch_no, w.product_name, w.qc_number, w.stage, TEST_TYPES[w.test_type] || w.test_type].join(' ')));
  const sheets = (d.worksheets || []).filter(x => q ? hit(['#' + x.id, x.id, x.product_name, x.stage, TEST_TYPES[x.test_type] || x.test_type, x.find, (x.batches || []).join(' ')].join(' ')) : x.recent !== false);
  mySel = new Set([...mySel].filter(x => waiting.some(w => w.assignment_id === x)));
  const chosen = waiting.filter(w => mySel.has(w.assignment_id));
  const mixed = new Set(chosen.map(w => [w.product_name, w.test_type].join('|'))).size > 1;
  return {
    title:'My analyses', crumb:'QC Laboratory',
    html: `${pageHead('My analyses', 'Tests assigned to you, and your worksheets. One worksheet = one HPLC run: pick every batch that goes into the run.',
              `<button class="btn btn-ghost" onclick="labRefresh()">${I.play} Refresh</button>`)}
      ${!hasLabRole('qc_analyst') ? `<div class="notice" style="margin-bottom:16px">${I.info} You do not have the analyst sign-off, so no tests can be assigned to you.</div>` : ''}
      <div class="search" style="margin-bottom:14px;max-width:460px"><span class="ic">${I.search}</span><input class="inp" id="myQ" autocomplete="off" name="okl-my-search" style="padding-left:34px;border-radius:20px" placeholder="Search request, batch, QC number, product or worksheet no." value="${esc(myQ)}"></div>
      <div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Waiting for a worksheet</h3><div class="sub">Same product and test; different stages are allowed. Product groups do not yet allow different products in one worksheet.</div></div>
        <button class="btn btn-primary btn-sm" id="myStart" ${chosen.length && !mixed ? '' : 'disabled'}>${I.plus} Start worksheet (${chosen.length})</button></div>
        ${mixed ? `<div class="card-b" style="padding-top:0"><div class="hint" style="color:var(--danger)">${I.alert}<span>Choose the same product and test; stages may differ.</span></div></div>` : ''}
        ${waiting.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th></th><th>Request</th><th>Product / Batch</th><th>Stage</th><th>Test</th><th>Due</th></tr></thead><tbody>
          ${waiting.map(w => `<tr><td style="width:36px"><input type="checkbox" data-sel="${w.assignment_id}" ${mySel.has(w.assignment_id) ? 'checked' : ''} style="accent-color:var(--brand);width:16px;height:16px"></td>
            <td><a href="#/lab/request/${w.request_id}" class="req-no">${esc(w.request_no)}</a></td><td><div class="strong">${esc(w.product_name)}</div><div class="tiny muted mono">${esc(w.batch_no)}</div></td>
            <td><span class="chip">${esc(w.stage)}</span><div class="tiny">QC: ${esc(w.qc_number || 'Not assigned')}</div></td><td>${esc(TEST_TYPES[w.test_type] || w.test_type)}</td><td class="small">${fmtDate(w.due_date)}</td></tr>`).join('')}
          </tbody></table></div>` : `<div class="card-b">${emptyState('inbox', 'Nothing waiting', 'Tests appear here when the QC Supervisor assigns them to you.')}</div>`}
      </div>
      <div class="card"><div class="card-h"><div><h3>My worksheets</h3><div class="sub">${q ? `${sheets.length} found among all your worksheets` : 'Open ones and those of the last 30 days. Search to find older ones.'}</div></div></div>
        ${sheets.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Worksheet</th><th>Product / Stage</th><th>Test</th><th>Batches</th><th>Status</th><th>Updated</th></tr></thead><tbody>
          ${sheets.map(x => `<tr class="clickable" onclick="go('/lab/worksheet/${x.id}')"><td class="strong">#${x.id}</td><td>${esc(x.product_name)}<div class="tiny muted">${esc(x.stage)}</div></td>
            <td>${esc(TEST_TYPES[x.test_type] || x.test_type)}</td><td class="mono small">${esc((x.batches || []).join(', '))}</td>
            <td>${wsBadge(x.status)}${x.return_reason ? `<div class="tiny" style="color:var(--danger);margin-top:3px">${esc(x.return_reason)}</div>` : ''}</td><td class="small muted">${relTime(x.updated_at)}</td></tr>`).join('')}
          </tbody></table></div>` : `<div class="card-b">${emptyState('doc', q ? 'No worksheet matches' : 'No worksheets yet', '')}</div>`}
      </div>`,
    bind(){
      const mq = $('#myQ'); if (mq) mq.addEventListener('input', debounce(e => { myQ = e.target.value; render(); const x = $('#myQ'); if (x){ x.focus(); x.setSelectionRange(x.value.length, x.value.length); } }, 260));
      $$('[data-sel]').forEach(c => c.onchange = () => { const v = Number(c.dataset.sel); if (c.checked) mySel.add(v); else mySel.delete(v); render(); });
      const b = $('#myStart'); if (b) b.onclick = async () => {
        b.disabled = true;
        try { const res = await labPost('/worksheet/create', { assignment_ids: [...mySel] }); mySel.clear(); labClear(); go('/lab/worksheet/' + res.analysis_id); }
        catch (e) { toast('Could not start the worksheet', e.message, 'err'); b.disabled = false; }
      };
    }
  };
}

/* ============================================================ Worksheet ============================================================ */
let ws = null;   // { id, src, ctx, inputs, run, calc, tab, dirty, timer }
function wsSampleStage(sample){ return (ws.ctx.samples.find(b => b.assignment_id === sample.assignment_id) || {}).stage || ws.ctx.analysis.stage; }
function wsInit(d){
  const a = d.analysis;
  noteTplDp(d.templates);
  ws = { id: a.id, src: d, ctx: d, inputs: JSON.parse(JSON.stringify(a.inputs || {})), calc: a.calc || null, dirty: false, timer: null,
         run: { equipment_ids: wsEqIds(a), equipment_na: !!a.equipment_na, reagents: a.reagents || '', started_at: a.started_at || '' },   // 102: start = date and time; the end is the submit; 130: several instruments or Not applicable
         tab: ws && ws.id === a.id ? ws.tab : (d.templates[0] || {}).id,
         auto: ws && ws.id === a.id && ws.auto ? ws.auto : {} };   // 145 (Phase D): sample weights filled from another API (path -> { v, from })
  ws.savedApis = JSON.parse(JSON.stringify((a.inputs || {}).apis || {}));   // the standards as last saved (a change needs a reason)
  wsEnsure();
}
// 108 (1 Dec 2026): weight variation by content. The assay of an API comes from the batch's assay worksheet whatever its state
// (as the engine takes it): submitted / checked first, else saved (in progress / returned). Nothing is typed. None: why.
const wvLc = x => String(x || '').trim().toLowerCase();
function wvAssayOf(s, t){
  const mine = list => (ws.ctx[list] || []).filter(a => Number(a.assignment_id) === Number(s.assignment_id) && wvLc(a.api) === wvLc(t.api));
  let rows = mine('assays'); if (!rows.length) rows = mine('assays_saved');
  const row = rows.length > 1 ? rows.find(a => wvLc(a.sample_label) === wvLc(s.label)) : rows[0];
  if (row) return { row };
  const sheet = (ws.ctx.assay_sheets || []).find(a => Number(a.assignment_id) === Number(s.assignment_id));
  return { why: !Array.isArray(ws.ctx.assay_sheets) ? `No assay result for ${t.api} on this batch yet.`
    : !sheet ? 'There is no assay test on this batch\'s request.'
    : !sheet.analysis_id ? 'The assay worksheet of this batch has not been started yet.'
    : `Assay worksheet #${sheet.analysis_id} has no saved result for ${t.api} yet: enter and save its readings first.` };
}
// where the assay came from: the worksheet (a link) and its state
function wvFromText(a){
  if (!a || !a.analysis_id) return '';
  const st = (WS_STATUS[a.status] || [a.status || ''])[0];
  return `From <a href="#/lab/worksheet/${esc(a.analysis_id)}">assay worksheet #${esc(a.analysis_id)}</a> (${esc(st)}${['in_progress', 'returned'].includes(a.status) ? ': saved, not submitted yet' : ''})`;
}
function wsEnsure(){
  const inp = ws.inputs, test = ws.ctx.analysis.test_type;
  if (!inp.apis || Array.isArray(inp.apis)) inp.apis = {};
  if (!inp.values || Array.isArray(inp.values)) inp.values = {};
  if (!Array.isArray(inp.samples)) inp.samples = [];
  const hplc = ['assay', 'dissolution', 'content_uniformity'].includes(test);
  for (const t of ws.ctx.templates){
    const P = t.parameters || {}, a = inp.apis[t.id] = inp.apis[t.id] || {};
    if (hplc && ['hplc', 'uv_std'].includes(techOf(P)) && !Array.isArray(a.std_areas)) a.std_areas = Array(((P.std_injections || {}).max) || 6).fill('');   // UV fixed A1%: no standard
    // 071: titration (the blank, back-titration only) and IR (the standard's peak height)
    if (test === 'assay' && techOf(P) === 'titration_back' && !Array.isArray(a.blank)) a.blank = ['', ''];
    if (test === 'assay' && techOf(P) === 'ir_std' && !Array.isArray(a.std_heights)) a.std_heights = [''];
  }
  const densTpl = ws.ctx.templates.find(t => test === 'assay' && usesDensity(t.parameters));
  const wvc = ws.ctx.templates.find(t => test === 'weight_variation' && isWvContent(t.parameters));
  for (const s of inp.samples){
    const v = inp.values[s.key] = inp.values[s.key] || {};
    if (densTpl && (!v.density || Array.isArray(v.density))) v.density = { empty: '', full: '', volume: String((((densTpl.parameters || {}).density) || {}).flask_ml || '') };
    if (densTpl && ws.ctx.templates.some(t => isTitration(t.parameters)) && v.sol_weight === undefined) v.sol_weight = '';
    if (wvc){ const n = Number((wvc.parameters || {}).units) || 10;
      if (!v.sachets || Array.isArray(v.sachets)) v.sachets = { gross: [], empty: [] };
      ['gross', 'empty'].forEach(k => { if (!Array.isArray(v.sachets[k])) v.sachets[k] = []; while (v.sachets[k].length < n) v.sachets[k].push(''); }); }
    if (test === 'identification' && (!v.obs || Array.isArray(v.obs))) v.obs = {};
    if (test === 'assay' && densTpl){
      if (!v.titr || Array.isArray(v.titr)) v.titr = {};
      if (!v.ir || Array.isArray(v.ir)) v.ir = {};
      for (const t of ws.ctx.templates){ const P = t.parameters || {};
        if (isTitration(P)){ const l = v.titr[t.id] = Array.isArray(v.titr[t.id]) ? v.titr[t.id] : []; while (l.length < (Number(P.titrations) || 2)) l.push(['', '']); }
        if (techOf(P) === 'ir_std'){ const x = v.ir[t.id] = v.ir[t.id] && !Array.isArray(v.ir[t.id]) ? v.ir[t.id] : { weight: '', heights: [''] }; if (!Array.isArray(x.heights)) x.heights = ['']; } }
    }
    if (test === 'assay'){
      const theo = ((((ws.ctx.templates[0] || {}).parameters || {}).avg_weight) || {}).theoretical_mg;
      if (v.avg_weight === undefined) v.avg_weight = wsSampleStage(s) === 'Granulation' && theo ? String(theo) : '';
      if (!v.preps || Array.isArray(v.preps)) v.preps = {};
    }
    if (test === 'dissolution' || test === 'content_uniformity'){ if (!v.units || Array.isArray(v.units)) v.units = {}; }
    if (test === 'identification'){ if (!v.rt || Array.isArray(v.rt)) v.rt = {}; if (!v.verdict || Array.isArray(v.verdict)) v.verdict = {}; if (!v.reason || Array.isArray(v.reason)) v.reason = {}; }
    if (test === 'microbiology'){ if (!v.micro || Array.isArray(v.micro)) v.micro = {}; }
    if (test === 'weight_variation'){ if (!v.weights || Array.isArray(v.weights)) v.weights = {}; }
    if (test === 'ph'){ if (!v.ph || Array.isArray(v.ph)) v.ph = {}; }
    for (const t of ws.ctx.templates){
      const P = t.parameters || {};
      if (test === 'weight_variation' && !isWvContent(P)){   // 058: the number of units from the method (10 if it does not say)
        const w = v.weights[t.id] = Array.isArray(v.weights[t.id]) ? v.weights[t.id] : [];
        while (w.length < (Number((P.limits || {}).units) || 10)) w.push('');
      }
      if (test === 'ph'){ const r = v.ph[t.id] = Array.isArray(v.ph[t.id]) ? v.ph[t.id] : []; while (r.length < (Number(P.readings) || 1)) r.push(''); }
      if (test === 'assay' && !usesDensity(P)){
        const list = v.preps[t.id] = Array.isArray(v.preps[t.id]) ? v.preps[t.id] : [];
        while (list.length < (P.preparations || 1)) list.push({ weight:'', areas: [''] });   // 1 injection; each preparation can get a 2nd
        list.forEach(p => { if (!Array.isArray(p.areas)) p.areas = []; while (p.areas.length < wsSplMin(P)) p.areas.push(''); });   // 065: the method's least
      } else if (test === 'dissolution' || test === 'content_uniformity'){
        const n = test === 'dissolution' ? (P.units || 6) : 10;
        const u = v.units[t.id] = (Array.isArray(v.units[t.id]) ? v.units[t.id] : []).map(x => (Array.isArray(x) ? x : [x]));
        const inj = Math.max((u[0] && u[0].length) || 1, wsSplMin(P));   // every caplet of a sample has the same number of injections; 065: at least the method's least
        u.forEach(x => { while (x.length < inj) x.push(''); });
        while (u.length < n) u.push(Array(inj).fill(''));
        if (test === 'content_uniformity' && u.length > 10) u.length = 10;   // drafts from before 23 Oct 2026 could hold 30 (stage 2 is gone)
      }
    }
  }
}
function wsSet(path, value){
  const keys = path.split('.'); let o = ws.inputs;
  for (let i = 0; i < keys.length - 1; i++){ if (o[keys[i]] == null) o[keys[i]] = /^\d+$/.test(keys[i + 1]) ? [] : {}; o = o[keys[i]]; }
  o[keys[keys.length - 1]] = value;
}
function wsGet(path){ return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), ws.inputs); }
function wsEditable(){ const a = ws.ctx.analysis; return a.is_mine && ['in_progress', 'returned'].includes(a.status); }
const wsMiss = v => (ws.showMissing && wsEditable() && (v == null || String(v).trim() === '') ? ' err' : '');
function inpNum(path, attrs){
  const v = wsGet(path); const ro = wsEditable() ? '' : 'disabled';
  return `<input class="inp tnum${wsMiss(v)}" data-k="${esc(path)}" value="${esc(v == null ? '' : v)}" inputmode="decimal" autocomplete="off" ${ro} ${attrs || ''}>`;
}
// sample injections: 1, or up to the template's number (2); the same count for every prep / caplet of a sample
const wsSplMax = P => (typeof P.injections === 'object' && P.injections ? Number(P.injections.max) : P.injections) || 2;
// pi: one assay preparation (each preparation has its own injections); none: every caplet of the sample
function wsSplInjButtons(si, tid, n, P, pi){
  if (!wsEditable()) return '';
  const at = pi === undefined ? '' : ',' + pi, w = techWords(P);
  return `${n < wsSplMax(P) ? `<button class="btn btn-ghost btn-sm" onclick="wsSplInj(${si},${tid},1${at})">${I.plus} ${w.Reading}</button>` : ''}
    ${n > wsSplMin(P) ? `<button class="btn btn-ghost btn-sm" onclick="wsSplInj(${si},${tid},-1${at})">${I.x} Last ${w.reading}</button>` : ''}`;
}
// "1 to 2 injections per caplet ..." / "2 readings (A and B) per caplet; their mean is used."
function readingsHint(P, per){
  const w = techWords(P), lo = wsSplMin(P), hi = wsSplMax(P);
  const letters = Array.from({ length: hi }, (x, i) => String.fromCharCode(65 + i)).join(' and ');
  if (lo === hi) return `${hi} ${hi > 1 ? w.readings : w.reading} per ${per}` + (hi > 1 ? (techOf(P) === 'hplc' ? '' : ` (${letters})`) + '; their mean is used.' : '.');
  return `${lo} to ${hi} ${w.readings} per ${per}; with more than one, their mean is used.`;
}
// ---- technique of a method (065, same rule as the server's labTechnique): HPLC (peak areas, injections), UV with a measured
// standard, or UV with a fixed A1% (absorbance, readings; no standard). A method without it is HPLC, or UV A1% when a1pct is set.
const TECHNIQUES = [['hplc', 'HPLC (peak areas)'], ['uv_std', 'UV with a standard (absorbance)'], ['uv_a1', 'UV with a fixed A1% (absorbance, no standard)']];
// 071 (suspensions, e.g. Mintacid): assay only; the sample is weighed (g) and turned into mL with the density
const SUSP_TECHNIQUES = [['titration_back', 'Titration with a blank (back-titration)'], ['titration_direct', 'Titration, direct'], ['ir_std', 'IR with a standard (peak height)']];
const ALL_TECH = ['hplc', 'uv_std', 'uv_a1', 'titration_back', 'titration_direct', 'ir_std', 'observation'];
function techOf(P){ P = P || {}; return ALL_TECH.includes(P.technique) ? P.technique : (P.a1pct != null && P.a1pct !== '' ? 'uv_a1' : 'hplc'); }
const isTitration = P => ['titration_back', 'titration_direct'].includes(techOf(P));
const usesDensity = P => ['titration_back', 'titration_direct', 'ir_std'].includes(techOf(P));   // same rule as the server's labUsesDensity
const isWvContent = P => (P || {}).mode === 'content';
const isObservation = P => techOf(P) === 'observation';
function techWords(P){
  const t = techOf(P);
  if (t === 'ir_std') return { value: 'peak height', values: 'peak heights', Value: 'Peak height', reading: 'reading', readings: 'readings', Reading: 'Reading', Readings: 'Readings',
    std: 'Standard peak height', spl: 'Sample peak height', src: 'the IR printout', name: 'IR, peak height' };
  if (t === 'titration_back' || t === 'titration_direct') return { value: 'titre', values: 'titres', Value: 'Titre', reading: 'titration', readings: 'titrations', Reading: 'Titration', Readings: 'Titrations',
    std: '', spl: 'Titrations', src: 'the burette', name: t === 'titration_back' ? 'titration with a blank' : 'titration, direct' };
  return techOf(P) === 'hplc'
    ? { value: 'area', values: 'areas', Value: 'Area', reading: 'injection', readings: 'injections', Reading: 'Injection', Readings: 'Injections',
        std: 'Standard injection areas', spl: 'Sample peak areas', src: 'Empower', name: 'HPLC' }
    : { value: 'absorbance', values: 'absorbances', Value: 'Absorbance', reading: 'reading', readings: 'readings', Reading: 'Reading', Readings: 'Readings',
        std: 'Standard absorbance readings', spl: 'Sample absorbances', src: 'the UV printout', name: techOf(P) === 'uv_a1' ? 'UV, fixed A1%' : 'UV' };
}
// one box's placeholder: HPLC "injection 1", UV "reading A" / "reading B" (as on the Cypron sheet); a single box: "area" / "absorbance"
function readingLabel(P, i, n){ return n > 1 ? (techOf(P) === 'hplc' ? 'injection ' + (i + 1) : 'reading ' + String.fromCharCode(65 + i)) : techWords(P).value; }
// readings per preparation / unit from the method: a number n = 1 to n, or {min, max}; min = max means fixed (every box shown)
const wsSplMin = P => (P && P.injections && typeof P.injections === 'object' ? Number(P.injections.min) || 1 : 1);
// the dosage unit of a product's templates: 'tablet' (Procold) or 'caplet' (Mixagrip, Corhinza)
const unitWord = P => (P && P.dosage_form) || 'caplet';
const UnitWord = P => unitWord(P).charAt(0).toUpperCase() + unitWord(P).slice(1);
function stepsText(steps, firstUnit){
  return (steps || []).map((s, i) => (i === 0 ? (['caplet', 'tablet'].includes(firstUnit) ? `${s[0] || 1} ${firstUnit} in ${s[1]} mL` : `weighed (${firstUnit}) to ${s[1]} mL`)
    : (s[0] === 1 && s[1] === 1 ? null : `${s[0]} mL to ${s[1]} mL`))).filter(Boolean).join(', then ');
}
// the standards of other worksheets this one may reuse (058): same working standard, offered by the server (same API, last 7 days)
function wsStdSources(t){
  return Object.values(ws.ctx.std_sources || {}).filter(x => String(x.api || '').trim().toLowerCase() === String(t.api || '').trim().toLowerCase());
}
function wsUseStd(tid, key){
  const a = ws.inputs.apis[tid], src = (ws.ctx.std_sources || {})[key];
  if (src){
    a.std_from = { analysis_id: src.analysis_id, template_id: src.template_id };
    a.ws_id = src.ws_id; a.std_weight = src.std_weight; a.std_areas = (src.std_areas || []).slice();   // shown as they are; the server uses the source's stored values
    ['sst_tailing', 'sst_resolution', 'sst_justification'].forEach(k => { if (src[k] != null) a[k] = src[k]; else delete a[k]; });
  } else {
    delete a.std_from; a.std_weight = ''; a.std_areas = Array((((ws.ctx.templates.find(x => x.id === Number(tid)) || {}).parameters || {}).std_injections || {}).max || 6).fill('');
  }
  ws.dirty = true; render(); wsCalcSoon(0);
}
function wsStandardCard(t, extraSub){
  const P = t.parameters || {}, tid = t.id, a = ws.inputs.apis[tid];
  // UV with a fixed specific absorbance (e.g. Cypron, A1% 355): nothing to measure for the standard (058)
  if (techOf(P) === 'uv_a1') return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(t.api)} - UV, fixed A1% ${esc(P.a1pct)}</h3>
      <div class="sub">Template v${esc(t.version)} ${esc(t.method_ref || '')} - label claim ${esc(P.label_claim_mg)} mg${extraSub ? ' - ' + esc(extraSub) : ''}</div></div></div>
    <div class="card-b"><div class="notice">${I.info} This method uses the specific absorbance A(1%, 1 cm) = <b>${esc(P.a1pct)}</b> instead of a measured standard: no standard to weigh or read. Enter the sample absorbances below.</div></div></div>`;
  const ro = wsEditable() ? '' : 'disabled';
  const offers = wsStdSources(t), from = a.std_from;
  if (from){
    const src = (ws.ctx.std_sources || {})[from.analysis_id + ':' + from.template_id];
    return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(t.api)} - standard (reused)</h3>
        <div class="sub">Template v${esc(t.version)} ${esc(t.method_ref || '')} - label claim ${esc(P.label_claim_mg)} mg${extraSub ? ' - ' + esc(extraSub) : ''}</div></div>
        ${wsEditable() ? `<button class="btn btn-ghost btn-sm" onclick="wsUseStd(${tid}, '')">Enter my own standard</button>` : ''}</div>
      <div class="card-b">
        <div class="notice" style="margin-bottom:12px">${I.info} The standard of <b>${esc(src ? src.label : 'worksheet #' + from.analysis_id)}</b>${src ? ` (${esc(src.analyst || '')}, ${esc(src.status || '')})` : ''}: the same solution, weight, dilution and injections. If that worksheet is corrected, this one recalculates.</div>
        ${src ? `<div class="grid g3"><div class="kv-item"><div class="k">Working standard</div><div class="v">${esc(src.ws_no)}</div></div>
          <div class="kv-item"><div class="k">Standard weight</div><div class="v">${esc(src.std_weight)} mg</div></div>
          <div class="field"><label>System suitability ${qInfo('Checks the instrument is precise before the samples count: the %RSD of the standard\'s repeat readings.\nIt must be at or below the method\'s limit (usually 2.0%).\nIf it fails, repeat the run, or a supervisor writes a justification.', 'What system suitability is')}</label><div id="sst-${tid}" class="small" style="padding-top:8px">--</div></div></div>
          <div class="small muted">${esc(techWords(P).std)}: ${(src.std_areas || []).map(x => esc(x)).join(', ')}</div>` : `<div class="notice" style="color:var(--danger)">${I.alert} That worksheet's standard cannot be used any more. Enter your own standard.</div>`}
      </div></div>`;
  }
  const stds = ws.ctx.standards.filter(w => !t.api || String(w.substance).toLowerCase() === String(t.api).toLowerCase());
  const stdList = stds.length ? stds : ws.ctx.standards;
  const inj = P.std_injections || {};
  const lim = P.limits || {};
  const limTxt = ws.ctx.analysis.test_type === 'content_uniformity' ? `AV NMT ${P.l1 || 15}%` : lim.max != null ? `limit ${lim.min}% to ${lim.max}%` : `NLT ${lim.min}%`;
  const W = techWords(P);
  return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(t.api)} - standard${techOf(P) === 'uv_std' ? ' (UV)' : ''}</h3>
      <div class="sub">Template v${esc(t.version)} ${esc(t.method_ref || '')} - label claim ${esc(P.label_claim_mg)} mg - ${esc(limTxt)}${extraSub ? ' - ' + esc(extraSub) : ''}</div></div></div>
    <div class="card-b">
      ${wsEditable() && offers.length ? `<div class="field"><label>Reuse a standard already run (same working standard)</label>
        <select class="inp" onchange="wsUseStd(${tid}, this.value)"><option value="">No: I enter this worksheet's own standard</option>
          ${offers.map(o => `<option value="${esc(o.analysis_id + ':' + o.template_id)}">${esc(o.label)}${o.started_on ? ' - ' + esc(fmtDate(o.started_on)) : ''}</option>`).join('')}</select>
        <div class="hint">${I.info}<span>Pick it when this test was run with the same standard solution as that worksheet: its weight, dilution and injection areas are used, nothing is typed again.</span></div></div>` : ''}
      <div class="grid g3">
        ${ws.try ? `<div class="field"><label>Standard purity (%)</label>${inpNum(`apis.${tid}.try_purity`, 'placeholder="e.g. 99.62"')}</div>` : `<div class="field"><label>Working standard</label><select class="inp${wsMiss(a.ws_id)}" data-ws="${tid}" ${ro}><option value="">Choose...</option>
          ${stdList.map(w => `<option value="${w.id}" ${String(a.ws_id) === String(w.id) ? 'selected' : ''} ${w.usable ? '' : 'disabled'}>${esc(w.ws_no)} - ${esc(w.substance)} - ${esc(w.potency_pct)}%${w.usable ? ' (exp ' + fmtDate(w.expiry_date) + ')' : ' (cannot be used: ' + (w.expiry_date ? 'expired' : 'no expiry date') + ')'}</option>`).join('')}</select></div>`}
        <div class="field"><label>Standard weight (mg)</label>${inpNum(`apis.${tid}.std_weight`, 'placeholder="' + esc((P.std || {}).nominal_mg || '') + '"')}
          <div class="hint">${I.info}<span>${esc(stepsText((P.std || {}).steps, 'mg'))}</span></div></div>
        <div class="field"><label>System suitability ${qInfo('Checks the instrument is precise before the samples count: the %RSD of the standard\'s repeat readings.\nIt must be at or below the method\'s limit (usually 2.0%).\nIf it fails, repeat the run, or a supervisor writes a justification.', 'What system suitability is')}</label><div id="sst-${tid}" class="small" style="padding-top:8px">--</div></div>
      </div>
      <div class="field"><label>${esc(W.std)} (${inj.min === inj.max ? inj.min : `${inj.min || 1} to ${inj.max || ''}`} ${W.readings})</label>
        <div class="lab-areas" data-group="apis.${tid}.std_areas">${a.std_areas.map((v, i) => inpNum(`apis.${tid}.std_areas.${i}`, `placeholder="${i + 1}"`)).join('')}</div>
        ${wsEditable() ? `<div class="row" style="margin-top:6px">${a.std_areas.length < (inj.max || 6) ? `<button class="btn btn-ghost btn-sm" onclick="wsInj(${tid},1)">${I.plus} ${W.Reading}</button>` : ''}
          ${a.std_areas.length > (inj.min || 1) ? `<button class="btn btn-ghost btn-sm" onclick="wsInj(${tid},-1)">${I.x} Last ${W.reading}</button>` : ''}
          <span class="hint">${I.info}<span>Tip: paste a column of ${W.values} from ${W.src} into the first box. System suitability shows as soon as they are in.</span></span></div>` : ''}</div>
      ${sstExtraFields(P, tid)}
      ${(a.ws_changes || []).length ? `<div class="notice" style="margin-bottom:12px">${I.info} <span>${a.ws_changes.map(c => `Standard changed from <b>${esc(c.from_no || '?')}</b> to <b>${esc(c.to_no || 'none')}</b>${c.at ? ' on ' + fmtDateTime(c.at) : ''}: ${esc(c.reason)}`).join('<br>')}</span></div>` : ''}
      <div class="field hide" id="just-${tid}"><label>System suitability failed: supervisor's justification (or repeat the run)</label>
        <textarea class="inp" data-k="apis.${tid}.sst_justification" rows="2" ${ro}>${esc(a.sst_justification || '')}</textarea></div>
    </div></div>`;
}
// tailing factor / resolution: typed in from the chromatography report, only when the method template sets the limit
function sstExtraFields(P, tid){
  const q = P.sst || {}, f = [];
  if (q.tailing_max != null && q.tailing_max !== '') f.push(`<div class="field"><label>Tailing factor (NMT ${esc(Number(q.tailing_max).toFixed(1))})</label>${inpNum(`apis.${tid}.sst_tailing`, 'placeholder="e.g. 1.2"')}</div>`);
  if (q.resolution_min != null && q.resolution_min !== '') f.push(`<div class="field"><label>Resolution (NLT ${esc(Number(q.resolution_min).toFixed(1))})</label>${inpNum(`apis.${tid}.sst_resolution`, 'placeholder="e.g. 3.5"')}</div>`);
  return f.length ? `<div class="grid g3">${f.join('')}</div>` : '';
}
// the optional SST checks in words: "Tailing 1.2 (NMT 2.0) Pass"
function sstExtraText(s, html){
  return ['tailing', 'resolution'].filter(k => s && s[k]).map(k => { const x = s[k], name = k === 'tailing' ? 'Tailing factor' : 'Resolution';
    return html ? `<span><span class="muted">${name}</span> <b class="tnum">${esc(x.value)}</b> <span class="muted">(${esc(x.limit_text)})</span> ${x.pass ? '<span class="badge b-ok">Pass</span>' : '<span class="badge b-danger">Fail</span>'}</span>`
      : `${name} ${x.value} (${x.limit_text}) ${x.pass ? 'pass' : 'FAIL'}`; }).join(html ? '' : '; ');
}
// ---- 071: suspensions (Mintacid) ----------------------------------------------------------------------------------------------------
const fmtN = (v, dp) => (v === null || v === undefined || v === '' || isNaN(Number(v)) ? '--' : Number(v).toFixed(dp));
const limitPct = P => { const L = P.limits || {}; return L.min != null && L.max != null ? `limit ${L.min}% to ${L.max}%` : ''; };
const claimText = P => `label claim ${P.label_claim_mg ?? '--'} mg in ${P.label_ml ?? '--'} mL`;
// the density, once per sample, above the API tabs of an assay worksheet whose methods weigh the suspension (shared by the APIs)
function wsDensityCard(){
  const tpl = ws.ctx.templates.find(t => usesDensity(t.parameters)); if (!tpl) return '';
  const D = (tpl.parameters || {}).density || {};
  return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Density (weight per mL)</h3>
      <div class="sub">Shared by the APIs of each sample: the titrations and the IR sample weights are turned into mL with it${D.min != null && D.max != null ? ` - limit ${esc(D.min)} to ${esc(D.max)} g/mL` : ''}</div></div></div>
    <div class="card-b">${ws.inputs.samples.map((s, si) => `<div class="grid g4" style="align-items:end${si ? ';margin-top:10px' : ''}">
        <div class="field"><label>${ws.inputs.samples.length > 1 ? `Sample ${esc(s.label)}: e` : 'E'}mpty flask (g)</label>${inpNum(`values.${s.key}.density.empty`, 'placeholder="A"')}</div>
        <div class="field"><label>Flask + sample (g)</label>${inpNum(`values.${s.key}.density.full`, 'placeholder="B"')}</div>
        <div class="field"><label>Flask volume (mL)</label>${inpNum(`values.${s.key}.density.volume`, 'placeholder="mL"')}</div>
        <div class="field"><label>Weight per mL</label><div id="dens-${si}" class="small" style="padding-top:8px">--</div></div></div>`).join('')}
      <div class="hint" style="margin-top:6px">${I.info}<span>Weight per mL = (B - A) / flask volume.</span></div></div></div>`;
}
// weight variation by content: one weighing per sample (gross and empty of each unit), shared by the APIs; each API tab shows its own AV
function wsSachetsCard(){
  const tpl = ws.ctx.templates.find(t => isWvContent(t.parameters)); if (!tpl) return '';
  const P = tpl.parameters || {}, unit = P.dosage_form || 'sachet', NL = P.net_limits || {};
  return ws.inputs.samples.map((s, si) => { const w = ws.inputs.values[s.key].sachets;
    const row = (k, ph) => `<div class="lab-units" data-group="values.${s.key}.sachets.${k}">${w[k].map((x, i) => `<div class="lab-unit"><div class="tiny muted">${esc(unit.charAt(0).toUpperCase() + unit.slice(1))} ${i + 1}</div>
      ${inpNum(`values.${s.key}.sachets.${k}.${i}`, `placeholder="${ph}"`)}${k === 'empty' ? `<div class="tiny tnum strong" id="net-${si}-${i}">--</div>` : ''}</div>`).join('')}</div>`;
    return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Weighing - sample ${esc(s.label)}</h3>
        <div class="sub">${esc(w.gross.length)} ${esc(unit)}s: gross weight, then the empty ${esc(unit)}; net = gross - empty. Shared by the APIs.</div></div>
        <div id="netm-${si}" class="strong" style="text-align:right">--</div></div>
      <div class="card-b"><div class="field"><label>Gross weight of each ${esc(unit)} (g)</label>${row('gross', 'gross')}</div>
        <div class="field"><label>Empty ${esc(unit)} (g) - the net weight shows under it</label>${row('empty', 'empty')}</div>
        <div class="hint">${I.info}<span>Tip: paste a column of weights into the first box of a row.${NL.min != null && NL.max != null ? ` The mean net weight is shown against ${esc(NL.min)} to ${esc(NL.max)} g (IPQA's limit) for information.` : ''}</span></div></div></div>`; }).join('');
}
function wsTitrationPanel(t){
  const P = t.parameters || {}, tid = t.id, back = techOf(P) === 'titration_back';
  const head = `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(t.api)} - ${back ? 'titration with a blank' : 'direct titration'}</h3>
      <div class="sub">Template v${esc(t.version)} ${esc(t.method_ref || '')} - ${esc(claimText(P))} - ${esc(limitPct(P))}</div></div></div>
    <div class="card-b"><div class="grid g3">
      <div class="field"><label>Factor of the titrant${P.titrant ? ' (' + esc(P.titrant) + ')' : ''}</label>${inpNum(`apis.${tid}.factor`, 'placeholder="e.g. 1.039"')}</div>
      ${back ? `<div class="field"><label>Blank: initial reading (mL)</label>${inpNum(`apis.${tid}.blank.0`, 'placeholder="0.00"')}</div>
        <div class="field"><label>Blank: final reading (mL)</label>${inpNum(`apis.${tid}.blank.1`)}<div class="tiny muted" id="blank-${tid}" style="margin-top:4px"></div></div>` : ''}</div>
      <div class="hint">${I.info}<span>${esc(P.make_up_ml)} mL of sample solution, ${esc(P.aliquot_ml)} mL per titration; ${esc(P.eq_mg)} mg of ${esc(t.api)} per mL of titrant.
        % = ${back ? '(blank titre - sample titre)' : 'titre'} x factor x ${esc(P.eq_mg)} x 100 / mg in ${esc(P.aliquot_ml)} mL.</span></div></div></div>`;
  return head + ws.inputs.samples.map((s, si) => { const runs = ws.inputs.values[s.key].titr[tid] || [];
    return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(t.api)} - sample ${esc(s.label)}</h3>
        <div class="sub">mg of ${esc(t.api)} in ${esc(P.aliquot_ml)} mL: <b id="mga-${tid}-${si}">--</b></div></div><div id="mean-${tid}-${si}" class="strong">--</div></div>
      <div class="card-b">
        <div class="field" style="max-width:320px"><label>Weight of sample taken (g)</label>${inpNum(`values.${s.key}.sol_weight`, 'placeholder="g"')}
          <div class="hint">${I.info}<span>About <b id="tw-${tid}-${si}">density x ${esc(P.sample_ml)}</b> g (${esc(P.sample_ml)} mL), made up to ${esc(P.make_up_ml)} mL. The same solution for every titrated API.</span></div></div>
        <div class="tbl-wrap"><table class="tbl" style="min-width:0" data-nosort><thead><tr><th>Titration</th><th>Initial reading (mL)</th><th>Final reading (mL)</th><th style="text-align:right">Titre (mL)</th><th style="text-align:right">%</th></tr></thead><tbody>
        ${runs.map((r, i) => `<tr><td class="strong">${i + 1}</td><td style="width:150px">${inpNum(`values.${s.key}.titr.${tid}.${i}.0`)}</td><td style="width:150px">${inpNum(`values.${s.key}.titr.${tid}.${i}.1`)}</td>
          <td class="tnum" style="text-align:right" id="tt-${tid}-${si}-${i}">--</td><td class="tnum strong" style="text-align:right" id="tp-${tid}-${si}-${i}">--</td></tr>`).join('')}</tbody></table></div>
      </div></div>`; }).join('');
}
function wsIrPanel(t){
  const P = t.parameters || {}, tid = t.id, a = ws.inputs.apis[tid], ro = wsEditable() ? '' : 'disabled';
  const stds = ws.ctx.standards.filter(w => !t.api || String(w.substance).toLowerCase() === String(t.api).toLowerCase());
  const stdList = stds.length ? stds : ws.ctx.standards;
  return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(t.api)} - standard (IR)</h3>
      <div class="sub">Template v${esc(t.version)} ${esc(t.method_ref || '')} - ${esc(claimText(P))} - ${esc(limitPct(P))}</div></div></div>
    <div class="card-b"><div class="grid g4">
      ${ws.try ? `<div class="field"><label>Standard purity (%)</label>${inpNum(`apis.${tid}.try_purity`, 'placeholder="e.g. 94.5"')}</div>`
        : `<div class="field"><label>Working standard</label><select class="inp${wsMiss(a.ws_id)}" data-ws="${tid}" ${ro}><option value="">Choose...</option>
        ${stdList.map(w => `<option value="${w.id}" ${String(a.ws_id) === String(w.id) ? 'selected' : ''} ${w.usable ? '' : 'disabled'}>${esc(w.ws_no)} - ${esc(w.substance)} - ${esc(w.potency_pct)}%${w.usable ? ' (exp ' + fmtDate(w.expiry_date) + ')' : ' (cannot be used: ' + (w.expiry_date ? 'expired' : 'no expiry date') + ')'}</option>`).join('')}</select></div>`}
      <div class="field"><label>Standard weight (mg)</label>${inpNum(`apis.${tid}.std_weight`, 'placeholder="' + esc((P.std || {}).nominal_mg || '') + '"')}
        <div class="hint">${I.info}<span>${esc(stepsText((P.std || {}).steps, 'mg'))}</span></div></div>
      <div class="field"><label>Standard peak height</label><div class="lab-areas" data-group="apis.${tid}.std_heights">${a.std_heights.map((v, i) => inpNum(`apis.${tid}.std_heights.${i}`, `placeholder="${a.std_heights.length > 1 ? 'reading ' + (i + 1) : 'height'}"`)).join('')}</div></div>
      <div class="field"><label>Standard concentration</label><div id="cs-${tid}" class="small" style="padding-top:8px">--</div></div></div>
      ${(a.ws_changes || []).length ? `<div class="notice">${I.info} <span>${a.ws_changes.map(c => `Standard changed from <b>${esc(c.from_no || '?')}</b> to <b>${esc(c.to_no || 'none')}</b>${c.at ? ' on ' + fmtDateTime(c.at) : ''}: ${esc(c.reason)}`).join('<br>')}</span></div>` : ''}
    </div></div>` + ws.inputs.samples.map((s, si) => { const x = ws.inputs.values[s.key].ir[tid];
    return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(t.api)} - sample ${esc(s.label)}</h3>
        <div class="sub">Sample concentration: <b id="cu-${tid}-${si}">--</b></div></div><div id="mean-${tid}-${si}" class="strong">--</div></div>
      <div class="card-b"><div class="grid g3">
        <div class="field"><label>Weight of sample taken (g)</label>${inpNum(`values.${s.key}.ir.${tid}.weight`, 'placeholder="g"')}
          <div class="hint">${I.info}<span>About <b id="tw-${tid}-${si}">density x ${esc(P.sample_ml)}</b> g (${esc(P.sample_ml)} mL); ${esc(stepsText((P.sample || {}).steps, 'g'))}.</span></div></div>
        <div class="field"><label>Sample peak height</label><div class="lab-areas" data-group="values.${s.key}.ir.${tid}.heights">${x.heights.map((v, i) => inpNum(`values.${s.key}.ir.${tid}.heights.${i}`, 'placeholder="height"')).join('')}</div></div>
      </div><div class="hint">${I.info}<span>% = (sample height / standard height) x (standard conc. / sample conc.) x purity.</span></div></div></div>`; }).join('');
}
// 102 (27 Nov 2026, QC): identification is Complies / Does not comply per sample, with the reason when it does not comply. Worksheets
// from before show what they recorded (retention times, observation) under the conclusion.
function wsIdentPanel(t){
  const P = t.parameters || {}, tid = t.id, ro = wsEditable() ? '' : 'disabled', obs = isObservation(P), x = ws.inputs.apis[tid] || {};
  return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(t.api)} - identification${obs ? '' : ' (HPLC)'}</h3>
      <div class="sub">Choose Complies or Does not comply for each sample</div></div></div>
    <div class="card-b">${obs && P.procedure ? `<div class="small" style="margin-bottom:10px;white-space:pre-wrap">${esc(P.procedure)}</div>` : ''}
      <div class="notice" style="margin-bottom:12px">${I.info} <span><b>Acceptance criteria:</b> ${esc(obs ? (P.criteria || 'as described in the method') : RT_ID_SPEC)}</span></div>
      ${ws.inputs.samples.map((s, si) => { const v = ws.inputs.values[s.key] || {}, vd = (v.verdict || {})[tid] || '', why = (v.reason || {})[tid] || '';
        const old = [x.std_rt ? 'standard RT ' + x.std_rt + ' min' : '', (v.rt || {})[tid] ? 'sample RT ' + v.rt[tid] + ' min' : '', (v.obs || {})[tid] ? 'observation: ' + v.obs[tid] : ''].filter(Boolean).join('; ');
        return `<div class="grid g2" style="align-items:start"><div class="field"><label>Sample ${esc(s.label)}: conclusion</label>
            <select class="inp${wsMiss(vd)}" data-k="values.${s.key}.verdict.${tid}" data-ident="${tid}-${si}" ${ro}>${[['', 'Choose...'], ['complies', 'Complies'], ['does_not_comply', 'Does not comply']]
              .map(([k, l]) => `<option value="${k}" ${vd === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
            <div class="small" id="mean-${tid}-${si}" style="margin-top:6px">--</div>${old ? `<div class="tiny muted" style="margin-top:4px">Recorded before 27 Nov 2026: ${esc(old)}</div>` : ''}</div>
          <div class="field${vd === 'does_not_comply' ? '' : ' hide'}" id="why-${tid}-${si}"><label>Reason it does not comply</label>
            <textarea class="inp${vd === 'does_not_comply' ? wsMiss(why) : ''}" rows="2" data-k="values.${s.key}.reason.${tid}" ${ro}>${esc(why)}</textarea></div></div>`; }).join('')}
    </div></div>`;
}
function wsWvContentPanel(t){
  const P = t.parameters || {}, tid = t.id, unit = P.dosage_form || 'sachet';
  return ws.inputs.samples.map((s, si) => { const n = (ws.inputs.values[s.key].sachets.gross || []).length;
    // 108: the assay box, locked: filled from the batch's assay worksheet with where it came from; none yet -> empty, with why
    const A = ws.try ? {} : wvAssayOf(s, t);
    const assayBox = ws.try ? '' : `<div class="field" style="max-width:560px"><label>Assay of ${esc(t.api)} (%)</label>
        <input class="inp tnum" id="assayv-${tid}-${si}" value="${A.row ? esc(A.row.value_reported) : ''}" disabled title="Taken from the assay worksheet">
        <div class="small" id="assay-${tid}-${si}" style="margin-top:4px">${A.row ? wvFromText(A.row) : ''}</div>
        ${A.row ? '' : `<div class="notice" style="margin-top:6px">${I.alert} <span>${esc(A.why)} The weight variation is worked out once the assay has a saved result.</span></div>`}</div>`;
    return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(t.api)} - weight variation - sample ${esc(s.label)}</h3>
        <div class="sub">Template v${esc(t.version)} - content of each ${esc(unit)} = net / mean net x the assay; AV NMT ${esc(P.l1 ?? 15)}%, k ${esc(P.k1 ?? 2.4)}</div></div>
        <div id="mean-${tid}-${si}" class="strong" style="text-align:right">--</div></div>
      <div class="card-b">
        ${ws.try ? `<div class="field" style="max-width:260px"><label>Assay of ${esc(t.api)} (%)</label>${inpNum(`apis.${tid}.try_assay`, 'placeholder="e.g. 97.2"')}</div>` : assayBox}
        <div class="lab-units">${Array.from({ length: n }, (x, i) => `<div class="lab-unit"><div class="tiny muted">${esc(unit.charAt(0).toUpperCase() + unit.slice(1))} ${i + 1}</div><div class="tnum strong" id="e-${tid}-${si}-${i}">--</div></div>`).join('')}</div>
        <div class="hint" style="margin-top:8px">${I.info}<span>Enter the weights in the Weighing card above; ${ws.try ? 'type the assay result.' : 'the assay comes from the assay worksheet of this batch.'}</span></div></div></div>`; }).join('');
}
function wsApiPanel(t){
  const P = t.parameters || {}, tid = t.id, test = ws.ctx.analysis.test_type;
  const samples = ws.inputs.samples, ro = wsEditable() ? '' : 'disabled';
  if (test === 'assay' && usesDensity(P)) return isTitration(P) ? wsTitrationPanel(t) : wsIrPanel(t);   // 071
  if (test === 'identification') return wsIdentPanel(t);   // 102
  if (test === 'weight_variation' && isWvContent(P)) return wsWvContentPanel(t);
  if (test === 'assay'){
    return wsStandardCard(t) + samples.map((s, si) => {
      const v = ws.inputs.values[s.key], preps = v.preps[tid];
      return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(t.api)} - sample ${esc(s.label)}</h3>
          <div class="sub">${esc(stepsText((P.sample || {}).steps, 'mg'))}</div></div><div id="mean-${tid}-${si}" class="strong">--</div></div>
        <div class="card-b">
          <div class="field" style="max-width:260px"><label>Average weight (mg${wsSampleStage(s) === 'Granulation' ? ', granules: theoretical' : ', measured'})</label>${inpNum(`values.${s.key}.avg_weight`, 'placeholder="mg"')}
            <div class="hint">${I.info}<span>Shared by the three APIs of this sample.</span></div></div>
          <div class="tbl-wrap"><table class="tbl" style="min-width:0" data-nosort><thead><tr><th>Prep</th><th>Sample weight (mg)</th><th>${esc(techWords(P).spl)}</th><th style="text-align:right">% of label claim</th></tr></thead><tbody>
          ${preps.map((p, pi) => `<tr><td class="strong">${String.fromCharCode(97 + pi)}</td>
            <td style="width:150px">${inpNum(`values.${s.key}.preps.${tid}.${pi}.weight`, wsAutoAttr(`values.${s.key}.preps.${tid}.${pi}.weight`))}</td>
            <td><div class="row" style="gap:6px;flex-wrap:wrap"><div class="lab-areas" data-group="values.${s.key}.preps.${tid}.${pi}.areas">${p.areas.map((x, ii) => inpNum(`values.${s.key}.preps.${tid}.${pi}.areas.${ii}`, `placeholder="${esc(readingLabel(P, ii, p.areas.length))}"`)).join('')}</div>
              ${wsSplInjButtons(si, tid, p.areas.length, P, pi)}</div></td>
            <td style="text-align:right" class="tnum strong" id="pr-${tid}-${si}-${pi}">--</td></tr>`).join('')}
          </tbody></table></div>
          ${wsEditable() ? `<div class="hint" style="margin-top:8px">${I.info}<span>${esc(readingsHint(P, 'preparation'))}</span></div>` : ''}
          ${wsEditable() && ws.ctx.templates.filter(x => !usesDensity(x.parameters || {})).length > 1 ? `<div class="hint" style="margin-top:4px">${I.info}<span>A sample weight typed here fills the same preparation of this sample for the other APIs (shaded). Change any that was weighed differently.</span></div>` : ''}
        </div></div>`;
    }).join('');
  }
  if (test === 'dissolution' || test === 'content_uniformity'){
    const diss = test === 'dissolution';
    const sub = diss ? `${P.medium_ml || 900} mL medium` : '';
    return wsStandardCard(t, sub) + samples.map((s, si) => {
      const units = ws.inputs.values[s.key].units[tid];
      return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(t.api)} - sample ${esc(s.label)}</h3>
          <div class="sub">${diss ? `One ${unitWord(P)} per vessel: ${esc(stepsText((P.sample || {}).steps, unitWord(P)))}` : `One ${unitWord(P)} each: ${esc(stepsText((P.sample || {}).steps, unitWord(P)))}`}
            ${!diss ? ` - 10 ${unitWord(P)}s, AV NMT ` + esc(P.l1 || 15) + '%' : ''}</div></div>
          <div id="mean-${tid}-${si}" class="strong" style="text-align:right">--</div></div>
        <div class="card-b">
          <div class="lab-units" data-group="values.${s.key}.units.${tid}">${units.map((x, ui) => `<div class="lab-unit"><div class="tiny muted">${UnitWord(P)} ${ui + 1}</div>
            ${x.map((y, ii) => inpNum(`values.${s.key}.units.${tid}.${ui}.${ii}`, `placeholder="${esc(readingLabel(P, ii, x.length))}"`)).join('')}<div class="tiny tnum strong" id="u-${tid}-${si}-${ui}">--</div></div>`).join('')}</div>
          ${wsEditable() ? `<div class="row" style="margin-top:10px">${wsSplInjButtons(si, tid, (units[0] || ['']).length, P)}
            <span class="hint">${I.info}<span>${esc(readingsHint(P, unitWord(P)))}</span></span></div>` : ''}

          <div class="hint" style="margin-top:8px">${I.info}<span>Tip: paste the column of ${unitWord(P)} ${techWords(P).values} from ${techWords(P).src} into the first box${(units[0] || []).length > 1 ? ` (${unitWord(P)} 1 ${readingLabel(P, 0, 2)}, ${unitWord(P)} 1 ${readingLabel(P, 1, 2)}, ${unitWord(P)} 2 ...)` : ''}.</span></div>
        </div></div>`;
    }).join('');
  }
  if (test === 'microbiology'){
    const L = P.limits || {};
    return samples.map((s, si) => `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Microbiology - sample ${esc(s.label)}</h3>
        <div class="sub">Template v${esc(t.version)} - leave a field blank while it is incubating (you can save; you can submit once everything is in)</div></div>
        <div id="mean-${tid}-${si}" class="strong">--</div></div>
      <div class="card-b"><div class="grid g3">
        ${(L.counts || []).map(c => `<div class="field"><label>${esc(c.label)} (${esc(L.unit || 'cfu/g')}, NMT ${esc(c.max)})</label>${inpNum(`values.${s.key}.micro.${c.key}`)}</div>`).join('')}
        ${(L.absent || []).map(o => `<div class="field"><label>${esc(o.label)} (must be absent)</label><select class="inp" data-k="values.${s.key}.micro.${o.key}" ${ro}>
          ${[['', 'Awaiting result'], ['absent', 'Absent'], ['present', 'Present']].map(([k, l]) => `<option value="${k}" ${(ws.inputs.values[s.key].micro || {})[o.key] === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`).join('')}
      </div></div></div>`).join('');
  }
  if (test === 'weight_variation'){   // 058: each unit's weight; the server gives the average, each unit's difference and pass / fail
    const L = P.limits || {}, unit = P.unit || 'g';
    return samples.map((s, si) => { const w = ws.inputs.values[s.key].weights[tid] || [];
      return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Weight variation - sample ${esc(s.label)}</h3>
        <div class="sub">Template v${esc(t.version)} - ${esc(w.length)} units, each within ±${esc(L.limit_pct)}% of the average${L.allowed_out ? ` (${esc(L.allowed_out)} may be outside)` : ''}${L.target && L.target.weight ? `; average ${esc(L.target.weight)} ${esc(unit)} ±${esc(L.target.pct)}%` : ''}</div></div>
        <div id="mean-${tid}-${si}" class="strong" style="text-align:right">--</div></div>
      <div class="card-b"><div class="lab-units" data-group="values.${s.key}.weights.${tid}">${w.map((x, ui) => `<div class="lab-unit"><div class="tiny muted">Unit ${ui + 1} (${esc(unit)})</div>
          ${inpNum(`values.${s.key}.weights.${tid}.${ui}`, 'placeholder="weight"')}<div class="tiny tnum strong" id="u-${tid}-${si}-${ui}">--</div></div>`).join('')}</div>
        <div class="hint" style="margin-top:8px">${I.info}<span>Tip: paste the column of weights from the balance printout into the first box.</span></div></div></div>`; }).join('');
  }
  if (test === 'ph'){   // 058: the pH reading(s) against the method's limits
    const L = P.limits || {};
    return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>pH</h3>
        <div class="sub">Template v${esc(t.version)} - limit ${esc(L.min != null && L.min !== '' ? L.min : '')}${L.max != null && L.max !== '' ? ' to ' + esc(L.max) : ''}</div></div></div>
      <div class="card-b"><div class="grid g3">${samples.map((s, si) => `<div class="field"><label>Sample ${esc(s.label)}: pH</label>
        ${(ws.inputs.values[s.key].ph[tid] || []).map((x, ri) => inpNum(`values.${s.key}.ph.${tid}.${ri}`, 'placeholder="e.g. 8.2"')).join('')}
        <div class="small" id="mean-${tid}-${si}" style="margin-top:6px">--</div></div>`).join('')}</div></div></div>`;
  }
  return emptyState('alert', 'Unknown test', '');
}
function wsProductionApprovals(d){
  const samples = [...new Map(d.samples.map(s => [s.request_id, s])).values()];
  return `<div class="card" id="wsProductionApprovals" style="margin-bottom:16px"><div class="card-h"><div><h3>Production approval</h3>
    <div class="sub">Approve each batch and stage separately. This does not submit or check this worksheet, or replace the QC Manager decision.</div></div></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Product / Batch</th><th>Stage</th><th>Production approval</th></tr></thead><tbody>
      ${samples.map(s => {
        const detail = labGet('/request?id=' + s.request_id);
        const state = !detail ? '<span class="small muted">Loading approval...</span>'
          : detail.error ? `<div class="small" role="alert">${esc(detail.error)} <button class="btn btn-ghost btn-sm" onclick="labRefresh()">Try again</button></div>`
          : labProductionApproval(detail.request);
        return `<tr><td>${esc(d.analysis.product_name)}<div class="mono small">${esc(s.batch_no)}</div></td><td>${esc(s.stage || d.analysis.stage)}</td><td>${state}</td></tr>`;
      }).join('')}
    </tbody></table></div></div>`;
}

// 096 (23 Nov 2026, suggestion): a worksheet keeps the method versions it was started with. When a newer version is approved
// (e.g. tailing factor and resolution added), the analyst moves their own worksheet, still with them, to it; what was typed stays.
function wsNewerMethodNotice(d, edit){
  const old = (d.templates || []).filter(t => t.status && t.status !== 'approved');
  if (!old.length || !edit) return '';
  return `<div class="notice warn" style="margin-bottom:16px;align-items:center">${I.alert}<div style="flex:1">A newer approved version of the method exists for
    <b>${old.map(t => esc(t.api) + ' (this worksheet: v' + esc(t.version) + ')').join(', ')}</b>. Use it to get its changes on this worksheet (for example new
    system suitability checks). Everything you typed is kept.</div><button class="btn btn-primary btn-sm" onclick="wsUpdateMethod(${d.analysis.id})">Use the latest method</button></div>`;
}
async function wsUpdateMethod(id){
  if (ws && ws.dirty) { toast('Save the draft first', 'Then use the latest method.', 'warn', 5000); return; }
  if (!await confirmDialog('Use the latest approved method?', 'This worksheet moves to the method versions approved now. Everything you typed is kept; new fields appear for you to fill. The audit trail records the change.', 'Use the latest method')) return;
  try {
    const r = await labPost('/worksheet/update-method', { analysis_id: id });
    toast('Worksheet updated', (r.changes || []).map(c => c.api + (c.from ? ' v' + c.from : ' (new)') + ' to v' + c.to).join(', '), 'ok', 6000);
    ws = null; labRefresh();
  } catch (e) { toast('Not updated', e.message, 'err', 7000); }
}
function viewLabWorksheet(id){
  const d = labGet('/worksheet?id=' + id);
  if (!d) return labWait('Worksheet', 'QC Laboratory');
  if (d.error) return labFail('Worksheet', 'QC Laboratory', d.error);
  if (!ws || ws.src !== d){
    const keep = ws && ws.id === d.analysis.id && ws.dirty ? { inputs: ws.inputs, run: ws.run, calc: ws.calc } : null;
    wsInit(d);
    if (keep && wsEditable()){ Object.assign(ws, keep); ws.dirty = true; wsEnsure(); }
  }
  const a = d.analysis, edit = wsEditable();
  if (!d.templates.some(t => t.id === ws.tab)) ws.tab = (d.templates[0] || {}).id;
  const t = d.templates.find(x => x.id === ws.tab);
  const batchOf = s => (d.samples.find(b => b.assignment_id === s.assignment_id) || {}).batch_no || '?';
  const maxSamples = Math.min(...d.templates.map(x => ((x.parameters || {}).samples || {}).max || 1));
  const perBatch = id2 => ws.inputs.samples.filter(s => s.assignment_id === id2).length;
  const fileOperationPending = (d.attachment_operations || []).length > 0;
  const acts = [];
  if (edit){
    acts.push(`<button class="btn btn-ghost" id="wsSave">Save draft</button>`);
    acts.push(`<button class="btn btn-primary" id="wsSubmit" ${fileOperationPending ? 'disabled title="Resolve the pending file operation first"' : ''}>${I.send} Submit</button>`);
  }
  if (hasLabRole('qc_supervisor') && a.status === 'submitted' && !a.is_mine) acts.push(`<button class="btn btn-primary" onclick="wsCheck()" ${fileOperationPending ? 'disabled title="Resolve the pending file operation first"' : ''}>Check / return</button>`);
  // Recall (058): the analyst until the QC Supervisor checks; the checker until the QC Manager decides (the server checks again)
  if (a.is_mine && a.status === 'submitted') acts.push(recallBtn('worksheet', a.id, `Worksheet #${a.id} - ${a.product_name}`));
  if (a.status === 'checked' && a.checked_by && S.me && a.checked_by === S.me.name && !d.samples.some(b => b.decided)) acts.push(recallBtn('check', a.id, `Worksheet #${a.id} - ${a.product_name}`));
  acts.push(`<a class="btn btn-ghost" href="#/lab/print/${a.id}">${I.print} Printable copy</a>`);
  return {
    title: `Worksheet #${a.id}`, crumb:'QC Laboratory',
    html: `${pageHead(`Worksheet #${a.id} - ${esc(TEST_TYPES[a.test_type] || a.test_type)}`, `${esc(a.product_name)} - ${esc(a.stage)} - analyst ${esc(a.analyst)} - ${wsBadge(a.status)}`, acts.join(''))}
      ${a.status === 'returned' ? `<div class="notice" style="margin-bottom:16px;color:var(--danger)">${I.alert} Returned by ${esc(a.returned_by || '')} ${a.returned_at ? fmtDateTime(a.returned_at) : ''}: <b>${esc(a.return_reason || '')}</b>. Every correction asks for a reason.</div>` : ''}
      ${!edit && !['submitted', 'checked'].includes(a.status) && !a.is_mine ? `<div class="notice" style="margin-bottom:16px">${I.info} Only the analyst of this worksheet can edit it.</div>` : ''}
      ${wsNewerMethodNotice(d, edit)}
      ${wsProductionApprovals(d)}
      <div class="grid g2" style="margin-bottom:16px;align-items:start">
        <div class="card"><div class="card-h"><div><h3>Run details</h3><div class="sub">Every field on this worksheet is required to submit</div></div></div><div class="card-b"><div class="grid g2">
          ${['microbiology', 'identification'].includes(a.test_type) ? '' : `${wsEqField(d, edit)}
          <div class="field"><label>Mobile phase / reagent lots</label><input class="inp${wsMiss(ws.run.reagents)}" data-r="reagents" value="${esc(ws.run.reagents)}" ${edit ? '' : 'disabled'} placeholder="separate them with commas">
            ${edit && (d.reagent_sources || []).length ? `<select class="inp" id="wsReuseReagents" aria-label="Reuse previous mobile phase or reagent lots"><option value="">Reuse a previous entry...</option>${d.reagent_sources.map(s => `<option value="${s.analysis_id}">#${s.analysis_id} - ${esc(s.started_on || '')} - ${esc(s.analyst)}: ${esc(s.reagents)}</option>`).join('')}</select><div class="tiny muted">Confirm the preparation and lots are still suitable before reuse.</div>` : ''}
            <div id="wsReagents" style="margin-top:6px">${reagentChips(ws.run.reagents)}</div></div>`}
          <div class="field"><label>Analysis started (date and time) ${qInfo('When you started this analysis, as you write it in your notebook.\nThe batch\'s test start is the earliest start of its worksheets; the end is when you submit (the system time).')}</label>
            <input class="inp${wsMiss(ws.run.started_at)}" type="datetime-local" data-r="started_at" value="${esc(ws.run.started_at || '')}" max="${esc(lagosNowLocal())}" ${edit ? '' : 'disabled'}>
            </div>
          <div class="field"><label>Ended</label><div class="small" style="padding-top:8px">${a.performed_at ? fmtDateTime(a.performed_at) + ' (submitted)' : 'When you submit'}</div></div>
        </div></div></div>
        <div class="card"><div class="card-h"><div><h3>Samples</h3><div class="sub">One per batch; a validation batch may have up to ${maxSamples} (e.g. LS, MS, HS)</div></div></div>
          <div class="card-b">${ws.inputs.samples.map((s, si) => `<div class="row" style="gap:8px;margin-bottom:8px;flex-wrap:nowrap">
              <div style="flex:1" class="small">Batch <b class="mono">${esc(batchOf(s))}</b><div class="tiny">${esc(wsSampleStage(s))} - QC: ${esc((d.samples.find(b => b.assignment_id === s.assignment_id) || {}).qc_number || 'Not assigned')}</div></div>
              <input class="inp" style="flex:1" data-k="samples.${si}.label" maxlength="50" value="${esc(s.label)}" ${edit ? '' : 'disabled'} aria-label="Sample label">
              ${edit && ws.inputs.samples.findIndex(x => x.assignment_id === s.assignment_id) !== si ? `<button class="btn-icon" onclick="wsSample(${si},-1)" title="Remove sample">${I.x}</button>` : '<span style="width:32px"></span>'}</div>`).join('')}
            ${edit ? d.samples.filter(b => perBatch(b.assignment_id) < maxSamples).map(b => `<button class="btn btn-ghost btn-sm" onclick="wsSample(${b.assignment_id},1)">${I.plus} Sample for batch ${esc(b.batch_no)}</button>`).join(' ') : ''}
          </div></div>
      </div>
      ${a.test_type === 'assay' ? wsDensityCard() : a.test_type === 'weight_variation' ? wsSachetsCard() : ''}
      <div class="tabs">${d.templates.map(x => `<div class="tab ${x.id === ws.tab ? 'active' : ''}" onclick="wsTab(${x.id})">${esc(x.api)}</div>`).join('')}</div>
      ${t ? wsApiPanel(t) : emptyState('alert', 'No method template', '')}
      <div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Results</h3><div class="sub">Calculated on the server from the values above (engine <span id="wsEngine">${esc((ws.calc || {}).engine_version || '')}</span>)</div></div>
        <span id="wsCalcState" class="small muted"></span></div><div id="wsResults" class="card-b"></div></div>
      <div class="card"><div class="card-h"><div><h3>Chromatogram / result</h3><div class="sub">Fingerprint-checked PDFs (chromatograms, or the result printout for tests without one). The worksheet's analyst can add, replace or delete them until the batch is closed.</div></div>
        ${d.attachments_editable
          ? `<label class="btn btn-ghost btn-sm" style="cursor:pointer">${I.plus} Add PDF<input type="file" id="wsFile" accept="application/pdf" multiple style="display:none"></label>` : ''}</div>
        ${d.attachments.length ? `<div class="tbl-wrap"><table class="tbl" style="min-width:0"><thead><tr><th>File</th><th>Size</th><th>Uploaded</th><th>Fingerprint</th><th></th></tr></thead><tbody>
          ${d.attachments.map(f => `<tr><td>${I.doc} ${esc(f.file_name)}</td><td class="small">${(Number(f.size_bytes || 0) / 1024).toFixed(0)} KB</td>
            <td class="small">${esc(f.uploaded_by || '')}<div class="tiny muted">${fmtDateTime(f.uploaded_at)}</div></td>
            <td class="mono tiny" title="${esc(f.sha256)}">${esc(f.sha256.slice(0, 16))}...<div id="att-ver-${f.id}"></div></td>
            <td style="text-align:right"><button class="btn btn-ghost btn-sm" onclick="labOpenFile(${f.id}, '${esc(f.sha256)}')">Open</button>${labAttachmentActions(d, f.id)}</td></tr>`).join('')}</tbody></table></div>`
          : `<div class="card-b">${emptyState('doc', 'No chromatogram / result yet', 'Add the PDF printouts of this run; the checker compares the typed areas with them.')}</div>`}
        ${labAttachmentAudit(d)}
      </div>`,
    bind(){
      wsBindInputs();
      const eqAdd = $('#wsEqAdd'), eqNa = $('#wsEqNa');   // 130
      if (eqAdd) eqAdd.onchange = () => { if (eqAdd.value){ ws.run.equipment_ids = ws.run.equipment_ids.concat(String(eqAdd.value)); ws.run.equipment_na = false; ws.dirty = true; render(); } };
      if (eqNa) eqNa.onchange = () => { ws.run.equipment_na = eqNa.checked; ws.dirty = true; render(); };
      $$('[data-r]').forEach(el => el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => { ws.run[el.dataset.r] = el.value; ws.dirty = true; wsUnmark(el);
        if (el.dataset.r === 'reagents'){ const box = $('#wsReagents'); if (box) box.innerHTML = reagentChips(el.value); } }));
      const reuse = $('#wsReuseReagents');
      if (reuse) reuse.onchange = () => {
        const source = (d.reagent_sources || []).find(s => String(s.analysis_id) === reuse.value);
        if (!source) return;
        const input = $('[data-r="reagents"]');
        input.value = source.reagents;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      };
      $$('[data-ws]').forEach(el => el.addEventListener('change', () => wsStdChange(el)));
      const fi = $('#wsFile'); if (fi) fi.onchange = () => wsUpload(Array.from(fi.files || []));
      const sv = $('#wsSave'); if (sv) sv.onclick = () => wsSave();
      const sb = $('#wsSubmit'); if (sb) sb.onclick = () => wsSubmit();
      wsPaint();
      if (edit && (!ws.calc || ws.dirty)) wsCalcSoon(0);
    }
  };
}
// every typed box of a worksheet (and of a method try-out, 065): kept in ws.inputs, recalculated on the server; a pasted column fills the boxes
function wsBindInputs(){
  $$('[data-k]').forEach(el => {
    const ev = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(ev, () => { wsSet(el.dataset.k, el.tagName === 'SELECT' || el.tagName === 'TEXTAREA' || /label$/.test(el.dataset.k) ? el.value : el.value.replace(/,/g, '').trim()); ws.dirty = true; wsUnmark(el); wsWeightFill(el); wsCalcSoon();
      if (el.dataset.ident){ const box = $('#why-' + el.dataset.ident); if (box) box.classList.toggle('hide', el.value !== 'does_not_comply'); } });
  });
  $$('.lab-areas, .lab-units').forEach(g => g.addEventListener('paste', e => {
    const text = (e.clipboardData || window.clipboardData).getData('text');
    const vals = String(text).split(/[\s;\t]+/).map(x => x.replace(/,/g, '')).filter(x => x !== '' && !isNaN(Number(x)));
    if (vals.length < 2 || !wsEditable()) return;
    e.preventDefault();
    const boxes = $$('input', g), start = Math.max(0, boxes.indexOf(e.target));
    vals.forEach((v, i) => { if (boxes[start + i]){ boxes[start + i].value = v; wsSet(boxes[start + i].dataset.k, v); } });
    ws.dirty = true; wsCalcSoon(0);
  }));
}
/* Phase D (16 Dec 2026, user): the assay sample is weighed once for all its APIs. A weight typed for prep a (b, ...) of one API
   fills the same prep of the sample for the other HPLC / UV APIs, while that box is empty or still holds a filled-in value.
   Every box stays editable: a weight typed there is the analyst's own and is never overwritten. */
const WS_WEIGHT = /^values\.(.+)\.preps\.(\d+)\.(\d+)\.weight$/;
function wsWeightFill(el){
  const m = WS_WEIGHT.exec(el.dataset.k || ''); if (!m || !ws.auto) return;
  const [, key, tid, pi] = m, v = wsGet(el.dataset.k);
  delete ws.auto[el.dataset.k]; el.removeAttribute('data-auto'); el.removeAttribute('title');   // typed here: the analyst's own value
  const src = ws.ctx.templates.find(x => String(x.id) === tid), vals = (ws.inputs.values || {})[key];
  if (!src || !vals || !vals.preps) return;
  for (const t of ws.ctx.templates){
    if (String(t.id) === tid || usesDensity(t.parameters || {})) continue;
    const p = (vals.preps[t.id] || [])[pi]; if (!p) continue;
    const path = `values.${key}.preps.${t.id}.${pi}.weight`, cur = p.weight == null ? '' : String(p.weight).trim(), was = ws.auto[path];
    if (cur !== '' && !(was && String(was.v) === cur)) continue;   // typed by the analyst
    if (String(v || '').trim() === ''){ if (was){ p.weight = ''; delete ws.auto[path]; } continue; }   // source cleared: clear what it filled
    p.weight = v; ws.auto[path] = { v, from: src.api };
  }
}
function wsAutoAttr(path){
  const a = wsEditable() && ws.auto && ws.auto[path], v = wsGet(path);
  return a && String(a.v) === String(v == null ? '' : v) ? ` title="Filled from ${esc(a.from)}: change it if this API's sample weight was different" data-auto="1"` : '';
}
// reagents / mobile phase lots: typed with commas, shown one per item (058); stored as typed
const reagentList = s => String(s || '').split(/[,;\n]+/).map(x => x.trim()).filter(Boolean);
/* 130 (8 Dec 2026, user): "Equipment used": the QC Analyst picks one or more instruments, or Not applicable (no equipment used).
   equipment_ids keeps the order picked; an older worksheet has its one equipment_id. */
function wsEqIds(a){ return ((a.equipment_ids || []).length ? a.equipment_ids : (a.equipment_id ? [a.equipment_id] : [])).map(String); }
function eqName(list, id){ const q = (list || []).find(x => String(x.id) === String(id)); return q ? (q.eq_no + ' ' + (q.eq_type || '')).trim() : '#' + id; }
function eqText(d, a){ if (a.equipment_na) return 'Not applicable'; const ids = wsEqIds(a); return ids.length ? ids.map(id => eqName(d.equipment, id)).join(', ') : '--'; }
function wsEqField(d, edit){
  const ids = ws.run.equipment_ids, na = ws.run.equipment_na, miss = ws.showMissing && wsEditable() && !ids.length && !na;
  return `<div class="field"><label>Equipment used ${qInfo('Every instrument you used for this analysis: pick one, then add more if you used more.\nTick Not applicable when no equipment was used.')}</label>
    <div id="wsEqBox" style="${miss ? 'border:1px solid var(--danger);border-radius:8px;padding:6px' : ''}">
      <div id="wsEqList">${ids.map(id => `<span class="chip" style="margin:0 4px 4px 0">${esc(eqName(d.equipment, id))}${edit ? ` <a href="javascript:void 0" onclick="wsEqDel('${esc(id)}')" aria-label="Remove ${esc(eqName(d.equipment, id))}" style="margin-left:4px;text-decoration:none">&times;</a>` : ''}</span>`).join('')}${!edit && !ids.length && !na ? '<span class="muted">--</span>' : ''}</div>
      ${edit && !na ? `<select class="inp" id="wsEqAdd" aria-label="Add equipment"><option value="">${ids.length ? 'Add another instrument...' : 'Choose...'}</option>${d.equipment.filter(q => !ids.includes(String(q.id))).map(q => `<option value="${q.id}">${esc(q.eq_no)} ${esc(q.eq_type || '')}</option>`).join('')}</select>` : ''}
      <label class="small" style="display:flex;gap:6px;align-items:center;margin-top:6px"><input type="checkbox" id="wsEqNa" ${na ? 'checked' : ''} ${edit && !ids.length ? '' : 'disabled'}> Not applicable (no equipment used)</label>
    </div></div>`;
}
function wsEqDel(id){ ws.run.equipment_ids = ws.run.equipment_ids.filter(x => x !== String(id)); ws.dirty = true; render(); }
function reagentChips(s){ return reagentList(s).map(x => `<span class="chip" style="margin:0 4px 4px 0">${esc(x)}</span>`).join(''); }
function wsTab(tid){ ws.tab = tid; render(); }
function wsUnmark(el){ if (String(el.value).trim() !== '') el.classList.remove('err'); }
function wsSplInj(si, tid, delta, pi){
  const t = ws.ctx.templates.find(x => x.id === tid), v = ws.inputs.values[ws.inputs.samples[si].key], max = wsSplMax((t || {}).parameters || {});
  const lists = ws.ctx.analysis.test_type === 'assay' ? (v.preps[tid] || []).filter((p, i) => pi === undefined || i === pi).map(p => p.areas) : (v.units[tid] || []);
  const n = ((lists[0] || []).length || 1) + delta;
  if (n < wsSplMin((t || {}).parameters || {}) || n > max) return;
  lists.forEach(l => { if (delta > 0) while (l.length < n) l.push(''); else l.length = n; });
  ws.dirty = true; render(); wsCalcSoon(0);
}
// a working standard already saved on this worksheet is only changed with a reason (kept on the worksheet and in the audit trail)
function wsStdChange(el){
  const tid = el.dataset.ws, a = ws.inputs.apis[tid], to = el.value;
  const savedApi = ws.savedApis[tid] || {};
  const saved = String(savedApi.ws_id || ''), savedChanges = savedApi.ws_changes || [];
  const no = id => (ws.ctx.standards.find(w => String(w.id) === String(id)) || {}).ws_no || null;
  const apply = reason => {
    a.ws_changes = savedChanges.slice();
    if (reason) a.ws_changes.push({ from: saved, to, from_no: no(saved), to_no: no(to), reason, at: new Date().toISOString() });
    a.ws_id = to; ws.dirty = true; render(); wsCalcSoon(0);
  };
  if (!saved || to === saved){ apply(null); return; }
  el.value = String(a.ws_id || '');   // stays on the current standard until a reason is given
  openModal({ title: 'Reason for changing the standard', size: 'narrow',
    body: `<p class="small" style="margin-top:0">The saved standard is <b>${esc(no(saved) || '?')}</b>; you picked <b>${esc(no(to) || 'none')}</b>. The reason is kept on the worksheet and in the audit trail.</p>
      <div class="field"><label for="wsR">Why is the standard changing?</label><textarea class="inp" id="wsR" rows="3"></textarea></div><div class="err-msg hide" id="wsRE" style="color:var(--danger)"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="wsROk">Change standard</button>`,
    onMount: (w, close) => { $('#wsROk', w).onclick = () => {
      const r = $('#wsR', w).value.trim();
      if (!r){ const e2 = $('#wsRE', w); e2.textContent = 'Please give a reason.'; e2.classList.remove('hide'); return; }
      close(); apply(r);
    }; } });
}
function wsInj(tid, delta){
  const a = ws.inputs.apis[tid];
  if (delta > 0) a.std_areas.push(''); else a.std_areas.pop();
  ws.dirty = true; render(); wsCalcSoon(0);
}
function wsSample(arg, delta){
  const list = ws.inputs.samples;
  if (delta > 0){
    const n = list.filter(s => s.assignment_id === arg).length;
    const named = (((ws.ctx.templates[0] || {}).parameters || {}).sample_names) || [];   // 065: the method's usual sample names
    const labels = named.length ? named : ['LS', 'MS', 'HS', 'S4', 'S5'];
    const batch = ws.ctx.samples.find(b => b.assignment_id === arg);
    const suffix = String(labels[n] || 'S' + (n + 1)).slice(0, 20);
    const prefix = batch ? `#${batch.request_id}: ${batch.batch_no} / ${batch.stage || ws.ctx.analysis.stage}` : '';
    list.push({ key: 'a' + arg + '_' + Date.now().toString(36), assignment_id: arg, label: prefix.slice(0, Math.max(0, 47 - suffix.length)) + (prefix ? ' / ' : '') + suffix });
  } else {
    const s = list[arg]; list.splice(arg, 1); delete ws.inputs.values[s.key];
  }
  wsEnsure(); ws.dirty = true; render(); wsCalcSoon(0);
}
function wsCalcSoon(ms){
  if (!wsEditable()) return;
  clearTimeout(ws.timer);
  const st = $('#wsCalcState'); if (st) st.textContent = 'calculating...';
  ws.timer = setTimeout(async () => {
    const id = ws.id;
    try {
      const res = ws.try ? await labPost('/template/try', { id: ws.try, inputs: ws.inputs }) : await labPost('/worksheet/calculate', { analysis_id: id, inputs: ws.inputs });
      if (!ws || ws.id !== id) return;
      ws.calc = res.calc; wsPaint();
    } catch (e) { const s2 = $('#wsCalcState'); if (s2) s2.textContent = 'could not calculate: ' + e.message; }
  }, ms === undefined ? 700 : ms);
}
function wsPaint(){
  const c = ws.calc, st = $('#wsCalcState');
  if (st) st.textContent = c ? (c.ok ? 'complete - ready to submit' : 'incomplete') : '';
  const eng = $('#wsEngine'); if (eng && c) eng.textContent = c.engine_version || '';
  const box = $('#wsResults'); if (!box) return;
  if (!c){ box.innerHTML = emptyState('chart', 'Nothing calculated yet', 'Enter the values above.'); return; }
  const test = ws.ctx.analysis.test_type;
  for (const t of ws.ctx.templates){
    const r = (c.apis || {})[t.id];
    const sst = $('#sst-' + t.id), just = $('#just-' + t.id);
    const big = v => (v === null || v === undefined || isNaN(Number(v)) ? '--' : Number(v).toLocaleString('en-US', { maximumFractionDigits: 1 }));
    if (sst) sst.innerHTML = r && r.sst
      ? `<div class="row" style="gap:14px;align-items:baseline;flex-wrap:wrap">
          <span><span class="muted">Average</span> <b class="tnum">${big(r.sst.mean)}</b></span>
          <span><span class="muted">SD</span> <b class="tnum">${big(r.sst.sd)}</b></span>
          <span><span class="muted">%RSD</span> <b class="tnum">${Number(r.sst.rsd_reported).toFixed(2)}%</b> <span class="muted">(${esc(r.sst.limit_text)})</span></span>
          ${sstExtraText(r.sst, true)}
          ${r.sst.pass ? `<span class="badge b-ok">Pass</span>` : `<span class="badge b-danger">Fail</span>`}
        </div>`
      : '--';
    if (just) just.classList.toggle('hide', !(r && r.sst && !r.sst.pass) && !(ws.inputs.apis[t.id] || {}).sst_justification);
    ws.inputs.samples.forEach((s, si) => {
      const rs = r && r.samples ? r.samples[si] : null;
      const m = $(`#mean-${t.id}-${si}`);
      const v = ws.inputs.values[s.key] || {};
      if (wsPaintSusp(t, r, rs, si, m)) return;   // 071
      if (test === 'assay'){
        if (m) m.innerHTML = rs ? `<span class="tnum">${numDp(rs.reported, pdp(t.parameters))}%</span> ${verdictBadge(rs.pass)}` : '--';
        ((v.preps || {})[t.id] || []).forEach((p, pi) => {
          const el = $(`#pr-${t.id}-${si}-${pi}`); if (el) el.textContent = rs && rs.preparations[pi] ? numDp(rs.preparations[pi].pct_reported, pdp(t.parameters)) + '%' : '--';
        });
      } else if (test === 'dissolution' || test === 'content_uniformity'){
        const below = rs && rs.units_below ? rs.units_below : [];
        if (m) m.innerHTML = !rs || !rs.units ? '--' : test === 'dissolution'
          ? `mean <span class="tnum">${numDp(rs.reported, pdp(t.parameters))}%</span> ${verdictBadge(rs.pass)}${below.length ? ` <span class="badge b-danger">${unitWord(t.parameters)} ${below.join(', ')} below ${esc(r.samples[si].limit_text || '')}</span>` : ''}`
          : `mean <span class="tnum">${numDp(rs.mean_reported, pdp(t.parameters))}%</span> - AV <b class="tnum">${numDp(rs.av_reported, pdp(t.parameters))}</b> ${verdictBadge(rs.pass)}`;
        ((v.units || {})[t.id] || []).forEach((u, ui) => {
          const el = $(`#u-${t.id}-${si}-${ui}`); if (!el) return;
          const val = rs && rs.units_reported ? rs.units_reported[ui] : null;
          el.textContent = val == null ? '--' : numDp(val, pdp(t.parameters)) + '%';
          el.style.color = below.includes(ui + 1) ? 'var(--danger)' : '';
        });
      } else if (test === 'weight_variation'){
        if (m) m.innerHTML = rs ? `average <span class="tnum">${esc(rs.mean_reported)} ${esc(rs.unit)}</span> - largest difference <b class="tnum">${esc(rs.max_dev)}%</b> ${verdictBadge(rs.pass)}` : '--';
        (((v.weights || {})[t.id]) || []).forEach((u, ui) => {
          const el = $(`#u-${t.id}-${si}-${ui}`); if (!el) return;
          const d = rs ? rs.deviations_reported[ui] : null;
          el.textContent = d == null ? '--' : (d > 0 ? '+' : '') + d.toFixed(2) + '%';
          el.style.color = rs && rs.out_units.includes(ui + 1) ? 'var(--danger)' : '';
        });
      } else if (test === 'ph'){
        if (m) m.innerHTML = rs ? `pH <b class="tnum">${Number(rs.reported).toFixed(2)}</b> ${verdictBadge(rs.pass)}` : '--';
      } else if (test === 'identification'){
        if (m) m.innerHTML = rs ? verdictBadge(rs.pass) : '--';
      } else if (test === 'microbiology'){
        if (m) m.innerHTML = !rs ? '--' : r.pending ? '<span class="badge b-warn">Awaiting incubation</span>' : verdictBadge(rs.pass);
      }
    });
  }
  // 071: the density and the net weights, shared by the APIs of a sample
  ws.inputs.samples.forEach((s, si) => {
    const dEl = $('#dens-' + si), d = (c.density || {})[si];
    if (dEl) dEl.innerHTML = d ? `<b class="tnum">${fmtN(d.reported, 4)} g/mL</b> <span class="muted">(${fmtN(d.sample_g, 4)} g / ${esc(d.volume)} mL)</span> ${verdictBadge(d.pass)}` : '--';
    const sa = (c.sachets || {})[si], nm = $('#netm-' + si);
    if (nm) nm.innerHTML = sa ? `mean net <span class="tnum">${fmtN(sa.mean_net_reported, 4)} g</span>${sa.net_min != null ? ` <span class="badge ${sa.net_in_limits ? 'b-ok' : 'b-danger'}" title="IPQA's limit, for information">${sa.net_in_limits ? 'within' : 'outside'} ${esc(sa.net_min)} to ${esc(sa.net_max)} g</span>` : ''}` : '--';
    ((((ws.inputs.values[s.key] || {}).sachets) || {}).gross || []).forEach((x, i) => { const el = $(`#net-${si}-${i}`); if (el) el.textContent = sa ? fmtN(sa.nets[i], 4) : '--'; });
  });
  const errs = (c.errors || []).map(e => `<li>${e.api ? `<b>${esc(e.api)}:</b> ` : ''}${esc(e.message)}</li>`).join('');
  const blocked = (c.blocked || []).length ? `<div class="notice" style="color:var(--danger);margin-bottom:10px">${I.alert} System suitability failed for ${esc(c.blocked.join(', '))}: results are blocked until the run is repeated or a justification is entered.</div>` : '';
  if (typeof ws.afterPaint === 'function') setTimeout(ws.afterPaint, 0);
  box.innerHTML = `${blocked}${errs ? `<div class="small" style="margin-bottom:10px"><b>To complete:</b><ul style="margin:6px 0 0 18px">${errs}</ul></div>` : ''}
    ${(c.results || []).length ? `<div class="tbl-wrap"><table class="tbl" style="min-width:0" data-nosort><thead><tr><th>API</th><th>Sample</th><th style="text-align:right">Reported</th><th>Limit</th><th></th></tr></thead><tbody>
      ${c.results.map(x => `<tr><td>${esc(x.api)}</td><td class="mono small">${esc(x.sample_label)}</td><td class="tnum strong" style="text-align:right">${esc(resText(x, true))}</td>
        <td class="small muted">${esc(x.limit_text)}</td><td>${verdictBadge(x.pass)}</td></tr>`).join('')}</tbody></table></div>` : ''}`;
}
// 071: one sample of a titration / IR / observation / weight-variation-by-content template; true when handled here
function wsPaintSusp(t, r, rs, si, m){
  const P = t.parameters || {}, test = ws.ctx.analysis.test_type, tid = t.id;
  const dens = ((ws.calc || {}).density || {})[si];
  if (test === 'assay' && usesDensity(P)){
    const tw = $(`#tw-${tid}-${si}`); if (tw) tw.textContent = dens ? fmtN(dens.density * Number(P.sample_ml), 4) : `density x ${P.sample_ml}`;
    if (m) m.innerHTML = rs ? `<span class="tnum">${numDp(rs.reported, pdp(P))}%</span> ${verdictBadge(rs.pass)}` : '--';
    if (isTitration(P)){
      const b = $('#blank-' + tid), bl = r && r.samples && r.samples.find(Boolean); if (b) b.textContent = bl && bl.blank ? `blank titre ${fmtN(bl.blank.titre, 2)} mL` : '';
      const mg = $(`#mga-${tid}-${si}`); if (mg) mg.textContent = rs ? fmtN(rs.mg_aliquot, 2) + ' mg' : '--';
      (((ws.inputs.values[ws.inputs.samples[si].key] || {}).titr || {})[tid] || []).forEach((x, i) => { const q = rs && rs.titrations ? rs.titrations[i] : null;
        const a = $(`#tt-${tid}-${si}-${i}`); if (a) a.textContent = q ? fmtN(q.titre, 2) : '--';
        const p = $(`#tp-${tid}-${si}-${i}`); if (p) p.textContent = q ? numDp(q.pct_reported, pdp(P)) + '%' : '--'; });
    } else {
      const cs = $('#cs-' + tid), first = r && r.samples && r.samples.find(Boolean); if (cs) cs.textContent = first ? fmtN(first.c_std, 4) + ' mg/mL' : '--';
      const cu = $(`#cu-${tid}-${si}`); if (cu) cu.textContent = rs ? fmtN(rs.c_spl, 4) + ' mg/mL' : '--';
    }
    return true;
  }
  if (test === 'identification' && isObservation(P)){ if (m) m.innerHTML = rs ? verdictBadge(rs.pass) : '--'; return true; }
  if (test === 'weight_variation' && isWvContent(P)){
    if (m) m.innerHTML = rs ? `mean <span class="tnum">${fmtN(rs.mean_reported, 2)}%</span> - SD ${fmtN(rs.sd, 3)} - M ${fmtN(rs.m, 2)} - AV <b class="tnum">${numDp(rs.av_reported, pdp(P))}%</b> ${verdictBadge(rs.pass)}` : '--';
    // 108: the calculation's assay (the latest the server found) refreshes the locked box and where it came from
    const as = $(`#assay-${tid}-${si}`), av = $(`#assayv-${tid}-${si}`);
    if (rs && rs.assay_from && rs.assay_from.analysis_id){
      if (av) av.value = String(rs.assay_from.value);
      if (as) as.innerHTML = wvFromText({ analysis_id: rs.assay_from.analysis_id, status: rs.assay_from.status });
    }
    ((((ws.inputs.values[ws.inputs.samples[si].key] || {}).sachets) || {}).gross || []).forEach((x, i) => { const el = $(`#e-${tid}-${si}-${i}`);
      if (el) el.textContent = rs && rs.units_reported ? fmtN(rs.units_reported[i], 2) + '%' : '--'; });
    return true;
  }
  return false;
}
function wsBody(extra){
  return Object.assign({ analysis_id: ws.id, inputs: ws.inputs, equipment_ids: ws.run.equipment_ids, equipment_na: ws.run.equipment_na,   // 130
                         equipment_id: ws.run.equipment_ids[0] || '', reagents: ws.run.reagents,
                         started_at: ws.run.started_at }, extra || {});
}
async function wsSave(){
  const returned = ws.ctx.analysis.status === 'returned';
  const doSave = async reason => {
    const res = await labPost('/worksheet/save', wsBody({ reason }));
    ws.calc = res.calc; ws.dirty = false; ws.savedApis = JSON.parse(JSON.stringify(ws.inputs.apis)); wsPaint();
    toast('Saved', 'Your worksheet is saved as a draft.', 'ok');
  };
  if (!returned){ try { await doSave(''); } catch (e) { toast('Could not save', e.message, 'err'); } return; }
  openModal({ title: 'Reason for the correction', size: 'narrow',
    body: `<div class="field"><label for="svR">Why are these values changing?</label><textarea class="inp" id="svR" rows="3"></textarea></div><div class="err-msg hide" id="svE" style="color:var(--danger)"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="svOk">Save</button>`,
    onMount: (w, close) => { $('#svOk', w).onclick = async () => {
      const r = $('#svR', w).value.trim(), e2 = $('#svE', w);
      if (!r){ e2.textContent = 'Please give a reason.'; e2.classList.remove('hide'); return; }
      try { await doSave(r); close(); } catch (e) { e2.textContent = e.message; e2.classList.remove('hide'); }
    }; } });
}
function wsSubmit(){
  const returned = ws.ctx.analysis.status === 'returned';
  // 065: microbiology has no instrument and no reagent lots; 102: nor has identification (Complies / Does not comply only)
  const norun = ['microbiology', 'identification'].includes(ws.ctx.analysis.test_type);
  const run = [...(norun ? [] : [['reagents', 'mobile phase / reagent lots']]),
               ['started_at', 'start date and time']].filter(([k]) => !String(ws.run[k] || '').trim()).map(([, l]) => l);
  if (!norun && !ws.run.equipment_ids.length && !ws.run.equipment_na) run.unshift('equipment used (or tick Not applicable)');   // 130
  const calcOk = (ws.calc || {}).ok;
  if (run.length || !calcOk){
    ws.showMissing = true; render();
    toast('Not complete yet', run.length ? `Fill in the ${run.join(', ')} under Run details${calcOk ? '' : ', and the points listed under Results'}.` : 'Fill in the points listed under Results (empty boxes are marked in red).', 'err', 7000);
    return;
  }
  if (ws.run.started_at > lagosNowLocal()){ toast('Check the start', 'The analysis start time is in the future.', 'err'); return; }
  // 4 Dec 2026 (user): a newer method approved while this worksheet was open - a reminder, never a block: submit on the
  // version it was started with, or move to the latest first. The worksheet records which versions it was done with.
  const older = (ws.ctx.templates || []).filter(t => t.status && t.status !== 'approved');
  signDialog({
    title: 'Submit worksheet', sub: `Worksheet #${ws.id} - complete`,
    ok: 'Sign as performed by', meaning: 'You sign as "Performed by" (analyst). The worksheet is then locked until it is checked or returned.',
    reason: returned ? 'Reason for the correction' : null, reasonRequired: returned,
    body: older.length ? `<div class="notice info" style="margin-bottom:12px">${I.info}<div><b>A newer method is approved</b> for ${older.map(t => esc(t.api) + ' (this worksheet: v' + esc(t.version) + ')').join(', ')}.
        You can submit on the version this worksheet was started with, or use the latest method first (what you typed stays).
        <div style="margin-top:8px"><button type="button" class="btn btn-ghost btn-sm" data-close onclick="setTimeout(() => wsUpdateMethod(${ws.id}), 0)">Use the latest method instead</button></div></div></div>` : '',
    submit: async ({ password, reason }) => {
      const res = await labPost('/worksheet/submit', wsBody({ password, reason }));
      toast('Submitted', res.oos ? `${res.oos} result(s) out of specification: OOS entries opened.` : 'All results within specification.', res.oos ? 'err' : 'ok', 7000);
      labClear(); go('/lab/my');
    }
  });
}
function wsCheck(){
  signDialog({
    title: 'Check worksheet', sub: `Worksheet #${ws.id}: compare the typed values with the chromatograms / results`, ok: 'Sign',
    meaning: 'Checked = you sign as "Checked by" (QC Supervisor). Returned = it goes back to the analyst with your reason.',
    body: `${((ws.src || {}).batch_oos || []).length ? `<div class="notice" style="margin-bottom:12px;color:var(--danger)">${I.alert} <span><b>Open OOS on this batch:</b> ${ws.src.batch_oos.map(b => `${esc(b.batch_no)} (${b.open_oos} open)`).join(', ')}.
        The batch cannot be approved for production or reviewed by the QC Manager until ${ws.src.batch_oos.length === 1 && ws.src.batch_oos[0].open_oos === 1 ? 'it is' : 'they are'} closed or invalidated in the <a href="#/lab/oos">OOS log</a>.</span></div>` : ''}${(ws.ctx.templates || []).some(t => t.status && t.status !== 'approved') ? `<div class="notice info" style="margin-bottom:12px">${I.info} <span><b>Done on an earlier method version:</b> ${(ws.ctx.templates || []).filter(t => t.status && t.status !== 'approved').map(t => esc(t.api) + ' v' + esc(t.version)).join(', ')}; a newer version is approved now. Return it if the change must apply.</span></div>` : ''}<div class="radio-cards" style="margin-bottom:14px"><label class="radio-card"><input type="radio" name="ck" value="check" checked> Checked</label>
      <label class="radio-card"><input type="radio" name="ck" value="return"> Return for correction</label></div>`,
    reason: 'Reason (needed to return)',
    submit: async ({ password, reason, wrap }) => {
      const act = $('input[name=ck]:checked', wrap).value;
      if (act === 'return' && !reason) throw new Error('Say why it is returned.');
      await labPost('/worksheet/check', { analysis_id: ws.id, password, action: act, reason, seen: labSeen('/worksheet?id=' + ws.id) });
      toast(act === 'check' ? 'Checked' : 'Returned to the analyst', `Worksheet #${ws.id}`, 'ok');
      // 129 (user): back to the batch, to pick the next worksheet (the batch this was opened from, else its first batch)
      const ids = ((ws.ctx || {}).samples || []).map(x => String(x.request_id)).filter(Boolean);
      const to = ids.includes(labLastBatch) ? labLastBatch : ids[0];
      labClear(); if (typeof refreshPending === 'function') refreshPending();
      if (to) go('/lab/request/' + to); else render();
    }
  });
}


/* ---- chromatograms: upload (PDF -> server -> MinIO) and open with the fingerprint checked in the browser ---- */
function labAttachmentActions(d, id){
  if (!d.attachments_editable || !d.attachment_lifecycle_available) return '';
  return `<button class="btn btn-ghost btn-sm" onclick="labChangeAttachment(${d.analysis.id},${id},'replace')">Replace</button>
    <button class="btn btn-ghost btn-sm" onclick="labChangeAttachment(${d.analysis.id},${id},'delete')">Delete</button>`;
}
function labAttachmentAudit(d){
  const pending = d.attachment_operations || [];
  return `${pending.length ? `<div class="card-b notice" role="alert"><div><b>A file operation needs attention.</b> This worksheet cannot be signed until it is resolved.
    ${pending.map(op => `<div class="small">#${esc(op.operation_id)} ${esc(op.kind)}: ${esc(op.status)}${op.error ? ' - ' + esc(op.error) : ''}
      ${op.can_retry ? `<button class="btn btn-ghost btn-sm" onclick="labResumeAttachment('${esc(op.operation_id)}',this)">Resume file operation</button>` : ''}</div>`).join('')}
    <button class="btn btn-ghost btn-sm" onclick="labRefresh()">Refresh status</button></div></div>` : ''}
    ${d.attachments_editable && !d.attachment_lifecycle_available ? '<div class="card-b small muted">Replacement and deletion are unavailable until permanent storage removal is configured.</div>' : ''}
    `;
}
async function labResumeAttachment(operationId, button){
  button.disabled = true;
  try {
    await labPost('/attachment/retry', { operation_id: operationId });
    toast('File operation completed', 'Storage removal was verified and the audit record retained.', 'ok');
  } catch (e) { toast('File operation not completed', e.message, 'err', 12000); }
  finally { button.disabled = false; labRefresh(); }
}
// 21 Nov 2026 (user): the analyst's own PDFs - no dialog, no reason, no password; a short confirmation only
function labChangeAttachment(analysisId, attachmentId, kind){
  const d = labCache['/worksheet?id=' + analysisId];
  if (!d || !d.attachments_editable || !d.attachment_lifecycle_available){
    toast('File cannot be changed', 'Only the analyst of this worksheet can change its PDFs, and not after the batch is closed.', 'err'); return;
  }
  const file = (d.attachments || []).find(f => f.id === attachmentId);
  if (!file){ toast('File not found', 'Refresh the worksheet before trying again.', 'err'); return; }
  const send = async body => {
    try {
      await labPost('/attachment/' + kind, body);
      toast(kind === 'replace' ? 'Chromatogram / result replaced' : 'Chromatogram / result removed', file.file_name, 'ok');
    } catch (e) { toast(kind === 'replace' ? 'Not replaced' : 'Not removed', e.message, 'err', 8000); }
    labRefresh();
  };
  if (kind !== 'replace') return send({ attachment_id: attachmentId });
  const pick = document.createElement('input');
  pick.type = 'file'; pick.accept = 'application/pdf'; pick.style.display = 'none';
  pick.onchange = async () => {
    const f = pick.files[0]; pick.remove();
    if (!f) return;
    if (!f.size || f.size > 10 * 1024 * 1024){ toast('Not replaced', 'Choose a PDF no larger than 10 MB.', 'err'); return; }
    send({ attachment_id: attachmentId, file_name: f.name, content_type: 'application/pdf', data_base64: await fileToBase64(f) });
  };
  document.body.appendChild(pick); pick.click();
}
function fileToBase64(file){
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).replace(/^data:[^,]*,/, ''));
    r.onerror = () => reject(new Error('The file could not be read.'));
    r.readAsDataURL(file);
  });
}
async function wsUpload(files){
  if (!files.length) return;
  const id = ws.id;
  let done = 0;
  for (const f of files){
    if (f.size > 10 * 1024 * 1024){ toast('Too large', `${f.name} is larger than 10 MB.`, 'err'); continue; }
    try {
      toast('Uploading', f.name);
      await labPost('/attachment/upload', { analysis_id: id, file_name: f.name, content_type: f.type || 'application/pdf', data_base64: await fileToBase64(f) });
      done++;
    } catch (e) { toast('Not added: ' + f.name, e.message, 'err', 7000); }
  }
  if (done) toast('Chromatogram / result added', `${done} file(s) stored with their fingerprint.`, 'ok');
  labRefresh();
}
async function labOpenFile(id, expected){
  const out = $('#att-ver-' + id);
  try {
    const res = await fetch(API_BASE + LAB + '/attachment?id=' + id, { headers: { Authorization: getToken() } });
    if (!res.ok){ let m = 'Could not open the file.'; try { m = (await res.json()).error || m; } catch (e) { /* not json */ } throw new Error(m); }
    const blob = await res.blob();
    let verdict = '';
    if (window.crypto && crypto.subtle){
      const hex = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()))).map(b => b.toString(16).padStart(2, '0')).join('');
      verdict = hex === expected ? 'ok' : 'bad';
    }
    if (out) out.innerHTML = verdict === 'ok' ? '<span class="badge b-ok">fingerprint verified</span>'
      : verdict === 'bad' ? '<span class="badge b-danger">FINGERPRINT MISMATCH</span>' : '';
    if (verdict === 'bad'){ toast('Fingerprint mismatch', 'This file is not the one that was uploaded. Report it to QA.', 'err', 10000); return; }
    const url = URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
    const link = document.createElement('a'); link.href = url; link.target = '_blank'; link.rel = 'noopener';
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (e) { toast('Could not open the file', e.message, 'err'); }
}
async function labFetchDownload(id){
  const res = await fetch(API_BASE + LAB + '/attachment?id=' + encodeURIComponent(id), { headers: { Authorization: getToken() } });
  if (!res.ok){ const body = await res.json().catch(() => null); throw new Error(body?.error || `Could not fetch the PDF (HTTP ${res.status}).`); }
  return res.blob();
}
async function labVerifyDownload(bytes, expected){
  const hex = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))).map(b => b.toString(16).padStart(2, '0')).join('');
  if (hex !== expected) throw new Error('Fingerprint mismatch. Report it to QA.');
}
function labSaveDownload(blob, name){
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a'); link.href = url; link.download = name;
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
async function labDownloadFile(id, fileName, expected){
  try {
    const blob = await labFetchDownload(id);
    if (window.crypto?.subtle) await labVerifyDownload(await blob.arrayBuffer(), expected);
    labSaveDownload(blob, fileName || `chromatogram-${id}.pdf`);
  } catch (e) { toast('Could not download the file', e.message, 'err', 9000); }
}
function labZipName(name){ return name.replace(/[\x00-\x1f<>:"/\\|?*]/g, '_').replace(/[. ]+$/, ''); }
function labStoredZip(files){
  // Store PDFs as-is: one local header per file, followed by the ZIP central directory.
  const table = Uint32Array.from({ length: 256 }, (_, i) => {
    for (let j = 0; j < 8; j++) i = (i >>> 1) ^ (i & 1 ? 0xedb88320 : 0);
    return i;
  });
  const encoder = new TextEncoder(), parts = [], directory = [];
  let offset = 0, dirSize = 0;
  if (files.length >= 0xffff) throw new Error('Too many files for one ZIP. Download PDFs individually.');
  const header = (size, magic) => {
    const v = new DataView(new ArrayBuffer(size)); v.setUint32(0, magic, true); return v;
  };
  for (const { name, bytes } of files){
    const n = encoder.encode(name);
    if (n.length > 0xffff || offset + 30 + n.length + bytes.length + dirSize + 46 + n.length + 22 >= 0xffffffff)
      throw new Error('These PDFs are too large for one ZIP. Download PDFs individually.');
    let crc = 0xffffffff;
    for (const b of bytes) crc = (crc >>> 8) ^ table[(crc ^ b) & 255];
    crc ^= 0xffffffff;
    const local = header(30, 0x04034b50), central = header(46, 0x02014b50);
    const metadata = (h, at) => {
      h.setUint16(at, 20, true); h.setUint16(at + 2, 0x0800, true); // UTF-8 filenames
      h.setUint16(at + 8, 33, true); // DOS date: Jan 1, 1980
      h.setUint32(at + 10, crc, true);
      h.setUint32(at + 14, bytes.length, true); h.setUint32(at + 18, bytes.length, true);
      h.setUint16(at + 22, n.length, true);
    };
    metadata(local, 4); metadata(central, 6);
    central.setUint16(4, 20, true); central.setUint32(42, offset, true);
    parts.push(local.buffer, n, bytes); directory.push(central.buffer, n);
    offset += 30 + n.length + bytes.length; dirSize += 46 + n.length;
  }
  const end = header(22, 0x06054b50);
  end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
  end.setUint32(12, dirSize, true); end.setUint32(16, offset, true);
  return new Blob([...parts, ...directory, end.buffer], { type: 'application/zip' });
}
async function labDownloadTestZip(button){
  const group = button.closest('[data-chrom-test]');
  const files = Array.from(group.querySelectorAll('[data-chrom-file]'), row => row.dataset);
  const label = button.textContent;
  button.disabled = true;
  try {
    if (!window.crypto?.subtle) throw new Error('This browser cannot verify fingerprints. Use QSync over HTTPS in a supported browser.');
    const entries = [];
    for (const [i, file] of files.entries()){
      const name = file.fileName || `chromatogram-${file.chromFile}.pdf`;
      button.textContent = `Verifying ${i + 1} of ${files.length}...`;
      try {
        const pdf = await labFetchDownload(file.chromFile);
        const bytes = new Uint8Array(await pdf.arrayBuffer());
        await labVerifyDownload(bytes, file.sha256);
        entries.push({ name: `${file.chromFile}-${labZipName(name) || 'chromatogram.pdf'}`, bytes });
      } catch (e) { throw new Error(`${name}: ${e.message}`); }
    }
    labSaveDownload(labStoredZip(entries), `${labZipName(group.dataset.chromTest)}-chromatograms.zip`);
  } catch (e) { toast('No ZIP downloaded', e.message, 'err', 9000); }
  finally { button.textContent = label; button.disabled = false; }
}

/* ============================================================ OOS log ============================================================ */
// 126: every OOS entry stays in the log: Open, Closed (reason + CAPA) or Invalidated (reason); QC results and IPQA results
let oosF = { status: '', source: '', stage: '', product: '', q: '' };
const OOS_STATUS = { open: ['Open', 'b-danger'], closed: ['Closed', 'b-slate'], invalidated: ['Invalidated', 'b-info'] };
function oosCanAct(e){
  return e.source === 'IPQA' ? ['qc_supervisor', 'qc_manager', 'qa_supervisor', 'qa_manager'].some(hasLabRole) : ['qc_supervisor', 'qc_manager'].some(hasLabRole);
}
function viewLabOos(){
  const d = labGet('/oos');
  if (!d) return labWait('OOS log', 'QC Laboratory');
  if (d.error) return labFail('OOS log', 'QC Laboratory', d.error);
  const all = d.entries || [], q = oosF.q.trim().toLowerCase();
  const rows = all.filter(e => (!oosF.status || e.status === oosF.status) && (!oosF.source || e.source === oosF.source)
    && (!oosF.stage || e.stage === oosF.stage) && (!oosF.product || e.product_name === oosF.product)
    && (!q || [e.request_no, e.batch_no, e.product_name, e.api, e.reference].join(' ').toLowerCase().includes(q)));
  const opts = (k, label) => `<select class="inp" data-oosf="${k}" style="width:auto"><option value="">${label}</option>${[...new Set(all.map(e => e[k === 'product' ? 'product_name' : k]).filter(Boolean))].sort()
    .map(v => `<option value="${esc(v)}" ${oosF[k] === v ? 'selected' : ''}>${esc(k === 'status' ? (OOS_STATUS[v] || [v])[0] : v)}</option>`).join('')}</select>`;
  const n = st => all.filter(e => e.status === st).length;
  return {
    title:'OOS log', crumb:'QC Laboratory',
    html: `${pageHead('Out-of-specification log', 'Every result outside its limit, from QC worksheets and IPQA sheets. An open entry stops the batch: no approval for production and no QC Manager review until it is closed (with CAPA) or invalidated. The investigation itself stays on paper.')}
      <div class="card"><div class="card-b filter-bar" style="border-bottom:1px solid var(--line-2);padding:14px 18px"><div class="row" style="flex-wrap:wrap;gap:8px">
        <div class="search filter-search"><span class="ic">${I.search}</span><input class="inp" id="oosQ" autocomplete="off" style="padding-left:34px;border-radius:20px" placeholder="Search batch, product, request" value="${esc(oosF.q)}"></div>
        ${opts('status', 'All states')}${opts('source', 'QC and IPQA')}${opts('stage', 'All stages')}${opts('product', 'All products')}
        <span class="muted small">${n('open')} open, ${n('closed')} closed, ${n('invalidated')} invalidated</span></div></div>
      ${rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Raised</th><th>Source</th><th>Request / Batch</th><th>Stage</th><th>API / Parameter</th><th>Result</th><th>Status</th><th></th></tr></thead><tbody>
        ${rows.map(e => `<tr><td class="small">${fmtDateTime(e.raised_at)}${e.superseded ? '<div class="tiny muted">replaced by a correction</div>' : ''}</td>
          <td><span class="chip">${esc(e.source)}</span></td>
          <td><a class="req-no" href="#/lab/request/${e.request_id}">${esc(e.request_no)}</a><div class="tiny muted">${esc(e.product_name)} ${esc(e.batch_no)}</div></td>
          <td class="small">${esc(e.stage)}</td>
          <td>${esc(e.api)}${e.source === 'QC' ? `<div class="tiny muted mono">${esc(e.sample_label)}</div>` : ''}</td>
          <td class="strong tnum" style="color:var(--danger)">${esc(e.source === 'IPQA' ? (e.value_text || '') + ' ' + (e.unit || '') : resText(e, true))}<div class="tiny muted">${esc(e.limit_text || '')}</div></td>
          <td><span class="badge ${(OOS_STATUS[e.status] || ['', 'b-slate'])[1]}">${esc((OOS_STATUS[e.status] || [e.status])[0])}</span>${e.status !== 'open' ? `<div class="tiny muted">${esc(e.reference || '')}${e.capa ? '<br>CAPA: ' + esc(e.capa) : ''}<br>${esc(e.closed_by || '')}, ${fmtDateTime(e.closed_at)}</div>` : ''}</td>
          <td style="text-align:right;white-space:nowrap">${e.status === 'open' && oosCanAct(e) ? `<button class="btn btn-ghost btn-sm" onclick="labOosClose('${e.key}','close')">Close</button> <button class="btn btn-ghost btn-sm" onclick="labOosClose('${e.key}','invalidate')">Invalidate</button>` : ''}</td></tr>`).join('')}
        </tbody></table></div>` : `<div class="card-b">${emptyState('checkCircle', 'No entries', all.length ? 'No entry matches the filters.' : 'No OOS entries yet.')}</div>`}</div>`,
    bind(){
      $$('[data-oosf]').forEach(x => x.onchange = () => { oosF[x.dataset.oosf] = x.value; render(); });
      const el = $('#oosQ'); if (el) el.addEventListener('input', debounce(ev => { oosF.q = ev.target.value; render(); const y = $('#oosQ'); if (y){ y.focus(); y.setSelectionRange(y.value.length, y.value.length); } }, 260));
    }
  };
}
function labOosClose(key, action){
  const e = ((labCache['/oos'] || {}).entries || []).find(x => x.key === key); if (!e) return;
  const close = action === 'close';
  signDialog({
    title: (close ? 'Close' : 'Invalidate') + ' ' + e.source + ' OOS entry',
    sub: `${e.request_no} - ${e.api}${e.source === 'QC' ? ' ' + (e.sample_label || '') : ''}: ${e.source === 'IPQA' ? (e.value_text || '') + ' ' + (e.unit || '') : numDp(e.value_reported, resDp(e)) + (e.unit || '')} (${e.limit_text || ''})`,
    ok: close ? 'Sign and close' : 'Sign and invalidate',
    meaning: close ? 'Closed = the OOS is confirmed: the investigation is done and the CAPA is recorded. It stays in the log as Closed.'
                   : 'Invalidated = the result was not a true OOS (for example a laboratory error found by the investigation). It stays in the log as Invalidated.',
    reason: close ? 'Investigation number and reason' : 'Why it is invalidated', reasonRequired: true,
    body: close ? `<div class="field"><label for="oosCapa">CAPA (corrective and preventive action)</label><textarea class="inp" id="oosCapa" rows="2"></textarea></div>` : '',
    submit: async ({ password, reason, wrap }) => {
      const capa = close ? $('#oosCapa', wrap).value.trim() : '';
      if (close && !capa) throw new Error('Enter the CAPA.');
      await labPost('/oos/close', { source: e.source, id: e.id, action, password, reason, capa });
      toast(close ? 'OOS closed' : 'OOS invalidated', e.request_no, 'ok'); labRefresh();
    }
  });
}

/* ============================================================ Lab master data ============================================================ */
let mdTab = 'products', mdProduct = null;
const TPL_STAGE = { draft: 'Draft', returned: 'Returned', in_review: 'With QC Manager', reviewed: 'With QA Manager (old route)', approved: 'Approved', retired: 'Retired' };
const CHG_STATUS = { submitted: [c => 'With ' + chgApprover(c.kind), 'b-warn'], reviewed: [() => 'With QA Manager', 'b-warn'],   // 143: one approver
                     approved: [() => 'Approved', 'b-ok'], returned: [() => 'Returned', 'b-danger'] };
// Lab master data (065, 13 Nov 2026): Method templates is a grid per product group (test x API, the current version in each cell);
// Approvals is one list of everything not finished, with the button to act in the row (yours first); History is what is finished.
let mdFilter = '', mdQ = '', mdOpened = '';
const GRID_TESTS = ['assay', 'dissolution', 'content_uniformity', 'identification', 'microbiology', 'weight_variation', 'ph'];
const ROW_TESTS = ['microbiology', 'weight_variation', 'ph'];   // one method for the whole product (no API columns)
function viewLabMaster(){
  const d = labGet('/masterdata');
  if (!d) return labWait('Lab master data', 'Administration');
  if (d.error) return labFail('Lab master data', 'Administration', d.error);
  if (d.roles && !S.lab) S.signRoles = d.roles;
  if (mdTab === 'changes') mdTab = 'approvals';   // the old tab name (links, tests)
  const qcs = isStarter(), qas = isProductStarter(), qcm = hasLabRole('qc_manager'), qam = hasLabRole('qa_manager');
  const mdTabOk = k => oklTabOk('qsync.master.' + k);   // 128: each tab has its own access line
  const ap = mdApprovalItems(d);
  const mine = ap.filter(x => x.forMe).length;
  // a link from My approvals or an e-mail: #/lab/master?open=tpl:12 / chg:5 opens that item once (the sign dialog when it is yours)
  const open = (/[?&]open=((?:tpl|chg):\d+)/.exec(currentPath()) || [])[1];
  if (open && open !== mdOpened){ mdOpened = open; mdTab = 'approvals'; setTimeout(() => { mdOpenItem(open); try { history.replaceState(null, '', '#/lab/master'); } catch (e) { /* ignore */ } }, 50); }
  // 130: #/lab/master?tab=history (the system review's links) opens that tab once
  const tabQ = (/[?&]tab=(products|standards|equipment|templates|approvals|history|lists)\b/.exec(currentPath()) || [])[1];
  if (tabQ){ mdTab = tabQ; try { history.replaceState(null, '', '#/lab/master'); } catch (e) { /* ignore */ } }
  const tabs = [['products', 'Products and specs', 0], ['standards', 'Working standards', 0], ['equipment', 'Equipment', 0], ['templates', 'Method templates', 0],
                ['approvals', `Approvals${ap.length ? ` (${ap.length} open)` : ''}`, mine], ['history', 'History', 0], ['lists', 'Lists', 0]].filter(t => mdTabOk(t[0]));   // 135: Lists
  if (!tabs.length) return { title:'Lab master data', crumb:'Administration', html: pageHead('Lab master data', '') + oklTabDenied('any Lab master data tab') };
  if (!tabs.some(t => t[0] === mdTab)) mdTab = tabs[0][0];
  let body = '';
  if (mdTab === 'products') body = mdProductsBody(qcs, qas);
  else if (mdTab === 'standards'){
    body = `<div class="card"><div class="card-h"><div><h3>Working-standard register</h3><div class="sub">A standard without an expiry date, or past it, cannot be picked on a worksheet. A new standard or a change is started by the QC Supervisor and approved by the QC Manager.</div></div>
        ${qcs ? `<button class="btn btn-primary btn-sm" onclick="mdStandard()">${I.plus} Add standard</button>` : ''}</div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Number</th><th>Substance</th><th>Potency</th><th>Expiry</th><th>Usable today</th><th></th></tr></thead><tbody>
      ${d.standards.map(w => `<tr><td class="mono strong">${esc(w.ws_no)}</td><td>${esc(w.substance)}${w.notes ? `<div class="tiny muted">${esc(w.notes)}</div>` : ''}</td><td class="tnum">${esc(w.potency_pct)}%</td>
        <td>${fmtDate(w.expiry_date)}</td><td>${w.usable_today ? '<span class="badge b-ok">Yes</span>' : `<span class="badge b-danger">${!w.active ? 'Inactive' : w.expiry_date ? 'Expired' : 'No expiry date'}</span>`}</td>
        <td style="text-align:right">${qcs ? `<button class="btn btn-ghost btn-sm" onclick="mdStandard(${w.id})">${I.edit} Request change</button>` : ''}</td></tr>`).join('')}</tbody></table></div></div>`;
  } else if (mdTab === 'equipment'){
    const ed = hasLabRole('qc_supervisor');   // 127: a change request, started by the QC Supervisor, approved by the QC Manager
    body = `<div class="card"><div class="card-h"><div><h3>Equipment</h3><div class="sub">Adding or changing equipment is a change request: the QC Supervisor starts it, the QC Manager approves it.</div></div>${ed ? `<button class="btn btn-primary btn-sm" onclick="mdEquipment()">${I.plus} Add equipment</button>` : ''}</div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Number</th><th>Type</th><th>Description</th><th>Calibration due</th><th>Active</th><th></th></tr></thead><tbody>
      ${d.equipment.map(q => `<tr><td class="mono strong">${esc(q.eq_no)}</td><td>${esc(q.eq_type || '')}</td><td class="small">${esc(q.description || '')}</td><td>${fmtDate(q.calibration_due)}</td>
        <td>${q.active ? 'Yes' : 'No'}</td><td style="text-align:right">${ed ? `<button class="btn btn-ghost btn-sm" onclick="mdEquipment(${q.id})">${I.edit} Request change</button>` : ''}</td></tr>`).join('')}</tbody></table></div></div>`;
  } else if (mdTab === 'templates') body = mdTemplatesBody(d, qcs);
  else if (mdTab === 'approvals') body = mdApprovalsBody(ap, qcs);
  else if (mdTab === 'lists') body = mdListsBody(d);   // 135 (certs.js)
  else body = mdHistoryBody(d);
  return {
    title:'Lab master data', crumb:'Administration',
    html: `${pageHead('Lab master data', 'Settings and system changes: products and their IPQA checks, working standards, equipment and the locked method templates. Every change is signed and approved.')}
      ${!qcs && !qas && !qcm && !qam ? `<div class="notice" style="margin-bottom:16px">${I.info} Products and specs: the QA Supervisor starts a change and the QA Manager approves it. Product details, working standards, equipment and method templates: the QC Supervisor starts it and the QC Manager approves it. You can read everything here.</div>` : ''}
      <div class="tabs">${tabs.map(([k, l, n]) => `<div class="tab ${k === mdTab ? 'active' : ''}" onclick="mdTab='${k}';mdProduct=null;render()">${esc(l)}${n ? tabCount(0, n) : ''}</div>`).join('')}</div>${body}`,
    bind(){
      const q = $('#mdQ'); if (q) q.addEventListener('input', debounce(e => { mdQ = e.target.value; render(); const x = $('#mdQ'); if (x){ x.focus(); x.setSelectionRange(x.value.length, x.value.length); } }, 260));
      const f = $('#mdFilter'); if (f) f.onchange = () => { mdFilter = f.value; render(); };
    }
  };
}

// ---------- Method templates: one card per product group, a grid per product ----------
// the methods of one product, current version per (test, API), retired versions left out (they are in each cell's history)
function productMethods(templates, product){
  const live = (templates || []).filter(t => t.product_name === product && t.status !== 'retired');
  const cell = (test, api) => { const xs = live.filter(t => t.test_type === test && String(t.api).trim().toLowerCase() === String(api).trim().toLowerCase());
    return { approved: xs.filter(t => t.status === 'approved').sort((a, b) => b.version - a.version)[0] || null, draft: xs.find(t => t.status === 'draft') || null }; };
  const apis = [...new Set(live.filter(t => !ROW_TESTS.includes(t.test_type) && String(t.api).trim()).map(t => String(t.api).trim()))]
    .filter((a, i, all) => all.findIndex(b => b.toLowerCase() === a.toLowerCase()) === i).sort((a, b) => a.localeCompare(b));
  return { live, cell, apis };
}
function mdCellHtml(product, test, api, c, qcs){
  const js = s => esc(JSON.stringify(String(s)));
  const click = `onclick='mdCell(${js(product)}, ${js(test)}, ${js(api)})'`;
  if (!c.approved && !c.draft) return qcs ? `<button class="btn btn-ghost btn-sm" title="New method" onclick='mdTemplate(null, "new", { product: ${js(product)}, test: ${js(test)}, api: ${js(api)} })'>${I.plus}</button>` : '<span class="muted">--</span>';
  const d = c.draft;
  const tag = d ? (d.stage_of_change === 'in_review' ? '<span class="badge b-warn">with QC Manager</span>' : d.stage_of_change === 'reviewed' ? '<span class="badge b-warn">with QA Manager</span>'
    : d.stage_of_change === 'returned' ? '<span class="badge b-danger">returned</span>' : (d.problems || []).length ? '<span class="badge b-danger">draft, not complete</span>' : '<span class="badge b-slate">draft</span>') : '';
  return `<button class="btn btn-ghost btn-sm" style="padding:2px 8px;min-height:0" ${click}>${c.approved ? `<span class="badge b-ok">v${esc(c.approved.version)}</span>` : '<span class="muted">none yet</span>'}</button>${tag ? `<div style="margin-top:3px">${tag}</div>` : ''}`;
}
function productGridHtml(d, product, qcs){
  const { live, cell, apis } = productMethods(d.templates, product);
  if (!live.length) return `<div class="small muted" style="padding:6px 0 12px">No methods yet.${qcs ? ` Use <b>New template</b> or <b>Copy methods from another product</b>.` : ''}</div>`;
  const q = mdQ.trim().toLowerCase();
  const tests = GRID_TESTS.filter(t => live.some(x => x.test_type === t));
  const rows = tests.map(test => {
    const name = TEST_TYPES[test] || test;
    const ownApis = [...new Set(live.filter(t => t.test_type === test).map(t => String(t.api).trim()))];
    const extra = ownApis.filter(a => !apis.some(b => b.toLowerCase() === a.toLowerCase()));   // a product-level test, or an identification without an API
    if (q && !name.toLowerCase().includes(q) && !ownApis.concat(apis).some(a => a.toLowerCase().includes(q))) return '';
    if (ROW_TESTS.includes(test) || (extra.length && !apis.length))
      return `<tr><td class="strong">${esc(name)}</td><td colspan="${Math.max(apis.length, 1)}">${ownApis.map(a => `<span style="display:inline-block;margin-right:14px">${ROW_TESTS.includes(test) ? '' : `<span class="tiny muted">${esc(a || 'no API')}</span> `}${mdCellHtml(product, test, a, cell(test, a), qcs)}</span>`).join('')}</td></tr>`;
    return `<tr><td class="strong">${esc(name)}${extra.map(a => `<div class="tiny muted">also: ${esc(a || 'no API')} ${mdCellHtml(product, test, a, cell(test, a), qcs)}</div>`).join('')}</td>
      ${apis.map(a => `<td>${mdCellHtml(product, test, a, cell(test, a), qcs)}</td>`).join('')}</tr>`;
  }).join('');
  if (!rows) return '';
  return `<div class="tbl-wrap"><table class="tbl" style="min-width:0" data-nosort><thead><tr><th style="width:170px">Test</th>${apis.length ? apis.map(a => `<th>${esc(a)}</th>`).join('') : '<th></th>'}</tr></thead><tbody>${rows}</tbody></table></div>`;
}
function mdTemplatesBody(d, qcs){
  const flags = d.product_flags || {};
  const groups = {};
  (d.products || []).forEach(p => { const g = (flags[p] || {}).method_group || p; (groups[g] = groups[g] || []).push(p); });
  const names = Object.keys(groups).sort((a, b) => a.localeCompare(b));
  const show = g => !mdFilter || mdFilter === g || groups[g].includes(mdFilter);
  const cards = names.filter(show).map(g => {
    const prods = groups[g].filter(p => !mdFilter || mdFilter === g || mdFilter === p).sort();
    const inner = prods.map(p => { const grid = productGridHtml(d, p, qcs); return grid === '' ? '' : `<div style="margin:4px 0 14px"><div class="row" style="justify-content:space-between;margin-bottom:6px">
        <h4 style="margin:0">${esc(p)}</h4></div>${grid}</div>`; }).join('');
    if (!inner) return '';
    return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(g)}</h3>${groups[g].length > 1 ? '<div class="sub">These products share their methods: a new version on one offers "same change" for the others.</div>' : ''}</div></div>
      <div class="card-b">${inner}</div></div>`;
  }).join('');
  return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Method templates</h3><div class="sub">The current version of each method, per product. Click a version to see it, try it, change it or see its history. The QC Supervisor drafts, the QC Manager approves; waiting ones are on <b>Approvals</b>.</div></div>
      ${qcs ? `<div class="row" style="gap:8px"><button class="btn btn-ghost btn-sm" onclick="mdCopyProduct()">${I.layers || I.plus} Copy methods from another product</button>
        <button class="btn btn-primary btn-sm" onclick="mdTemplate()">${I.plus} New template</button></div>` : ''}</div>
    <div class="card-b filter-bar" style="padding:12px 18px"><div class="row" style="gap:10px;flex-wrap:wrap">
      <select class="inp" id="mdFilter" style="max-width:280px"><option value="">All products</option>
        ${names.filter(g => groups[g].length > 1).map(g => `<option value="${esc(g)}" ${mdFilter === g ? 'selected' : ''}>Group: ${esc(g)}</option>`).join('')}
        ${(d.products || []).slice().sort().map(p => `<option value="${esc(p)}" ${mdFilter === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select>
      <div class="search filter-search"><span class="ic">${I.search}</span><input class="inp" id="mdQ" autocomplete="off" style="padding-left:34px;border-radius:20px" placeholder="Search test or API" value="${esc(mdQ)}"></div>
    </div></div></div>
    ${cards || `<div class="card"><div class="card-b">${emptyState('search', 'Nothing matches', 'Change the product or the search.')}</div></div>`}`;
}
// one cell: every version of that method (newest first) with what you can do on each
function mdCell(product, test, api){
  const d = labCache['/masterdata'] || {};
  const lc = x => String(x || '').trim().toLowerCase();
  const all = (d.templates || []).filter(t => t.product_name === product && t.test_type === test && lc(t.api) === lc(api)).sort((a, b) => b.version - a.version);
  if (!all.length) return;
  const qcs = isStarter();
  const approved = all.find(t => t.status === 'approved'), draft = all.find(t => t.status === 'draft');
  openModal({ title: `${product} - ${TEST_TYPES[test] || test}${ROW_TESTS.includes(test) ? '' : ' - ' + (api || 'no API')}`, size: 'wide',
    sub: approved ? `In use: v${approved.version}${approved.method_ref ? ' - ' + approved.method_ref : ''}` : 'No approved version yet',
    body: `${approved ? mdParamsHtml(approved.parameters, test) : ''}
      <h4 style="margin:10px 0 6px">Versions</h4>
      <div class="tbl-wrap"><table class="tbl" style="min-width:0" data-nosort><thead><tr><th>Version</th><th>Status</th><th>Drafted</th><th>Approved</th><th></th></tr></thead><tbody>
      ${all.map(t => `<tr><td class="tnum strong">v${esc(t.version)}</td><td>${tplStatusHtml(t)}</td>
        <td class="small">${esc(t.drafted_by || 'setup')}<div class="tiny muted">${fmtDate(t.drafted_at)}</div></td>
        <td class="small">${esc(t.approved_by || '--')}<div class="tiny muted">${t.approved_at ? fmtDate(t.approved_at) : t.retired_at ? 'retired ' + fmtDate(t.retired_at) : ''}</div></td>
        <td style="text-align:right;white-space:nowrap">${tplActions(t, d, true)}</td></tr>`).join('')}</tbody></table></div>`,
    footer: `${approved && !draft && qcs ? `<button class="btn btn-primary" onclick="closeModalOf(this.closest('.modal'));mdTemplate(${approved.id},'copy')">${I.edit} New version</button>` : ''}<button class="btn btn-ghost" data-close>Close</button>` });
}
function tplStatusHtml(t){
  return `<span class="badge ${t.status === 'approved' ? 'b-ok' : t.status === 'draft' ? (t.stage_of_change === 'returned' ? 'b-danger' : 'b-warn') : 'b-slate'}">${esc(TPL_STAGE[t.stage_of_change] || t.status)}</span>
    ${t.returned_note && t.stage_of_change === 'returned' ? `<div class="tiny muted">${esc(t.returned_by || '')}: ${esc(t.returned_note)}</div>` : ''}
    ${t.status === 'draft' && (t.problems || []).length ? `<div class="tiny" style="color:var(--danger)" title="${esc((t.problems || []).join(' '))}">${I.alert} not complete (${t.problems.length})</div>` : ''}
    ${t.status === 'draft' && TRY_TESTS.includes(t.test_type) ? (t.try_current ? `<div class="tiny" style="color:var(--ok, #16794C)">${I.check || ''} tried out</div>` : '<div class="tiny muted">not tried out yet</div>') : ''}`;
}
// the buttons for one method version, for the person looking (the same everywhere: cell, Approvals)
function tplActions(t, d, inModal){
  const qcs = isStarter(), qcm = hasLabRole('qc_manager'), qam = hasLabRole('qa_manager');
  const close = inModal ? `closeModalOf(this.closest('.modal'));` : '';
  const b = [`<button class="btn btn-ghost btn-sm" onclick="${close}mdTemplateView(${t.id})">View</button>`];
  if (t.status !== 'retired' && TRY_TESTS.includes(t.test_type) && (qcs || qcm)) b.push(`<a class="btn btn-ghost btn-sm" href="#/lab/master/try/${t.id}" onclick="${close}">Try it</a>`);
  if (['draft', 'returned'].includes(t.stage_of_change) && qcs){
    b.push(`<button class="btn btn-ghost btn-sm" onclick="${close}mdTemplate(${t.id},'edit')">${I.edit} Edit</button>`);
    b.push(`<button class="btn btn-primary btn-sm" onclick="${close}mdTplSubmit(${t.id})">Send for review</button>`);
  }
  // 127: a draft never sent for approval can be deleted (no reason asked)
  if (t.stage_of_change === 'draft' && (qcs || t.drafted_by_id === d.me)) b.push(`<button class="btn btn-ghost btn-sm" style="color:var(--danger)" onclick="${close}mdTplDelete(${t.id})">Delete draft</button>`);
  if (t.stage_of_change === 'in_review' && qcm && t.drafted_by_id !== d.me) b.push(`<button class="btn btn-primary btn-sm" onclick="${close}mdTplReview(${t.id})">Approve</button>`);
  if (t.stage_of_change === 'in_review' && t.drafted_by_id === d.me) b.push(recallBtn('template', t.id, `${t.api} v${t.version}`, true));
  if (t.stage_of_change === 'reviewed' && qam && t.drafted_by_id !== d.me && t.reviewed_by_id !== d.me) b.push(`<button class="btn btn-primary btn-sm" onclick="${close}mdApprove(${t.id})">Approve</button>`);
  return b.join(' ');
}

// ---------- Approvals: everything not finished, the action in the row, yours first ----------
function mdApprovalItems(d){
  const qcs = isStarter(), qcm = hasLabRole('qc_manager'), qam = hasLabRole('qa_manager'), me = d.me;
  const chg = (d.changes || []).filter(c => ['submitted', 'reviewed', 'returned'].includes(c.status)).map(c => {
    const dec = c.kind === 'product' ? (qam && ['submitted', 'reviewed'].includes(c.status) && c.reviewed_by_id !== me) : (qcm && c.status === 'submitted');   // 143
    const forMe = (dec && c.initiated_by_id !== me) || (c.status === 'returned' && c.initiated_by_id === me);
    const acts = [`<button class="btn btn-ghost btn-sm" onclick="chgView(${c.id})">View</button>`];
    if (dec && c.initiated_by_id !== me) acts.push(`<button class="btn btn-primary btn-sm" onclick="chgDecide(${c.id})">Approve</button>`);
    if (c.status === 'returned' && c.initiated_by_id === me && chgStarter(c.kind)) acts.push(`<button class="btn btn-primary btn-sm" onclick="chgResend(${c.id})">${I.edit} Correct and send again</button>`);
    if (c.status === 'submitted' && c.initiated_by_id === me) acts.push(recallBtn('change', c.id, c.title, true));
    const note = c.status === 'returned' && c.returned_note ? `${c.returned_by || ''}: ${c.returned_note}` : c.status === 'reviewed' && c.review_comment ? `${c.reviewed_by || ''}: ${c.review_comment}` : c.reason || '';
    return { key: 'chg:' + c.id, what: c.title, kind: CHG_KIND[c.kind] || 'Product', who: c.initiated_by, at: c.reviewed_at || c.initiated_at,
             where: CHG_STATUS[c.status][0](c), badge: CHG_STATUS[c.status][1], note, forMe, acts: acts.join(' ') };
  });
  const tpl = (d.templates || []).filter(t => ['in_review', 'reviewed', 'returned'].includes(t.stage_of_change)).map(t => {
    const forMe = (t.stage_of_change === 'in_review' && qcm && t.drafted_by_id !== me) || (t.stage_of_change === 'reviewed' && qam && t.drafted_by_id !== me && t.reviewed_by_id !== me)
      || (t.stage_of_change === 'returned' && t.drafted_by_id === me);
    return { key: 'tpl:' + t.id, what: `${t.product_name} - ${TEST_TYPES[t.test_type] || t.test_type}${ROW_TESTS.includes(t.test_type) ? '' : ' - ' + (t.api || 'no API')} v${t.version}`,
             kind: 'Method template', who: t.drafted_by, at: t.reviewed_at || t.submitted_at || t.drafted_at, where: TPL_STAGE[t.stage_of_change],
             badge: t.stage_of_change === 'returned' ? 'b-danger' : 'b-warn', note: t.stage_of_change === 'returned' ? `${t.returned_by || ''}: ${t.returned_note || ''}` : t.change_note || '',
             forMe, acts: tplActions(t, d), tryNote: t.status === 'draft' && TRY_TESTS.includes(t.test_type) ? (t.try_current ? 'tried out' : 'not tried out yet') : '' };
  });
  return chg.concat(tpl).sort((a, b) => String(a.at || '').localeCompare(String(b.at || '')));
}
function mdApprovalsBody(items, qcs){
  const d = labCache['/masterdata'] || {};
  const table = list => `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>What</th><th>Kind</th><th>Started</th><th>Where it is</th><th></th></tr></thead><tbody>
    ${list.map(o => `<tr><td><b>${esc(o.what)}</b>${o.note ? `<div class="tiny muted">${esc(o.note)}</div>` : ''}${o.tryNote ? `<div class="tiny muted">${esc(o.tryNote)}</div>` : ''}</td><td class="small">${esc(o.kind)}</td>
      <td class="small">${esc(o.who || 'setup')}<div class="tiny muted">${fmtDate(o.at)}</div></td><td><span class="badge ${o.badge}">${esc(o.where)}</span></td>
      <td style="text-align:right;white-space:nowrap">${o.acts}</td></tr>`).join('')}</tbody></table></div>`;
  const mine = items.filter(x => x.forMe), others = items.filter(x => !x.forMe);
  // drafts nobody has sent yet (the starter's, or made by a data fix): the QC / QA Supervisor sends them
  const drafts = (d.templates || []).filter(t => t.stage_of_change === 'draft' && (t.drafted_by_id === d.me || t.drafted_by_id == null));
  return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Waiting for you (${mine.length})</h3><div class="sub">Approve, review, or correct and send again: the button is in the row</div></div></div>
      ${mine.length ? table(mine) : `<div class="card-b">${emptyState('checkCircle', 'Nothing waiting for you', '')}</div>`}</div>
    ${qcs && drafts.length ? `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Drafts not sent yet (${drafts.length})</h3><div class="sub">Yours, or made by the system: edit, try it out, then send for review</div></div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Method</th><th>Status</th><th></th></tr></thead><tbody>
      ${drafts.map(t => `<tr><td><b>${esc(t.product_name)} - ${esc(TEST_TYPES[t.test_type] || t.test_type)}${ROW_TESTS.includes(t.test_type) ? '' : ' - ' + esc(t.api || 'no API')} v${esc(t.version)}</b>${t.change_note ? `<div class="tiny muted">${esc(t.change_note)}</div>` : ''}</td>
        <td>${tplStatusHtml(t)}</td><td style="text-align:right;white-space:nowrap">${tplActions(t, d)}</td></tr>`).join('')}</tbody></table></div></div>` : ''}
    <div class="card"><div class="card-h"><div><h3>Waiting for someone else (${others.length})</h3><div class="sub">Not yours to act on now: shown so you know where things are</div></div></div>
      ${others.length ? table(others) : `<div class="card-b">${emptyState('checkCircle', 'Nothing else open', '')}</div>`}</div>`;
}
// open one item from a link: the sign dialog when it is yours, else the item
function mdOpenItem(key){
  const d = labCache['/masterdata'] || {}, [kind, sid] = key.split(':'), id = Number(sid);
  const item = mdApprovalItems(d).find(x => x.key === key);
  if (kind === 'tpl'){
    const t = (d.templates || []).find(x => x.id === id); if (!t) return toast('Not found', 'That method is no longer there.', 'warn');
    if (item && item.forMe && t.stage_of_change === 'in_review') return mdTplReview(id);
    if (item && item.forMe && t.stage_of_change === 'reviewed') return mdApprove(id);
    return mdTemplateView(id);
  }
  const c = (d.changes || []).find(x => x.id === id); if (!c) return toast('Not found', 'That change is no longer open.', 'warn');
  if (item && item.forMe && ['submitted', 'reviewed'].includes(c.status)) return chgDecide(id);
  if (item && item.forMe && c.status === 'returned' && chgStarter(c.kind)) return chgResend(id);
  return chgView(id);
}

// ---------- History: what is finished (last 90 days for changes; every method version ever approved) ----------
function mdHistoryBody(d){
  const q = mdQ.trim().toLowerCase();
  const rows = (d.changes || []).filter(c => !['submitted', 'reviewed', 'returned'].includes(c.status)).map(c => ({
      what: c.title, kind: CHG_KIND[c.kind] || 'Product', who: c.initiated_by, at: c.initiated_at, outcome: CHG_STATUS[c.status] ? CHG_STATUS[c.status][0](c) : c.status,
      badge: CHG_STATUS[c.status] ? CHG_STATUS[c.status][1] : 'b-slate', by: c.decided_by, when: c.decided_at, note: c.decision_comment || c.reason || '', view: `chgView(${c.id})` }))
    .concat((d.templates || []).filter(t => t.status !== 'draft').map(t => ({
      what: `${t.product_name} - ${TEST_TYPES[t.test_type] || t.test_type}${ROW_TESTS.includes(t.test_type) ? '' : ' - ' + (t.api || 'no API')} v${t.version}`, kind: 'Method template',
      who: t.drafted_by || 'setup', at: t.drafted_at, outcome: t.status === 'approved' ? 'Approved, in use' : 'Approved, later replaced', badge: t.status === 'approved' ? 'b-ok' : 'b-slate',
      by: t.approved_by, when: t.approved_at, note: t.change_note || '', view: `mdTemplateView(${t.id})` })))
    .filter(r => !q || [r.what, r.kind, r.who, r.by, r.note].join(' ').toLowerCase().includes(q))
    .sort((a, b) => String(b.when || b.at || '').localeCompare(String(a.when || a.at || '')));
  return `<div class="card"><div class="card-h"><div><h3>History</h3><div class="sub">Finished changes (last 90 days) and every approved method version, newest first. Open items are on <b>Approvals</b>.</div></div></div>
    <div class="card-b filter-bar" style="padding:12px 18px"><div class="search filter-search"><span class="ic">${I.search}</span><input class="inp" id="mdQ" autocomplete="off" style="padding-left:34px;border-radius:20px" placeholder="Search product, method, person" value="${esc(mdQ)}"></div></div>
    ${rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>What</th><th>Kind</th><th>Started</th><th>Outcome</th><th></th></tr></thead><tbody>
      ${rows.map(r => `<tr><td><b>${esc(r.what)}</b>${r.note ? `<div class="tiny muted">${esc(r.note)}</div>` : ''}</td><td class="small">${esc(r.kind)}</td>
        <td class="small">${esc(r.who || '')}<div class="tiny muted">${fmtDate(r.at)}</div></td>
        <td><span class="badge ${r.badge}">${esc(r.outcome)}</span>${r.by ? `<div class="tiny muted">${esc(r.by)}${r.when ? ' - ' + fmtDate(r.when) : ''}</div>` : ''}</td>
        <td style="text-align:right"><button class="btn btn-ghost btn-sm" onclick="${r.view}">View</button></td></tr>`).join('')}</tbody></table></div>`
      : `<div class="card-b">${emptyState('search', 'Nothing found', '')}</div>`}</div>`;
}
// ---- Products and specs (042: the first tab of Lab master data; the IPQA sheet is built from these)
function mdSpecText(s){
  if (s.specText) return s.specText;
  if (s.specMin != null && s.specMax != null) return (Number(s.specMin) === 0 ? 'NMT ' + s.specMax : `${s.specMin} - ${s.specMax}`) + (s.unit ? ' ' + s.unit : '');
  if (s.specMin != null) return 'NLT ' + s.specMin + (s.unit ? ' ' + s.unit : '');
  if (s.specMax != null) return 'NMT ' + s.specMax + (s.unit ? ' ' + s.unit : '');
  return '--';
}
function mdProductsBody(qcs, qas){
  const products = (S.products || []).slice().sort((a, b) => a.name.localeCompare(b.name));
  const p = mdProduct != null ? products.find(x => Number(x.id) === Number(mdProduct)) : null;
  if (!p) return `<div class="card"><div class="card-h"><div><h3>Products and specifications</h3><div class="sub">What IPQA checks at each stage. A new product or a change is started by the QA Supervisor and approved by the QA Manager; the IPQA sheet uses it as soon as it is approved.</div></div>
      ${qas ? `<button class="btn btn-primary btn-sm" onclick="productDialog()">${I.plus} New product</button>` : ''}</div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Product</th><th>Spec no.</th><th>Method group</th><th>Type</th><th>Prefix</th><th>Shelf life</th><th>Stages checked by IPQA</th><th></th></tr></thead><tbody>
    ${products.map(x => { const st = [...new Set((x.specs || []).map(y => y.stage))], miss = x.missing || [];
      return `<tr class="clickable" onclick="mdProduct=${x.id};render()"><td class="strong">${esc(x.name)}${miss.length ? `<div class="tiny blink" style="color:var(--danger)" title="A CoA cannot be made until these are filled">Missing: ${esc(miss.join(', '))}</div>` : ''}</td>
        <td class="mono small">${esc(x.specNo || '--')}</td><td>${esc(((((labCache['/masterdata'] || {}).product_flags || {})[x.name]) || {}).method_group || 'No group')}</td><td><span class="badge b-brand">${esc(x.type)}</span></td><td class="mono">${esc(x.prefix)}</td>
        <td>${esc(x.shelfLifeMonths)} months</td><td class="small">${esc(st.join(', ') || '--')}</td><td style="text-align:right">${I.chevR}</td></tr>`; }).join('')}</tbody></table></div></div>`;
  const stages = [...new Set((p.specs || []).map(y => y.stage))];
  const md = labCache['/masterdata'] || {};
  // QC tests of this product (065): the same grid as Method templates (one place); a click opens the method, its history and New version
  const qcCard = `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>QC tests</h3><div class="sub">The current method of each QC test. Click a version to see it, try it, or make a new version (the QC Manager approves it).</div></div>
      <button class="btn btn-ghost btn-sm" onclick="mdTab='templates';mdFilter=${esc(JSON.stringify(p.name))};mdProduct=null;render()">Open in Method templates</button></div>
    <div class="card-b">${productGridHtml(md, p.name, qcs)}</div></div>`;
  // Mintacid only (058): QC also tests pH while the IPQA probe is faulty; switched through a change request
  const phOn = !!(((md.product_flags || {})[p.name]) || {}).qc_ph;
  const phCard = p.name === 'Mintacid' ? `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>QC also tests pH: ${phOn ? '<span class="badge b-ok">On</span>' : '<span class="badge b-slate">Off</span>'}</h3>
      <div class="sub">While on, every ${esc(p.name)} sample QC receives gets a pH test (the QC Supervisor can take it off). It needs an approved pH method (QC tests above).</div></div>
      ${qas ? `<button class="btn btn-ghost btn-sm" onclick="mdQcPh(${p.id}, ${phOn ? 'false' : 'true'})">${I.edit} Request: switch ${phOn ? 'off' : 'on'}</button>` : ''}</div></div>` : '';
  return `<div class="row" style="margin-bottom:12px"><button class="btn btn-ghost btn-sm" onclick="mdProduct=null;render()">${I.chevL} All products</button></div>
    <div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(p.name)}</h3><div class="sub">${esc(p.type)} - prefix <b>${esc(p.prefix)}</b> - shelf life ${esc(p.shelfLifeMonths)} months
        - method group: <b>${esc((((md.product_flags || {})[p.name]) || {}).method_group || 'none')}</b>
        ${hasLabRole('qc_supervisor') || hasLabRole('qc_manager') ? `<button class="btn btn-ghost btn-sm" onclick="mdGroup('${esc(p.name).replace(/'/g, '&#39;')}')">Change group</button>` : ''}</div></div>
      <div class="row" style="gap:8px">${qas ? `<button class="btn btn-ghost btn-sm" onclick="editShelfLife(${p.id})">${I.edit} Change shelf life</button>
        <button class="btn btn-primary btn-sm" onclick="mdSpecAdd(${p.id})">${I.plus} Add a check</button>` : ''}</div></div></div>
    ${mdInfoCard(p)}${phCard}${qcCard}
    <h3 style="margin:6px 0 10px">IPQA checks</h3>
    ${stages.length ? stages.map(stage => `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>${esc(stage)}</h3><div class="sub">On the IPQA sheet at this stage</div></div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Parameter</th><th>Acceptance criteria</th><th>Type</th><th>On the IPQA sheet</th><th></th></tr></thead><tbody>
      ${(p.specs || []).filter(y => y.stage === stage).map(y => `<tr><td class="strong">${esc(y.parameterName)}</td><td class="small">${esc(mdSpecText(y))}</td>
        <td><span class="chip">${y.specText ? 'Complies / Does not' : 'Numeric'}</span></td>
        <td>${y.optional ? '<span class="badge b-warn">Optional</span>' : '<span class="small muted">Required</span>'}</td>
        <td style="text-align:right;white-space:nowrap">${qas ? `<button class="btn btn-ghost btn-sm" onclick='editSpec(${y.id})'>${I.edit} Request change</button>
          <button class="btn btn-ghost btn-sm" onclick='mdSpecRemove(${y.id})'>${I.x} Remove</button>` : '<span class="tiny muted">View only</span>'}</td></tr>`).join('')}</tbody></table></div></div>`).join('')
      : `<div class="card"><div class="card-b">${emptyState('box', 'No IPQA checks yet', 'Add a check to put it on the IPQA sheet.')}</div></div>`}`;
}
// a method's limits in one line (058: the QC tests list of a product)
function tplLimitText(t){
  const P = t.parameters || {}, L = P.limits || {};
  if (t.test_type === 'assay') return `${L.min}% to ${L.max}% of label claim${P.a1pct ? ` (UV, A1% ${P.a1pct})` : ''}`;
  if (t.test_type === 'dissolution') return `NLT ${L.min}% dissolved${P.a1pct ? ` (UV, A1% ${P.a1pct})` : ''}`;
  if (t.test_type === 'content_uniformity') return `AV NMT ${P.l1 ?? 15}%${P.a1pct ? ` (UV, A1% ${P.a1pct})` : ''}`;
  if (t.test_type === 'weight_variation') return `${L.units || '?'} units, each within ±${L.limit_pct}% of the average` + (L.target && L.target.weight ? `; average ${L.target.weight} ${P.unit || 'g'} ±${L.target.pct}%` : '');
  if (t.test_type === 'ph') return `pH ${L.min ?? '--'} to ${L.max ?? '--'}`;
  if (t.test_type === 'microbiology') return (L.counts || []).map(c => `${c.label} NMT ${c.max}`).join(', ') + ((L.absent || []).length ? '; ' + L.absent.length + ' organisms absent' : '');
  if (t.test_type === 'identification' && !isObservation(P)) return RT_ID_SPEC;
  return 'Matches the standard (analyst)';
}
// Mintacid: switch "QC also tests pH" on or off (a change request: the QA Manager approves)
function mdQcPh(productId, on){
  const p = (S.products || []).find(x => Number(x.id) === Number(productId)); if (!p) return;
  signDialog({ title: `QC tests pH: switch ${on ? 'on' : 'off'} - ${p.name}`, sub: on ? 'Every sample QC receives then gets a pH test.' : 'QC stops adding a pH test to new samples.', ok: 'Sign and send',
    meaning: `You start this change as ${starterTitle('product')}. Nothing changes until the QA Manager approves.`, reason: 'Why?', reasonRequired: true,
    submit: async ({ password, reason }) => {
      await labPost('/change/submit', { kind: 'product', action: 'edit', target_id: p.id, reason, password, payload: { qc_ph: on } });
      toast('Sent to the QA Manager', `${p.name}: QC tests pH ${on ? 'on' : 'off'}`, 'ok'); labRefresh();
    } });
}
function mdSpecAdd(productId){
  const p = (S.products || []).find(x => Number(x.id) === Number(productId)); if (!p) return;
  const md = labCache['/masterdata'] || {};
  const stages = ((md.type_stages || {})[p.type]) || (p.type === 'OLD' ? ['Mixing', 'Finished Product'] : ['Granulation', 'Compression', 'Finished Product']);
  const params = (md.parameters || []).length ? md.parameters
    : Array.from(new Map((S.products || []).flatMap(x => (x.specs || []).map(y => [y.parameterName, { name: y.parameterName, unit: y.unit, text: !!y.specText }]))).values());
  signDialog({ title: `Add a check - ${p.name}`, sub: 'It goes on the IPQA sheet at that stage once the QC Manager has reviewed it and the QA Manager has approved it.', ok: 'Sign and send',
    meaning: `You start this change as ${starterTitle('product')}. Nothing changes until the QA Manager approves.`,
    body: `<div class="grid g2"><div class="field"><label for="saStage">Stage</label><select class="inp" id="saStage">${stages.map(x => `<option>${esc(x)}</option>`).join('')}</select></div>
        <div class="field"><label for="saParam">Parameter</label><select class="inp" id="saParam"><option value="">Choose...</option>${params.map(q => `<option>${esc(q.name)}</option>`).join('')}</select></div></div>
      <div class="grid g3"><div class="field"><label for="saMin">Lower limit</label><input class="inp" id="saMin" inputmode="decimal"></div>
        <div class="field"><label for="saMax">Upper limit</label><input class="inp" id="saMax" inputmode="decimal"></div>
        <div class="field"><label for="saUnit">Unit</label><input class="inp" id="saUnit"></div></div>
      <div class="field"><label for="saText">Or a description to comply with (instead of limits)</label><input class="inp" id="saText" placeholder="e.g. A white coloured suspension"></div>
      <div class="field"><label for="saOpt">On the IPQA sheet</label><select class="inp" id="saOpt"><option value="no">Required: IPQA must enter it</option><option value="yes">Optional: IPQA may leave it blank (saved as Not tested)</option></select></div>`,
    onMount: w => { $('#saParam', w).onchange = e => { const q = params.find(z => z.name === e.target.value); if (q && !$('#saUnit', w).value) $('#saUnit', w).value = q.unit || ''; }; },
    reason: 'Why is this needed?', reasonRequired: true,
    submit: async ({ password, reason, wrap }) => {
      const v = id => $(id, wrap).value.trim();
      if (!v('#saParam')) throw new Error('Choose the parameter.');
      if (!v('#saMin') && !v('#saMax') && !v('#saText')) throw new Error('Enter a lower or upper limit, or a description.');
      const spec = { stage: v('#saStage'), parameter_name: v('#saParam'), spec_min: v('#saMin'), spec_max: v('#saMax'), spec_text: v('#saText'), unit: v('#saUnit'), optional: v('#saOpt') === 'yes' };
      await labPost('/change/submit', { kind: 'product', action: 'edit', target_id: p.id, reason, password, payload: { specs: [spec] } });
      toast('Sent to the QA Manager', esc(p.name) + ' - ' + esc(spec.parameter_name) + ' (' + esc(spec.stage) + ')', 'ok'); labRefresh();
    } });
}
function mdSpecRemove(specId){
  let p = null, y = null;
  (S.products || []).forEach(x => (x.specs || []).forEach(z => { if (z.id === specId){ p = x; y = z; } }));
  if (!y) return;
  signDialog({ title: `Remove ${y.parameterName} - ${p.name}`, sub: `${y.stage}: ${mdSpecText(y)}. It comes off the IPQA sheet once the QC Manager has reviewed it and the QA Manager has approved it.`, ok: 'Sign and send',
    meaning: `You start this change as ${starterTitle('product')}. The check stays on the sheet until the QA Manager approves. Results already recorded are kept.`,
    reason: 'Why is it removed?', reasonRequired: true,
    submit: async ({ password, reason }) => {
      await labPost('/change/submit', { kind: 'product', action: 'edit', target_id: p.id, reason, password,
        payload: { spec_removals: [specId], removed: [{ id: specId, stage: y.stage, parameter_name: y.parameterName, was: mdSpecText(y) }] } });
      toast('Sent to the QA Manager', esc(p.name) + ' - remove ' + esc(y.parameterName), 'ok'); labRefresh();
    } });
}
function mdSaveDialog(title, fields, kind, row){
  openModal({ title, size: 'narrow',
    body: fields.map(f => `<div class="field"><label for="md_${f[0]}">${esc(f[1])}</label>${f[2] === 'check'
        ? `<label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="md_${f[0]}" ${!row || row[f[0]] ? 'checked' : ''}> ${esc(f[3] || '')}</label>`
        : `<input class="inp" id="md_${f[0]}" type="${f[2] || 'text'}" value="${esc(row && row[f[0]] != null ? row[f[0]] : '')}">`}</div>`).join('')
      + (row ? `<div class="field"><label for="md_reason">Reason for the change</label><input class="inp" id="md_reason"></div>` : '')
      + `<div class="err-msg hide" id="mdErr" style="color:var(--danger)"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="mdOk">Save</button>`,
    onMount: (w, close) => { $('#mdOk', w).onclick = async () => {
      const body = { kind, id: row ? row.id : '' };
      fields.forEach(f => { const el = $('#md_' + f[0], w); body[f[0]] = f[2] === 'check' ? el.checked : el.value.trim(); });
      if (row) body.reason = $('#md_reason', w).value.trim();
      try { await labPost('/masterdata/save', body); close(); toast('Saved', '', 'ok'); labRefresh(); }
      catch (e) { const er = $('#mdErr', w); er.textContent = e.message; er.classList.remove('hide'); }
    }; } });
}
function mdStandard(id, again){
  const row = again || (id ? (labCache['/masterdata'].standards || []).find(w => w.id === id) : null);
  const f = [['ws_no', 'Standard number (e.g. WS/026/01)'], ['substance', 'Substance'], ['potency_pct', 'Potency (%)', 'number'],
             ['expiry_date', 'Expiry / re-test date', 'date'], ['notes', 'Notes']];
  signDialog({ title: again ? 'Correct the change' : row ? 'Change a working standard' : 'Add a working standard',
    sub: 'The QC Manager approves it before it takes effect.', ok: 'Sign and send', size: 'narrow',
    meaning: `You start this change as ${starterTitle()}. Nothing changes until the QC Manager approves it.`,
    body: f.map(x => `<div class="field"><label for="cs_${x[0]}">${esc(x[1])}</label><input class="inp" id="cs_${x[0]}" type="${x[2] || 'text'}" value="${esc(row && row[x[0]] != null ? row[x[0]] : '')}"></div>`).join('')
      + `<div class="field"><label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="cs_active" ${!row || row.active !== false ? 'checked' : ''}> Can be used</label></div>`,
    reason: 'Why is this needed?', reasonRequired: true,
    submit: async ({ password, reason, wrap }) => {
      const payload = {}; f.forEach(x => { payload[x[0]] = $('#cs_' + x[0], wrap).value.trim(); }); payload.active = $('#cs_active', wrap).checked;
      const body = { payload, reason, password };
      if (again) body.id = again.id_change; else { body.kind = 'standard'; body.action = row ? 'edit' : 'create'; body.target_id = row ? row.id : ''; }
      await labPost('/change/submit', body); toast('Sent to the QC Manager', payload.ws_no, 'ok'); mdTab = 'changes'; labRefresh();
    } });
}
// 134 (user 11 Dec 2026): specification number (one per product), composition and packaging; a change request like equipment
function mdInfoCard(p){
  const miss = p.missing || [], ed = isStarter();
  return `<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Product details${miss.length ? ` <span class="badge b-danger blink">Missing: ${esc(miss.join(', '))}</span>` : ''}</h3>
      <div class="sub">On the Certificate of Analysis and the report. A CoA cannot be made until all four are filled. A change is started by the QC Supervisor and approved by the QC Manager.</div></div>
      ${ed ? `<button class="btn ${miss.length ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="mdProductInfo(${p.id})">${I.edit} ${miss.length >= 4 ? 'Fill in' : 'Request change'}</button>` : ''}</div>
    <div class="card-b"><table class="tbl"><tbody>${[['Specification number', p.specNo], ['CoA code', p.coaCode], ['Composition', p.composition], ['Packaging', p.packaging]]
      .map(r => `<tr><th style="width:200px;text-align:left">${r[0]}</th><td style="white-space:pre-wrap">${r[1] ? esc(r[1]) : '<span class="muted">Not filled</span>'}</td></tr>`).join('')}</tbody></table></div></div>`;
}
function mdProductInfo(productId, again){
  const p = (S.products || []).find(x => Number(x.id) === Number(productId)) || {};
  const row = again || { spec_no: p.specNo || '', coa_code: p.coaCode || '', composition: p.composition || '', packaging: p.packaging || '' };
  signDialog({ title: again ? 'Correct the change' : 'Product details - ' + (p.name || ''), sub: 'The QC Manager approves it before it takes effect.', ok: 'Sign and send', size: 'narrow',
    meaning: `You start this change as ${starterTitle()}. Nothing changes until the QC Manager approves it.`,
    body: `<div class="field"><label for="pi_spec">Specification number (each product has its own)</label><input class="inp" id="pi_spec" maxlength="60" value="${esc(row.spec_no || '')}"></div>
      <div class="field"><label for="pi_coa">CoA code (2-6 letters or digits, in the CoA number: OKL/QC/<b>MNT</b>/26/065)</label><input class="inp" id="pi_coa" maxlength="6" style="text-transform:uppercase;max-width:140px" value="${esc(row.coa_code || '')}"></div>
      <div class="field"><label for="pi_comp">Composition (as on the CoA, e.g. "Each tablet contains: Paracetamol BP 500 mg ...")</label><textarea class="inp" id="pi_comp" rows="4" maxlength="2000">${esc(row.composition || '')}</textarea></div>
      <div class="field"><label for="pi_pack">Packaging (e.g. "Blister of 10 tablets x 10 in a carton")</label><input class="inp" id="pi_pack" maxlength="500" value="${esc(row.packaging || '')}"></div>`,
    submit: async ({ password, wrap }) => {   // user 12 Dec: no reason asked for product details (the server writes one)
      const payload = { spec_no: $('#pi_spec', wrap).value.trim(), coa_code: $('#pi_coa', wrap).value.trim().toUpperCase(), composition: $('#pi_comp', wrap).value.trim(), packaging: $('#pi_pack', wrap).value.trim() };
      const body = { payload, password };
      if (again) body.id = again.id_change; else { body.kind = 'product_info'; body.action = 'edit'; body.target_id = productId; }
      await labPost('/change/submit', body); toast('Sent to the QC Manager', (p.name || '') + ' details', 'ok'); labRefresh();
    } });
}
function mdEquipment(id, again){
  const row = again || (id ? (labCache['/masterdata'].equipment || []).find(q => q.id === id) : null);
  const f = [['eq_no', 'Equipment number (e.g. EQ/QC/029)'], ['eq_type', 'Type (e.g. HPLC)'], ['description', 'Description'], ['calibration_due', 'Calibration due', 'date']];
  signDialog({ title: again ? 'Correct the change' : row ? 'Change equipment' : 'Add equipment',
    sub: 'The QC Manager approves it before it takes effect.', ok: 'Sign and send', size: 'narrow',
    meaning: 'You start this change as QC Supervisor. Nothing changes until the QC Manager approves it.',
    body: f.map(x => `<div class="field"><label for="ce_${x[0]}">${esc(x[1])}</label><input class="inp" id="ce_${x[0]}" type="${x[2] || 'text'}" value="${esc(row && row[x[0]] != null ? String(row[x[0]]).slice(0, x[2] === 'date' ? 10 : 200) : '')}"></div>`).join('')
      + `<div class="field"><label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="ce_active" ${!row || row.active !== false ? 'checked' : ''}> In use</label></div>`,
    reason: 'Why is this needed?', reasonRequired: true,
    submit: async ({ password, reason, wrap }) => {
      const payload = {}; f.forEach(x => { payload[x[0]] = $('#ce_' + x[0], wrap).value.trim(); }); payload.active = $('#ce_active', wrap).checked;
      const body = { payload, reason, password };
      if (again) body.id = again.id_change; else { body.kind = 'equipment'; body.action = row ? 'edit' : 'create'; body.target_id = row ? row.id : ''; }
      await labPost('/change/submit', body); toast('Sent to the QC Manager', payload.eq_no, 'ok'); mdTab = 'changes'; labRefresh();
    } });
}
function mdApprove(id){
  const t = (labCache['/masterdata'].templates || []).find(x => x.id === id); if (!t) return;
  signDialog({ title: 'Approve method template', sub: `${t.product_name} ${t.stage} - ${TEST_TYPES[t.test_type] || t.test_type} - ${t.api} v${t.version}`,
    ok: 'Sign approval', meaning: 'You approve this version for use (QA Manager). It is then locked; the previous approved version is retired.',
    body: mdParamsHtml(t.parameters, t.test_type)
      + `<div class="tiny muted" style="margin:8px 0">Started by ${esc(t.drafted_by || '')}, reviewed by ${esc(t.reviewed_by || '')}${t.review_comment ? ' - ' + esc(t.review_comment) : ''}</div>`
      + `<button class="btn btn-ghost btn-sm" id="tpReturn" type="button">Return to the QC Supervisor instead</button>`,
    onMount: w => { $('#tpReturn', w).onclick = () => { closeModalOf(w); decisionDialog({ title: 'Return method template', sub: `${t.api} v${t.version}`, role: 'QA Manager',
      submit: async ({ password, reason }) => { await labPost('/template/approve', { id, password, decision: 'returned', comments: reason }); toast('Returned', `${t.api} v${t.version}`, 'ok'); labRefresh(); } }); }; },
    reason: 'Comment (optional)',
    submit: async ({ password, reason }) => { await labPost('/template/approve', { id, password, comments: reason }); toast('Template approved', `${t.api} v${t.version}`, 'ok'); labRefresh(); } });
}
function closeModalOf(w){ const b = w && w.querySelector ? w.querySelector('[data-close]') : null; if (b) b.click(); }
// a signed "return it" box: the reason is required
function decisionDialog(o){
  signDialog({ title: o.title, sub: o.sub, ok: 'Sign and return', danger: true, meaning: `You return this to the person who started it, as ${o.role}.`,
    reason: 'Why is it returned?', reasonRequired: true, submit: o.submit });
}
function mdTplDelete(id){
  const t = (labCache['/masterdata'].templates || []).find(x => x.id === id); if (!t) return;
  openModal({ title: 'Delete this draft?', sub: `${t.product_name} - ${TEST_TYPES[t.test_type] || t.test_type} - ${t.api} v${t.version}`, size: 'narrow',
    body: `<div class="small">It was never sent for approval, so it is removed completely. This cannot be undone.</div><div class="err-msg hide" id="tdErr" style="color:var(--danger);margin-top:8px"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-danger" id="tdOk">Delete draft</button>`,
    onMount: (w, close) => { $('#tdOk', w).onclick = async () => {
      try { await labPost('/template/delete', { id }); close(); toast('Draft deleted', `${t.api} v${t.version}`, 'ok'); labRefresh(); }
      catch (e) { const er = $('#tdErr', w); er.textContent = e.message; er.classList.remove('hide'); }
    }; } });
}
function mdTplSubmit(id, template){
  const t = template || (labCache['/masterdata'].templates || []).find(x => x.id === id); if (!t) return;
  if ((t.problems || []).length){ toast('Not complete yet', t.problems.join(' '), 'err', 9000); mdTemplateView(id); return; }
  signDialog({ title: 'Send for review', sub: `${t.product_name} - ${TEST_TYPES[t.test_type] || t.test_type} - ${t.api} v${t.version}`, ok: 'Sign and send',
    meaning: `You start this method as ${starterTitle()}. The QC Manager approves it. You cannot edit it while it is with the QC Manager.`,
    body: mdParamsHtml(t.parameters, t.test_type) + tplTryHtml(t),
    submit: async ({ password }) => { await labPost('/template/submit', { id, password }); toast('Sent to the QC Manager', `${t.api} v${t.version}`, 'ok'); labRefresh(); } });
}
function mdTplReview(id){
  const t = (labCache['/masterdata'].templates || []).find(x => x.id === id); if (!t) return;
  signDialog({ title: 'Approve method template', sub: `${t.product_name} - ${TEST_TYPES[t.test_type] || t.test_type} - ${t.api} v${t.version}`, ok: 'Sign approval',
    meaning: 'You approve this method as QC Manager. It is then locked and used on worksheets; the previous approved version is retired.',
    body: tplProblemsHtml(t) + mdParamsHtml(t.parameters, t.test_type) + tplTryHtml(t) + `<div class="tiny muted" style="margin:8px 0">Started by ${esc(t.drafted_by || '')}${t.change_note ? ' - ' + esc(t.change_note) : ''}</div>`
      + `<button class="btn btn-ghost btn-sm" id="tpReturn" type="button">Return to the QC Supervisor instead</button>`,
    onMount: w => { $('#tpReturn', w).onclick = () => { closeModalOf(w); decisionDialog({ title: 'Return method template', sub: `${t.api} v${t.version}`, role: 'QC Manager',
      submit: async ({ password, reason }) => { await labPost('/template/review', { id, password, decision: 'returned', comments: reason, seen: labSeen('/masterdata') }); toast('Returned', `${t.api} v${t.version}`, 'ok'); labRefresh(); } }); }; },
    reason: 'Comment (optional)',
    submit: async ({ password, reason }) => { await labPost('/template/review', { id, password, decision: 'reviewed', comments: reason, seen: labSeen('/masterdata') }); toast('Method approved', `${t.api} v${t.version}`, 'ok'); labRefresh(); } });
}
// ---- changes to standards and products
const limitText = x => esc(x.spec_text || [x.spec_min, x.spec_max].map(v => (v === '' || v == null ? '--' : v)).join(' to '));
const CHG_KIND = { standard: 'Working standard', equipment: 'Equipment', product: 'Product', product_info: 'Product details' };   // 127, 134
function chgText(c){
  const P = c.payload || {};
  if (c.kind === 'equipment') return `<table class="tbl"><tbody>${[['Number', P.eq_no], ['Type', P.eq_type], ['Description', P.description], ['Calibration due', P.calibration_due ? fmtDate(P.calibration_due) : 'not entered'],
    ['In use', P.active === false ? 'No' : 'Yes']].map(r => `<tr><th>${r[0]}</th><td>${esc(r[1] || '')}</td></tr>`).join('')}</tbody></table>`;
  if (c.kind === 'product_info') return `<table class="tbl"><tbody>${[['Specification number', P.spec_no], ['Composition', P.composition], ['Packaging', P.packaging]]   // 134
    .map(r => `<tr><th>${r[0]}</th><td style="white-space:pre-wrap">${esc(r[1] || '')}</td></tr>`).join('')}</tbody></table>`;
  if (c.kind === 'standard') return `<table class="tbl"><tbody>${[['Number', P.ws_no], ['Substance', P.substance], ['Potency', P.potency_pct + ' %'], ['Expiry', P.expiry_date ? fmtDate(P.expiry_date) : 'not entered'],
    ['Notes', P.notes || ''], ['Can be used', P.active === false ? 'No' : 'Yes']].map(r => `<tr><th>${r[0]}</th><td>${esc(r[1] || '')}</td></tr>`).join('')}</tbody></table>`;
  const specs = (P.specs || []).map(x => `<tr><td>${esc(x.stage)}</td><td>${esc(x.parameter_name)}${c.action === 'edit' ? ' (added)' : ''}</td><td>${limitText(x)} ${esc(x.unit || '')}${x.optional ? ' - optional on the IPQA sheet' : ''}</td></tr>`).join('');
  const optText = x => (x.optional === true ? ' - optional on the IPQA sheet' : x.optional === false ? ' - required on the IPQA sheet' : '');
  const rem = (P.removed || []).map(x => `<tr><td>${esc(x.stage)}</td><td>${esc(x.parameter_name)} (removed)</td><td>was ${esc(x.was || '')}</td></tr>`).join('');
  const chg = (P.spec_changes || []).map(x => `<tr>${x.parameter_name ? `<td>${esc(x.stage || '')}</td><td>${esc(x.parameter_name)} (changed)</td>` : `<td colspan="2">Specification #${esc(x.id)} (changed)</td>`}
    <td>${x.spec_min != null || x.spec_max != null ? limitText(x) : 'limits unchanged'}${esc(optText(x))}</td></tr>`).join('');
  return `<table class="tbl"><tbody>${c.action === 'create' ? [['Name', P.name], ['Prefix', P.prefix], ['Type', P.type], ['Shelf life', P.shelf_life_months + ' months']].map(r => `<tr><th>${r[0]}</th><td colspan="2">${esc(r[1] || '')}</td></tr>`).join('')
    : P.shelf_life_months != null ? `<tr><th>Shelf life</th><td colspan="2">${esc(P.shelf_life_months)} months</td></tr>` : ''}
    ${typeof P.qc_ph === 'boolean' ? `<tr><th>QC also tests pH</th><td colspan="2">switch ${P.qc_ph ? 'ON: every sample received gets a pH test' : 'OFF'}</td></tr>` : ''}</tbody></table>
    ${specs || chg || rem ? `<table class="tbl" style="margin-top:8px"><thead><tr><th>Stage</th><th>Parameter</th><th>Limit</th></tr></thead><tbody>${specs}${chg}${rem}</tbody></table>` : ''}`;
}
function chgView(id){
  const c = (labCache['/masterdata'].changes || []).find(x => x.id === id); if (!c) return;
  openModal({ title: c.title, sub: `Started by ${c.initiated_by} - ${fmtDate(c.initiated_at)}`, size: 'wide',
    body: `<div class="small" style="margin-bottom:10px"><b>Why:</b> ${esc(c.reason || '')}</div>${chgText(c)}`, footer: `<button class="btn btn-ghost" data-close>Close</button>` });
}
function chgDecide(id){
  const c = (labCache['/masterdata'].changes || []).find(x => x.id === id); if (!c) return;
  const last = true, role = chgApprover(c.kind);   // 143: one approver: QA Manager for products and specs, QC Manager for the rest
  signDialog({ title: last ? 'Approve change' : 'Review change', sub: c.title, ok: last ? 'Sign approval' : 'Sign review',
    meaning: last ? `You approve this as ${role}. It takes effect now.` : `You review this as ${role}. The QA Manager then approves it.`,
    body: `<div class="small" style="margin-bottom:10px"><b>Why:</b> ${esc(c.reason || '')}</div>${chgText(c)}<button class="btn btn-ghost btn-sm" id="chReturn" type="button" style="margin-top:10px">Return to ${esc(c.initiated_by)} instead</button>`,
    onMount: w => { $('#chReturn', w).onclick = () => { closeModalOf(w); decisionDialog({ title: 'Return change', sub: c.title, role,
      submit: async ({ password, reason }) => { await labPost('/change/decide', { id, password, decision: 'return', comments: reason, seen: labSeen('/masterdata') }); toast('Returned', c.title, 'ok'); labRefresh(); } }); }; },
    reason: 'Comment (optional)',
    submit: async ({ password, reason }) => { await labPost('/change/decide', { id, password, decision: 'approve', comments: reason, seen: labSeen('/masterdata') });
      toast(last ? 'Change approved' : 'Sent to the QA Manager', c.title, 'ok'); labRefresh(); } });
}
function chgResend(id){
  const c = (labCache['/masterdata'].changes || []).find(x => x.id === id); if (!c) return;
  if (c.kind === 'standard') return mdStandard(null, Object.assign({}, c.payload, { id_change: c.id }));
  if (c.kind === 'equipment') return mdEquipment(null, Object.assign({}, c.payload, { id_change: c.id }));   // 127
  if (c.kind === 'product_info') return mdProductInfo(c.target_id, Object.assign({}, c.payload, { id_change: c.id }));   // 134
  productDialog(c);
}
// a new product (all its details and specifications), or a returned one corrected
function productDialog(again){
  const P = again ? again.payload : { specs: [] };
  // the stages of a solid (granulation ... primary packaging) or a liquid (mixing ... filling)
  const typeStages = (labCache['/masterdata'] || {}).type_stages || { OSD: ['Granulation', 'Compression', 'Finished Product'], OLD: ['Mixing', 'Finished Product'] };
  let stages = typeStages[P.type || 'OSD'];
  const stageOpts = sel => stages.map(st => `<option ${sel === st ? 'selected' : ''}>${esc(st)}</option>`).join('');
  const params = ((labCache['/masterdata'] || {}).parameters || []).length ? labCache['/masterdata'].parameters
    : Array.from(new Map((S.products || []).flatMap(x => (x.specs || []).map(y => [y.parameterName, { name: y.parameterName, unit: y.unit, text: !!y.specText }]))).values());
  const taken = ((labCache['/masterdata'] || {}).prefixes || (S.products || []).map(x => x.prefix)).map(x => String(x).toUpperCase());
  const specRow = x => `<tr class="pd-spec"><td><select class="inp" data-k="stage">${stageOpts(x.stage)}</select></td>
    <td><select class="inp" data-k="parameter_name"><option value="">Choose...</option>${params.map(q => `<option ${x.parameter_name === q.name ? 'selected' : ''}>${esc(q.name)}</option>`).join('')}</select></td>
    <td><input class="inp" data-k="spec_min" type="number" step="any" value="${esc(x.spec_min ?? '')}" style="width:90px"></td>
    <td><input class="inp" data-k="spec_max" type="number" step="any" value="${esc(x.spec_max ?? '')}" style="width:90px"></td><td><input class="inp" data-k="spec_text" value="${esc(x.spec_text || '')}" placeholder="or words, e.g. Complies"></td>
    <td><input class="inp" data-k="unit" value="${esc(x.unit || '')}" style="width:70px"></td><td><button class="btn btn-ghost btn-sm" type="button" data-rm>${I.x}</button></td></tr>`;
  signDialog({ title: again ? 'Correct the new product' : 'New product', sub: 'Everything the product needs is entered here: the QA Manager approves it.', size: 'wide', ok: 'Sign and send',
    meaning: `You start this as ${starterTitle('product')}. Nothing changes until the QA Manager approves it.`,
    body: `<div class="grid g4"><div class="field"><label for="np_name">Product name</label><input class="inp" id="np_name" value="${esc(P.name || '')}"></div>
      <div class="field"><label for="np_prefix">Batch prefix (one letter)</label><input class="inp" id="np_prefix" maxlength="1" style="text-transform:uppercase" value="${esc(P.prefix || '')}">
        <div class="hint" id="np_prefixHint"><span>In use: ${esc(taken.sort().join(', '))}</span></div></div>
      <div class="field"><label for="np_type">Type</label><select class="inp" id="np_type"><option ${P.type === 'OSD' ? 'selected' : ''}>OSD</option><option ${P.type === 'OLD' ? 'selected' : ''}>OLD</option></select></div>
      <div class="field"><label for="np_shelf">Shelf life (months)</label><input class="inp" id="np_shelf" type="number" value="${esc(P.shelf_life_months ?? 60)}"></div></div>
      <div class="sec-title">Specifications (what IPQA and QC check, per stage)</div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Stage</th><th>Parameter</th><th>Lower</th><th>Upper</th><th>Description</th><th>Unit</th><th></th></tr></thead><tbody id="npSpecs">${(P.specs || []).map(specRow).join('')}</tbody></table></div>
      <button class="btn btn-ghost btn-sm" type="button" id="npAdd" style="margin-top:6px">${I.plus} Add specification</button>`,
    onMount: w => {
      const tb = $('#npSpecs', w);
      const add = () => tb.insertAdjacentHTML('beforeend', specRow({}));
      if (!(P.specs || []).length) add();
      $('#npAdd', w).onclick = add;
      tb.addEventListener('click', e => { const b = e.target.closest ? e.target.closest('[data-rm]') : null; if (b) b.closest('tr').remove(); });
      tb.addEventListener('change', e => {
        if (!e.target.matches || !e.target.matches('[data-k=parameter_name]')) return;
        const q = params.find(z => z.name === e.target.value), tr = e.target.closest('tr');
        if (q && !tr.querySelector('[data-k=unit]').value) tr.querySelector('[data-k=unit]').value = q.unit || '';
      });
      $('#np_type', w).onchange = e => { stages = typeStages[e.target.value];
        tb.querySelectorAll('[data-k=stage]').forEach(el => { const v = el.value; el.innerHTML = stageOpts(v); }); };
      const pf = $('#np_prefix', w), hint = $('#np_prefixHint', w);
      pf.addEventListener('input', () => {
        pf.value = pf.value.replace(/[^A-Za-z]/g, '').toUpperCase();
        const used = taken.includes(pf.value);
        hint.style.color = used ? 'var(--danger)' : '';
        hint.firstElementChild.textContent = used ? `${pf.value} is already used by another product` : `In use: ${taken.slice().sort().join(', ')}`;
      });
    },
    reason: 'Why is this needed?', reasonRequired: true,
    submit: async ({ password, reason, wrap }) => {
      const specs = Array.from(wrap.querySelectorAll('.pd-spec')).map(tr => { const o = {}; tr.querySelectorAll('[data-k]').forEach(el => { o[el.dataset.k] = el.value.trim(); }); return o; })
        .filter(o => o.parameter_name || o.spec_min || o.spec_max || o.spec_text);
      const payload = { name: $('#np_name', wrap).value.trim(), prefix: $('#np_prefix', wrap).value.trim(), type: $('#np_type', wrap).value, shelf_life_months: $('#np_shelf', wrap).value, specs };
      const body = { payload, reason, password };
      if (again) body.id = again.id; else { body.kind = 'product'; body.action = 'create'; }
      await labPost('/change/submit', body); toast('Sent to the QA Manager', payload.name, 'ok'); mdTab = 'changes'; labRefresh();
    } });
}
// what a template holds, per test type (the view QA signs and the read-only view)
// a method in words (view, send for review, approval): what the analyst will be asked for (065: the technique and its words)
function mdParamsHtml(P, test){
  P = P || {}; test = test || 'assay';
  const kv = (k, v) => `<div class="kv-item"><div class="k">${esc(k)}</div><div class="v">${esc(v)}</div></div>`;
  const steps = (s, first) => (s || []).map((x, i) => (i === 0 ? `${first} to ${x[1]} mL` : `${x[0]} mL to ${x[1]} mL`)).join(', ');
  const unit = P.dosage_form || 'caplet', W = techWords(P), tech = techOf(P);
  const rd = per => { const lo = wsSplMin(P), hi = wsSplMax(P); return kv(`Sample ${W.readings} per ${per}`, lo === hi ? String(hi) : `${lo} to ${hi}`); };
  const names = Array.isArray(P.sample_names) && P.sample_names.length ? [kv('Usual sample names', P.sample_names.join(', '))] : [];
  const std = tech === 'uv_a1' ? [kv('Technique', 'UV, fixed A(1%, 1 cm) - no standard measured'), kv('A(1%, 1 cm)', P.a1pct ?? '--')]
    : [kv('Technique', tech === 'uv_std' ? 'UV with a standard (absorbance)' : 'HPLC (peak areas)'),
       kv('Standard', `${(P.std || {}).nominal_mg ?? '--'} mg: ${steps((P.std || {}).steps, 'weight')}`),
       kv(`Standard ${W.readings}`, `${(P.std_injections || {}).min} to ${(P.std_injections || {}).max}`),
       kv('System suitability', [`%RSD NMT ${(P.sst || {}).limit_rsd}%`, (P.sst || {}).tailing_max != null ? `tailing factor NMT ${(P.sst || {}).tailing_max}` : '',
         (P.sst || {}).resolution_min != null ? `resolution NLT ${(P.sst || {}).resolution_min}` : ''].filter(Boolean).join(', '))];
  const tail = [kv('Samples per batch', `up to ${(P.samples || {}).max || 1}`), kv('Dosage form', unit), kv('Reported to', `${P.dp ?? 1} decimal place(s)`), ...names];
  let rows;
  const D = P.density || {};
  if (test === 'assay' && usesDensity(P)) rows = [kv('Technique', tech === 'titration_back' ? 'Titration with a blank (back-titration)' : tech === 'titration_direct' ? 'Titration, direct' : 'IR with a standard (peak height)'),   // 071
    kv('Label claim', `${P.label_claim_mg ?? '--'} mg in ${P.label_ml ?? '--'} mL`), kv('Sample', `about ${P.sample_ml ?? '--'} mL of suspension, weighed (g)`),
    ...(isTitration(P) ? [kv('Solution', `made up to ${P.make_up_ml ?? '--'} mL; ${P.aliquot_ml ?? '--'} mL per titration`), kv('Titrations per sample', P.titrations ?? '--'),
        kv('Titrant', `${P.titrant || '--'}: ${P.eq_mg ?? '--'} mg per mL`), kv('Calculation', tech === 'titration_back' ? '(blank - sample titre) x factor x mg/mL x 100 / mg in the aliquot' : 'titre x factor x mg/mL x 100 / mg in the aliquot')]
      : [kv('Standard', `${(P.std || {}).nominal_mg ?? '--'} mg: ${steps((P.std || {}).steps, 'weight')}`), kv('Sample dilution', steps((P.sample || {}).steps, 'weighed sample')),
         kv('Calculation', '(Au / As) x (Cs / Cu) x purity')]),
    kv('Density', `${D.min ?? '--'} to ${D.max ?? '--'} g/mL, ${D.flask_ml ?? '--'} mL flask`), kv('Limits', `${(P.limits || {}).min}% to ${(P.limits || {}).max}%`),
    kv('Samples per batch', `up to ${(P.samples || {}).max || 1}`), kv('Reported to', `${P.dp ?? 1} decimal place(s)`)];
  else if (test === 'identification' && isObservation(P)) rows = [kv('Technique', 'Observation (the analyst writes what was seen and decides)'),
    ...(P.procedure ? [kv('Procedure', P.procedure)] : []), kv('Acceptance criteria', P.criteria || '--'), tail[0]];
  else if (test === 'weight_variation' && isWvContent(P)) rows = [kv('Kind', 'Content by weight: net / mean net x the assay, then AV'),
    kv('Units weighed', P.units ?? '--'), kv('Acceptance', `AV NMT ${P.l1 ?? 15}%, k ${P.k1 ?? 2.4}`),
    kv('Mean net weight shown against', P.net_limits ? `${P.net_limits.min} to ${P.net_limits.max} g (information)` : 'no limit'), kv('Reported to', `${P.dp ?? 1} decimal place(s)`), tail[0]];
  else if (test === 'assay') rows = [kv('Label claim', (P.label_claim_mg ?? '--') + ' mg'), kv('Theoretical avg weight', ((P.avg_weight || {}).theoretical_mg ?? '--') + ' mg'),
    ...std, kv('Sample', steps((P.sample || {}).steps, 'weight')), kv('Preparations', P.preparations ?? '--'), rd('preparation'),
    kv('Limits', `${(P.limits || {}).min}% to ${(P.limits || {}).max}%`), ...tail];
  else if (test === 'dissolution') rows = [kv('Label claim', (P.label_claim_mg ?? '--') + ' mg'), ...std,
    kv('Sample', steps((P.sample || {}).steps, `1 ${unit}`)), kv('Medium / units', `${P.medium_ml ?? '--'} mL, ${P.units ?? '--'} ${unit}s`), rd(unit),
    kv('Limit', `NLT ${(P.limits || {}).min}%`), ...tail];
  else if (test === 'content_uniformity') rows = [kv('Label claim', (P.label_claim_mg ?? '--') + ' mg'), ...std,
    kv('Sample', steps((P.sample || {}).steps, `1 ${unit}`)), rd(unit), kv('Acceptance', `10 ${unit}s, AV NMT ${P.l1 ?? 15}%, k ${P.k1 ?? 2.4}`), ...tail];
  else if (test === 'microbiology') rows = [kv('Unit', (P.limits || {}).unit || 'cfu/g'),
    ...(((P.limits || {}).counts) || []).map(c => kv(c.label, `NMT ${c.max} ${(P.limits || {}).unit || ''}`)),
    kv('Absent', (((P.limits || {}).absent) || []).map(a => a.label).join(', ') || '--'), tail[0], kv('Run details', 'dates only (no instrument, no reagent lots)')];
  else if (test === 'weight_variation'){ const L = P.limits || {};   // 058
    rows = [kv('Units weighed', L.units ?? '--'), kv('Each unit', `within ±${L.limit_pct}% of the average`), kv('Allowed outside', `${L.allowed_out || 0} (none beyond ±${2 * (L.limit_pct || 0)}%)`),
      kv('Average', L.target && L.target.weight ? `${L.target.weight} ${P.unit || 'g'} ±${L.target.pct}%` : 'no target'), kv('Unit', P.unit || 'g'), tail[0]]; }
  else if (test === 'ph') rows = [kv('Limit', `${(P.limits || {}).min ?? '--'} to ${(P.limits || {}).max ?? '--'}`), kv('Readings per sample', P.readings || 1), tail[0]];   // 058
  else rows = [kv('Calculation', 'Retention times recorded; the analyst decides whether the sample complies'), ...tail];
  return `<div class="kv-grid" style="margin-bottom:12px">${rows.join('')}</div>`;
}
// what a draft still needs (the server's check, 065) and whether it was tried with Excel numbers
function tplProblemsHtml(t){
  const p = t.problems || [];
  return p.length ? `<div class="notice" style="margin-bottom:12px;color:var(--danger)">${I.alert} <span><b>Not complete yet</b> (it cannot be sent or approved):<ul style="margin:6px 0 0 18px">${p.map(x => `<li>${esc(x)}</li>`).join('')}</ul></span></div>` : '';
}
function tplTryHtml(t){
  const r = t.try_run;
  if (!r) return t.status === 'draft' ? `<div class="notice" style="margin-bottom:12px">${I.info} Not tried out yet.</div>` : '';
  const rows = (r.results || []).filter(x => x.result_name !== 'density').map((x, i) => { const e = (r.excel || [])[i] || (r.excel || [])[0] || {}; const same = tryMatches(x, e.value);
    return `<tr><td>${esc(x.api)}</td><td class="tnum strong">${esc(resText(x))}</td><td class="tnum">${esc(e.value ?? '--')}</td><td>${same ? '<span class="badge b-ok">Same</span>' : '<span class="badge b-danger">Different</span>' + (tryDpHint(x, e.value) ? `<div class="tiny muted">${esc(tryDpHint(x, e.value))}</div>` : '')}</td></tr>`; }).join('');
  return `<div class="card" style="margin-bottom:12px"><div class="card-h"><div><h3>Tried out</h3>
      <div class="sub">${esc(r.by || '')}, ${fmtDateTime(r.at)}${t.try_current === false ? ' - <b>the method changed after this try-out: try it again</b>' : ''}</div></div></div>
    <div class="tbl-wrap"><table class="tbl" style="min-width:0" data-nosort><thead><tr><th>API</th><th>QSync</th><th>Expected</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}
// QSync's reported value against the Excel number, rounded the same way (the method's decimal places)
// the reason a try-out differs only by its decimals: Excel shows more (or fewer) decimals than the method's "Reported to"
function tryDpHint(x, excel){
  const ex = String(excel == null ? '' : excel).trim(); if (!ex || isNaN(Number(ex)) || !x || x.value_reported == null) return '';
  const dp = resDp(x), exDp = (ex.split('.')[1] || '').length;
  return exDp > dp ? `The expected result has ${exDp} decimal places; this method reports ${dp}. Set "Reported to (decimal places)" to ${exDp} and try again.` : '';
}
function tryMatches(x, excel){
  if (excel === '' || excel == null || isNaN(Number(excel)) || x.value_reported == null) return false;
  // 16 Nov 2026: no more 0.05 allowance (Excel 1.87 against QSync 1.9 showed "Same"); Excel's figure must show the same decimals as the method
  const dp = resDp(x), ex = String(excel).trim(), exDp = (ex.split('.')[1] || '').length;
  if (exDp > dp) return false;   // Excel shows more decimals than the method reports: set "Reported to" to match
  return Math.abs(Number(ex) - Number(x.value_reported)) < 1e-9;
}
function mdTemplateView(id){
  const t = (labCache['/masterdata'].templates || []).find(x => x.id === id); if (!t) return;
  openModal({ title: `${t.api} - v${t.version} (${t.status})`, sub: `${t.product_name} ${t.stage} - ${TEST_TYPES[t.test_type] || t.test_type} - ${t.method_ref || ''} ${t.spec_ref || ''} ${t.form_ref || ''}`,
    body: tplProblemsHtml(t) + mdParamsHtml(t.parameters, t.test_type) + tplTryHtml(t) + (t.change_note ? `<div class="small muted">Change note: ${esc(t.change_note)}</div>` : ''),
    footer: `${TRY_TESTS.includes(t.test_type) ? `<a class="btn btn-ghost" href="#/lab/master/try/${t.id}">Try it out</a>` : ''}<button class="btn btn-ghost" data-close>Close</button>` });
}
// the tests a try-out is offered for (a number to compare with the Excel sheet)
const TRY_TESTS = ['assay', 'dissolution', 'content_uniformity', 'weight_variation', 'ph'];
// fresh parameters for a new template, per test type: the reusable set-up for new products and new methods
function mdTplDefaults(test){
  const base = { std_injections: { min: 5, max: 6 }, samples: { min: 1, max: 3 }, sst: { limit_rsd: 2.0, dp: 2 }, dp: 1, dosage_form: 'tablet', technique: 'hplc', injections: { min: 1, max: 2 } };
  if (test === 'assay') return { label_claim_mg: '', std: { nominal_mg: '', steps: [[null, 100], [1, 1], [1, 1]] }, sample: { nominal_mg: '', steps: [[null, 100], [1, 1], [1, 1]] },
    avg_weight: { theoretical_mg: '' }, preparations: 2, limits: { min: 90.0, max: 110.0 }, ...base };
  if (test === 'dissolution') return { label_claim_mg: '', std: { nominal_mg: '', steps: [[null, 100], [1, 1], [1, 1]] }, sample: { steps: [[1, 900], [1, 1], [1, 1]] },
    medium_ml: 900, units: 6, limits: { min: 80.0 }, ...base };
  if (test === 'content_uniformity') return { label_claim_mg: '', std: { nominal_mg: '', steps: [[null, 100], [1, 1]] }, sample: { steps: [[1, 100]] },
    k1: 2.4, l1: 15.0, ...base };
  if (test === 'microbiology') return { samples: base.samples, dosage_form: base.dosage_form,
    limits: { unit: 'cfu/g', counts: [{ key: 'tamc', label: 'TAMC', max: 100 }, { key: 'tymc', label: 'TYMC', max: 50 }],
      absent: [{ key: 's_aureus', label: 'Staphylococcus aureus' }, { key: 'salmonella', label: 'Salmonella spp' },
               { key: 'p_aeruginosa', label: 'Pseudomonas aeruginosa' }, { key: 'e_coli', label: 'Escherichia coli' }] } };
  // 058: weight variation (units weighed, each within +/- limit of the average) and pH (reading against limits)
  if (test === 'weight_variation') return { unit: 'g', dp: 3, samples: { min: 1, max: 1 }, dosage_form: 'sachet',
    limits: { units: 10, limit_pct: 5, allowed_out: 0, target: { weight: '', pct: '' } } };
  if (test === 'ph') return { readings: 1, dp: 2, samples: { min: 1, max: 1 }, limits: { min: '', max: '' } };
  return { samples: base.samples, dosage_form: base.dosage_form };                     // identification: the analyst decides
}
const UNIT_TESTS = ['assay', 'dissolution', 'content_uniformity'];
// older methods: "injections: 2" means 1 to 2; the technique is written out (065)
function tplNormalize(P, test){
  if (!UNIT_TESTS.includes(test)) return P;
  if (test === 'assay' && usesDensity(P)) return P;   // 071: titration / IR: no injections, no system suitability
  if (P.injections == null) P.injections = { min: 1, max: 2 };
  else if (typeof P.injections !== 'object') P.injections = { min: 1, max: Number(P.injections) || 2 };
  P.technique = techOf(P);
  if (!P.std_injections && P.technique !== 'uv_a1') P.std_injections = { min: 5, max: 6 };
  if (!P.sst && P.technique !== 'uv_a1') P.sst = { limit_rsd: 2.0, dp: 2 };
  if (!P.std && P.technique !== 'uv_a1') P.std = { nominal_mg: '', steps: [[null, 100], [1, 1]] };
  return P;
}
// the other products of a product's group that have an approved method for the same test and API, and no draft of it
function groupSiblings(product, test, api){
  const md = labCache['/masterdata'] || {}, flags = md.product_flags || {}, g = (flags[product] || {}).method_group;
  if (!g) return { group: null, list: [] };
  const lc = x => String(x || '').trim().toLowerCase();
  const list = Object.keys(flags).filter(n => n !== product && flags[n].method_group === g).sort().map(n => {
    const has = (md.templates || []).some(x => x.product_name === n && x.test_type === test && lc(x.api) === lc(api) && x.status === 'approved');
    const draft = (md.templates || []).some(x => x.product_name === n && x.test_type === test && lc(x.api) === lc(api) && x.status === 'draft');
    return { name: n, ok: has && !draft, why: !has ? `no approved ${TEST_TYPES[test] || test} method for ${api}` : draft ? 'already has a draft' : '' };
  });
  return { group: g, list };
}
// draft editor (065): the technique first, then the boxes in the order the analyst works: standard, sample, readings, limits, this product's numbers.
// Anything a field does not show is kept as it was (never dropped). New: start from any approved method; "same change for the group".
function mdTemplate(id, mode, preset){
  const md = labCache['/masterdata'];
  const src = id ? md.templates.find(x => x.id === id) : null;
  const isNew = !src;
  let test = src ? src.test_type : 'assay';
  let P = tplNormalize(src ? JSON.parse(JSON.stringify(src.parameters || {})) : mdTplDefaults(test), test);
  const getP = path => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), P);
  const setP = (path, val) => { const ks = path.split('.'); let o = P; ks.slice(0, -1).forEach(k => { if (o[k] == null) o[k] = {}; o = o[k]; }); o[ks[ks.length - 1]] = val; };
  const product = () => (isNew ? ($('#tp_product') || {}).value : src.product_name);
  const apiNow = () => (isNew ? (($('#tp_api') || {}).value || '').trim() : src.api);
  const starts = () => (md.templates || []).filter(x => x.status === 'approved' && x.test_type === test && String(x.api || '').trim())
    .sort((a, b) => a.product_name.localeCompare(b.product_name) || a.api.localeCompare(b.api));
  openModal({ title: isNew ? 'New method template (draft)' : mode === 'edit' ? `Edit draft - ${src.product_name} ${src.api} v${src.version}` : `New version of ${src.product_name} ${src.api} (from v${src.version})`, size: 'wide',
    body: `${isNew ? `<div class="grid g3">
        <div class="field"><label for="tp_product">Product</label><select class="inp" id="tp_product">${(md.products || []).map(p => `<option>${esc(p)}</option>`).join('')}</select></div>
        <div class="field"><label for="tp_test">Test</label><select class="inp" id="tp_test">${testOptions('assay', NEW_TESTS)}</select></div>
        <div class="field"><label for="tp_api">API</label><input class="inp" id="tp_api" autocomplete="off" placeholder="e.g. Paracetamol (one template per API)"></div></div>
      <div class="field"><label for="tp_from">Start from an existing method (optional)</label><select class="inp" id="tp_from"></select>
        <div class="hint">${I.info}<span>Fills everything in from that method (any product). Then change only what is different for this product, e.g. the label claim and average weight.</span></div></div>` : ''}
      <div id="tpParams"></div>
      <div id="tpGroup"></div>
      <div class="grid g3">
        <div class="field"><label for="tp_mref">Method ref</label><input class="inp" id="tp_mref" type="text" placeholder="e.g. QC/MOA/FP/002" value="${esc(src ? src.method_ref || '' : '')}"></div>
        <div class="field"><label for="tp_sref">Spec ref</label><input class="inp" id="tp_sref" type="text" placeholder="e.g. OKL/QC/SP/FP/002" value="${esc(src ? src.spec_ref || '' : '')}"></div>
        <div class="field"><label for="tp_fref">Form ref</label><input class="inp" id="tp_fref" type="text" value="${esc(src ? src.form_ref || '' : '')}"></div></div>
      <div class="field"><label for="tp_note">Change note</label><input class="inp" id="tp_note" value="${esc(mode === 'edit' && src ? src.change_note || '' : '')}"></div>
      <div class="err-msg hide" id="tpErr" style="color:var(--danger)"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-ghost" id="tpTry">Save draft &amp; try</button><button class="btn btn-primary" id="tpOk">Save draft</button>`,
    onMount: (w, close) => {
      const box = $('#tpParams', w);
      const decimalPaths = new Set(['limits.min', 'limits.max', 'limits.limit_pct', 'limits.target.weight', 'limits.target.pct', 'density.min', 'density.max',
        'l1', 'sst.limit_rsd', 'sst.tailing_max', 'sst.resolution_min']);
      const legacyLimitDp = (path, value) => {
        const digits = String(value).split('.')[1];
        if (digits) return Math.min(10, digits.length);
        return ['limits.min', 'limits.max', 'l1', 'sst.limit_rsd', 'sst.tailing_max', 'sst.resolution_min'].includes(path) ? 1 : 0;
      };
      const fieldValue = path => {
        const value = getP(path), places = (P.limit_dp || {})[path];
        const dp = Number.isInteger(places) && places >= 0 && places <= 10 ? places : legacyLimitDp(path, value);
        return (decimalPaths.has(path) || /^limits\.counts\.\d+\.max$/.test(path)) && value !== '' && value != null
          ? Number(value).toFixed(dp)
          : value ?? '';
      };
      const f = (path, label, type, hint) => `<div class="field"><label>${esc(label)}</label><input class="inp" data-p="${path}" type="${type || 'number'}" step="any" value="${esc(fieldValue(path))}">${hint ? `<div class="hint">${I.info}<span>${esc(hint)}</span></div>` : ''}</div>`;
      const formSel = () => `<div class="field"><label>Dosage form (unit word)</label><select class="inp" data-p="dosage_form">
          ${['tablet', 'caplet', 'capsule', 'sachet'].map(u => `<option ${((P.dosage_form || 'caplet') === u) ? 'selected' : ''}>${u}</option>`).join('')}</select></div>`;
      const sec = (title, inner, sub) => `<div class="fieldset" style="margin-bottom:12px"><div class="sec-title">${esc(title)}${sub ? ` <span class="tiny muted" style="font-weight:400">${esc(sub)}</span>` : ''}</div>${inner}</div>`;
      const stepRows = (key, title, first) => { const s = getP(key + '.steps') || [];
        return `<div><div class="small strong" style="margin-bottom:6px">${esc(title)}</div>
          ${s.map((x, i) => `<div class="row" style="gap:6px;flex-wrap:nowrap;margin-bottom:6px">
            ${i === 0 ? `<span class="small" style="width:110px">${esc(first)}</span>`
              : `<span class="small" style="width:70px">Then take</span><input class="inp" data-p="${key}.steps.${i}.0" type="number" step="any" value="${esc(x[0] ?? '')}" style="width:84px"><span class="small">mL to</span>`}
            <input class="inp" data-p="${key}.steps.${i}.1" type="number" step="any" value="${esc(x[1] ?? '')}" style="width:84px"><span class="small">mL</span>
            ${i === s.length - 1 && i > 0 ? `<button class="btn btn-ghost btn-sm" data-step="${key}:-1" title="Remove this step">${I.x}</button>` : ''}</div>`).join('')}
          ${s.length < 4 ? `<button class="btn btn-ghost btn-sm" data-step="${key}:1">${I.plus} Dilution step</button>` : ''}</div>`; };
      const namesBox = () => `<div class="field"><label>Usual sample names (optional)</label><input class="inp" id="tp_names" type="text" autocomplete="off" placeholder="e.g. Top, Middle, Bottom, Composite"
          value="${esc((P.sample_names || []).join(', '))}"><div class="hint">${I.info}<span>Separated by commas. Offered as the sample names on the worksheet, in this order.</span></div></div>`;
      const ftext = (path, label, hint, rows) => `<div class="field"><label>${esc(label)}</label>${rows ? `<textarea class="inp" data-p="${path}" rows="${rows}">${esc(getP(path) ?? '')}</textarea>`
          : `<input class="inp" data-p="${path}" type="text" autocomplete="off" value="${esc(getP(path) ?? '')}">`}${hint ? `<div class="hint">${I.info}<span>${esc(hint)}</span></div>` : ''}</div>`;
      // 071: a suspension method (titration / IR): the sample is weighed, the density turns it into mL
      const suspForm = () => {
        const tech = techOf(P), tit = isTitration(P);
        const techBox = `<div class="field"><label>Technique</label><select class="inp" data-p="technique">${TECHNIQUES.concat(SUSP_TECHNIQUES).map(([k, l]) => `<option value="${k}" ${tech === k ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>
          <div class="hint">${I.info}<span>${tech === 'titration_back' ? 'Burette readings; % from (blank titre - sample titre), e.g. Mintacid aluminium hydroxide.' : tech === 'titration_direct' ? 'Burette readings; % from the sample titre, e.g. Mintacid magnesium hydroxide.' : 'Peak heights from the IR, against a weighed working standard, e.g. Mintacid simethicone.'} The sample is weighed (g) and turned into mL with the density, worked out once per sample on the worksheet.</span></div></div>`;
        const sample = sec('Sample (weighed suspension)', `<div class="grid g4">${f('label_claim_mg', 'Label claim (mg)')}${f('label_ml', '... in (mL)', 'number', 'e.g. 250 mg in 7 mL')}
            ${f('sample_ml', 'Suspension weighed (mL)', 'number', 'The analyst weighs about density x this volume, e.g. 22.4 mL')}${formSel()}</div>
          ${tit ? `<div class="grid g4">${f('make_up_ml', 'Made up to (mL)')}${f('aliquot_ml', 'Taken for each titration (mL)')}${f('titrations', 'Titrations per sample')}</div>`
            : `<div class="grid g2">${stepRows('sample', 'Sample dilution', 'Weighed sample to')}<div></div></div>`}`);
        const reagent = tit ? sec('Titrant', `<div class="grid g3">${f('eq_mg', 'mg of API per mL of titrant', 'number', 'e.g. 3.900 for Al(OH)3, 2.916 for Mg(OH)2 with 0.05 M edetate disodium')}
            ${ftext('titrant', 'Titrant (name)', 'e.g. 0.05 M edetate disodium; its factor is typed on the worksheet')}</div>`)
          : sec('Standard', `<div class="grid g2">${stepRows('std', 'Standard dilution', 'Weigh into')}<div>${f('std.nominal_mg', 'Standard nominal weight (mg)')}</div></div>
            <div class="hint">${I.info}<span>One standard peak height (or more: their mean). No system suitability.</span></div>`);
        const dens = sec('Density (weight per mL)', `<div class="grid g3">${f('density.min', 'Lower limit (g/mL)')}${f('density.max', 'Upper limit (g/mL)')}${f('density.flask_ml', 'Flask volume (mL)')}</div>
          <div class="hint">${I.info}<span>Reported once per sample with the assay. Keep it the same in every method of this product that uses it.</span></div>`);
        const limits = sec('Limits', `<div class="grid g3">${f('limits.min', 'Lower limit (%)')}${f('limits.max', 'Upper limit (%)')}${f('dp', 'Reported to (decimal places)')}</div>`);
        return `<div class="grid g2">${techBox}</div>${sample}${reagent}${dens}${limits}${sec('This product', `<div class="grid g4">${f('samples.max', 'Samples per batch (max)')}</div>`)}`;
      };
      const draw = () => {
        const unit = P.dosage_form || 'caplet';
        if (test === 'assay' && usesDensity(P)) box.innerHTML = suspForm();   // 071
        else if (UNIT_TESTS.includes(test)){
          const tech = techOf(P), W = techWords(P);
          const techBox = `<div class="field"><label>Technique</label><select class="inp" data-p="technique">${(test === 'assay' ? TECHNIQUES.concat(SUSP_TECHNIQUES) : TECHNIQUES).map(([k, l]) => `<option value="${k}" ${tech === k ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>
            <div class="hint">${I.info}<span>${tech === 'hplc' ? 'Peak areas from Empower / LabSolutions; injections.' : tech === 'uv_std' ? 'Absorbances from the UV; a weighed standard is read too (e.g. Cypron dissolution).' : 'Absorbances from the UV against a fixed A(1%, 1 cm) value: no standard is weighed or read (e.g. Cypron assay and CU).'}</span></div></div>`;
          const product = sec('This product', `<div class="grid g4">${f('label_claim_mg', 'Label claim (mg)')}${test === 'assay' ? f('avg_weight.theoretical_mg', 'Theoretical average weight (mg)') : ''}
              ${formSel()}${f('samples.max', 'Samples per batch (max)', 'number', 'More than 1 for validation batches (LS, MS, HS) or blend locations')}</div>${namesBox()}`,
            '(each product keeps its own when a change is copied to its group)');
          const std = tech === 'uv_a1' ? sec('Standard', `<div class="grid g3">${f('a1pct', 'A(1%, 1 cm) value', 'number', 'e.g. 355 for cyproheptadine')}
              <div class="hint" style="align-self:center;grid-column:span 2">${I.info}<span>No standard is weighed or read; the analyst enters only the sample absorbances.</span></div></div>`)
            : sec('Standard', `<div class="grid g2">${stepRows('std', 'Standard dilution', 'Weigh into')}<div>
                ${f('std.nominal_mg', 'Standard nominal weight (mg)')}
                <div class="grid g2">${f('std_injections.min', `Standard ${W.readings}: least`)}${f('std_injections.max', `Standard ${W.readings}: most`)}</div></div></div>
              <div class="grid g3">${f('sst.limit_rsd', 'System suitability %RSD limit (NMT)')}
                ${tech === 'hplc' ? f('sst.tailing_max', 'Tailing factor NMT (optional)') + f('sst.resolution_min', 'Resolution NLT (optional)') : ''}</div>
              ${tech === 'hplc' ? `<div class="hint">${I.info}<span>Leave tailing / resolution blank when the method does not use them. When set, the analyst types the value in after the standard injections.</span></div>` : ''}`);
          const per = test === 'assay' ? 'preparation' : unit;
          const reads = `<div class="grid g2">${f('injections.min', `${W.Readings} per ${per}: least`)}${f('injections.max', `${W.Readings} per ${per}: most`)}</div>
            <div class="hint">${I.info}<span>The same number for both (e.g. 2 and 2) shows that many boxes every time${tech === 'hplc' ? '' : ' (reading A and B)'}; with more than one, the mean is used.</span></div>`;
          const sample = test === 'assay' ? sec('Sample', `<div class="grid g2">${stepRows('sample', 'Sample dilution', 'Weigh into')}<div>${f('preparations', 'Preparations')}${reads}</div></div>`)
            : test === 'dissolution' ? sec('Sample', `<div class="grid g2">${stepRows('sample', `Sample dilution (1 ${unit} into the medium)`, `1 ${unit} into`)}<div>${f('units', `Units per run (${unit}s)`)}${reads}</div></div>`)
            : sec('Sample', `<div class="grid g2">${stepRows('sample', `Sample dilution (1 ${unit} each, 10 ${unit}s)`, `1 ${unit} into`)}<div>${reads}</div></div>`);
          const limits = test === 'assay' ? sec('Limits', `<div class="grid g3">${f('limits.min', 'Lower limit (%)')}${f('limits.max', 'Upper limit (%)')}${f('dp', 'Reported to (decimal places)')}</div>`)
            : test === 'dissolution' ? sec('Limits', `<div class="grid g3">${f('limits.min', 'Limit: NLT (%)')}${f('dp', 'Reported to (decimal places)')}</div>`)
            : sec('Limits', `<div class="grid g3">${f('k1', 'k (acceptability constant)')}${f('l1', 'AV limit (NMT)')}${f('dp', 'Reported to (decimal places)')}</div>`);
          box.innerHTML = `<div class="grid g2">${techBox}</div>${std}${sample}${limits}${product}`;
        } else if (test === 'microbiology') box.innerHTML = `
          <div class="notice" style="margin-bottom:12px">${I.info} Microbiology worksheets ask only for the dates: no instrument and no reagent lots.</div>
          <div class="grid g3">
            <div class="field"><label>Unit</label><select class="inp" data-p="limits.unit">${['cfu/g', 'cfu/ml'].map(u => `<option ${(((P.limits || {}).unit || 'cfu/g') === u) ? 'selected' : ''}>${u}</option>`).join('')}</select></div>
            ${(((P.limits || {}).counts) || []).map((c, i) => f(`limits.counts.${i}.max`, `${c.label} (NMT)`)).join('')}</div>
          <div class="field"><label>Organisms that must be absent (one per line)</label>
            <textarea class="inp" id="tp_absent" rows="4">${esc((((P.limits || {}).absent) || []).map(a => a.label).join('\n'))}</textarea></div>
          <div class="grid g3">${f('samples.max', 'Samples per batch (max)')}</div>`;
        else if (test === 'weight_variation' && isWvContent(P)) box.innerHTML = `${wvModeBox()}   <!-- 071 -->
          <div class="notice" style="margin-bottom:12px">${I.info} <span>One method per API, named exactly like its assay method (e.g. <b>Aluminium hydroxide</b>): the worksheet takes that API's submitted assay result of the batch.
            The units are weighed once (gross and empty) for all the APIs.</span></div>
          <div class="grid g4">${f('units', 'Units weighed')}${f('k1', 'k (acceptability constant)')}${f('l1', 'AV limit (NMT)')}${f('dp', 'Reported to (decimal places)')}</div>
          <div class="grid g3">${f('net_limits.min', 'Mean net weight: lower (g, optional)')}${f('net_limits.max', 'Mean net weight: upper (g, optional)')}${formSel()}</div>
          <div class="hint">${I.info}<span>The mean net weight is shown against these limits for information (IPQA owns that limit); it does not change the result.</span></div>`;
        else if (test === 'weight_variation') box.innerHTML = `${wvModeBox()}
          <div class="grid g4">${f('limits.units', 'Units weighed')}${f('limits.limit_pct', 'Each unit within ± % of the average')}${f('limits.allowed_out', 'Units allowed outside (none beyond twice)')}
            <div class="field"><label>Unit of weight</label><select class="inp" data-p="unit">${['g', 'mg'].map(u => `<option ${(P.unit || 'g') === u ? 'selected' : ''}>${u}</option>`).join('')}</select></div></div>
          <div class="grid g3">${f('limits.target.weight', 'Target average weight (optional)')}${f('limits.target.pct', 'Average within ± % of the target')}${formSel()}</div>`;
        else if (test === 'ph') box.innerHTML = `
          <div class="grid g3">${f('limits.min', 'Lower limit (pH)')}${f('limits.max', 'Upper limit (pH)')}${f('readings', 'Readings per sample')}</div>
          <div class="hint">${I.info}<span>For a new pH method the limits are filled in from the product's IPQA pH specification. Change them only if QC's limit is different.</span></div>`;
        else box.innerHTML = `
          <div class="grid g2"><div class="field"><label>Technique</label><select class="inp" data-p="technique">${[['hplc', 'HPLC (retention times)'], ['observation', 'Observation (wet chemistry, IR spectrum)']]
            .map(([k, l]) => `<option value="${k}" ${(isObservation(P) ? 'observation' : 'hplc') === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div>
          <div class="notice" style="margin-bottom:12px">${I.info} ${isObservation(P) ? 'The analyst writes what was observed and decides whether the sample complies, against the acceptance criteria below. One method per API.'
            : 'Identification has no calculation: the retention times are recorded and the analyst decides whether the sample complies. One method per API.'}</div>
          ${isObservation(P) ? `${ftext('procedure', 'Procedure (optional, shown on the worksheet)', '', 3)}${ftext('criteria', 'Acceptance criteria', 'e.g. A white, crystalline precipitate insoluble in 6 N ammonium hydroxide is formed.', 2)}` : ''}
          <div class="grid g3">${f('samples.max', 'Samples per batch (max)')}${formSel()}</div>`;
        drawGroup();
      };
      // 071: weight variation: each unit against the average (058) or content by weight (AV with the assay)
      const wvModeBox = () => `<div class="grid g2"><div class="field"><label>Kind</label><select class="inp" data-p="mode">${[['', 'Each unit against the average (weights)'], ['content', 'Content by weight: AV from the net weights and the assay']]
        .map(([k, l]) => `<option value="${k}" ${(isWvContent(P) ? 'content' : '') === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div>`;
      // 071: the boxes a suspension technique / weight variation by content needs, filled when it is chosen (what is there is kept)
      const fillDefaults = () => {
        const put = (path, v) => { if (getP(path) === undefined || getP(path) === null || getP(path) === '') setP(path, v); };
        if (test === 'assay' && usesDensity(P)){
          [['label_ml', 7], ['sample_ml', ''], ['density.min', 1.0], ['density.max', 1.2], ['density.flask_ml', 20], ['limits.min', 90.0], ['limits.max', 110.0], ['dp', 1], ['samples.max', 1]].forEach(([k, v]) => put(k, v));
          if (isTitration(P)) [['make_up_ml', 200], ['aliquot_ml', 10], ['titrations', 2], ['eq_mg', ''], ['titrant', '0.05 M edetate disodium']].forEach(([k, v]) => put(k, v));
          else { put('std.nominal_mg', ''); setP('std.steps', [[null, 25], [10, 20]]); setP('sample.steps', [[null, 5]]); }   // switched to IR: the Mintacid dilutions to start from
        } else if (UNIT_TESTS.includes(test)) P = tplNormalize(P, test);
        if (test === 'weight_variation' && isWvContent(P)) [['units', 10], ['k1', 2.4], ['l1', 15.0], ['dp', 1], ['samples.max', 1]].forEach(([k, v]) => put(k, v));
      };
      // "same change for the group" (065): offered on a new version or a draft edit, for the products of the same group
      const drawGroup = () => {
        const g = $('#tpGroup', w); if (!g) return;
        if (isNew){ g.innerHTML = ''; return; }
        const sib = groupSiblings(src.product_name, test, src.api);
        if (!sib.group || !sib.list.length){ g.innerHTML = ''; return; }
        g.innerHTML = `<div class="fieldset" style="margin-bottom:12px"><div class="sec-title">Same change for the group <span class="tiny muted" style="font-weight:400">(${esc(sib.group)})</span></div>
          ${sib.list.map(x => `<label class="row" style="gap:8px;margin-bottom:6px;align-items:center"><input type="checkbox" data-grp="${esc(x.name)}" ${x.ok ? '' : 'disabled'}> <span>${esc(x.name)}</span>
            ${x.ok ? '' : `<span class="tiny muted">${esc(x.why)}</span>`}</label>`).join('')}
          <div class="hint">${I.info}<span>Each ticked product gets its own draft with this change, keeping its own label claim, average weight, dosage form, samples per batch and sample names. Each draft is sent and approved on its own.</span></div></div>`;
      };
      const sync = e => { const p = e.target.dataset && e.target.dataset.p; if (!p) return;
        setP(p, e.target.value);
        if (p === 'technique' || p === 'mode'){ if (p === 'mode' && !e.target.value) delete P.mode; fillDefaults(); }
        if (p === 'mode' && e.target.value === 'content'){ const a = $('#tp_api', w); if (a && a.value === 'Weight variation') a.value = ''; }   // named like the assay API
        if (p === 'dosage_form' || p === 'technique' || p === 'mode') draw(); };
      box.addEventListener('input', sync); box.addEventListener('change', sync);
      box.addEventListener('click', e => { const b = e.target.closest ? e.target.closest('[data-step]') : null; if (!b) return;
        const [key, d] = b.dataset.step.split(':'); const s = getP(key + '.steps');
        if (d === '1') s.push([1, 1]); else s.pop(); draw(); });
      // a new pH method starts from the product's IPQA pH specification (058)
      const phFromSpec = () => { if (test !== 'ph') return; const prod = (S.products || []).find(x => x.name === $('#tp_product', w).value);
        const sp = ((prod || {}).specs || []).find(y => /^ph$/i.test(String(y.parameterName || '').trim()) && (y.specMin != null || y.specMax != null));
        if (sp){ P.limits = { min: sp.specMin ?? '', max: sp.specMax ?? '' }; } if (!$('#tp_api', w).value) $('#tp_api', w).value = 'pH'; };
      // fixed names: microbiology, weight variation, pH (065: microbiology is always "Microbiology")
      const fixedApi = () => { const a = $('#tp_api', w); if (!a) return;
        if (test === 'microbiology'){ a.value = 'Microbiology'; a.readOnly = true; return; }
        a.readOnly = false;
        if (test === 'weight_variation' && !a.value) a.value = 'Weight variation'; };
      const fillStarts = () => { const sel = $('#tp_from', w); if (!sel) return;
        const list = starts();
        sel.innerHTML = `<option value="">No: start from empty boxes</option>` + list.map(x => `<option value="${x.id}">${esc(x.product_name)} - ${esc(x.api)} v${esc(x.version)}${UNIT_TESTS.includes(test) ? ' (' + esc(techWords(x.parameters).name) + ')' : ''}${x.method_ref ? ' - ' + esc(x.method_ref) : ''}</option>`).join('');
        sel.parentElement.style.display = list.length ? '' : 'none'; };
      if (isNew){
        $('#tp_test', w).onchange = () => { test = $('#tp_test', w).value; P = tplNormalize(mdTplDefaults(test), test); phFromSpec(); fixedApi(); fillStarts(); draw(); syncTryButton(); };
        $('#tp_product', w).onchange = () => { if (test === 'ph'){ phFromSpec(); draw(); } };
        $('#tp_from', w).onchange = () => { const x = (md.templates || []).find(y => String(y.id) === $('#tp_from', w).value);
          if (!x){ P = tplNormalize(mdTplDefaults(test), test); draw(); return; }
          P = tplNormalize(JSON.parse(JSON.stringify(x.parameters || {})), test);
          const a = $('#tp_api', w); if (a && !a.readOnly) a.value = x.api;
          [['mref', 'method_ref'], ['sref', 'spec_ref'], ['fref', 'form_ref']].forEach(([k, n]) => { const el = $('#tp_' + k, w); if (el && !el.value) el.value = x[n] || ''; });
          const note = $('#tp_note', w); if (note && !note.value) note.value = `Started from ${x.product_name} ${x.api} v${x.version}`;
          draw(); };
        fixedApi(); fillStarts();
        if (preset){   // from an empty cell of the grid (065)
          if (preset.product) $('#tp_product', w).value = preset.product;
          if (preset.test && preset.test !== test){ $('#tp_test', w).value = preset.test; $('#tp_test', w).onchange(); }
          if (preset.api && !$('#tp_api', w).readOnly) $('#tp_api', w).value = preset.api;
        }
      }
      draw();
      const saveDraft = async tryAfter => {
        const v = k => $('#tp_' + k, w).value;
        const er = $('#tpErr', w);
        const fail = m => { er.textContent = m; er.classList.remove('hide'); };
        const num = x => (x === '' || x === null || x === undefined ? null : Number(x));
        const limitPaths = {
          assay: ['limits.min', 'limits.max', 'density.min', 'density.max', 'sst.limit_rsd', 'sst.tailing_max', 'sst.resolution_min'],
          dissolution: ['limits.min', 'sst.limit_rsd', 'sst.tailing_max', 'sst.resolution_min'],
          content_uniformity: ['l1', 'sst.limit_rsd', 'sst.tailing_max', 'sst.resolution_min'],
          microbiology: (P.limits && P.limits.counts || []).map((_, i) => `limits.counts.${i}.max`),
          weight_variation: ['limits.limit_pct', 'limits.target.weight', 'limits.target.pct', 'l1'],
          ph: ['limits.min', 'limits.max']
        }[test] || [];
        const placesFromText = raw => {
          const m = String(raw).trim().toLowerCase().match(/^[+-]?\d+(?:\.(\d*))?(?:e([+-]?\d+))?$/);
          return m ? Math.min(10, Math.max(0, (m[1] || '').length - Number(m[2] || 0))) : null;
        };
        const limitDp = {};
        limitPaths.forEach(path => {
          const el = box.querySelector(`[data-p="${path}"]`);
          if (el && el.value !== '') limitDp[path] = placesFromText(el.value);
        });
        if (Object.values(limitDp).some(x => x == null)) return fail('Enter numeric limit values using ordinary decimal notation.');
        P.limit_dp = limitDp;
        // numbers typed as text -> numbers; dilution steps keep their shape (first take: a weight -> null, 1 unit -> 1)
        const numPaths = { assay: ['label_claim_mg', 'std.nominal_mg', 'sample.nominal_mg', 'avg_weight.theoretical_mg', 'preparations', 'limits.min', 'limits.max'],
          dissolution: ['label_claim_mg', 'std.nominal_mg', 'medium_ml', 'units', 'limits.min'],
          content_uniformity: ['label_claim_mg', 'std.nominal_mg', 'k1', 'l1'],
          identification: ['samples.max'], microbiology: ['samples.max'],
          weight_variation: ['limits.units', 'limits.limit_pct', 'limits.allowed_out', 'limits.target.weight', 'limits.target.pct', 'samples.max', 'dp'],
          ph: ['readings', 'limits.min', 'limits.max', 'samples.max', 'dp'] }[test] || [];
        if (UNIT_TESTS.includes(test)) numPaths.push('a1pct', 'std_injections.min', 'std_injections.max', 'sst.limit_rsd', 'sst.tailing_max', 'sst.resolution_min',
          'injections.min', 'injections.max', 'samples.max', 'dp');
        // 071: suspension methods, weight variation by content
        const susp = test === 'assay' && usesDensity(P);
        if (susp) numPaths.push('label_ml', 'sample_ml', 'make_up_ml', 'aliquot_ml', 'eq_mg', 'titrations', 'density.min', 'density.max', 'density.flask_ml');
        if (test === 'weight_variation' && isWvContent(P)) numPaths.push('units', 'k1', 'l1', 'net_limits.min', 'net_limits.max');
        numPaths.forEach(p => { if (getP(p) !== undefined) setP(p, num(getP(p))); });
        if (susp){
          ['std_injections', 'sst', 'injections', 'preparations', 'avg_weight', 'a1pct', 'medium_ml', 'units', 'k1', 'l1', 'sample_names'].forEach(k => delete P[k]);
          if (isTitration(P)){ delete P.std; delete P.sample; } else ['make_up_ml', 'aliquot_ml', 'eq_mg', 'titrations', 'titrant'].forEach(k => delete P[k]);
          if (P.samples) P.samples.min = 1;
        }
        if (test === 'weight_variation' && isWvContent(P)){ delete P.limits; delete P.unit;
          if (P.net_limits && P.net_limits.min == null && P.net_limits.max == null) delete P.net_limits; }
        if (test === 'identification'){
          if (isObservation(P)){ P.criteria = String(P.criteria || '').trim(); P.procedure = String(P.procedure || '').trim(); if (!P.procedure) delete P.procedure;
            if (!P.criteria) return fail('Enter the acceptance criteria.'); }
          else { delete P.technique; delete P.criteria; delete P.procedure; }
        }
        if (UNIT_TESTS.includes(test) && !susp){
          const tech = techOf(P);
          if (tech === 'uv_a1'){ delete P.std; delete P.std_injections; delete P.sst; }   // no standard is measured
          else delete P.a1pct;
          if (P.sst){ if (tech !== 'hplc'){ delete P.sst.tailing_max; delete P.sst.resolution_min; } ['tailing_max', 'resolution_min'].forEach(k => { if (P.sst[k] == null) delete P.sst[k]; }); }
          const names = String(($('#tp_names', w) || {}).value || '').split(',').map(x => x.trim()).filter(Boolean);
          if (names.length) P.sample_names = names; else delete P.sample_names;
        }
        if (test === 'weight_variation' && P.limits && P.limits.target && !P.limits.target.weight) delete P.limits.target;
        if (test === 'ph' && P.limits && P.limits.min == null && P.limits.max == null) return fail('Enter the pH limits.');
        if (test === 'weight_variation' && !isWvContent(P) && !(P.limits && P.limits.limit_pct > 0)) return fail('Enter the ± % limit for each unit.');
        const unitFirst = test === 'dissolution' || test === 'content_uniformity';
        ['std', 'sample'].forEach(k => { const s = getP(k + '.steps');
          if (s) s.forEach((x, i) => { s[i] = i === 0 ? [k === 'sample' && unitFirst ? 1 : null, num(x[1])] : [num(x[0]), num(x[1])]; }); });
        if (P.samples) P.samples.min = P.samples.min || 1;
        if (test === 'dissolution' && P.sample && P.sample.steps) P.medium_ml = P.sample.steps[0][1];
        if (test === 'microbiology' && P.limits) { const old = (P.limits.absent) || [];
          (P.limits.counts || []).forEach(c => { c.max = num(c.max); });
          P.limits.absent = $('#tp_absent', w).value.split('\n').map(x => x.trim()).filter(Boolean).map(label => {
            const prev = old.find(a => a.label.toLowerCase() === label.toLowerCase());
            return { key: prev ? prev.key : label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''), label }; });
        }
        if (P.sample && P.sample.nominal_mg === undefined && test === 'assay') P.sample.nominal_mg = (P.avg_weight || {}).theoretical_mg;
        if (isNew && !v('api').trim()) return fail('Enter the API.');
        const body = { parameters: P, method_ref: v('mref'), spec_ref: v('sref'), form_ref: v('fref'), change_note: v('note') };
        if (isNew) Object.assign(body, { product_name: v('product'), test_type: test, api: v('api').trim() });
        else if (mode === 'edit') body.id = src.id; else body.from_id = src.id;
        const group = $$('[data-grp]', w).filter(x => x.checked).map(x => x.dataset.grp);
        try {
          const res = await labPost('/template/draft', body);
          let extra = '';
          if (group.length){
            try { const g = await labPost('/template/group', { id: res.id, products: group });
              extra = ` Same change drafted for ${(g.created || []).join(', ') || 'none'}${(g.skipped || []).length ? '; not for ' + g.skipped.join('; ') : ''}.`; }
            catch (e2) { extra = ' The group drafts were not made: ' + e2.message; }
          }
          close();
          if (tryAfter) { location.hash = '#/lab/master/try/' + res.id; labRefresh(); }
          else { toast('Draft saved', TRY_TESTS.includes(test) ? 'Try it out, then send it for review.' + extra : 'Send it for review when ready.' + extra, 'ok', extra ? 9000 : 5000); labRefresh(); }
        } catch (e) { fail(e.message); }
      };
      const tryButton = $('#tpTry', w);
      const syncTryButton = () => { if (tryButton) tryButton.hidden = !TRY_TESTS.includes(test); };
      syncTryButton();
      $('#tpOk', w).onclick = () => saveDraft(false);
      tryButton.onclick = () => saveDraft(true);
    } });
}
// copy every approved method of one product to another, as drafts (065): e.g. Cannon Para from Cypron
function mdCopyProduct(){
  const md = labCache['/masterdata'] || {};
  const withMethods = [...new Set((md.templates || []).filter(t => t.status === 'approved').map(t => t.product_name))].sort();
  openModal({ title: 'Copy methods from another product', size: 'narrow',
    body: `<div class="field"><label for="cpFrom">Copy the approved methods of</label><select class="inp" id="cpFrom">${withMethods.map(p => `<option>${esc(p)}</option>`).join('')}</select></div>
      <div class="field"><label for="cpTo">To</label><select class="inp" id="cpTo">${(md.products || []).map(p => `<option>${esc(p)}</option>`).join('')}</select></div>
      <div class="hint">${I.info}<span>Each method becomes a draft for the new product. Then edit each draft (label claim, average weight, limits), try it out and send it for review. Methods the product already has are left alone.</span></div>
      <div class="err-msg hide" id="cpErr" style="color:var(--danger)"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="cpOk">Copy as drafts</button>`,
    onMount: (w, close) => { $('#cpOk', w).onclick = async () => {
      try { const r = await labPost('/template/copy-product', { from_product: $('#cpFrom', w).value, to_product: $('#cpTo', w).value });
        close(); toast(`${r.created} draft(s) made`, (r.skipped || []).length ? 'Not copied: ' + r.skipped.join('; ') : 'Edit each one, then send it for review.', 'ok', 9000); labRefresh(); }
      catch (e) { const er = $('#cpErr', w); er.textContent = e.message; er.classList.remove('hide'); }
    }; } });
}
// a product's method group (065): which products share methods; QC Supervisor or QC Manager
function mdGroup(name){
  const md = labCache['/masterdata'] || {}, cur = ((md.product_flags || {})[name] || {}).method_group || '';
  openModal({ title: `Method group of ${name}`, size: 'narrow',
    body: `<div class="field"><label for="grSel">Group</label><select class="inp" id="grSel"><option value="">No group</option>
        ${(md.groups || []).map(g => `<option ${g === cur ? 'selected' : ''}>${esc(g)}</option>`).join('')}<option value="__new">A new group...</option></select></div>
      <div class="field hide" id="grNewF"><label for="grNew">New group name</label><input class="inp" id="grNew" autocomplete="off" placeholder="e.g. Cypron, Cannon Para"></div>
      <div class="field"><label for="grWhy">Why (kept in the audit trail)</label><input class="inp" id="grWhy" autocomplete="off"></div>
      <div class="hint">${I.info}<span>Products in the same group share their methods: a new version on one offers "same change" for the others. It changes no result and no approved method.</span></div>
      <div class="err-msg hide" id="grErr" style="color:var(--danger)"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="grOk">Save</button>`,
    onMount: (w, close) => {
      $('#grSel', w).onchange = () => $('#grNewF', w).classList.toggle('hide', $('#grSel', w).value !== '__new');
      $('#grOk', w).onclick = async () => {
        const sel = $('#grSel', w).value, g = sel === '__new' ? $('#grNew', w).value.trim() : sel;
        try { await labPost('/product/group', { product_name: name, method_group: g, reason: $('#grWhy', w).value.trim() });
          close(); toast('Group saved', `${name}: ${g || 'no group'}`, 'ok'); labRefresh(); }
        catch (e) { const er = $('#grErr', w); er.textContent = e.message; er.classList.remove('hide'); }
      };
    } });
}
// ---- "Try it with Excel numbers" (065): the method's worksheet boxes for one sample, calculated on the server like a real worksheet;
// the QC Supervisor types one run from the Excel sheet and the Excel result, and saves the comparison on the draft.
let tryExcel = {};
function viewLabTry(id){
  const md = labGet('/masterdata');
  if (!md) return labWait('Try a method', 'Administration');
  if (md.error) return labFail('Try a method', 'Administration', md.error);
  const t = (md.templates || []).find(x => String(x.id) === String(id));
  if (!t) return labFail('Try a method', 'Administration', 'Method not found.');
  if (!TRY_TESTS.includes(t.test_type)) return labFail('Try a method', 'Administration', 'This test has no calculation to compare.');
  if (!ws || ws.try !== t.id || ws.src !== t){
    const keepIn = ws && ws.try === t.id ? ws.inputs : null;
    const P = t.parameters || {};
    const names = Array.isArray(P.sample_names) && P.sample_names.length ? P.sample_names[0] : 'Sample';
    ws = { id: 'try' + t.id, try: t.id, src: t, dirty: false, timer: null, run: {}, calc: null, tab: t.id,
           ctx: { analysis: { id: 0, test_type: t.test_type, stage: 'Finished Product', is_mine: true, status: 'in_progress' },
                  templates: [{ id: t.id, api: t.api, version: t.version, method_ref: t.method_ref, parameters: P }],
                  standards: [{ id: -1, ws_no: 'Typed purity', substance: t.api, potency_pct: '', usable: true }],
                  samples: [{ assignment_id: 0, batch_no: 'Try-out' }], std_sources: {}, equipment: [], attachments: [] },
           inputs: keepIn || { samples: [{ key: 'x', assignment_id: 0, label: names }], apis: {}, values: {} } };
    ws.savedApis = {};
    wsEnsure();
    if (UNIT_TESTS.includes(t.test_type) && techOf(P) !== 'uv_a1') ws.inputs.apis[t.id].ws_id = -1;
  }
  const canSave = isStarter() && t.status === 'draft' && t.stage_of_change !== 'in_review' && t.stage_of_change !== 'reviewed';
  const ex = tryExcel[t.id] || '';
  return {
    title: 'Try a method', crumb: 'Administration',
    html: `${pageHead(`Try: ${esc(t.product_name)} - ${esc(TEST_TYPES[t.test_type] || t.test_type)} - ${esc(t.api)} v${esc(t.version)}`,
        'Type one run of numbers whose result you know. QSync calculates it exactly as on a worksheet; compare its result with the expected result.',
        `<a class="btn btn-ghost" href="#/lab/master">${I.chevL} Lab master data</a>`)}
      ${tplProblemsHtml(t)}
      <div class="notice" style="margin-bottom:16px">${I.info} <span>Nothing typed here goes on a batch. ${canSave ? 'When the results match, <b>Save this check</b>: the QC Manager sees it when approving.' : t.status === 'draft' ? 'This draft is with the approvers: the check can be tried but not saved.' : 'This method is approved: you can try it, nothing is saved.'}</span></div>
      ${t.test_type === 'assay' ? wsDensityCard() : t.test_type === 'weight_variation' ? wsSachetsCard() : ''}
      ${wsApiPanel(ws.ctx.templates[0])}
      <div class="card" style="margin-bottom:16px"><div class="card-h"><div><h3>Results</h3><div class="sub">Calculated on the server (engine <span id="wsEngine"></span>)</div></div><span id="wsCalcState" class="small muted"></span></div><div id="wsResults" class="card-b"></div></div>
      <div class="card"><div class="card-h"><div><h3>Expected result</h3><div class="sub">${esc(t.test_type === 'content_uniformity' || (t.test_type === 'weight_variation' && isWvContent(t.parameters)) ? 'The acceptance value (AV)' : t.test_type === 'weight_variation' ? 'The average weight' : t.test_type === 'ph' ? 'The pH' : 'The result (mean %)')} these numbers should give</div></div></div>
        <div class="card-b"><div class="grid g3"><div class="field"><label for="tryEx">Expected result</label><input class="inp tnum" id="tryEx" inputmode="decimal" autocomplete="off" value="${esc(ex)}"></div>
          <div class="field"><label>Compared</label><div id="tryCmp" style="padding-top:8px">--</div></div>
          <div class="field" style="align-self:end">${canSave ? `<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn btn-ghost" id="trySave">Save this check</button><button class="btn btn-primary" id="trySend">Save check &amp; send for review</button></div>` : ''}</div></div>
          ${tplTryHtml(t)}</div></div>`,
    bind(){
      wsBindInputs();
      const cmp = () => { const r = ((ws.calc || {}).results || []).find(x => x.result_name !== 'density'), el = $('#tryCmp'); if (!el) return;   // 071: not the density
        el.innerHTML = !r || $('#tryEx').value === '' ? '--' : tryMatches(r, $('#tryEx').value) ? `<span class="badge b-ok">Same</span> QSync ${esc(resText(r))}` : `<span class="badge b-danger">Different</span> QSync ${esc(resText(r))}${tryDpHint(r, $('#tryEx').value) ? `<div class="tiny muted" style="margin-top:4px">${esc(tryDpHint(r, $('#tryEx').value))}</div>` : ''}`; };
      ws.afterPaint = cmp;
      $('#tryEx').addEventListener('input', e => { tryExcel[t.id] = e.target.value; cmp(); });
      const saveTry = async () => {
        const val = $('#tryEx').value.trim();
        if (!val){ toast('Enter the expected result', 'Type the result these numbers should give.', 'err'); return; }
        if (!ws.calc || !ws.calc.ok){ toast('Run is not complete', 'Fill the required method inputs before saving or sending the check.', 'err', 7000); return; }
        const excel = [{ label: (ws.inputs.samples[0] || {}).label || 'Sample', value: Number(val) }];
        await labPost('/template/try', { id: t.id, inputs: ws.inputs, excel, save: true });
        t.try_run = { by: (S.me && (S.me.name || S.me.display_name)) || '', at: new Date().toISOString(), inputs: ws.inputs,
          excel, results: ws.calc.results, engine_version: ws.calc.engine_version };
        t.try_current = true;
        return true;
      };
      const sv = $('#trySave');
      if (sv) sv.onclick = async () => {
        try { if (await saveTry()) { toast('Check saved', 'The QC Manager sees it when approving.', 'ok'); labRefresh(); } }
        catch (e) { toast('Not saved', e.message, 'err', 7000); }
      };
      const send = $('#trySend');
      if (send) send.onclick = async () => {
        try { if (await saveTry()) mdTplSubmit(t.id, t); }
        catch (e) { toast('Not saved', e.message, 'err', 7000); }
      };
      wsPaint();
      wsCalcSoon(0);
    }
  };
}
route('/lab/master/try/:id', p => viewLabTry(p.id));

/* ============================================================ Printable worksheet and batch QC report ============================================================ */
// generated from the stored record (values typed + the server's calculation); the paper format numbers are kept for auditors
const FORM_TITLES = {
  'Granulation':      ['Granules Analytical Worksheet', 'QC/MOA/FP/005/F1-01', 'Granules Analysis Assessment Report', 'QC/MOA/FP/005/F3-01'],
  'Finished Product': ['Finished Product Analytical Worksheet', 'QC/MOA/FP/005/F2-01', 'Product Analysis Assessment Report', 'QC/MOA/FP/005/F4-01'],
};
// caplet stages before packing use the finished-product forms
FORM_TITLES['Compression'] = FORM_TITLES['Finished Product'];   // 102: Sacheting/Blistering/Stripping removed (QC does not test it)
function formFor(stage, methodRef){
  const f = (FORM_TITLES[stage] || ['Analytical Worksheet', '', 'QC Analysis Report', '']).slice();
  if (methodRef) [1, 3].forEach(i => { if (f[i]) f[i] = f[i].replace(/^QC\/MOA\/FP\/005/, methodRef); });
  return f;
}
// 102: now in Lagos as "YYYY-MM-DDTHH:MI" (the datetime box's maximum)
function lagosNowLocal(){ const w = watParts(Date.now()); return w ? `${w.y}-${String(w.m).padStart(2, '0')}-${String(w.d).padStart(2, '0')}T${w.h}:${w.mi}` : ''; }
const nfix = (v, dp) => (v === null || v === undefined || v === '' || isNaN(Number(v)) ? '--' : Number(v).toFixed(dp));
// 102: the signer's job (employee directory, or the sign-off role; "as reliever for" when relieving) and a note (the decision, the tests)
function signBox(label, name, at, title, note){ return `<div class="sign-box"><div class="sl">${esc(label)}</div><div class="sv">${esc(name || '--')}</div>${title ? `<div class="st">${esc(title)}</div>` : ''}<div class="ss">${at ? fmtDateTime(at) : '--'}</div>${note ? `<div class="sn">${esc(note)}</div>` : ''}</div>`; }
function resText(x, matchLimit){
  const limitDp = matchLimit ? limitDisplayDp(x.limit_text) : -1;
  const dp = limitDp >= 0 ? limitDp : resDp(x);
  if (x.value_reported === null || x.value_reported === undefined) return x.unit ? String(x.unit).charAt(0).toUpperCase() + String(x.unit).slice(1) : '--';
  if (x.unit === '%') return numDp(x.value_reported, dp) + '%';
  if (x.unit === 'AV') return 'AV ' + numDp(x.value_reported, dp) + '%';   // 102: QC reads AV in %
  if (x.unit === '% RT diff') return nfix(x.value_reported, limitDp >= 0 ? dp : 2) + '% RT difference';   // results stored before 23 Oct 2026
  if (x.unit === 'min RT') return 'RT ' + nfix(x.value_reported, limitDp >= 0 ? dp : 2) + ' min';
  if (x.unit === 'pH') return 'pH ' + nfix(x.value_reported, limitDp >= 0 ? dp : 2);                   // 058
  if (x.unit === 'g/mL') return nfix(x.value_reported, dp) + ' g/mL';
  if (x.result_name === 'weight_variation') return 'average ' + x.value_reported + ' ' + (x.unit || '');   // 058
  return `${limitDp >= 0 ? numDp(x.value_reported, dp) : x.value_reported} ${x.unit || ''}`.trim();
}
const verdictText = p => (p === true ? 'COMPLIES' : p === false ? 'DOES NOT COMPLY' : '--');
// 23 Nov 2026 (QC suggestion): identification by HPLC retention time reads "Complies" against the method's wording in the
// results summaries (request page, Analysis Report); the standard and sample RT values stay on the worksheet as the evidence.
const RT_ID_SPEC = 'HPLC retention time of sample peak matches that of the standard';
const isRtIdent = x => !!x && (x.unit === 'min RT' || x.unit === '% RT diff');
function resShown(x, matchLimit){ return isRtIdent(x) ? (x.pass === true ? 'Complies' : x.pass === false ? 'Does not comply' : '--') : resText(x, matchLimit); }
function specShown(x){ return isRtIdent(x) ? RT_ID_SPEC : x.unit === 'AV' ? avLimit(x.limit_text) : (x.limit_text || ''); }
const testOfResult = n => (n === 'density' ? 'Weight per mL' : TEST_TYPES[n] || 'Microbiology');   // 071: the density comes with the assay

// opt.only: assignment ids to show (one batch of a run, for the detailed batch report); opt.embedded: a part of the batch's Analysis Report
// 102 (27 Nov 2026, QC review of the report): in the report a part is the test's name, its run details and its tables only (no worksheet,
// engine, template or "standard reused" texts); one sample per batch -> no sample column; identification = the conclusion (and reason)
function printWorksheetHtml(d, opt){
  opt = opt || {};
  const a = d.analysis, c = a.calc || {}, inp = a.inputs || {}, test = a.test_type, emb = !!opt.embedded;
  const batchSamples = d.samples.filter(b => !opt.only || opt.only.map(String).includes(String(b.assignment_id)));
  const stages = [...new Set(batchSamples.map(b => b.stage || a.stage))], stageTitle = stages.join(', ') || a.stage;
  const f = formFor(stages.length === 1 ? stages[0] : 'Mixed stages', (d.templates[0] || {}).method_ref);
  const eqTxt = eqText(d, a), eq = eqTxt !== '--';   // 130: every instrument, or Not applicable
  const samples = inp.samples || [];
  const show = sm => !opt.only || opt.only.map(String).includes(String(sm.assignment_id));
  const S = !emb || samples.filter(show).length > 1;   // the sample column (several samples of this batch, or the worksheet print)
  const sTh = (h) => (S ? `<th>${h || 'Sample'}</th>` : ''), sTd = (sm, extra) => (S ? `<td${extra || ''}>${esc(sm.label)}</td>` : '');
  const hplc = ['assay', 'dissolution', 'content_uniformity'].includes(test);
  const parts = d.templates.map(t => {
    const P = t.parameters || {}, r = (c.apis || {})[t.id] || {}, x = (inp.apis || {})[t.id] || {};
    const ws = d.standards.find(w => String(w.id) === String(x.ws_id));
    let html = emb ? (String(t.api).toLowerCase() === String(TEST_TYPES[test] || test).toLowerCase() ? '' : `<h4>${esc(t.api)}</h4>`) : `<h4>${esc(t.api)} - template v${esc(t.version)}${t.form_ref ? ' (replaces ' + esc(t.form_ref) + ')' : ''}</h4>`;
    if (test === 'identification') return html + printIdentPart(t, P, r, x, samples, show, inp, S, sTh, sTd);
    const susp = printSuspPart(t, P, r, x, ws, samples, show, inp, test, S, sTh, sTd);   // 071: titration, IR, weight variation by content
    if (susp !== null) return html + susp;
    if (hplc && techOf(P) === 'uv_a1') html += `<table class="kv"><tr><th>Technique</th><td>UV, A(1%, 1 cm) = <b>${esc(P.a1pct)}</b></td></tr></table>`;
    else if (hplc){
      const s = r.sst || {};
      if (x.std_from && !emb) html += `<table><tr><td>Standard reused from worksheet #${esc(x.std_from.analysis_id)} (the same solution, weight, dilution and injections).</td></tr></table>`;
      html += `<table><tr><th>Working standard</th><th>Potency</th><th>Weight</th><th>Dilution</th><th>${esc(techWords(P).std)}</th><th>Mean</th><th>SD</th><th>%RSD</th><th>SST</th></tr>
        <tr><td>${esc(ws ? ws.ws_no : r.ws_no || '--')}</td><td>${esc(ws ? ws.potency_pct + '%' : '--')}</td><td>${esc(x.std_weight || '--')} mg</td>
          <td>${esc(stepsText((P.std || {}).steps, 'mg'))}</td><td class="mono area-values">${esc((x.std_areas || []).filter(v => v !== '').join(', '))}</td>
          <td>${nfix(s.mean, 1)}</td><td>${nfix(s.sd, 1)}</td><td>${nfix(s.rsd_reported, 2)}% (${esc(s.limit_text || '')})</td><td><b>${s.pass === true ? 'PASS' : s.pass === false ? 'FAIL' : '--'}</b></td></tr>
        ${s.tailing || s.resolution ? `<tr><td colspan="9">System suitability: %RSD ${nfix(s.rsd_reported, 2)}% (${esc(s.limit_text || '')}); ${esc(sstExtraText(s, false))}</td></tr>` : ''}
        ${x.sst_justification ? `<tr><td colspan="9">SST justification: ${esc(x.sst_justification)}</td></tr>` : ''}
        ${(x.ws_changes || []).map(ch => `<tr><td colspan="9">Working standard changed from ${esc(ch.from_no || '?')} to ${esc(ch.to_no || 'none')}${ch.at ? ' (' + fmtDateTime(ch.at) + ')' : ''}: ${esc(ch.reason)}</td></tr>`).join('')}</table>`;
    }
    if (test === 'assay'){
      html += `<table><tr>${sTh()}<th>Average weight</th><th>Prep</th><th>Sample weight</th><th>${esc(techWords(P).spl)}</th><th>% of label claim</th><th>Result (mean)</th><th>Limit</th><th>Verdict</th></tr>
        ${samples.map((sm, si) => { if (!show(sm)) return ''; const v = (inp.values || {})[sm.key] || {}, preps = (v.preps || {})[t.id] || [], rs = (r.samples || [])[si] || {};
          return preps.map((p, pi) => `<tr>${pi === 0 ? `${sTd(sm, ` rowspan="${preps.length}"`)}<td rowspan="${preps.length}">${esc(v.avg_weight || '--')} mg</td>` : ''}
            <td>${String.fromCharCode(97 + pi)}</td><td>${esc(p.weight || '--')} mg</td><td class="mono area-values">${esc((p.areas || []).join(', '))}</td>
            <td>${nfix(((rs.preparations || [])[pi] || {}).pct_reported, pdp(P))}%</td>
            ${pi === 0 ? `<td rowspan="${preps.length}"><b>${nfix(rs.reported, pdp(P))}%</b><div class="tiny">${nfix(rs.mg_reported, 2)} mg</div></td><td rowspan="${preps.length}">${esc(r.limit_text || '')}</td>
              <td rowspan="${preps.length}"><b>${verdictText(rs.pass)}</b></td>` : ''}</tr>`).join(''); }).join('')}</table>`;
    } else if (test === 'dissolution' || test === 'content_uniformity'){
      samples.forEach((sm, si) => {
        if (!show(sm)) return;
        const units = (((inp.values || {})[sm.key] || {}).units || {})[t.id] || [], rs = (r.samples || [])[si] || {};
        html += `<table><tr><th>${S ? 'Sample ' + esc(sm.label) : UnitWord(P)}</th>${units.map((u, i) => `<th>${i + 1}</th>`).join('')}</tr>
          <tr><td>${techWords(P).Value}${units.some(u => Array.isArray(u) && u.length > 1) ? 's (mean used)' : ''}</td>${units.map(u => `<td class="mono">${esc(Array.isArray(u) ? u.join(' / ') : u)}</td>`).join('')}</tr>
          <tr><td>${test === 'dissolution' ? '% dissolved' : '% of label claim'}</td>${units.map((u, i) => `<td>${nfix((rs.units_reported || [])[i], pdp(P))}</td>`).join('')}</tr>
          ${test === 'dissolution' && rs.units_reported ? `<tr><td>Each ${unitWord(P)} (${esc(rs.limit_text || '')})</td>${units.map((u, i) => `<td><b>${(rs.units_below || []).includes(i + 1) ? 'BELOW' : 'COMPLIES'}</b></td>`).join('')}</tr>` : ''}</table>
          <table><tr>${test === 'dissolution'
            ? `<th>Mean</th><th>Min</th><th>Max</th><th>Limit</th><th>Verdict</th></tr><tr><td><b>${nfix(rs.reported, pdp(P))}%</b></td><td>${nfix(rs.min_unit, pdp(P))}%</td><td>${nfix(rs.max_unit, pdp(P))}%</td>
               <td>${esc(rs.limit_text || '')}${(rs.units_below || []).length ? ` - ${unitWord(P)} ` + rs.units_below.join(', ') + ' below' : ''}</td><td><b>${verdictText(rs.pass)}</b></td>`
            : `<th>Mean (X&#772;)</th><th>SD</th><th>M</th><th>k</th><th>AV</th><th>Limit</th><th>Verdict</th></tr><tr><td>${nfix(rs.mean_reported, pdp(P))}%</td>
               <td>${nfix(rs.sd, 3)}</td><td>${nfix(rs.m, pdp(P))}</td><td>${esc(rs.k || '--')}</td><td><b>${nfix(rs.av_reported, pdp(P))}%</b></td><td>${esc(avLimit(rs.limit_text))}</td><td><b>${verdictText(rs.pass)}</b></td>`}</tr></table>`;
      });
      if (test === 'content_uniformity') html += AV_LEGEND;
    } else if (test === 'microbiology'){
      html += `<table><tr>${sTh()}<th>Parameter</th><th>Result</th><th>Limit</th><th>Verdict</th></tr>
        ${samples.map((sm, si) => !show(sm) ? '' : ((r.samples || [])[si] || { rows: [] }).rows.map((row, ri) => `<tr>${ri === 0 ? sTd(sm, ` rowspan="${((r.samples || [])[si] || { rows: [] }).rows.length}"`) : ''}
          <td>${esc(row.label)}</td><td>${row.value === null ? 'awaiting' : esc(typeof row.value === 'number' ? row.value + ' ' + (r.unit || 'cfu/g') : row.value)}</td><td>${esc(row.limit_text)}</td><td><b>${verdictText(row.pass)}</b></td></tr>`).join('')).join('')}</table>`;
    } else if (test === 'weight_variation'){   // 058
      samples.forEach((sm, si) => {
        if (!show(sm)) return;
        const w = (((inp.values || {})[sm.key] || {}).weights || {})[t.id] || [], rs = (r.samples || [])[si] || {};
        html += `<table><tr><th>${S ? 'Sample ' + esc(sm.label) : 'Unit'}</th>${w.map((u, i) => `<th>${i + 1}</th>`).join('')}</tr>
          <tr><td>Weight (${esc(rs.unit || P.unit || 'g')})</td>${w.map(u => `<td class="mono">${esc(u)}</td>`).join('')}</tr>
          <tr><td>Difference from the average</td>${w.map((u, i) => `<td>${rs.deviations_reported ? nfix(rs.deviations_reported[i], 2) + '%' : '--'}</td>`).join('')}</tr></table>
          <table><tr><th>Average</th><th>Largest difference</th><th>Limit</th><th>Verdict</th></tr>
          <tr><td><b>${esc(rs.mean_reported != null ? rs.mean_reported + ' ' + (rs.unit || '') : '--')}</b></td><td>${rs.max_dev != null ? nfix(rs.max_dev, 2) + '%' : '--'}</td><td>${esc(rs.limit_text || '')}</td><td><b>${verdictText(rs.pass)}</b></td></tr></table>`;
      });
    } else if (test === 'ph'){   // 058
      html += `<table><tr>${sTh()}<th>Reading(s)</th><th>pH</th><th>Limit</th><th>Verdict</th></tr>
        ${samples.map((sm, si) => { if (!show(sm)) return ''; const rs = (r.samples || [])[si] || {};
          return `<tr>${sTd(sm)}<td class="mono">${esc(((((inp.values || {})[sm.key] || {}).ph || {})[t.id] || []).join(', '))}</td><td><b>${rs.reported != null ? nfix(rs.reported, 2) : '--'}</b></td>
            <td>${esc(rs.limit_text || '')}</td><td><b>${verdictText(rs.pass)}</b></td></tr>`; }).join('')}</table>`;
    }
    return html;
  }).join('');
  const norun = ['microbiology', 'identification'].includes(test);
  const runRow = `<table class="kv">${norun && !eq && !reagentList(a.reagents).length ? '' : `<tr><th>Equipment used</th><td>${esc(eqTxt)}</td><th>Reagent / mobile phase lots</th><td>${reagentList(a.reagents).length ? reagentList(a.reagents).map(x => esc(x)).join('<br>') : '--'}</td></tr>`}
      <tr><th>Started</th><td>${startedText(a)}</td><th>Ended (submitted)</th><td>${a.performed_at ? fmtDateTime(a.performed_at) : '--'}</td></tr></table>`;
  if (emb) return `<div class="sheet-part"><h3 class="part-title">${esc(TEST_TYPES[test] || test)}</h3>${runRow}${printSharedPart(d, c, inp, samples, show, test, S, sTh, sTd)}${parts}</div>`;
  return `<div class="sheet">
    <div class="letterhead">Orange Kalbe Limited - Quality Control Department</div>
    <div class="sheet-head"><div><h2>${esc(f[0])}</h2><div class="small">${esc(TEST_TYPES[test] || test)}</div></div>
      <div class="doc">${esc(f[1])}<br>Worksheet #${a.id}<br>Engine ${esc(c.engine_version || a.engine_version || '--')}</div></div>
    ${a.status !== 'checked' ? `<p><b>Status: ${esc((WS_STATUS[a.status] || [a.status])[0])}</b>${a.status === 'in_progress' ? ' - draft, not submitted' : ''}</p>` : ''}
    <h4>Analysis details</h4>
    <table class="kv"><tr><th>Product</th><td>${esc(a.product_name)}</td><th>Stage</th><td>${esc(stageTitle)}</td></tr>
      <tr><th>Batch(es)</th><td>${esc(batchSamples.map(b => b.batch_no).join(', '))}</td><th>Requests</th><td>${esc(batchSamples.map(b => b.request_no).join(', '))}</td></tr>
      <tr><th>Method</th><td>${esc([...new Set(d.templates.map(t => t.method_ref).filter(Boolean))].join(', ') || '--')}</td><th>Specification</th><td>${esc([...new Set(d.templates.map(t => t.spec_ref).filter(Boolean))].join(', ') || '--')}</td></tr></table>
    ${runRow}
    <table><tr><th>Batch</th><th>Stage</th><th>QC number</th></tr>${batchSamples.map(b => `<tr><td>${esc(b.batch_no)}</td><td>${esc(b.stage || a.stage)}</td><td>${esc(b.qc_number || 'Not assigned')}</td></tr>`).join('')}</table>
    ${printSharedPart(d, c, inp, samples, show, test, S, sTh, sTd)}
    ${parts}
    <div class="sign-grid">${signBox('Performed by (analyst)', a.performed_by, a.performed_at)}${signBox('Checked by (QC Supervisor)', a.checked_by, a.checked_at)}</div>
  </div>`;
}
// the AV legend under content uniformity and weight variation by content (102: QC asked for the short forms)
const AV_LEGEND = `<p class="legend">X&#772; = mean of the units; SD = standard deviation; M = reference value; k = acceptability constant;
  AV = acceptance value = |M - X&#772;| + k x SD; L1 = the largest AV allowed (the limit).</p>`;
// "AV NMT 15.0%" (results stored before engine 1.9.0 read "AV NMT 15")
function avLimit(t){ const s = String(t || ''); return /^AV NMT [\d.]+$/.test(s) ? s + '%' : s; }
// the analyst's start: date and time from 27 Nov 2026 (102), the date only before
function startedText(a){
  const m = String(a.started_at || '').match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (m) return `${m[3]} ${MONTHS[Number(m[2]) - 1]} ${m[1]}, ${m[4]}:${m[5]}`;
  return a.started_on ? fmtDate(a.started_on) : '--';
}
// identification: the analyst's conclusion per sample (and the reason when it does not comply); retention times / observations
// recorded before 27 Nov 2026 are shown where they exist
function printIdentPart(t, P, r, x, samples, show, inp, S, sTh, sTd){
  const val = (sm, k) => ((((inp.values || {})[sm.key] || {})[k]) || {})[t.id];
  const shown = samples.filter(show), rt = x.std_rt != null && x.std_rt !== '' || shown.some(sm => val(sm, 'rt') != null && val(sm, 'rt') !== '');
  const obs = shown.some(sm => String(val(sm, 'obs') || '').trim());
  const crit = isObservation(P) ? (P.criteria || 'As described in the method') : RT_ID_SPEC;
  return `<table><tr>${sTh()}${rt ? '<th>Standard RT (min)</th><th>Sample RT (min)</th>' : ''}${obs ? '<th>Observation</th>' : ''}<th>Acceptance criteria</th><th>Conclusion</th></tr>
    ${samples.map((sm, si) => { if (!show(sm)) return ''; const rs = (r.samples || [])[si] || {}, why = val(sm, 'reason');
      return `<tr>${sTd(sm)}${rt ? `<td>${esc(x.std_rt || '--')}</td><td>${esc(val(sm, 'rt') || '--')}</td>` : ''}${obs ? `<td>${esc(val(sm, 'obs') || '--')}</td>` : ''}
        <td>${esc(crit)}</td><td><b>${rs.pass === true ? 'Complies' : rs.pass === false ? 'Does not comply' : '--'}</b>${why ? `<div class="tiny">${esc(why)}</div>` : ''}</td></tr>`; }).join('')}</table>`;
}
// 071: the density (assay) and the weighing (weight variation by content), once per sample, before the APIs
function printSharedPart(d, c, inp, samples, show, test, S, sTh, sTd){
  S = S !== false; sTh = sTh || (() => '<th>Sample</th>'); sTd = sTd || (sm => `<td>${esc(sm.label)}</td>`);
  if (test === 'assay' && d.templates.some(t => usesDensity(t.parameters))){
    return `<h4>Density (weight per mL)</h4><table><tr>${sTh()}<th>Empty flask (A)</th><th>Flask + sample (B)</th><th>B - A</th><th>Flask volume</th><th>Weight per mL</th><th>Limit</th><th>Verdict</th></tr>
      ${samples.map((sm, si) => { if (!show(sm)) return ''; const v = ((inp.values || {})[sm.key] || {}).density || {}, r = (c.density || {})[si] || {};
        return `<tr>${sTd(sm)}<td>${esc(v.empty || '--')} g</td><td>${esc(v.full || '--')} g</td><td>${fmtN(r.sample_g, 4)} g</td><td>${esc(v.volume || '--')} mL</td>
          <td><b>${fmtN(r.reported, 4)} g/mL</b></td><td>${esc(r.limit_text || '')}</td><td><b>${verdictText(r.pass)}</b></td></tr>`; }).join('')}</table>`;
  }
  if (test === 'weight_variation' && d.templates.some(t => isWvContent(t.parameters))){
    return samples.map((sm, si) => { if (!show(sm)) return ''; const w = ((inp.values || {})[sm.key] || {}).sachets || {}, s = (c.sachets || {})[si] || {};
      const g = w.gross || [];
      return `<h4>Weighing${S ? ' - sample ' + esc(sm.label) : ''}</h4><table><tr><th>Unit</th>${g.map((x, i) => `<th>${i + 1}</th>`).join('')}<th>Mean</th></tr>
        <tr><td>Gross (g)</td>${g.map(x => `<td class="mono">${esc(x)}</td>`).join('')}<td>NA</td></tr>
        <tr><td>Empty (g)</td>${(w.empty || []).map(x => `<td class="mono">${esc(x)}</td>`).join('')}<td>NA</td></tr>
        <tr><td>Net (g)</td>${g.map((x, i) => `<td>${fmtN((s.nets || [])[i], 4)}</td>`).join('')}<td><b>${fmtN(s.mean_net_reported, 4)}</b></td></tr>
        ${s.net_min != null ? `<tr><td>IPQA net weight limit</td><td colspan="${g.length + 1}">${esc(s.net_min)} to ${esc(s.net_max)} g: mean ${s.net_in_limits ? 'within' : 'OUTSIDE'}</td></tr>` : ''}</table>`; }).join('');
  }
  return '';
}
// one API of a 071 method, or null for the others
function printSuspPart(t, P, r, x, wsd, samples, show, inp, test, S, sTh, sTd){
  S = S !== false; sTh = sTh || (() => '<th>Sample</th>'); sTd = sTd || ((sm, extra) => `<td${extra || ''}>${esc(sm.label)}</td>`);
  if (test === 'assay' && isTitration(P)){
    const back = techOf(P) === 'titration_back';
    let h = `<table class="kv"><tr><th>Technique</th><td>${back ? 'Titration with a blank' : 'Direct titration'}${P.titrant ? ' (' + esc(P.titrant) + ')' : ''}</td><th>Claim</th><td>${esc(claimText(P))}</td></tr>
      <tr><th>Sample solution</th><td>${esc(P.make_up_ml)} mL, ${esc(P.aliquot_ml)} mL per titration</td><th>Titrant</th><td>${esc(P.eq_mg)} mg per mL; factor <b>${esc(x.factor || '--')}</b>${back ? `; blank ${esc((x.blank || [])[0] ?? '--')} to ${esc((x.blank || [])[1] ?? '--')} mL` : ''}</td></tr></table>`;
    h += `<table><tr>${sTh()}<th>Sample weight</th><th>mg in aliquot</th><th>Titration</th><th>Initial</th><th>Final</th><th>Titre</th><th>%</th><th>Result (mean)</th><th>Limit</th><th>Verdict</th></tr>
      ${samples.map((sm, si) => { if (!show(sm)) return ''; const v = (inp.values || {})[sm.key] || {}, runs = (v.titr || {})[t.id] || [], rs = (r.samples || [])[si] || {};
        return runs.map((q, i) => { const z = (rs.titrations || [])[i] || {};
          return `<tr>${i === 0 ? `${sTd(sm, ` rowspan="${runs.length}"`)}<td rowspan="${runs.length}">${esc(v.sol_weight || '--')} g</td><td rowspan="${runs.length}">${fmtN(rs.mg_aliquot, 2)} mg</td>` : ''}
            <td>${i + 1}</td><td>${esc(q[0])}</td><td>${esc(q[1])}</td><td>${fmtN(z.titre, 2)}</td><td>${fmtN(z.pct_reported, pdp(P))}%</td>
            ${i === 0 ? `<td rowspan="${runs.length}"><b>${fmtN(rs.reported, pdp(P))}%</b></td><td rowspan="${runs.length}">${esc(rs.limit_text || '')}</td><td rowspan="${runs.length}"><b>${verdictText(rs.pass)}</b></td>` : ''}</tr>`; }).join(''); }).join('')}</table>`;
    return h;
  }
  if (test === 'assay' && techOf(P) === 'ir_std'){
    const w = wsd || {}, first = (r.samples || []).find(Boolean) || {};
    return `<table><tr><th>Working standard</th><th>Purity</th><th>Weight</th><th>Dilution</th><th>Standard peak height</th><th>Standard conc.</th></tr>
        <tr><td>${esc(w.ws_no || r.ws_no || '--')}</td><td>${esc(w.potency_pct != null ? w.potency_pct + '%' : '--')}</td><td>${esc(x.std_weight || '--')} mg</td><td>${esc(stepsText((P.std || {}).steps, 'mg'))}</td>
          <td class="mono">${esc((x.std_heights || []).join(', '))}</td><td>${fmtN(first.c_std, 4)} mg/mL</td></tr>
        ${(x.ws_changes || []).map(ch => `<tr><td colspan="6">Working standard changed from ${esc(ch.from_no || '?')} to ${esc(ch.to_no || 'none')}${ch.at ? ' (' + fmtDateTime(ch.at) + ')' : ''}: ${esc(ch.reason)}</td></tr>`).join('')}</table>
      <table><tr>${sTh()}<th>Sample weight</th><th>Sample peak height</th><th>Sample conc.</th><th>Result</th><th>Limit</th><th>Verdict</th></tr>
        ${samples.map((sm, si) => { if (!show(sm)) return ''; const s = (((inp.values || {})[sm.key] || {}).ir || {})[t.id] || {}, rs = (r.samples || [])[si] || {};
          return `<tr>${sTd(sm)}<td>${esc(s.weight || '--')} g</td><td class="mono">${esc((s.heights || []).join(', '))}</td><td>${fmtN(rs.c_spl, 4)} mg/mL</td>
            <td><b>${fmtN(rs.reported, pdp(P))}%</b></td><td>${esc(rs.limit_text || '')}</td><td><b>${verdictText(rs.pass)}</b></td></tr>`; }).join('')}</table>`;
  }
  if (test === 'weight_variation' && isWvContent(P)){
    return samples.map((sm, si) => { if (!show(sm)) return ''; const rs = (r.samples || [])[si] || {}, af = rs.assay_from || {};
      return `<table><tr><th>${S ? 'Sample ' + esc(sm.label) : 'Unit'}</th>${(rs.units_reported || []).map((u, i) => `<th>${i + 1}</th>`).join('')}</tr>
        <tr><td>% estimated content</td>${(rs.units_reported || []).map(u => `<td>${fmtN(u, 2)}</td>`).join('')}</tr></table>
        <table><tr><th>Assay used</th><th>Mean (X&#772;)</th><th>SD</th><th>M</th><th>k</th><th>AV</th><th>Limit</th><th>Verdict</th></tr>
        <tr><td>${esc(af.value ?? '--')}%${af.value != null && af.analysis_id ? ` <span class="tiny">(assay worksheet #${esc(af.analysis_id)})</span>` : ''}</td><td>${fmtN(rs.mean_reported, 2)}%</td><td>${fmtN(rs.sd, 3)}</td><td>${fmtN(rs.m, 2)}</td><td>${esc(rs.k ?? '--')}</td>
          <td><b>${fmtN(rs.av_reported, pdp(P))}%</b></td><td>${esc(avLimit(rs.limit_text))}</td><td><b>${verdictText(rs.pass)}</b></td></tr></table>`; }).join('') + AV_LEGEND;
  }
  return null;
}
function viewLabPrint(id){
  const d = labGet('/worksheet?id=' + id);
  if (!d) return labWait('Worksheet', 'QC Laboratory');
  if (d.error) return labFail('Worksheet', 'QC Laboratory', d.error);
  return { title: `Worksheet #${id} - print`, crumb: 'QC Laboratory',
    html: `${pageHead(`Worksheet #${esc(id)} - printable copy`, '', `<button class="btn btn-primary" onclick="window.print()">${I.print} Print / save as PDF</button>
      <a class="btn btn-ghost" href="#/lab/worksheet/${esc(id)}">${I.chevL} Back to the worksheet</a>`)}${printWorksheetHtml(d)}` };
}

// IPQA specification as Phase 1 stores it: a text, or a numeric range (spec_min / spec_max) in the parameter's unit
function ipqaSpec(p){
  const text = htmlDecode(p.spec || '').trim();
  if (text) return text;
  const u = p.unit ? ' ' + p.unit : '', has = v => v !== null && v !== undefined && v !== '';
  if (has(p.spec_min) && has(p.spec_max)) return Number(p.spec_min) === 0 ? `NMT ${p.spec_max}${u}` : `${p.spec_min} - ${p.spec_max}${u}`;
  if (has(p.spec_max)) return `NMT ${p.spec_max}${u}`;
  if (has(p.spec_min)) return `NLT ${p.spec_min}${u}`;
  return '--';
}
// Phase 1 saves some texts HTML-escaped (&quot;): turn them back into characters before esc() shows them
function htmlDecode(t){
  return String(t == null ? '' : t).replace(/&(quot|#34|#39|apos|lt|gt|amp);/g, (m, k) => ({ quot: '"', '#34': '"', '#39': "'", apos: "'", lt: '<', gt: '>', amp: '&' })[k]);
}
// 102 (27 Nov 2026): the report's title follows the stage; the paper form numbers stay as they are until the SOP gives new ones
const REPORT_TITLES = { 'Finished Product': 'Finished Product Analysis Report', 'Granulation': 'Granules Analysis Report',
  'Mixing': 'Bulk Analysis Report', 'Compression': 'Core Tablet Analysis Report' };
const REPORT_FORMAT_NO = 'OKL/QCD/048/A1-00';
const REPORT_ANNEX = { title: 'Format for QSync Product Analytical Report', format: REPORT_FORMAT_NO };   // Annexure-01 heading (Phase F)
// (m) the letterhead, the title and the document number repeat at the top of every printed page (a table head repeats on each page)
function reportFrame(title, docNo, body, dept, annex){   // 130: dept, for QA's documents (system review, restore certificate)
  const top = `<div class="letterhead">Orange Kalbe Limited - ${esc(dept || 'Quality Control Department')}</div>
      <div class="sheet-head"><div><h2>${esc(title)}</h2></div><div class="doc">${esc(docNo || '')}</div></div>`;
  // Phase F (18 Dec 2026): the Analysis Report prints as Annexure-01 of SOP QCD 048 (QC's sample): the annexure heading repeats at the top
  // of every printed page (table head), the letterhead and the report title start the first page, "Page x of y" is at the foot
  if (annex) return `<div class="sheet sheet-annex"><table class="report-frame"><thead><tr><td>${annexHead(annex.title, annex.format, '')}</td></tr></thead>
    <tbody><tr><td>${top}${body}</td></tr></tbody></table></div>`;
  return `<div class="sheet"><table class="report-frame"><thead><tr><td>
      ${top}</td></tr></thead>
    <tbody><tr><td>${body}</td></tr></tbody></table></div>`;
}
// 145 (Phase E, 17 Dec 2026): the SOP annexure heading, as on QC's Annexure-01 sample (OKL/QCD/048): logo | ORANGE KALBE LIMITED. |
// Page No.: x of y, then Title | Format No. and Effective Date (left empty: it is filled by hand). annexDoc() lays a document out
// on A4 pages, each with this heading; annexPaginate() (the view's bind) moves the blocks onto the pages and numbers them.
const ANNEX_LOGO = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEA3ADcAAD/2wBDAAIBAQEBAQIBAQECAgICAgQDAgICAgUEBAMEBgUGBgYFBgYGBwkIBgcJBwYGCAsICQoKCgoKBggLDAsKDAkKCgr/2wBDAQICAgICAgUDAwUKBwYHCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgr/wAARCAB7ANMDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9/OfUflRz6j8qKKACiiigAooooARjgdK4bW/2jPg34a1mbQPEPj2ys7y3dkmgnJUqwx6j3613Ldenavgv/goT8LdT8HfFL/hYNkxkstciJ5TiKZRhlPPOQM15uaYyvgcN7WnHm7nj51jsTl2GValFPWzufcug+KfD/iewTU/D+sW95BIoKS28oYEfhV8Nk4xX5Y/Br44ePvgz4qt9b8LauwAkBuLR3Pkzg9Qwzz069a/Sj4R/EGy+J3w+0vxzaRCMahaLK0QOdjEcrn2INc+U5xTzOLVrSXQyybPKOapxtyzW6OnJwM03zB2Fcx8Rvi78P/hbpx1Hxt4lt7JSD5cTuN8nsq9TXzz8QP8AgpRpdheS23w78IpdxRygC71CcoHGOSEHI59+1dmKzLBYL+LNJ9uv3HXjM3y/AO1WevZas+rd/GQpxSq27nFfHOi/8FNtaWcjX/hzbMgbDC0u2Vsjr94EV6H4S/4KHfB7WkgXWdN1LTXlP7xpEEiR+hJXkj8K56Wd5ZW+Gpb10OajxDlNZ6VLeqaPoSisjwl418NeONMXWfCmtW1/bNgia2lDAex9DWuDntXqxlGUbp3R7MJwqRUou6YUjEjoKWmyZ2UyjznxP+1L8GvBniq68H+KPFa2N7aA+as8TbeF3cEDk4rovBfxX+H3xCUHwf4ss78r95IJxuH/AAHrXyv/AMFKPhxLZ65pHxF0y0VYbmI2960ceMyLkqzEdcgkc/3RXzJ4X8Wa94Y1KLXfDusXFpc2zloZoJSrKeOMj154718li+IcRgMfKjUguVdfI+LxfEeKy/Hyo1oJxT9HY/WhDlaWvNv2XvjDJ8afhHY+Kr1h9ujJg1HaMAzLjcw9jkH8a1/il8cvhv8AB3TjfeOvEKWrMpMNuvzSy4/uqOT9a+ljiqMqCrN2i+59VDGUJYdVm7RavdnZc+lJur5J8c/8FMrKCFrfwF4HEsnmAJLqVwQCOedq8jt3ritO/wCCknxfspi2oaBpFyigbl8hkJOecENXl1eIsqpz5ee/ojyKnE+U06nJzN+i0PuvJ9B+dAIPcfnXy54K/wCClPhO+LR+N/B1xZkLkS2UnmqeOmCAa9s+FXx4+HPxhtTceC9ZMsigmS2lQpLHj1U124bM8FjP4U0326noYXNsBi2lTmm306ncc9gPzopEO5Afaiu1STR6ItFFFUAUUVXubmO1haaeUIijLO5wAPWk2krsNSfd7UbhXj3xH/bH+FvgS9m0mwkm1a8gJWRLPHlq3oXPB/DNeR+KP2+PHeoTlPDXh6xsYgDgzZlb+g/Svm8dxbkeXzcKlW7XRa/8A+ny/g7iLMoKdKi1F9ZaL/P8D68LAnjB/GuU+K/ws8K/F3wndeEvFliksM4/dybRvhfsynsRXxpL+1b8dnkdl8d3AVs4VUQAc9uOKnf9rP426PHHd6r49uAr5EKi3VvMPGB93GfrXhS8QclrL2bpyaemy/zOrN+AsXluAlXx9anGnbW7l9yXK7s8/wDjj+y18R/gvqkiXuky3Ok+cRb6pAhaPbk4DH+E4HOe9fQP7F/xf8PfDT9m/U9X8a+IEiSyvpWtLWS4y7DauEjUnPLZ4HrmvMvEH7TPx88caFLoXiDxBFaWEse2US2ymaRTwR8q9MH/AD1rS+Anhf8AZXQxP8S9b1I3w+9Hdrttdx4J+XJ98k9zXm5dnGW081X1SfLzJ6TdkvmfleC4L4ip4iWMy3CzdHVc0otJ+aT1a87HkXxm+K3iT4yeM7rxV4juQheRhbRJ92GMfd/p9TXIuJiqgE7evXJz9f519saz/wAE8vg/4rjTWfAfja7tYJ1DRFClxGV7YJ59e9L4a/4JreAbJo28S+Mb+9AZjLHBEsQfOcc4JHau6tkOb4rEc8rO/W+nyPlq/DmdTxDU43fVtnxTbus8slvHGzPn5Q4PPoR/9evXPgN+yR8SfjBfLcTx/wBmaVGdzahdRnDc9IxwWP6D1r7H8AfsmfA34dzfadF8FxTXAOftN63nPn/gXAr0eK0gtI1igtkRVGFVBgAV6eD4V5Z82IlddkepgeEnGSlipJrsv8zkPgr8EfCPwQ8OjRfDMLvJIAbu6lOWmb+g9BXa+Yx/hx+NMnuLeCBp5pAiKMs7EAKPU+leMfFr9tH4f+BXbS/DEP8Abd6jskohfbDCy8cvj5u/3c9K+ixWNy/KMMpVpqEVt/kl1P0HKcmxeNaw2ApOVuiWi9X0PavNUUjPlfvAV8WeIf24/jBrYY6dJZafFzhLe3yRzxyxNcN4g+PXxZ8STpcar481I4U4EV00Y/JcV8jifEPJqV1SjKfyS/M+9wvhjn1azrTjD5tv8D728Z+DPD/jvw5c+GfE9ktxZ3UWyWJwOnr7Gvhz9o39h7xl8Nrl9c8A6ZNq2ju7FTAC01vnJAdVySo45Htms60+M/xO8Oab9pj+ImqxxSAqsYuGcyHptGScH/GpdX+O3x115Psup/EXUdMs/lX7OtxulYDJOeM+3NeRjOMclzSlerSlFrrdX9NNWfn3FXBVKpjvqFCXt8V2pp3X+Jv3bfM7f9hH4t+CPhH4G8Sv461tLBo7hDHZSMfMkITB2oeck4FeGfHb4v8AiL4yePrzxXq05ELzEWlsWO2KIYAAHbOMk969P+BWpfs3WWrSD4ueE7u7uLqTLandTGRMn+9GuD1zzzwa9vT9jn9mD4o6aup+DJ3jQsS8ul3wbBOThgc4xnpxXXl9SrnmVwo4epH3d43s/mfKZzwTxdlmBp4XF0+WMfufa71R8IlWJjUAcDOCuRj/AD71as9Jknk8vyHc4IKrySegr7a0f/gm18IbPUFutS8R6xeQKPlti8aDP1AzXqXgn9m/4M+A44P7C8B2XnQKoW5uIvMkyO+5s89+K66HCuLlO1RqK9bs+do8KZhN/vHGK9b/AJHxX8HP2O/ij8VbyO4bSW0zTCQWvr+MqrLn+FepOOnavtz4R/BHwL8GdHGl+EdMVZHH+k3kuDJMfUn09q7SCGKKMJHEFA6DbjFPr6rLsnwmXaxV5d2fXZXkeEy1c0VzS7vcagG3kfpRTqK9WyPaCkY4GaHJA4OOPSsbxl4y0jwR4bvPE+vXTRWtnEZJXCZOPb1NTUqQpQc5OyRUISqTUIq7eiXdlH4j/FPwn8LtDk17xVqQhQZ8mIcvK3oq18hfG/8Aaz8afFIzaLp0zadpBb5bSI/PKB/fbqfoOK474zfFbW/i145uvEt/K/kmQrZW7P8ALDEMgKB05HJ9z3rkmfccspBPU9q/D+JuMsXmFWWHwr5aS0ut5f8AAP3rhTgXB5bRhicZHnrPWzWkfl38yQTFyc96TzOxXJA7U2ME8IfrTWIVipr4Vu5+i3FOxm+9juRVyDVry1tvJjdSN2VJQEqfUenSqUigZ559qYGAXaF+nNZORjXw2HxUOStFSXZq6J3nlkbe7kknkk8kVJG7RupHcd6iRUxujPUfMDTwyZQMetXHctU6cI2ij0b4J/tF+NvhHqsVvbXz3ektKDcafO25cE8lSfun6cV9g+E/jP4L8eeEh4r0DVh9mRAbw4+a3Y9IyP75OAB15HqK+GfhZ8MfE3xi8YweD/CWyN/KM19fzgmKzhB2mRgPvHPCrnk89Aa9y+JPhX4z/CP4d+GrL9lvRF1TQtIvPtN+WUS3OpzK2WlcDAMbH+7gjAxgAV+v8FYrOKeEnKvd0V8PV38utkfg3ijVyLA1FKjH/aN5KK6d2u/oezaT8ZdD0vVNM07xO0elQa7IYtKgvMpOkwXJimBPDN8xB6dB1xna+KnxY8J/CjwvJ4n8T3hSMELDEq5eVyMhVHevI2+J3w0+MPwP0vxT+0d4BtLWx1GUWt3c7SVsbsM0bByAHgwykbs8Z6isv4o6N4LtPC+k/DX4l+Lbi80HUiV8GeNjL5i2zlSUguGBw4wPlkb7wPOCCa+1xGNxCwspUXFu14t6ava68z8wynHYKeMh9cn+5bTbW6T7p7ep5R8aP2q/iH8VpJdNgun0/SHJ22Vu2N6juzdWPt0rzA3wZmdm5zzxWv8AEr4aeI/hlr7+H9b08qykta3AG6K5i7SRt0YEEeuOh5rAhhRYxIB7cV/P2b4rMcTi5/XG+dPVO+noj+tsmweUUMFD+z4x9m7NNdfNvuSC8jT903VjwR0p0cu4HHO39aYSoGzpnkcUINsZAfOfTivLep7dle5ah1K4t0MURO0kEjqM9j7VE0zSuzvIWZzlizZJqJpnCr5anO3rSpKpfO3a3Rj61Lcrps5Xh6cJucYpN7uy1FhZ0znIB6A103w2+Kni/wCGmtprfhbV2t5AwM0QGUlHoy9CK5fedpOOQ3UU9FKEso610YfEV8LVjUovlkne6JxGFw2KoSo14qUXpY++/gZ+0L4S+M2kL9knFvqsMY+2WEnBBxyV/vD6dK9FUqTz6V+anhHxhrHg3WrfxBoF5JDdW0waN0bkHpj6YP5Zr7t+Anxo0n4xeEY9St7lU1CBQuo2q/8ALJ8dRnsa/cOEeK45zD2Fd2qr8fM/AOMuD6mQVfrGHu6En/4Dfo/I9AXGPlFLTY2LLknvTq+6PgwooooARjjnOK+S/wBub4vy6nrcfwv0e+ItbMCTUNjcvKeQp/3Rg/WvqHxVr9r4a8P3mvX0gSGztnlkY+irmvzj8Za1d+JfEl7rs7sWu7p5XYsSck56mvz3xAzeeDy5Yem9am/ofovhxlFPG5pLFVFdUtl0cn/ktTLDEtndk56U92ZztBxluaijiK7TJ1zzTthk+ZiK/ET+gZRbFA2FlR+nf+lKrscb2zzzTVVsZaX5s8kd6XHGS2aCJWsK7xthVXHHTFNYKAR0wvpTgAFOV/HPtTBMjMd+RtA4XpQTZjotsDEF+pwafut3urK2kuNn2zUbazWR1yEeaZIUJHGRukGR1xUYwZG2gnjHSsn4hmM/D3XkRtrDQ7za5P3GEDkNxzwcHiu3LoQqY+lGaunJJ+aucuPlUp4GrODs1FtPzSPZv2pPi7afsr6L/wAM1/CS3uYLqe1WXxH4kmKi4uy6/cUjG3gnpgKPlXHWuQ/ZH/bm8bfCe4/4QK80m98T2N6wXS9PFwA8UhY8R8E8kjK9B2rR/wCCkbwSftCRxyQq6/2Hahwyg9d5J+mMZruPgNq3wO/ZM+Adj8WfFmg2t94r18zT6fCIB5pUZ2IGIzGmMEtj+LvX6+p4lZvKFOoqcKei00SXkfwZjMZmeN4hrVqle3K3dvXT06nt3jHwt8Nf2nvhrNoviPT9V8MPdzASR3Ki3kW4RiAGGSrncT7kYIr5z/at8C6n+z78H9K+CkB1PVdOurgXk+r3QJgWdGwEj6iPIOSn0I716NrPxC+IPx0/Ys1bx94c0KS31rV/EYFpZ6ahZ023SRhVPUnavJ46npXMfFSf4neBf2QbnwH+0dqNtcatqMQfw7C0hkubfy5IwVlf+Jtr5z25HNenmc6VahKST1jfn2Xo159DrzB0qtJy5Xdwvz2smuzXn0Of/ZX8dRfHL4e618CfiLbfbzoejTah4Zv3k/0u3KdYRxllGRgc4Bx6Y82YMWCsm04G5R2NdH/wT4zD8bb++uk4j8J6i0chB+6BHnPp2rm5J985lkYZIy49Ca/M+Jv3mCw9SXxe8r90u5++eBOLxeJyitCpJtRatfpv/kRO4dg4OcDuKYyMRvUHIHzClDEgkx7ewy2QacsmFEZzgjg18W7n74hzFdqv+AOKRFL4LYHHBp0iBgAsgGDmogJSTyWGQAM07XBq46OUklHUAhuOO1SK77ypK7R+dQq7HLFcDOME+lOjVlJbZwV9KA5USjYqEq4yTnnmvS/2X/ixN8Kfida3V5OTp9/i2vkDYADEYfp/CefxrzESMQAYcc4JxU8Eksd0rp/D0Jruy3GVcBjadem7OL/4c83NcBTzPAVMNV+GSf8AwPxP05tpRJGro3ytgj3BqauV+DWvnxR8LdB11pS7T6bCXYjksAAf1FdVX9O0Kqr0I1F1Sf3n8n16ToVpU3vFtfcFFFFamR5T+2Jr8+g/AzU2t2Ia5kjgyPRmwf0r4TuJMOf3Zx6ivuz9sPQZNc+BeptDEjPZvHcfOTwFbkj3xXwjNGAMhs44Ir8T8R3UWbU09uXT79T918LlSeT1bfEp6/doCfOOMccCnvA0RbHPNQkkRKenPX1FSbwVwQOTnJ61+dn6feTBUY7t20AY4zSMckgSgHsMc0LjJIPPoKT92JATtyO5oG0uXUbzs5OTmk8lpBu3bQO3Sph0yPwx71GPl4kUnIwKHoQgjCNISwY8DnOah1W1a90yfTkmMQu4jAZQudokIjJI9t2fwqaISIeAOSKreIY/tXhy/gE4QvZTKrYyFyjD8v8ACunA1FTxlOb6SX5o5sbDnwlSPeL/ACO5/wCCjq3H/DQxeWFlifR7URyHIEg7gHv0I9OvpXuXwl8JfBX9qr9nPw9F4w0aezm0C2jsBfsBGQ8KqHCSdCpx0NeMf8FHIpNU+IfhjxbE+221LwlBLBFj5kXLkq3bncB3716N4M+EHxG+Jv7F+h+Hfgt4vtrBJ45JNZsZF2vdzhyJE8wE7VZhnBHcdK/aqN1nOJhyc6cb26va1j+DowlDOcVBw51rp1evQ9O1Xwl4p/Zz+Bz6F8K/BbeJU0y9F1p9pbSHcy7wfmHJYjJJ25z6V8MfHT4zfEn4t+ObjW/iZ5sN5bExR6c8bRx2qjI2KjHIJwCc8k89q+uvg9qfxT/Zp/Z51p/HFu41Xw9eSSx2epXe6C9tgFP7l+SOCQPcdK5X4t6P8If26vhdefET4fRwaP4t8PLJPqNpcKPMljVDlXK/fU4+Vu3Q45rbNKMsXhIwpS5ZcqfI/Lt6DzKnLFYeMaU3B8t/Zvrbt6Hk/wDwT/1L7T8XNY0VwEuJ/B2oJZDbje/yNtJ6AABjk46da52VZIZTmMDavI465xWp+wfdQp+0Hb2KzOZL/R9QtIGGCoZoGIcn04P6VmysWuCueD3wa/OuIklllCT6SkvyP3fwCrXy7Ew7Nfr/AJjHciNiVB4zjGKAGKclTxgYoKqcgtn2wRTY3Ado9rfL/er4p3R/RA8GTAAkUEjngU2EkhiZSAentQ2YgXCgEg4P9ajExRTIyjbgcgd6Gx2Y8Bgc7lYEcAjvTmTzSFIPTkA4/CooJTIzFEYjg8/WrEbkAKvXHWmtiZX6BFG6RFHOSCefWnwyOXAOPlHehndFyeT70R5uMYGM/nRrfQhuSWp92/sb6vdat8BNJ+1ooNtJLApGeVVzjPvXq1eW/sf2T2XwF0dHtvK8wyyD5slgZGwx+vWvUq/pzJeb+yaHNvyr8j+UM85P7ZxHLtzy/NhRRRXqHlHK/GXQ7nxH8Lte0S0QtJc6ZMkar1LbTjFfnVfo8E5DRnIOGHfNfp1LF5qGNkXB6gjNfCP7Wnwvf4dfFa+Wyt1jsNQf7XaBRhVDfeUewbP6V+YeI2WzrUKWLj9n3X89j9W8Lc0p0MVVwM18fvL1W55cgVl3bec9CaSfAjzjvQ7MDuUrtB54pVYyOQ4U49ulfjx+3Ri0yILub5WGMcintEMZTAx2zQhVJDGBw3XinbY4kLk9umaCmm0NSVd24kDpwD1qMvI0uW4Cn161KiIwVto4JqPGSDxjJ6jrTbuU1HsS53kKrEdyc029tPtFlNAmG3xOFHqcGkt3By2M5HSpY2C7VAAXPT0ojJwkpJbGFaKlHlR037bGoJ4g0n4X+I9JdpbO48E2whn2fLMwwCvOCCCQDkDrXAfCP9oL4ufAq6WXwF4rkjgkbdc2M/72CX1bYRwfcYPvXr/w48R+EPHvhY/Aj4xSKuh3bf8AEk1bA36LcEnByf8AlkSTkHhT7HK6/wCzr+xhZ+DfiBr+t/tC20X9keEY1ltZpmxaXwbe5mySMoqgZX1Yg9Of13DKrm+IhjsFOylu76xaSvfyP4i414PzrJeKJq7ipttTW1j2r4CfGjxJ8bvhXe3Pxr+HUX2dNsdzELRts8LqCJDG/wB4Hn7vTHSuM/aT+H/h/wCAf7PmueJv2f8AwzaR2mqXmNTvLSUtLBFKDG4BOdyZONuRt444ra8OfGuT49/B74peJPAOh3VotrG2n6MLd/30u23yrgL91tz8AdABXm+ifDH40fDX4LX3wp8VasdR1z4g/ubHwz5qyG0JIL3LtyRwCWIO0EDqeK+qxMnPDqLTm3F+/wBU9l955+InKphowtz3i7VFvfZfeeL/ALCNvdQ/tK6DPaWl3NiO7R1igLrGGgkUO5H3UywyT6D1wX30L2d/PYqgLQyFD6DBxx7V7Zfah4M/Y98HTfDL4XXsWoeMb2IDxJ4iwD5LYz5SemOgXsME5NeGyTTSTm5kl8wuPmZupOeSfzr8s4lqUadGlg1LmnBycrbK9tPVH9C+C/DeZZHlFSvi1b2tmu+nX0ATFXG6LLHOR6Uz7023bjjvROgdxkHn9e1IiFpNznAU4/Cvi2fuEVcbNBI6glwcN2PFRyRSuuAUJ3dC2M1MjLLI2XIAzlAMflUW+OFv3aZPUELzUNDT1HwsdpEO0bR8y+mKdEX+YbR97gDjNMLmXbEEY7x94jFPACYUISc/eB6VXQGla4+UmVPLG4YPJzVzQ9MutT1CDToI2lnuJBGigHkk4AAHU5qmis8gCqcY5zX0H+xB8GH8VeKj8Rdatj9i0d/9E3LlZbgjHfqFHP1x6V62S5XVzfMYYeHV6vsurPB4gzejk2WTxU+i0Xd9EfUnwz8OyeEfAWk+GZVUPZWEcUmxcDcFGePrmuhByM1HDGy/MzdumKkr+lqUFTpqK2SsfytUqSq1JTlu2394UUUVoQFeU/tWfBhviz4Blk0q1Datp2ZrEgcyDHzJ+OOPcV6tUbpvJ+XqOxrkxuDo4/Czw9VXjJWZ14HG4jLsZDE0HaUGmj8x9S066srl7K9tXikhYrLFKhVlIPQg9DUMcI52A4zya+2P2hv2T9B+J4n8T+GwllrXlHgDEVww/vgd+gz7V8e+KPBuu+ENZl0LxDpU1rcQtho3QjPuPUe9fz/xDw1jchre/rTe0v8APsf0fw3xZguIKHuPlqLePX5d0YrgmX5UxkdSOnanXCMq4QA5PUrThEBlBn5j1puCg8s5ODXzaTZ9VzMVS2zcoHXBzxUTufMCjaAG5weKmaRmUhV7c800RxhADH370Wd7DUlYjUMjfKCQfTjmnzyKuGLDgc04I+CoX/gR9aQwPv8Au55wef8AOaJRdgbi0LDNuQxbgVZSrBlyMd+O/X8a97+CPifUfjv4Bvf2e/iIl/dWTWjR6fr9sxEmnIBlUmbOXXIwCe2A396vOfhV8EPGvxX1OO00DSJBbhwJ72ZSIox6lu/0HNfanwY+DPh34R+Dh4b06KOeeXLX12YwDOxGPyHQD0r9I4FyrM54l1k2qLVpX+16f5n5L4lZlkVbAPBVoqpWe2usfN2/I83+Gvwon/Z++GniT4Z+FNPL3zWi3Gn3Fw25dRuBHt4xjBJVQV/hz6c1zXxU8bah8EdAk17XryG8+JfiWyH2u4VNyaVanjyocfcVecd2bLHIr6VsNKa1l8uSNJIlyYWc5ePJ6DPbnj2GK4D9oT9nHw58bNMFwv8AousW8ZW0vR0Yddr46r+or9HzXBYuGWThgH76Vor+uttj8d4bwmUYPNqDxyboxe3Tyv6HwffzS3DvczzNI0hLOzsSWYnJJzyTk1FGVRFVXJz2xXV/Ev4VeMfhbr8mh+KtLeMBmENzsPlzqP4kPcfrXLywLxsOM88Div57xeHxFCu4V01Nbpo/rHCYjDYrDRqYdpwe1n0IpFPmEq+M8HPeovlaTy0PGeo71YeIh/3b4wOuM00W0ZcMRlvVRiuSx3RdhqxAsMEspJDf7NOjT52CKFAX72MinCN2G1iMZ6ZprxBSUIYBlOQO5pE8zbI0mlVQ6RZ3deeMdMgU9Ym83zCpzj1pYIt22EcFRj6/jXffBv4CeNfjDrRstDtNlrF/x9X06YjiHpnu3PSuzB4HE4+sqVCDlJ7JHNjcxwmX4Z1sRNRit2/61fkZvwq+GOv/ABX8X2/hbw/Af3hzPcnhYUxyzfgDj1Nfevwu+H2l/C/wZZeDdJdmitY8NI3WRycs34kms/4NfBTwv8G/D66NoVuslw8a/bL5lAeZh39h6Cu0RCD8w/Wv3ThThmGRUHOprVlv5Lsj+deMOKqnEOJ9nSuqMHou77v9BVHH4UtFFfXpWPjAooopgFFFFADHQtxiuX+Inwd8BfE63EPi3QI53QERXK/LImR2Yc/hXV0YGc1jWoUcRBwqxUk+jSZrRr1sNVVSlJxktmnZnyf47/YB160nnu/APiOG4iPMFteErJ34Ljjjj615P4v/AGe/i34MZjrHgq82L1mt4/MT65XNfoM6IV5WmvFGcqVBGOhr4vHcA5JipN0b035bfcz7nAeI+f4SyrctVLvo/vR+aX/CN6ypYLpFwWQ4YLC3B/KpbDwf4p1SUxaf4cvZ2X7witmbH5Cv0iGj6VvLf2dBl+XPljk+9Ph03T7Yk29lEhPUogFeQvDSjzLmxDt6f8E95+K2IcNMMr/4n/kfCXgz9k34z+NV8xPCrWUBODLfuIx+R57+lexfD79gbw1Ylbv4g63NeSDGbayyifQsRkj8q+kPKTGNvTpzS7E/u19DgOCMkwLUnFzfm/0Pmcy4/wCIcwThGapxfSK1+/czPDvhTQfCukw6B4e0yOztIF2xQwrgKK0ljVRgZp1FfXQhCEVGKskfFylKcnKTu31E2gf400oRxin0VRJg+M/A3hbx7o8mgeKtHiu7eTPyyR8qfVT2PuK8M8e/sC+H71Fn8AeJJrSRRhob7Miv7hhyK+kNif3aBGg5CD8q8rMckyvNF/tNNSffqetlmeZtk8r4Sq4+W6+5nwl4y/Y6+NHheZ3h8PtqECk7XsHD5H0+9XEXHw28dadcC1uvCOpRyE4CyWcgOfQcc1+km1fSmm3gLBzChI6HaMivkMR4c5ZOV6NSUV20f+R9vhfFDN6VPlrUoTffVH5xW/wu+IF5KsEPgnUi7MAv+huOfyrvfB/7Fnxl8TXkSanoy6ZbvnfcXUi/IMZ+6CSfyr7i2j0pcCnhfDnKqUr1akp+WwYrxRzqrDlo0oQ89/uueAfDv9g/wJ4fdLzxnq0+qzgg+VGDFEPrjk/jx7V7hoeh6V4fsotL0bTYrW3hTbHFBHtVR9BV7aMYxS4A6V9ngcqwGWw5cNTUfRHwuZZzmmb1OfGVXN+ey9FsIoA55/Gloor0DzAooooAKKKKAP/Z';
function annexHead(title, formatNo, page){
  return `<table class="annex-head"><colgroup><col style="width:15.3%"><col style="width:43.5%"><col style="width:17.6%"><col style="width:23.6%"></colgroup>
    <tr><td class="ah-logo"><img src="${ANNEX_LOGO}" alt="Orange Kalbe Limited"></td><td class="ah-co">ORANGE KALBE LIMITED.</td><td class="ah-k">Page No.:</td><td class="ah-v ah-page">${esc(page || '')}</td></tr>
    <tr><td class="ah-k ah-tk" rowspan="2">Title:</td><td class="ah-title" rowspan="2">${esc(title)}</td><td class="ah-k">Format No.:</td><td class="ah-v">${esc(formatNo)}</td></tr>
    <tr><td class="ah-k">Effective Date:</td><td class="ah-v"></td></tr></table>`;
}
function annexDoc(title, formatNo, body){
  return `<div class="annex-doc" data-title="${esc(title)}" data-format="${esc(formatNo)}"><div class="annex-src">${body}</div></div>`;
}
function annexPaginate(doc){
  doc = doc || document.querySelector('.annex-doc');
  const src = doc && doc.querySelector('.annex-src');
  if (!src) return 0;
  const queue = [...src.children], pages = [];
  let body = null;
  const page = () => {
    const p = document.createElement('div'); p.className = 'annex-page';
    p.innerHTML = annexHead(doc.dataset.title, doc.dataset.format, '') + '<div class="annex-body"></div>';
    doc.appendChild(p); pages.push(p); body = p.querySelector('.annex-body');
  };
  const fits = () => body.scrollHeight <= body.clientHeight + 1;
  const splittable = b => (b.tagName === 'TABLE' && b.rows.length > 1) || (/^(OL|UL)$/.test(b.tagName) && b.children.length > 1);
  // what does not fit of a table or a list goes into a copy (a table's heading row repeated) that starts the next page
  const split = b => {
    const isT = b.tagName === 'TABLE', hdr = isT && !b.rows[0].querySelector('td') ? b.rows[0] : null;
    const items = () => isT ? [...b.rows] : [...b.children], keep = hdr ? 2 : 1, rest = [];
    while (!fits() && items().length > keep) { const x = items().pop(); rest.unshift(x); x.remove(); }
    if (!fits() || !rest.length) { rest.forEach(x => (isT ? b.tBodies[b.tBodies.length - 1] : b).appendChild(x)); return null; }
    const c = b.cloneNode(false);
    if (isT) { const tb = document.createElement('tbody'); if (hdr) tb.appendChild(hdr.cloneNode(true)); rest.forEach(x => tb.appendChild(x)); c.appendChild(tb); }
    else { rest.forEach(x => c.appendChild(x)); if (b.tagName === 'OL') c.start = (b.start || 1) + b.children.length; }
    return c;
  };
  page();
  while (queue.length){
    const b = queue.shift();
    body.appendChild(b);
    if (fits()) continue;
    if (splittable(b)) { const c = split(b); if (c) { queue.unshift(c); page(); continue; } }
    if ([...body.children].slice(0, -1).every(x => /^H[1-6]$/.test(x.tagName))) continue;   // a fresh page and still too tall: it stays
    b.remove();
    const prev = body.lastElementChild, carry = prev && /^H[1-6]$/.test(prev.tagName) ? prev : null;   // a heading goes with what follows it
    if (carry) carry.remove();
    page();
    if (carry) body.appendChild(carry);
    queue.unshift(b);
  }
  src.remove();
  pages.forEach((p, i) => { p.querySelector('.ah-page').textContent = `${i + 1} of ${pages.length}`; });
  return pages.length;
}
// Batch details and the IPQA physical checks with their two sign-offs (checks done by IPQA, reviewed by the QA Supervisor)
function labBatchHead(d){
  const r = d.request, T = r.titles || {};
  const rank = { identification: 0, assay: 1, dissolution: 2, content_uniformity: 3, weight_variation: 3, ph: 4, microbiology: 5 };
  const done = [...new Set(r.assignments.filter(a => !a.cancelled).map(a => a.test_type))].sort((a, b) => (rank[a] ?? 4) - (rank[b] ?? 4)).map(x => TEST_TYPES[x] || x);
  return `<h4 style="display:flex;justify-content:space-between;gap:12px"><span>Batch details</span><span style="font-weight:normal">Spec No.: <b>${esc(r.spec_no || 'Not set')}</b></span></h4>
    <table class="kv"><tr><th>Product</th><td>${esc(r.product_name)}</td><th>Batch No</th><td>${esc(r.batch_no)}</td></tr>
      <tr><th>Stage</th><td>${esc(r.stage)}</td><th>QC number</th><td>${esc(r.qc_number || 'Not assigned')}</td></tr>
      <tr><th>Tests done</th><td>${esc(done.join(', ') || '--')}</td><th>Sampled</th><td>${r.sampled_at ? fmtDate(r.sampled_at) : '--'}</td></tr>
      <tr><th>Batch size</th><td>${r.batch_size ? esc(r.batch_size + ' ' + (r.batch_size_unit || '')) : '--'}</td><th>Sample sent</th><td>${r.sample_qty ? esc(r.sample_qty + ' ' + (r.sample_qty_unit || '')) : '--'}</td></tr>
      <tr><th>Mfg Date</th><td>${fmtMonthYear(r.mfg_date)}</td><th>Exp Date</th><td>${fmtMonthYear(r.exp_date)}</td></tr>
    </table>
    <h4>Physical checks summary</h4>
    ${d.ipqa && d.ipqa.length ? `<table><tr><th>Parameter</th><th>Observed</th><th>Specification</th><th>Status</th></tr>
      ${d.ipqa.map(p => `<tr><td>${esc(htmlDecode(p.parameter))}</td><td>${esc(htmlDecode(p.value))} ${esc(p.value != null && /^[\d.]+$/.test(p.value) ? p.unit || '' : '')}</td><td>${esc(ipqaSpec(p))}</td><td><b>${esc(String(p.status || '').toUpperCase())}</b></td></tr>`).join('')}</table>`
      : `<p class="small">No IPQA checks at the ${esc(r.stage)} stage: IPQA only took the sample for QC.</p>`}
    ${r.ipqa_signed_by || r.qa_supervisor_signed_by ? `<div class="sign-grid">
      ${r.ipqa_signed_by ? signBox(d.ipqa && d.ipqa.length ? 'Checks done by' : 'Sample taken by', r.ipqa_signed_by, r.ipqa_signed_at, T.ipqa) : ''}
      ${r.qa_supervisor_signed_by ? signBox('Reviewed by', r.qa_supervisor_signed_by, r.qa_supervisor_signed_at, T.qa, r.qa_comments) : ''}</div>` : ''}`;
}
function labStatusText(st){ return { pending_ipqa: 'Pending IPQA', pending_qa_review: 'Pending QA Supervisor review', rejected: 'Rejected by the QA Supervisor', pending_qc_notify: 'Sent to QC',
  sent_to_qc: 'Waiting for QC receipt', qc_received: 'In the QC lab', qc_released: 'Reviewed by QC: released', qc_not_released: 'Reviewed by QC: not released',
  qa_acknowledged: 'Closed (approved by the QA Manager)', void: 'Void (wrongly raised)', returned_to_qa: 'Returned to the QA Supervisor (request details)' }[st] || st; }
function labOpenTests(r, category, cols){
  const done = new Set((r.results || []).map(x => String(x.analysis_id)));
  const rank = { identification: 0, assay: 1, dissolution: 2, content_uniformity: 3, weight_variation: 3, ph: 4, microbiology: 5 };
  return r.assignments.slice().sort((a, b) => (rank[a.test_type] ?? 4) - (rank[b.test_type] ?? 4) || Number(a.id) - Number(b.id))
    .filter(a => !a.cancelled && (category === 'microbial' ? a.test_type === 'microbiology' : category === 'chemical' ? a.test_type !== 'microbiology' : true)
      && !(a.analysis_id && done.has(String(a.analysis_id)) && ['submitted', 'checked'].includes(a.analysis_status)))
    .map(a => `<tr class="muted"><td>${esc(TEST_TYPES[a.test_type] || a.test_type)}</td><td colspan="${(cols || 5) - 1}">${a.analysis_id ? 'Worksheet #' + a.analysis_id + ': ' + esc((WS_STATUS[a.analysis_status] || [a.analysis_status])[0]) : 'Not started'} (analyst ${esc(a.analyst)})</td></tr>`).join('');
}
// (l) Performed by (every analyst, with the tests they did), Checked by, Reviewed by (the QC Manager's decision), Approved by (the QA Manager)
function labSignGrid(r){
  const T = r.titles || {}, who = list => (list || []).map(p => ({ name: p.name, title: p.title, at: p.at, note: (p.tests || []).map(x => TEST_TYPES[x] || x).join(', ') }));
  const multi = (label, people) => people.length ? people.map(p => signBox(label, p.name, p.at, p.title, p.note)).join('') : signBox(label, null, null);
  // 28 Nov 2026 (user): no "Released for further processing" / QA Manager comment under Reviewed by / Approved by; a batch NOT released still says so
  const decision = r.qc_decision && r.qc_decision !== 'released' ? 'Not released for further processing' : '';
  return `<div class="sign-grid sign-4">
      ${multi('Performed by', who(r.performers))}
      ${multi('Checked by', who(r.checkers))}
      ${signBox('Reviewed by', r.qc_manager, r.qc_manager_signed_at, T.qc_manager, [decision, r.qc_comments].filter(Boolean).join(' - '))}
      ${signBox('Approved by', r.qa_manager, r.qa_manager_signed_at, T.qa_manager)}
    </div>`;
}
// The Analysis Report: batch details and physical checks, the chemical and microbial summaries, then the analytical worksheet of every
// test (raw values, standards, calculation), then the signatures. 102: no sample column, a test's rows merged across its APIs.
function labDetailHtml(d, sheets){
  const r = d.request, results = r.results || [];
  const live = r.assignments.filter(a => !a.cancelled), ids = live.map(a => a.id);
  const notStarted = live.filter(a => !a.analysis_id);
  const testByAnalysis = new Map(sheets.map(ws => [String(ws.analysis.id), ws.analysis.test_type]));
  const microIds = new Set(sheets.filter(ws => ws.analysis.test_type === 'microbiology').map(ws => String(ws.analysis.id)));
  const isMicro = x => microIds.has(String(x.analysis_id)) || x.result_name === 'microbiology';
  const resultType = x => testByAnalysis.get(String(x.analysis_id)) || x.result_name;
  const rank = { identification: 0, assay: 1, dissolution: 2, content_uniformity: 3, weight_variation: 3, ph: 4, microbiology: 5 };
  const sortResults = list => list.slice().sort((a, b) => (rank[resultType(a)] ?? 4) - (rank[resultType(b)] ?? 4) || String(testOfResult(a.result_name)).localeCompare(String(testOfResult(b.result_name)))
    || String(a.api || '').localeCompare(String(b.api || '')) || String(a.sample_label || '').localeCompare(String(b.sample_label || '')));
  const chemicalResults = sortResults(results.filter(x => !isMicro(x))), microbialResults = sortResults(results.filter(isMicro));
  // (d, g) Test | API | Result | Specification | Verdict; the test cell spans its APIs; a second sample of the batch (validation) is named after the API
  const resultsTable = (list, open, empty) => {
    const multi = new Set(list.map(x => x.result_name + '|' + x.api).filter((k, i, all) => all.indexOf(k) !== i));
    const rows = list.map((x, i) => { const test = testOfResult(x.result_name), first = i === 0 || testOfResult(list[i - 1].result_name) !== test;
      let span = 1; if (first) while (i + span < list.length && testOfResult(list[i + span].result_name) === test) span++;
      return `<tr>${first ? `<td rowspan="${span}"><b>${esc(test)}</b></td>` : ''}<td>${esc(x.api)}${multi.has(x.result_name + '|' + x.api) ? ` <span class="tiny">(${esc(x.sample_label)})</span>` : ''}</td>
        <td><b>${esc(resShown(x, true))}</b></td><td>${esc(specShown(x))}</td><td><b>${verdictText(x.pass)}${x.oos_status ? ' (OOS ' + esc(x.oos_status) + ')' : ''}</b></td></tr>`; }).join('');
    return `<table class="summary"><tr><th>Test</th><th>API / parameter</th><th>Result</th><th>Specification</th><th>Verdict</th></tr>${rows}
      ${open || (!list.length ? `<tr><td colspan="5">${empty}</td></tr>` : '')}</table>`;
  };
  const orderedSheets = sheets.slice().sort((a, b) => (rank[a.analysis.test_type] ?? 4) - (rank[b.analysis.test_type] ?? 4) || Number(a.analysis.id) - Number(b.analysis.id));
  // 1 Dec 2026 (user): one format number on every Analysis Report, all products and stages
  return reportFrame(REPORT_TITLES[r.stage] || 'Analysis Report', REPORT_FORMAT_NO + '  |  QC No.: ' + (r.qc_number || 'Not assigned'), `
    ${labBatchHead(d)}
    ${live.some(a => a.test_type !== 'microbiology') || chemicalResults.length ? `<h4>Chemical results summary</h4>
    ${resultsTable(chemicalResults, labOpenTests(r, 'chemical', 5), 'No chemical results yet.')}` : ''}
    ${live.some(a => a.test_type === 'microbiology') || microbialResults.length ? `<h4>Microbial results summary</h4>
    ${resultsTable(microbialResults, labOpenTests(r, 'microbial', 5), 'No microbial results yet.')}` : ''}
    ${(r.paper_records || []).length ? `<p class="small"><b>Contains data entered from paper records kept during a QSync downtime</b>: ${r.paper_records.map(p => esc(fmtDate(p.downtime_date) + ' (' + p.file_name + ', attached by ' + p.by + ')')).join('; ')}. The scans are filed with the batch record.</p>` : ''}
    ${notStarted.length ? `<p class="small">Not started: ${notStarted.map(a => esc((TEST_TYPES[a.test_type] || a.test_type) + ' (analyst ' + a.analyst + ')')).join(', ')}</p>` : ''}
    ${orderedSheets.length ? `<h3 class="report-section">Analytical Worksheet</h3>${orderedSheets.map(ws => printWorksheetHtml(ws, { only: ids, embedded: true })).join('')}` : ''}
    <h4>Signatures</h4>${labSignGrid(r)}`, null, REPORT_ANNEX);
}
function viewLabDetail(id){
  const d = labGet('/request?id=' + id);
  if (!d) return labWait('Reports', 'QC Laboratory');
  if (d.error) return labFail('Reports', 'QC Laboratory', d.error);
  const sheetIds = [...new Set(d.request.assignments.filter(a => !a.cancelled && a.analysis_id).map(a => a.analysis_id))];
  const sheets = sheetIds.map(w => labGet('/worksheet?id=' + w));
  if (sheets.some(x => !x)) return labWait('Reports', 'QC Laboratory');
  const bad = sheets.find(x => x.error);
  if (bad) return labFail('Reports', 'QC Laboratory', bad.error);
  // 129: returned to the QA Supervisor: say so, and give the QA Supervisor the way to correct it
  const rqa = d.request.status === 'returned_to_qa' ? `<div class="notice warn" style="margin-bottom:12px">${I.info} <span><b>Returned by QC to the QA Supervisor</b> to correct the batch details.${typeof hasSignoff === 'function' && hasSignoff('qa_supervisor')
    ? ` <a class="btn btn-primary btn-sm" style="margin-left:8px" href="#/sheet/${d.request.id}">Correct the request</a>` : ''}</span></div>` : '';
  return { title: `Reports - ${d.request.request_no}`, crumb: 'QC Laboratory',
    html: `${pageHead(`${d.request.request_no} - Reports`, `As complete as the current stage: ${esc(labStatusText(d.request.status))}`, batchNav(id, 'detail', d.request.stage))}${rqa}${labDetailHtml(d, sheets)}` };
}
function viewLabChromatograms(id){
  const d = labGet('/request?id=' + id);
  if (!d) return labWait('Chromatogram / result', 'QC Laboratory');
  if (d.error) return labFail('Chromatogram / result', 'QC Laboratory', d.error);
  const sheetIds = [...new Set(d.request.assignments.filter(a => !a.cancelled && a.analysis_id).map(a => a.analysis_id))];
  const sheets = sheetIds.map(w => labGet('/worksheet?id=' + w));
  if (sheets.some(x => !x)) return labWait('Chromatogram / result', 'QC Laboratory');
  const bad = sheets.find(x => x.error);
  if (bad) return labFail('Chromatogram / result', 'QC Laboratory', bad.error);
  const files = sheets.flatMap(ws => (ws.attachments || []).map(file => ({ ...file, test_type: ws.analysis.test_type, analysis_id: ws.analysis.id, worksheet: ws })));
  const groups = new Map();
  files.forEach(file => {
    if (!groups.has(file.test_type)) groups.set(file.test_type, []);
    groups.get(file.test_type).push(file);
  });
  const row = file => `<tr data-chrom-file="${esc(file.id)}" data-file-name="${esc(file.file_name || '')}" data-sha256="${esc(file.sha256 || '')}"><td><a href="#/lab/worksheet/${esc(file.analysis_id)}">Worksheet #${esc(file.analysis_id)}</a></td>
    <td><b>${esc(file.file_name)}</b></td><td class="mono">${esc(file.sha256)}</td><td>${esc(file.uploaded_by || '')}<div class="tiny muted">${fmtDateTime(file.uploaded_at)}</div></td>
    <td style="text-align:right"><button class="btn btn-primary btn-sm no-print" onclick="const f = this.closest('tr').dataset; labDownloadFile(f.chromFile, f.fileName, f.sha256)">Download PDF</button>${labAttachmentActions(file.worksheet, file.id)}</td></tr>`;
  const groupCards = Array.from(groups, ([type, list]) => `<div class="card" style="margin-top:16px" data-chrom-test="${esc(`${d.request.request_no}-${type}`)}">
      <div class="card-h"><h3>${esc(TEST_TYPES[type] || type)} (${list.length})</h3><button class="btn btn-primary btn-sm no-print" onclick="labDownloadTestZip(this)">Download all for this test (ZIP)</button></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Worksheet</th><th>File</th><th>SHA-256</th><th>Uploaded</th><th></th></tr></thead><tbody>${list.map(row).join('')}</tbody></table></div></div>`).join('');
  return { title: `Chromatogram / result - ${d.request.request_no}`, crumb: 'QC Laboratory',
    html: `${pageHead(`${d.request.request_no} - chromatogram / result`, 'Stored chromatogram / result PDFs for this batch. Each file is fingerprint-checked before download.', batchNav(id, 'chromatograms', d.request.stage))}
      <div class="card"><div class="card-h"><div><h3>Chromatogram / result (${files.length})</h3><div class="sub">Current PDFs only. The worksheet's analyst can replace or delete them until the batch is closed.</div></div></div>
        ${files.length ? '' : `<div class="card-b">${emptyState('doc', 'No chromatogram / result yet', 'Files added to this batch’s QC worksheets will appear here.')}</div>`}
        ${sheets.map(sheet => labAttachmentAudit(sheet)).join('')}</div>${groupCards}` };
}

// the same buttons, in the same place, on every page of a batch; the page you are on is highlighted
function batchNav(id, here, stage){   // 135: + the certificates; 141: CoA and BRC for Finished Product only
  const b = (key, href, label, icon) => key === here
    ? `<span class="btn btn-ink" aria-current="page">${icon} ${label}</span>`
    : `<a class="btn btn-ghost" href="${href}">${icon} ${label}</a>`;
  return `<button class="btn btn-ghost" onclick="window.print()">${I.print} Print / save as PDF</button>
    ${b('detail', '#/lab/detail/' + id, 'Reports', I.doc)}${b('chromatograms', '#/lab/chromatograms/' + id, 'Chromatogram / result', I.doc)}${b('lab', '#/lab/request/' + id, 'QC lab view', I.inbox)}
    ${stage === 'Finished Product' ? `<a class="btn btn-ghost" href="#/coa/${esc(id)}">${I.doc} CoA</a><a class="btn btn-ghost" href="#/brc/${esc(id)}">${I.doc} BRC</a>` : ''}
    <a class="btn btn-ghost" href="#/requests">${I.chevL} Back to requests</a>`;
}

/* ---- routes ---- */
route('/lab/inbox', () => viewLabInbox());
route('/lab/request/:id', p => viewLabRequest(p.id));
route('/lab/my', () => viewLabMy());
route('/lab/worksheet/:id', p => viewLabWorksheet(p.id));
route('/lab/oos', () => viewLabOos());
route('/lab/master', () => viewLabMaster());
route('/lab/print/:id', p => viewLabPrint(p.id));
route('/lab/detail/:id', p => viewLabDetail(p.id));
route('/lab/chromatograms/:id', p => viewLabChromatograms(p.id));

/* ============================================================ Relievers (040) ============================================================ */
// While someone is away (leave, travel, sick), another person signs in their role for the days set. The reliever uses their own
// login; their sign-offs show their own name, "as reliever for ...". Set by an admin, the QC Manager or the QA Manager.
const RELIEF_ROLES = [['qc_manager', 'QC Manager'], ['qc_supervisor', 'QC Supervisor / Assistant QC Manager'], ['qc_analyst', 'QC Analyst'], ['qa_manager', 'QA Manager'],
  ['qa_supervisor', 'QA Supervisor / Assistant QA Manager'], ['ipqa', 'IPQA'], ['production', 'Production']];
const reliefRole = k => (RELIEF_ROLES.find(r => r[0] === k) || [k, k])[1];
const RELIEF_STATE = { active: ['Active now', 'b-ok'], planned: ['Planned', 'b-warn'], ended: ['Ended', 'b-slate'], cancelled: ['Cancelled', 'b-slate'] };
function viewLabRelievers(){
  const d = labGet('/relievers');
  if (!d) return labWait('Relievers', 'Administration');
  if (d.error) return labFail('Relievers', 'Administration', d.error);
  const rows = d.relief || [];
  const body = rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Role</th><th>Away</th><th>Reliever</th><th>Days</th><th>Status</th><th></th></tr></thead><tbody>
      ${rows.map(x => `<tr><td class="strong">${esc(reliefRole(x.role))}</td><td>${esc(x.for)}</td><td>${esc(x.reliever)}</td>
        <td class="small">${fmtDate(x.starts_on)} to ${fmtDate(x.ends_on)}${x.reason ? `<div class="tiny muted">${esc(x.reason)}</div>` : ''}<div class="tiny muted">set by ${esc(x.created_by || '--')}${x.ended_at ? `, cancelled by ${esc(x.ended_by || '--')}` : ''}</div></td>
        <td><span class="badge ${(RELIEF_STATE[x.state] || ['', 'b-slate'])[1]}">${esc((RELIEF_STATE[x.state] || [x.state])[0])}</span></td>
        <td style="text-align:right">${d.can_manage && ['active', 'planned'].includes(x.state) ? `<button class="btn btn-ghost btn-sm" onclick="labReliefEnd(${x.id})">End now</button>` : ''}</td></tr>`).join('')}
      </tbody></table></div>`
    : `<div class="card-b">${emptyState('inbox', 'No relievers', 'No one is covering for anyone in the last 60 days or coming up.')}</div>`;
  return {
    title: 'Relievers', crumb: 'Administration',
    html: `${pageHead('Relievers', 'When someone is away, another person signs in their role for the days set, so work does not stop.',
              d.can_manage ? `<button class="btn btn-primary" onclick="labReliefNew()">${I.plus} Set a reliever</button>` : '')}
      <div class="notice" style="margin-bottom:16px">${I.info} <span>The reliever uses their own login and password; their sign-offs show their own name, "as reliever for" the person away.
        The usual rules stay: no one approves what they did themselves. It starts on the first day and ends after the last day (checked every 15 minutes).
        ${d.can_manage ? '' : ' An admin, the QC Manager or the QA Manager sets relievers.'}</span></div>
      <div class="card">${body}</div>`
  };
}
function labReliefNew(){
  const d = labCache['/relievers']; if (!d) return;
  const today = new Date(Date.now() + 3600e3).toISOString().slice(0, 10);   // Lagos date
  const holders = role => (d.holders || []).filter(h => h.role === role);
  openModal({ title: 'Set a reliever', sub: 'Someone signs in another person\'s role while they are away', size: 'narrow',
    body: `<div class="field"><label for="rfRole">Role</label><select class="inp" id="rfRole">${RELIEF_ROLES.map(([k, l]) => `<option value="${k}">${esc(l)}</option>`).join('')}</select></div>
      <div class="field"><label for="rfFor">Who is away</label><select class="inp" id="rfFor"></select></div>
      <div class="field"><label for="rfRel">Reliever</label><select class="inp" id="rfRel"><option value="">Choose...</option>
        ${(d.people || []).map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></div>
      <div class="grid g2"><div class="field"><label for="rfFrom">First day</label><input class="inp" id="rfFrom" type="date" value="${today}"></div>
        <div class="field"><label for="rfTo">Last day</label><input class="inp" id="rfTo" type="date" value="${today}"></div></div>
      <div class="field"><label for="rfWhy">Reason (optional)</label><input class="inp" id="rfWhy" placeholder="e.g. annual leave"></div>
      <div class="err-msg hide" id="rfErr" style="color:var(--danger)"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="rfOk">Save</button>`,
    onMount: (w, close) => {
      const fill = () => { const hs = holders($('#rfRole', w).value);
        $('#rfFor', w).innerHTML = hs.length ? hs.map(h => `<option value="${h.id}">${esc(h.name)}</option>`).join('') : '<option value="">No one holds this role</option>'; };
      $('#rfRole', w).onchange = fill; fill();
      $('#rfOk', w).onclick = async () => {
        const er = $('#rfErr', w); er.classList.add('hide');
        try {
          await labPost('/relievers/save', { action: 'create', role: $('#rfRole', w).value, for_id: $('#rfFor', w).value, reliever_id: $('#rfRel', w).value,
            starts_on: $('#rfFrom', w).value, ends_on: $('#rfTo', w).value, reason: $('#rfWhy', w).value });
          close(); toast('Reliever set', 'They have been e-mailed.', 'ok'); labRefresh();
        } catch (e) { er.textContent = e.message; er.classList.remove('hide'); }
      };
    } });
}
async function labReliefEnd(id){
  const x = ((labCache['/relievers'] || {}).relief || []).find(r => r.id === id); if (!x) return;
  if (!await confirmDialog('End this reliever period?', `${esc(x.reliever)} will stop signing as ${esc(reliefRole(x.role))} for ${esc(x.for)} now.`, 'End now', 'danger')) return;
  try { await labPost('/relievers/save', { action: 'end', id }); toast('Reliever period ended', '', 'ok'); labRefresh(); }
  catch (e) { toast('Could not end it', e.message, 'err'); }
}
route('/lab/relievers', () => viewLabRelievers());
