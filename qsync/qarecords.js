/* QSync QA records (129, 4 Dec 2026): the periodic system review (SOP QCD 048 6.8.4-6.8.5), the paper record of a downtime on a
   batch (6.7.7), and the backups and restore tests with the Annexure-02 log (6.10). Data: the QSync Lab "Inbox and Decisions" and
   "Chromatograms" workflows (okl_qcl_review_*, okl_qcl_paper_*, okl_sys_backup_log ...). */

/* ============================================================ System review ============================================================ */
let rvState = { tab: 'perform', id: null, from: '', to: '', items: null, answers: {}, summary: '', loading: false };
function rvQuarter(){
  const d = new Date(), q = Math.floor(d.getMonth() / 3), y = q === 0 ? d.getFullYear() - 1 : d.getFullYear(), pq = q === 0 ? 3 : q - 1;   // the last finished quarter
  const from = new Date(Date.UTC(y, pq * 3, 1)), to = new Date(Date.UTC(y, pq * 3 + 3, 0));
  return [from.toISOString().slice(0, 10), to.toISOString().slice(0, 10)];
}
async function rvLoadItems(){
  if (!rvState.from || !rvState.to) return;
  rvState.loading = true; render();
  try { const r = await labPost('/review/save', { action: 'items', id: rvState.id || '', period_from: rvState.from, period_to: rvState.to }); rvState.items = r.items || []; }
  catch (e) { toast('Could not load the checklist', e.message, 'err'); rvState.items = null; }
  rvState.loading = false; render();
}
function rvCollect(){
  const out = {};
  (rvState.items || []).forEach(it => {
    if (it.kind === 'yesno') out[it.key] = { answer: (($(`input[name="rv_${it.key}"]:checked`) || {}).value) || '', note: ($(`#rvn_${it.key}`) || {}).value || '' };
    else out[it.key] = { text: ($(`#rvt_${it.key}`) || {}).value || '' };
  });
  return out;
}
// 130 (8 Dec 2026, user): each line opens the records it counted for the period, in a pop-up on the same screen (it used to open
// another page in a new tab, often not the one that answers the question)
const RV_RECORDS = ['audit', 'methods', 'specs', 'recalls', 'voids', 'returns', 'oos', 'access', 'relievers', 'backups', 'paper'];
function rvItemsHtml(items, answers, ro, period){
  const per = period || [rvState.from, rvState.to];
  return items.map((it, i) => {
    const a = answers[it.key] || {};
    const btn = RV_RECORDS.includes(it.key) ? ` <button class="btn btn-ghost btn-sm no-print" style="margin-left:6px" onclick="rvRecords('${esc(it.key)}', '${esc(per[0])}', '${esc(per[1])}')">Show the records${it.count != null ? ' (' + Number(it.count) + ')' : ''}</button>` : '';
    const head = `<div class="strong" style="margin-bottom:4px">${i + 1}. ${esc(it.question)}</div>${it.detail ? `<div class="tiny muted" style="margin-bottom:6px">In the records: ${esc(it.detail)}${btn}</div>` : ''}`;
    if (it.kind === 'text') return `<div class="card-b" style="border-top:1px solid var(--line-2)">${head}
      ${ro ? `<div class="small">${esc(a.text || '--')}</div>` : `<textarea class="inp" id="rvt_${esc(it.key)}" rows="2">${esc(a.text || '')}</textarea>`}</div>`;
    return `<div class="card-b" style="border-top:1px solid var(--line-2)">${head}
      ${ro ? `<div class="small"><b>${esc({ yes: 'Yes', no: 'No', na: 'Not applicable' }[a.answer] || '--')}</b>${a.note ? ' - ' + esc(a.note) : ''}</div>`
        : `<div class="row" style="gap:14px;flex-wrap:wrap">${[['yes', 'Yes'], ['no', 'No'], ['na', 'Not applicable']].map(([v, l]) => `<label class="small" style="display:flex;gap:6px;align-items:center"><input type="radio" name="rv_${esc(it.key)}" value="${v}" ${a.answer === v ? 'checked' : ''}> ${l}</label>`).join('')}
          <input class="inp" id="rvn_${esc(it.key)}" placeholder="Comment (needed for No)" value="${esc(a.note || '')}" style="flex:1 1 260px"></div>`}</div>`;
  }).join('');
}
function viewReview(){
  const d = labGet('/review');
  if (!d) return labWait('System review', 'Administration');
  if (d.error) return labFail('System review', 'Administration', d.error);
  const tabs = `<div class="tabs">${[['perform', 'Perform review'], ['history', 'History']].map(([k, l]) => `<div class="tab ${rvState.tab === k ? 'active' : ''}" onclick="rvState.tab='${k}';render()">${l}</div>`).join('')}</div>`;
  const head = pageHead('System review', 'The QA Manager\'s periodic review of QSync (every quarter): audit trails, method and specification changes, recalls, voids, returns, OOS, user access, relievers, backups and downtime. Each line shows what the records hold for the period.');
  if (rvState.tab === 'history') {
    const rows = d.reviews || [];
    return { title: 'System review', crumb: 'Administration', html: head + tabs + `<div class="card">${rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Period</th><th>Status</th><th>Filled by</th><th>Signed</th><th></th></tr></thead><tbody>
      ${rows.map(r => `<tr><td>${fmtDate(r.period_from)} to ${fmtDate(r.period_to)}</td><td>${r.status === 'signed' ? '<span class="badge b-ok">Signed</span>' : '<span class="badge b-warn">Draft</span>'}</td>
        <td class="small">${esc(r.created_by)}<div class="tiny muted">${fmtDateTime(r.updated_at)}</div></td><td class="small">${r.signed_by ? esc(r.signed_by) + `<div class="tiny muted">${fmtDateTime(r.signed_at)}</div>` : '--'}</td>
        <td style="text-align:right;white-space:nowrap">${r.status === 'draft' ? `<button class="btn btn-ghost btn-sm" onclick="rvOpen(${r.id})">Continue</button>` : ''}<button class="btn btn-ghost btn-sm" onclick="rvPrint(${r.id})">${I.print} View / print</button></td></tr>`).join('')}
      </tbody></table></div>` : `<div class="card-b">${emptyState('doc', 'No reviews yet', 'Perform the first one in the other tab.')}</div>`}</div>` };
  }
  if (!rvState.from) { const [f, t] = rvQuarter(); rvState.from = f; rvState.to = t; }
  if (!rvState.items && !rvState.loading) setTimeout(rvLoadItems, 0);
  const canFill = hasLabRole('qa_manager') || hasLabRole('qa_supervisor');
  return { title: 'System review', crumb: 'Administration', html: head + tabs + `<div class="card" style="margin-bottom:14px"><div class="card-b row" style="gap:10px;flex-wrap:wrap;align-items:flex-end">
      <div class="field" style="margin:0"><label for="rvFrom">From</label><input class="inp" type="date" id="rvFrom" value="${esc(rvState.from)}" ${rvState.id ? 'disabled' : ''}></div>
      <div class="field" style="margin:0"><label for="rvTo">To</label><input class="inp" type="date" id="rvTo" value="${esc(rvState.to)}" ${rvState.id ? 'disabled' : ''}></div>
      ${rvState.id ? `<span class="small muted">Draft #${rvState.id}. <a href="javascript:void 0" onclick="rvState={tab:'perform',id:null,from:'',to:'',items:null,answers:{},summary:'',loading:false};render()">Start another</a></span>` : ''}
      ${!canFill ? `<div class="hint">${I.info}<span>The QA Manager fills and signs the review (a QA Supervisor may prepare a draft).</span></div>` : ''}</div></div>
    <div class="card">${rvState.loading || !rvState.items ? `<div class="card-b small muted">Loading the checklist...</div>`
      : rvItemsHtml(rvState.items, rvState.answers, !canFill) + `<div class="card-b" style="border-top:1px solid var(--line-2)"><div class="field"><label for="rvSum">Overall conclusion</label>
          <textarea class="inp" id="rvSum" rows="2" ${canFill ? '' : 'disabled'}>${esc(rvState.summary || '')}</textarea></div>
        ${canFill ? `<div class="row" style="gap:8px"><button class="btn btn-ghost" onclick="rvSave()">Save draft</button>${hasLabRole('qa_manager') ? `<button class="btn btn-primary" onclick="rvSign()">Sign the review</button>` : ''}</div>` : ''}</div>`}</div>`,
    bind(){
      const f = $('#rvFrom'), t = $('#rvTo');
      if (f) f.onchange = () => { rvState.from = f.value; rvState.items = null; render(); };
      if (t) t.onchange = () => { rvState.to = t.value; rvState.items = null; render(); };
    } };
}
async function rvSave(silent){
  rvState.answers = rvCollect(); rvState.summary = ($('#rvSum') || {}).value || '';
  const r = await labPost('/review/save', { id: rvState.id || '', period_from: rvState.from, period_to: rvState.to, answers: rvState.answers, summary: rvState.summary });
  rvState.id = r.id; labClear();
  if (!silent) toast('Draft saved', 'System review ' + rvState.from + ' to ' + rvState.to, 'ok');
  render(); return r;
}
function rvSign(){
  rvSave(true).then(() => signDialog({ title: 'Sign the system review', sub: `${rvState.from} to ${rvState.to}`, ok: 'Sign',
    meaning: 'You sign as the QA Manager that the system was reviewed for this period. A signed review never changes.',
    submit: async ({ password }) => { await labPost('/review/sign', { id: rvState.id, password }); toast('Review signed', '', 'ok'); rvState.tab = 'history'; rvState.items = null; rvState.id = null; labRefresh(); } }))
    .catch(e => toast('Could not save', e.message, 'err'));
}
function rvOpen(id){
  const r = ((labCache['/review'] || {}).reviews || []).find(x => x.id === id); if (!r) return;
  rvState = { tab: 'perform', id: r.id, from: r.period_from, to: r.period_to, items: null, answers: r.answers || {}, summary: r.summary || '', loading: false };
  render();
}
// the records of one line, for the period, in a scrollable pop-up
const RV_LINK = { audit: '/audit', methods: '/lab/master?tab=history', specs: '/lab/master?tab=approvals', recalls: '/audit', voids: '/requests', returns: '/requests',
                  oos: '/lab/oos', access: '', relievers: '/lab/relievers', backups: '/backups', paper: '/requests' };
const RV_TITLE = { audit: 'Audit trail', methods: 'Method versions approved', specs: 'Changes approved (specifications, standards, equipment)', recalls: 'Recalls',
                   voids: 'Voided requests', returns: 'Returns between the gates', oos: 'OOS raised', access: 'User access changes', relievers: 'Relievers set',
                   backups: 'Backups and restore files', paper: 'Paper records (downtime)' };
function rvRecordsTable(r){
  if (!(r.rows || []).length) return `<div class="small muted">None in this period.</div>`;
  return `<div class="tbl-wrap"><table class="tbl" style="min-width:0"><thead><tr>${r.columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>
    ${r.rows.map(row => `<tr>${row.map(v => `<td class="small">${esc(v == null || v === '' ? '--' : v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    ${r.limited ? `<div class="tiny muted" style="margin-top:6px">The newest ${r.rows.length} are shown.</div>` : ''}`;
}
async function rvRecords(key, from, to){
  let r;
  try { r = await labPost('/review/records', { key, period_from: from, period_to: to }); } catch (e) { return toast('Could not load the records', e.message, 'err'); }
  const link = RV_LINK[key];
  openModal({ title: RV_TITLE[key] || 'Records', sub: `${fmtDate(from)} to ${fmtDate(to)}: ${(r.rows || []).length} record(s)`, size: 'wide',
    body: `<div style="max-height:62vh;overflow:auto">${rvRecordsTable(r)}</div>`,
    footer: `${link ? `<a class="btn btn-ghost" href="#${esc(link)}" data-close>Open the page in QSync</a>` : ''}<button class="btn btn-primary" data-close>Close</button>` });
}
// 130 (8 Dec 2026, user): the printed review is a document of its own (the print used to show the page behind the pop-up)
function rvPrint(id){ go('/review/print/' + id); }
let rvPrintState = { id: null, items: null, annex: false, records: {} };
function viewReviewPrint(id){
  const d = labGet('/review');
  if (!d) return labWait('System review', 'Administration');
  if (d.error) return labFail('System review', 'Administration', d.error);
  const r = (d.reviews || []).find(x => String(x.id) === String(id));
  if (!r) return labFail('System review', 'Administration', 'This review was not found.');
  if (rvPrintState.id !== r.id) rvPrintState = { id: r.id, items: r.counts || null, annex: false, records: {} };
  if (!rvPrintState.items){
    labPost('/review/save', { action: 'items', id: r.id }).then(x => { rvPrintState.items = x.items || []; render(); }).catch(e => toast('Could not load', e.message, 'err'));
    return labWait('System review', 'Administration');
  }
  const items = rvPrintState.items, ans = r.answers || {}, per = [r.period_from, r.period_to];
  const yn = items.filter(it => it.kind === 'yesno'), txt = items.filter(it => it.kind === 'text');
  const annexReady = rvPrintState.annex && yn.every(it => !RV_RECORDS.includes(it.key) || rvPrintState.records[it.key]);
  const body = `
    <table class="kv"><tr><th>Period reviewed</th><td>${fmtDate(r.period_from)} to ${fmtDate(r.period_to)}</td><th>Status</th><td>${r.status === 'signed' ? 'Signed' : 'Draft (not signed)'}</td></tr>
      <tr><th>Procedure</th><td>SOP QCD 048, 6.8.4 - 6.8.5</td><th>Review No.</th><td>SR-${esc(r.id)}</td></tr></table>
    <h4>Checklist</h4>
    <table class="summary"><tr><th style="width:28px">No.</th><th>Check</th><th>In the records for the period</th><th style="width:90px">Answer</th><th>Comment</th></tr>
      ${yn.map((it, i) => { const a = ans[it.key] || {}; return `<tr><td>${i + 1}</td><td>${esc(it.question)}</td><td>${esc(it.detail || '--')}</td>
        <td><b>${esc({ yes: 'Yes', no: 'No', na: 'Not applicable' }[a.answer] || '--')}</b></td><td>${esc(a.note || '')}</td></tr>`; }).join('')}</table>
    ${txt.map(it => `<h4>${esc(it.question.replace(/, or "None"\.?$/, ''))}</h4><p>${esc((ans[it.key] || {}).text || 'None')}</p>`).join('')}
    <h4>Overall conclusion</h4><p>${esc(r.summary || '--')}</p>
    <h4>Signatures</h4>
    <div class="sign-grid"><div class="sign-box"><div class="tiny muted">Prepared by</div><div class="strong">${esc(r.created_by || '--')}</div><div class="tiny muted">${fmtDateTime(r.created_at || r.updated_at)}</div></div>
      <div class="sign-box"><div class="tiny muted">Reviewed and signed (QA Manager)</div><div class="strong">${esc(r.signed_by || 'Not signed yet')}${r.title ? ', ' + esc(r.title) : ''}</div>
        ${r.signed_at ? `<div class="esig">${esc(r.signed_by)}</div><div class="tiny muted">Signed electronically in QSync, ${fmtDateTime(r.signed_at)}</div>` : ''}</div></div>
    ${rvPrintState.annex ? `<h3 class="report-section">Annex: the records behind each line</h3>${annexReady ? yn.filter(it => RV_RECORDS.includes(it.key)).map((it, i) =>
        `<h4>${i + 1}. ${esc(RV_TITLE[it.key] || it.key)}</h4>${rvRecordsTable(rvPrintState.records[it.key])}`).join('') : '<p class="small muted">Loading the records...</p>'}` : ''}`;
  return { title: 'System review - print', crumb: 'Administration',
    html: pageHead(`System review SR-${esc(r.id)}`, 'Printable copy',
      `<label class="small no-print" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="rvAnnex" ${rvPrintState.annex ? 'checked' : ''}> Add the records (annex)</label>
       <button class="btn btn-primary" onclick="window.print()" ${rvPrintState.annex && !annexReady ? 'disabled' : ''}>${I.print} Print / save as PDF</button>
       <a class="btn btn-ghost" href="#/review">Back</a>`)
      + reportFrame('QSync Periodic System Review', 'SOP QCD 048', body, 'Quality Assurance Department'),
    bind(){
      const x = $('#rvAnnex');
      if (x) x.onchange = () => {
        rvPrintState.annex = x.checked; render();
        if (x.checked) yn.filter(it => RV_RECORDS.includes(it.key) && !rvPrintState.records[it.key]).forEach(it =>
          labPost('/review/records', { key: it.key, period_from: per[0], period_to: per[1] })
            .then(res => { rvPrintState.records[it.key] = res; render(); }).catch(e => toast('Could not load the records', e.message, 'err')));
      };
    } };
}

/* ============================================================ Backups and restore files ============================================================ */
// 136 (12 Dec 2026, user): the Backups page is ONE page, the restore files: the QSync Google Sheet at the top, a How-to like the
// restoration e-mail, then each weekly test with its files (QSync restore file, offline restore page), the way the e-mail shows them.
// 146 (user, 17 Dec): the QSync Excel copy is made EVERY day (07:30, last night's copy), its own card above the weekly test. The old tabs (Restore test, Form-02 log (now the Annexure-02 log), History) are gone; each test's Restore certificate stays.
// /backups (menu, Backups page access) and /backup-files (the e-mail's link, for the people the e-mail goes to) show the same.
const BK_KIND = { nightly: 'Nightly backup', restore_weekly: 'Weekly restore test', restore_daily: 'Daily QSync restore check (until 136)', restore_monthly: 'Monthly full restore test', restore_manual: 'Restore test (run from here)' };
const fmtBytes = n => n == null ? '--' : n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' kB';
function bkBadge(st){ return st === 'ok' ? '<span class="badge b-ok">PASSED</span>' : st === 'failed' ? '<span class="badge b-danger">FAILED</span>' : `<span class="badge b-warn">${esc(st === 'requested' ? 'waiting to start' : st)}</span>`; }
const bkWeekday = n => ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][Number(n) || 1];
const RF_KIND = { db: ['QSync restore file', 'Every QSync table and every batch, made from the copy restored from the backup. Open it with the offline restore page.'],
                  xlsx: ['QSync Excel copy', 'QSync as an Excel workbook (the same tabs as the QSync Google Sheet), from last night\'s copy. A new one every morning at 07:30.'],
                  html: ['Offline restore page', 'Opens the restore file (or the QSync Excel copy) in Chrome or Edge with no internet and no QSync: check it, search, print reports and CoAs.'] };
const SHEET_URL = id => 'https://docs.google.com/spreadsheets/d/' + encodeURIComponent(id);
function rfGuide(){
  const step = (n, t, x) => `<div class="row" style="gap:10px;align-items:flex-start;margin-bottom:8px"><div style="flex:none;width:24px;height:24px;border-radius:50%;background:var(--accent, #ED6B1F);color:#fff;font-weight:700;font-size:13px;line-height:24px;text-align:center">${n}</div><div class="small"><b>${t}</b><br>${x}</div></div>`;
  return `<div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>How to use this page: your mini restore (about 10 minutes)</h3>
      <div class="sub">Every night the server backs up all the data. Every week it restores QSync from the backup into a separate copy (the live data is never touched), checks it, and makes these files. Use them to see for yourself that QSync can be brought back. Each test's <b>Restore certificate</b> (Annexure-03) button opens its certificate: <b>Download (PDF)</b> there, for QA to sign.</div></div></div>
    <div class="card-b" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:4px 24px">
      ${step(1, 'Download the files', 'From this week\'s test below: the <b>QSync restore file</b> and the <b>Offline restore page</b>; and the <b>QSync Excel copy</b> (every day, just above the test). Save them in one folder.')}
      ${step(2, 'Open the offline restore page', 'Double-click restore-offline.html. It opens in Chrome or Edge and works with no internet and no QSync.')}
      ${step(3, 'Choose the restore file', 'The page checks it by itself: <b style="color:var(--ok, #14532D)">File complete and unchanged</b> in green. A red warning means: do not use it, tell the system administrator.')}
      ${step(4, 'Compare the counts', 'Every QSync table: rows in the file against the rows the restore test counted. They must be the same.')}
      ${step(5, 'Open a batch you know', 'Search by batch, product or QC number: results, sign-offs, history. Print its Analysis Report and, for a closed batch, its CoA.')}
      ${step(6, 'The Excel copy', 'A new one every morning (last night\'s data). Opens in Excel, with the same tabs as the QSync Google Sheet (link at the top of this page). The offline restore page opens it too: choose the .xlsx instead of the restore file to see the batches, reports, sign-offs and results.')}
    </div><div class="card-b" style="padding-top:0"><div class="tiny muted">The files hold QSync data: keep them on work computers only. Each week's restore file can be downloaded for 7 days; the Excel copy is replaced every morning; the offline restore page is always here.</div></div></div>`;
}
function rfResult(r){
  const reps = r.reports || [], ch = r.chromatogram || null, db = (r.files || []).find(f => f.kind === 'db');
  return `<ul class="small" style="margin:0;padding-left:18px;line-height:1.6">
      ${r.tables ? `<li>${r.tables} QSync tables compared with what the backup held: ${r.differ ? `<b style="color:var(--danger)">${r.differ} differ</b>` : 'all the same'}</li>` : r.message ? `<li>${esc(r.message)}</li>` : ''}
      ${reps.length ? `<li>${reps.length} batch report(s) rebuilt from the restored copy: ${reps.map(x => `${esc(x.request_no)} (${esc(x.product_name)} ${esc(x.batch_no)})${x.same ? '' : ' <b style="color:var(--danger)">DIFFERS</b>'}`).join(', ')}</li>` : ''}
      ${ch && ch.file_name ? `<li>A chromatogram (${esc(ch.file_name)}) read back from the backup: ${ch.same === true ? 'identical to the one uploaded' : `<b style="color:var(--danger)">${esc(ch.note || 'NOT identical')}</b>`}</li>` : ''}
      <li>${db ? `The QSync restore file was made from the restored copy: ${db.batches || 0} batches, ${fmtBytes(db.bytes)}${db.complete ? ', complete and unchanged' : ', <b style="color:var(--danger)">its check failed</b>'}` : 'No restore file was made by this test.'}</li></ul>`;
}
function rfRow(kind, f){
  const [label, what] = RF_KIND[kind];
  if (kind === 'html') return `<tr><td class="strong">${label}<div class="tiny muted mono">restore-offline.html</div></td><td class="small">${what}</td><td class="small tnum">--</td><td><span class="badge b-ok">Ready</span></td><td class="small">Always</td>
      <td><a class="btn btn-primary btn-sm" href="restore-offline.html" download="restore-offline.html">${I.download || ''} Download</a></td></tr>`;
  if (!f) return `<tr><td class="strong">${label}</td><td class="small">${what}</td><td class="small tnum">--</td><td><span class="badge b-warn">Not made</span></td>
      <td class="small muted" colspan="2">${kind === 'xlsx' ? 'This morning\'s Excel copy was not found: the QSync Google Sheet (top of the page) has the same data.' : 'This test made no restore file.'}</td></tr>`;
  return `<tr><td class="strong">${label}<div class="tiny muted mono">${esc(f.name)}</div></td><td class="small">${what}${kind === 'db' && f.batches ? ` ${f.batches} batches.` : ''}</td>
      <td class="small tnum">${fmtBytes(f.bytes)}</td><td>${f.complete ? '<span class="badge b-ok">Complete</span>' : `<span class="badge b-danger">${kind === 'xlsx' ? 'Not a whole Excel file' : 'Check failed'}</span>`}</td>
      <td class="small">${f.available ? fmtDateTime(f.expires_at) : '<span class="muted">Expired</span>'}</td>
      <td>${f.available ? `<button class="btn btn-primary btn-sm" onclick="rfDownload(${f.id}, this)">${I.download || ''} Download</button>` : ''}</td></tr>`;
}
function rfRun(r, d, newest){
  const files = r.files || [], by = k => files.find(f => f.kind === k);
  const rid = r.run_id != null ? r.run_id : r.id;   // the list gives run_id (145: the certificate button had r.id, undefined, since 136)
  const cert = d.backups_page && ['ok', 'failed'].includes(r.status) ? bkCertBtn(Object.assign({}, r, { id: rid })) : '';
  return `<div class="card" style="margin-bottom:12px"><div class="card-h"><div><h3>${newest ? 'This week: ' : ''}${esc(BK_KIND[r.kind] || r.kind)} of ${fmtDateTime(r.finished_at)} ${bkBadge(r.status)}</h3>
        <div class="sub">QSync restored from ${esc(r.backup_file || 'the backup')} into a separate copy; the live data was not touched.</div></div>${cert}</div>
      <div class="card-b" style="padding-bottom:6px">${rfResult(r)}</div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>File</th><th>What it is</th><th>Size</th><th>Check</th><th>Available until</th><th></th></tr></thead><tbody>
      ${rfRow('db', by('db'))}${rfRow('html')}</tbody></table></div></div>`;
}
// 146: the QSync Excel copy, every day
function rfDaily(d){
  const f = d.daily_xlsx;
  return `<div class="card" style="margin-bottom:12px"><div class="card-h"><div><h3>Every day: QSync Excel copy${f ? ' of ' + fmtDateTime(f.made_at) : ''}</h3>
      <div class="sub">Made every morning at 07:30 from last night's copy of the QSync Google Sheet. Only the newest is kept.</div></div></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>File</th><th>What it is</th><th>Size</th><th>Check</th><th>Available until</th><th></th></tr></thead><tbody>${rfRow('xlsx', f && f.available ? f : null)}</tbody></table></div></div>`;
}
function viewBackups(){
  const d = labGet('/backups/files');
  if (!d) return labWait('Backups and restore files', 'QSync');
  if (d.error) return labFail('Backups and restore files', 'QSync', d.error);
  const runs = d.runs || [], night = d.last_nightly;
  const btns = `${d.qsync_sheet ? `<a class="btn btn-primary" href="${SHEET_URL(d.qsync_sheet)}" target="_blank" rel="noopener">${I.doc || ''} QSync Google Sheet</a>` : ''}
    ${d.form02_sheet ? `<a class="btn btn-ghost" href="${SHEET_URL(d.form02_sheet)}" target="_blank" rel="noopener">Annexure-02 log (Sheet)</a>` : ''}
    ${d.can_golive ? `<button class="btn btn-ghost" onclick="bkGoLive()">Go live: backup e-mails + Annexure-02 log reminder</button>` : ''}`;
  const head = pageHead('Backups and restore files', `Every night the server backs up all the data; every ${bkWeekday(d.restore_weekday)} it restores QSync from the backup and makes the files below. The QSync Google Sheet is the live copy of QSync, refreshed through the day.`, btns);
  const facts = `<div class="tiny muted" style="margin:-4px 0 12px">${night ? `Last nightly backup: ${fmtDateTime(night.at)} ${night.status === 'ok' ? '<span class="badge b-ok">OK</span>' : bkBadge(night.status)}${night.size_bytes ? ' · ' + fmtBytes(night.size_bytes) : ''} · ` : ''}Weekly restore test: ${bkWeekday(d.restore_weekday)} 03:40, e-mail at 07:30 to ${esc(((d.email_roles || []).map(x => x.replace(/_/g, ' ')).join(', ')) || '--')} and the admins${d.golive_done ? '' : ' (the QC and QA Managers are added at go-live)'}.</div>`;
  const list = runs.length ? rfRun(runs[0], d, true)
    : `<div class="card" style="margin-bottom:12px"><div class="card-b">${emptyState('clock', 'No restore files yet', 'The weekly restore test makes them; the restoration e-mail says when they are ready.')}</div>
        <div class="tbl-wrap"><table class="tbl"><tbody>${rfRow('html')}</tbody></table></div></div>`;
  return { title: 'Backups and restore files', crumb: 'QSync', keepScroll: true, html: head + facts + rfGuide() + rfDaily(d) + list };
}
async function rfDownload(id, btn){
  if (btn) { btn.disabled = true; btn.textContent = 'Downloading...'; }
  try {
    const f = await api(LAB + '/backups/file?id=' + id);
    const blob = f.encoding === 'base64' ? new Blob([Uint8Array.from(atob(f.content), c => c.charCodeAt(0))], { type: f.mime }) : new Blob([f.content], { type: f.mime });
    const url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000); toast('Downloaded', f.name, 'ok');
  } catch (e) { toast('Could not download it', e.message, 'err'); }
  if (btn) { btn.disabled = false; btn.textContent = 'Download'; }
}
function bkCertBtn(r){ return r.kind.startsWith('restore_') && ['ok', 'failed'].includes(r.status) ? `<button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();go('/backups/certificate/${r.id}')">${I.doc || ''} Restore certificate</button>` : ''; }

/* ---- the Restore certificate: what was restored, from which file, and the proof (130). 145 (Phase E, 17 Dec 2026): on A4 pages with
   the annexure heading, verified by QA by hand, Download (PDF) through the print window ("Save as PDF"). 146 (user, 17 Dec): its own
   annexure, Annexure-03 OKL/QCD/048/A3-00; no certificate number; only QSync in "Module restored"; opened only from the test's
   Restore certificate button (no extra row in the files). ---- */
const RC_FP = 'How the comparison works: when the nightly backup is made, the server reads every row of each QSync table and turns it into a short code, its fingerprint (any change to any row gives a different code). After the restore, the same is done on the restored copy. Equal codes mean every row came back exactly as it was backed up.';
const RC_FORMAT_NO = 'OKL/QCD/048/A3-00', RC_TITLE = 'QSync Backup Restoration Certificate';
const rcFileName = r => `QSync restore certificate - ${fmtDate(r.started_at)}`;
function viewRestoreCert(id){
  const d = labGet('/backups/evidence?id=' + id);
  if (!d) return labWait('Restore certificate', 'Administration');
  if (d.error) return labFail('Restore certificate', 'Administration', d.error);
  const r = d.run, det = r.details || {}, bk = det.backup || {}, cmp = det.compare || [], reps = det.reports || [], nw = det.newest || {}, ch = det.chromatogram || null;
  const mods = Object.fromEntries(Object.entries(det.modules_restored || {}).filter(([m]) => /qsync/i.test(m))), diff = cmp.filter(c => !c.same).length, rf = det.restore_file || null;
  const dur = r.started_at && r.finished_at ? Math.max(1, Math.round((new Date(r.finished_at) - new Date(r.started_at)) / 60000)) + ' min' : '--';
  const ok = r.status === 'ok', red = t => `<b style="color:#B3261E">${t}</b>`;
  const body = `
    <p style="text-align:center;margin-bottom:8px;font-size:13px"><b>${esc(BK_KIND[r.kind] || r.kind)} of ${fmtDateTime(r.started_at)}</b></p>
    <div class="ann-result${ok ? '' : ' bad'}"><b>Result: ${ok ? 'PASSED' : r.status === 'failed' ? 'FAILED' : 'NOT FINISHED'}.</b> ${esc(r.message || '')}</div>
    <p class="tiny">QSync was restored from the backup into a separate copy on the server, checked, and the copy deleted. The live data was not touched.</p>
    <h4>1. The backup that was restored</h4>
    <table><tr><th style="width:24%">Backup file</th><td class="mono">${esc(bk.file || r.backup_file || '--')}</td></tr>
      <tr><th>Made</th><td>${bk.made_at ? fmtDateTime(bk.made_at) : '--'}</td></tr>
      <tr><th>Size</th><td>${bk.size_bytes ? fmtBytes(bk.size_bytes) : '--'}</td></tr>
      <tr><th>Kept at</th><td>${esc(bk.location || '--')}</td></tr>
      <tr><th>File checksum (SHA-256)</th><td class="mono">${esc(bk.sha256 || '--')}</td></tr></table>
    <h4>2. The restore</h4>
    <table><tr><th style="width:24%">Test</th><td>${esc(BK_KIND[r.kind] || r.kind)}${r.requested_by ? ', asked by ' + esc(r.requested_by) : ' (automatic)'}</td></tr>
      <tr><th>Started / finished</th><td>${fmtDateTime(r.started_at)} / ${fmtDateTime(r.finished_at)} (${dur})</td></tr>
      <tr><th>Restored into</th><td>${esc(det.scratch || 'a separate scratch database')} (deleted after the test)</td></tr>
      ${rf ? `<tr><th>QSync restore file</th><td>Made from the restored copy: ${Number(rf.batches || 0).toLocaleString()} batches, ${fmtBytes(rf.bytes)}${rf.complete ? ', complete and unchanged' : ', ' + red('its check failed')}</td></tr>` : ''}</table>
    ${Object.keys(mods).length ? `<table><tr><th>Module restored</th><th style="width:22%">Tables</th><th style="width:22%">Rows</th></tr>${Object.entries(mods).map(([m, x]) => `<tr><td>${esc(m)}</td><td>${x.tables}</td><td>${Number(x.rows).toLocaleString()}</td></tr>`).join('')}</table>` : ''}
    <h4>3. The backup is recent: the newest records it holds</h4>
    ${Object.keys(nw).length ? `<table><tr><th style="width:24%">Record</th><th>What</th><th style="width:24%">When</th></tr>
      ${nw.request_no ? `<tr><td>Newest test request</td><td>${esc(nw.request_no)} - ${esc(nw.request_product || '')} ${esc(nw.request_batch || '')}</td><td>${fmtDateTime(nw.request_at)}</td></tr>` : ''}
      ${nw.audit_at ? `<tr><td>Newest QSync audit entry</td><td>${esc(nw.audit_what || '')}</td><td>${fmtDateTime(nw.audit_at)}</td></tr>` : ''}
      ${nw.result_at ? `<tr><td>Newest result recorded</td><td>${esc(nw.result_what || '')}</td><td>${fmtDateTime(nw.result_at)}</td></tr>` : ''}</table>` : '<p>Not recorded by this test.</p>'}
    <h4>4. Batch reports rebuilt from the restored copy</h4>
    ${reps.length ? `<table><tr><th>Batch</th><th>Tests</th><th>Results</th><th>Rebuilt</th><th>Same data as live</th></tr>
      ${reps.map(x => { const ev = (d.evidence || []).find(v => v.label.startsWith(x.request_no)); return `<tr><td>${esc(x.request_no)} - ${esc(x.product_name)} ${esc(x.batch_no)}${ev ? ` <a class="no-print" href="#/backups/report/${ev.id}">open</a>` : ''}</td>
        <td>${x.tests}</td><td>${x.results}</td><td>${x.built === false ? 'No' : 'Yes'}</td><td>${x.same ? 'Yes' : red('No')}</td></tr>`; }).join('')}</table>
      <p class="tiny">Each report is built from the restored copy alone. "Same data as live": the batch's request, tests and results in the copy are identical to the live ones.</p>` : '<p>No closed batch to rebuild.</p>'}
    <h4>5. A chromatogram file read back from the backup</h4>
    ${ch ? `<table><tr><th style="width:24%">File</th><td>${esc(ch.file_name || '--')}${ch.analysis_id ? ' (worksheet #' + esc(ch.analysis_id) + ')' : ''}</td></tr>
      <tr><th>Found in the backup</th><td>${ch.checked === false ? 'Not checked' : ch.found ? 'Yes' + (ch.size_bytes ? ', ' + fmtBytes(ch.size_bytes) : '') : red('No')}</td></tr>
      <tr><th>Fingerprint when uploaded</th><td class="mono">${esc(ch.sha256_recorded || '--')}</td></tr>
      <tr><th>Fingerprint restored</th><td class="mono">${esc(ch.sha256_restored || '--')}${ch.same === true ? ' <b>(identical)</b>' : ch.same === false ? ' ' + red('(different)') : ''}</td></tr></table>
      ${ch.note ? `<p class="tiny">${esc(ch.note)}</p>` : ''}` : '<p>Not checked by this test.</p>'}
    <h4>6. Every QSync table compared with the backup</h4>
    <p>${cmp.length} tables compared with ${esc(det.basis || 'the backup')}: ${diff ? red(diff + ' differ') : '<b>all identical</b>'}.</p>
    ${cmp.length ? `<table><tr><th>QSync table</th><th style="width:17%">Rows at the backup</th><th style="width:17%">Rows restored</th><th style="width:15%">Same content</th></tr>
      ${cmp.map(c => `<tr><td class="mono">${esc(c.table)}</td><td>${c.rows_backup ?? '--'}</td><td>${c.rows_restored ?? '--'}</td><td>${c.same ? 'Yes' : red('No')}</td></tr>`).join('')}</table>` : ''}
    <p class="tiny">${esc(RC_FP)}</p>
    <h4>7. Steps, as the server wrote them</h4>
    <ol style="padding-left:18px;margin:0 0 6px">${(r.steps || []).map(s => `<li>${fmtDateTime(s.at)} - ${esc(s.text)}</li>`).join('')}</ol>
    <h4>Verified by QA</h4>
    <p class="tiny">I have checked this certificate: the result above is correct and the backup can be used to bring QSync back.</p>
    <div class="ann-signs"><div>Name</div><div>Signature</div><div>Date</div></div>`;
  return { title: 'Restore certificate', crumb: 'Administration',
    html: pageHead('Restore certificate', `${esc(BK_KIND[r.kind] || r.kind)} of ${fmtDateTime(r.started_at)}. On A4 pages with the Annexure-03 heading (${RC_FORMAT_NO}). Download it as a PDF ("Save as PDF" in the print window) or print it; QA signs by hand.`,
      `<button class="btn btn-primary" onclick="rcPrint(${esc(JSON.stringify(rcFileName(r)))})">${I.download || ''} Download (PDF)</button><button class="btn btn-ghost" onclick="rcPrint(${esc(JSON.stringify(rcFileName(r)))})">${I.print} Print</button><a class="btn btn-ghost" href="#/backups">Back</a>`)
      + annexDoc(RC_TITLE, RC_FORMAT_NO, body),
    bind(){ annexPaginate(); } };
}
// the browser's "Save as PDF" names the file after the page title
function rcPrint(name){
  const was = document.title; document.title = name;
  const back = () => { document.title = was; window.removeEventListener('afterprint', back); };
  window.addEventListener('afterprint', back); window.print(); setTimeout(back, 60000);
}
// a batch report rebuilt from the restored copy (kept with the test): the console's own report, marked as coming from the backup
function viewRestoreReport(id){
  const d = labGet('/backups/evidence/report?id=' + id);
  if (!d) return labWait('Report from the backup', 'Administration');
  if (d.error) return labFail('Report from the backup', 'Administration', d.error);
  const p = d.payload || {};
  let html;
  try { html = labDetailHtml(p.request, p.sheets || []); } catch (e) { html = `<div class="notice warn">${I.info}<div>This report was rebuilt by an older version of QSync and cannot be drawn by this one: ${esc(e.message)}</div></div>`; }
  return { title: 'Report from the backup', crumb: 'Administration',
    html: pageHead(esc(d.label), 'Rebuilt from the backup during a restore test',
      `<button class="btn btn-primary" onclick="window.print()">${I.print} Print / save as PDF</button><a class="btn btn-ghost" href="#/backups/certificate/${esc(d.run_id)}">Back to the certificate</a>`)
      + `<div class="notice warn" style="margin-bottom:12px;border:2px solid var(--warn-line)"><div><b>Rebuilt from the backup ${esc(d.backup_file || '')}</b> by restore test #${esc(d.run_id)} (${fmtDateTime(d.run_started_at)}). Built from the restored copy only, not from the live data.</div></div>`
      + html };
}
function bkGoLive(){
  signDialog({ title: 'QSync go-live (one-off)', sub: 'Backup e-mail to the QC and QA Managers, Annexure-02 log reminder to QA', ok: 'Go live',
    meaning: 'The QC and QA Managers start getting the daily QSync backup e-mail, and QA gets a daily reminder to verify the Annexure-02 log. Then this button and its access line are removed.',
    submit: async ({ password }) => { await labPost('/backups/golive', { password }); toast('QSync is live', 'The button is gone.', 'ok'); labRefresh(); } });
}

/* ============================================================ Paper record (downtime) on a batch ============================================================ */
// only the QC Analyst and the QC Supervisor attach one (the server checks the same); everyone who opens the batch sees the list
function paperBtn(r){ if (!(hasLabRole('qc_analyst') || hasLabRole('qc_supervisor'))) return ''; return `<button class="btn btn-ghost" onclick="paperAdd(${r.id})">${I.doc || ''} Paper record (downtime)</button>`; }
function paperList(r){
  const list = r.paper_records || [];
  if (!list.length) return '';
  return `<div class="card" style="margin-bottom:16px"><div class="card-h"><h3>Paper records (downtime)</h3><div class="sub">Data of this batch entered from paper kept while QSync could not be used</div></div>
    <div class="tbl-wrap"><table class="tbl" style="min-width:0"><tbody>${list.map(p => `<tr><td class="small">Downtime of ${fmtDate(p.downtime_date)}</td><td class="small">${esc(p.reason)}</td>
      <td class="small">${esc(p.by)}<div class="tiny muted">${fmtDateTime(p.at)}</div></td><td style="text-align:right"><button class="btn btn-ghost btn-sm" onclick="paperOpen(${p.id}, ${esc(JSON.stringify(p.file_name))})">${I.doc || ''} ${esc(p.file_name)}</button></td></tr>`).join('')}</tbody></table></div></div>`;
}
function paperAdd(id){
  const r = (labCache['/request?id=' + id] || {}).request; if (!r) return;
  openModal({ title: 'Paper record (downtime)', sub: `${r.request_no} - ${r.product_name} batch ${r.batch_no}`, size: 'narrow',
    body: `<div class="small" style="margin-bottom:10px">When QSync could not be used, the work of this batch was kept on the controlled paper forms. Once the data is typed into QSync, attach <b>one PDF scan</b> of those paper records here.</div>
      <div class="field"><label for="ppDay">Day of the downtime</label><input class="inp" type="date" id="ppDay" max="${new Date().toISOString().slice(0, 10)}"></div>
      <div class="field"><label for="ppWhy">Reason</label><input class="inp" id="ppWhy" placeholder="Entered from attached paper record during downtime of ..."><div class="tiny muted">Left empty, it is written for you with the day.</div></div>
      <div class="field"><label for="ppFile">Scan (PDF, up to 15 MB)</label><input class="inp" type="file" id="ppFile" accept="application/pdf"></div>
      <div class="err-msg hide" id="ppErr" style="color:var(--danger)"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="ppOk">Attach</button>`,
    onMount: (w, close) => { $('#ppOk', w).onclick = async () => {
      const err = $('#ppErr', w), f = ($('#ppFile', w).files || [])[0], btn = $('#ppOk', w);
      err.classList.add('hide');
      try {
        if (!$('#ppDay', w).value) throw new Error('Enter the day of the downtime.');
        if (!f) throw new Error('Choose the PDF scan.');
        btn.disabled = true;
        await labPost('/paper/upload', { request_id: id, downtime_date: $('#ppDay', w).value, reason: $('#ppWhy', w).value.trim(), file_name: f.name, content_type: f.type || 'application/pdf', data_base64: await fileToBase64(f) });
        close(); toast('Paper record attached', r.request_no, 'ok'); labRefresh();
      } catch (e) { err.textContent = e.message; err.classList.remove('hide'); btn.disabled = false; }
    }; } });
}
async function paperOpen(id, name){
  try {
    const res = await fetch(API_BASE + LAB + '/paper?id=' + id, { headers: { Authorization: getToken() || '' } });
    if (!res.ok) throw new Error(((await res.json().catch(() => ({}))).error) || 'The file could not be opened.');
    const url = URL.createObjectURL(await res.blob()); window.open(url, '_blank'); setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (e) { toast('Could not open ' + (name || 'the file'), e.message, 'err'); }
}

route('/review', () => viewReview());
route('/review/print/:id', p => viewReviewPrint(p.id));   // 130
route('/backups', () => viewBackups());
route('/backups/certificate/:id', p => viewRestoreCert(p.id));   // 130
route('/backups/report/:id', p => viewRestoreReport(p.id));
route('/backup-files', () => viewBackups());   // 136: the same page (the e-mail's link)
