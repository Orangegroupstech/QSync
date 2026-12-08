/* QSync QA records (129, 4 Dec 2026): the periodic system review (SOP QCD 048 6.8.4-6.8.5), the paper record of a downtime on a
   batch (6.7.7), and the backups and restore tests with Form-02 (6.10). Data: the QSync Lab "Inbox and Decisions" and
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
                   backups: 'Backups and restore tests', paper: 'Paper records (downtime)' };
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

/* ============================================================ Backups and restore tests ============================================================ */
const BK_KIND = { nightly: 'Nightly backup', restore_daily: 'Daily QSync restore check', restore_monthly: 'Monthly full restore test', restore_manual: 'Restore test (run from here)' };
const fmtBytes = n => n == null ? '--' : n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.round(n / 1024) + ' kB';
let bkTimer = null;
// 129 (user, 4 Dec 2026): two tabs. "Restore test": the button and the result of the newest test (its steps while it runs).
// "History": every nightly backup and restore test, one line each, opened in place for the details; then the Form-02 rows.
let bkState = { tab: 'restore', kind: '', open: {} };
function bkBadge(st){ return st === 'ok' ? '<span class="badge b-ok">OK</span>' : st === 'failed' ? '<span class="badge b-danger">FAILED</span>' : `<span class="badge b-warn">${esc(st === 'requested' ? 'waiting to start' : st)}</span>`; }
function bkSummary(r){
  const det = r.details || {}, cmp = det.compare || [], rep = det.reports || [];
  if (r.kind === 'nightly') return r.status === 'ok' ? `Backed up${r.size_bytes ? ', ' + fmtBytes(r.size_bytes) : ''}` : esc(r.message || r.status);
  if (!cmp.length) return esc(r.message || (r.status === 'ok' ? 'Passed' : r.status));
  const diff = cmp.filter(c => !c.same).length, rdiff = rep.filter(x => !x.same).length;
  return `${cmp.length} QSync tables compared, ${diff ? `<b style="color:var(--danger)">${diff} differ</b>` : 'all the same'}${rep.length ? `; ${rep.length} batch report(s) read back, ${rdiff ? `<b style="color:var(--danger)">${rdiff} differ</b>` : 'all the same'}` : ''}`;
}
function bkDetails(r){
  const det = r.details || {}, q = det.qsync || {}, mods = det.modules || {};
  return `${r.message ? `<div class="small" style="margin-bottom:8px">${esc(r.message)}</div>` : ''}
    <div class="tiny muted" style="margin-bottom:8px">${fmtDateTime(r.started_at || r.requested_at)}${r.finished_at ? ' to ' + fmtDateTime(r.finished_at) : ''}${r.requested_by ? ' · asked by ' + esc(r.requested_by) : ''}${r.backup_file ? ' · backup ' + esc(r.backup_file) : ''}${r.size_bytes ? ' · ' + fmtBytes(r.size_bytes) : ''}</div>
    ${(r.steps || []).length ? `<div class="small strong" style="margin-bottom:4px">Steps</div><ol class="small" style="margin:0 0 10px;padding-left:18px">${r.steps.map(s => `<li><span class="muted">${fmtDateTime(s.at)}</span> ${esc(s.text)}</li>`).join('')}</ol>` : ''}
    ${Object.keys(mods).length ? `<div class="tiny muted" style="margin-bottom:8px">Backed up, by module: ${Object.entries(mods).map(([m, x]) => `${esc(m)} ${x.tables} tables, ${x.rows} rows`).join(' · ')}</div>` : ''}
    ${(det.compare || []).length ? `<div class="tbl-wrap"><table class="tbl" style="min-width:0"><thead><tr><th>QSync table</th><th>Rows at the backup</th><th>Rows restored</th><th>Same content</th></tr></thead><tbody>
      ${det.compare.map(c => `<tr><td class="mono small">${esc(c.table)}</td><td class="tnum">${c.rows_backup}</td><td class="tnum">${c.rows_restored}</td><td>${c.same ? '<span class="badge b-ok">Yes</span>' : '<span class="badge b-danger">No</span>'}</td></tr>`).join('')}</tbody></table></div>` : ''}
    ${(det.reports || []).length ? `<div class="small strong" style="margin:10px 0 4px">Closed batches: report built from the restored copy, data compared with live</div>${det.reports.map(x => `<div class="small">${esc(x.request_no)} · ${esc(x.product_name)} ${esc(x.batch_no)}: ${x.tests} test(s), ${x.results} result(s), ${esc(x.status)} ${x.built === false ? '<span class="badge b-danger">the report does not build</span>' : x.same ? '<span class="badge b-ok">report builds, data same as live</span>' : '<span class="badge b-danger">data differs from live</span>'}</div>`).join('')}` : ''}
    ${q.tables ? `<div class="tiny muted" style="margin-top:6px">QSync: ${q.tables} tables, ${q.rows} rows, ${q.attachments || 0} chromatogram / paper files in the store.</div>` : ''}`;
}
function viewBackups(){
  const d = labGet('/backups');
  if (!d) return labWait('Backups and restore tests', 'Administration');
  if (d.error) return labFail('Backups and restore tests', 'Administration', d.error);
  const runs = d.runs || [], live = runs.find(r => r.kind === 'restore_manual' && ['requested', 'running'].includes(r.status));
  clearTimeout(bkTimer); if (live) bkTimer = setTimeout(bkPoll, 5000);
  const tab = bkState.tab === 'history' ? 'history' : 'restore';
  const tabs = `<div class="tabs" style="margin-bottom:14px">${[['restore', 'Restore test'], ['history', 'History']].map(([k, l]) => `<div class="tab ${tab === k ? 'active' : ''}" onclick="bkState.tab='${k}';render()">${l}</div>`).join('')}</div>`;
  const head = pageHead('Backups and restore tests', 'Every night the server backs up all the data (all modules, chromatograms included) and checks that QSync can be restored from it. A restore test never touches the live data: it is loaded into a separate copy, compared, then deleted.',
    d.can_golive ? `<button class="btn btn-ghost" onclick="bkGoLive()">Go live: backup e-mail + Form-02 reminder</button>` : '') + tabs;
  let body;
  if (tab === 'restore'){
    const latest = live || runs.find(r => r.kind.startsWith('restore_')), night = runs.find(r => r.kind === 'nightly');
    body = `<div class="card" style="margin-bottom:14px"><div class="card-b">
        <div class="row" style="gap:16px;align-items:center;flex-wrap:wrap">
          ${d.can_restore ? `<button class="btn btn-primary" onclick="bkRestore()" ${live ? 'disabled' : ''}>${live ? 'Restore test running...' : 'Run restore test'}</button>`
            : `<span class="small muted">Running a restore test is a special action (Users > person > Access > Special actions). Ask an admin if you need it.</span>`}
          <div class="small" style="flex:1;min-width:220px">The newest nightly backup is loaded into a separate copy, every QSync table is compared with what the backup held, the batch reports are read back, then the copy is deleted. It takes a few minutes.</div></div>
        ${night ? `<div class="tiny muted" style="margin-top:10px">Last nightly backup: ${fmtDateTime(night.started_at || night.requested_at)} ${bkBadge(night.status)}</div>` : ''}</div></div>
      ${latest ? `<div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>${live ? 'Running now' : 'Newest result'}: ${esc(BK_KIND[latest.kind] || latest.kind)} ${bkBadge(latest.status)}</h3>
          <div class="sub">${bkSummary(latest)}</div></div>${bkCertBtn(latest)}</div><div class="card-b">${live && bkStale(live) ? `<div class="notice warn" style="margin-bottom:10px">${I.info}<div>${esc(bkStale(live))}</div></div>` : ''}${bkDetails(latest)}</div></div>`
        : `<div class="card"><div class="card-b">${emptyState('clock', 'No restore test yet', 'Press Run restore test, or wait for the nightly check.')}</div></div>`}
      <div class="notice info">${I.info}<div>Form-02 (QSync Backup and Restoration Verification Log) is filled automatically, one row a day, in the Google Sheet${d.form02_sheet ? ` (<a href="https://docs.google.com/spreadsheets/d/${esc(d.form02_sheet)}" target="_blank" rel="noopener">open Form-02</a>)` : ''}. QA verifies each row from the evidence in History and types their name in the Sheet.
        The daily QSync backup e-mail goes to: ${esc(((d.email_roles || []).map(x => x.replace(/_/g, ' ')).join(', ')) || '--')} and the admins.${d.golive_done ? '' : ' The QC and QA Managers are added at go-live.'}</div></div>`;
  } else {
    const kinds = [['', 'All'], ['nightly', 'Nightly backups'], ['restore', 'Restore tests']];
    const list = runs.filter(r => !bkState.kind || (bkState.kind === 'nightly' ? r.kind === 'nightly' : r.kind.startsWith('restore_')));
    body = `<div class="row" style="gap:8px;margin-bottom:10px;flex-wrap:wrap">${kinds.map(([k, l]) => `<button class="btn btn-sm ${bkState.kind === k ? 'btn-primary' : 'btn-ghost'}" onclick="bkState.kind='${k}';render()">${l}</button>`).join('')}</div>
      ${list.length ? `<div class="card" style="margin-bottom:14px"><div class="tbl-wrap"><table class="tbl"><thead><tr><th style="width:28px"></th><th>When</th><th>What</th><th>Result</th><th>Summary</th></tr></thead><tbody>
        ${list.map(r => { const o = !!bkState.open[r.id];
          return `<tr class="clickable" onclick="bkToggle(${r.id})"><td>${o ? '&#9662;' : '&#9656;'}</td><td class="small">${fmtDateTime(r.started_at || r.requested_at)}</td><td class="small">${esc(BK_KIND[r.kind] || r.kind)}</td><td>${bkBadge(r.status)}</td><td class="small">${bkSummary(r)} ${bkCertBtn(r)}</td></tr>`
            + (o ? `<tr><td></td><td colspan="4" style="background:var(--surface-3, #f6f8f6)">${bkDetails(r)}</td></tr>` : ''); }).join('')}</tbody></table></div></div>`
        : `<div class="card" style="margin-bottom:14px"><div class="card-b">${emptyState('clock', 'Nothing recorded yet', 'The first nightly backup writes its result here.')}</div></div>`}
      ${(d.form02 || []).length ? `<div class="card"><div class="card-h"><h3>Form-02 rows</h3><div class="sub">What was written to the Sheet</div></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Sr. No.</th><th>Date</th><th>Backup verification</th><th>Restoration attempt</th><th>Completed by</th><th>Remarks</th></tr></thead><tbody>
        ${d.form02.map(f => `<tr><td>${f.sr_no}</td><td>${fmtDate(f.day)}</td><td>${esc(f.backup_status)}</td><td>${esc(f.restore_status)}</td><td>${esc(f.completed_by)}</td><td class="small muted">${esc(f.remarks || '')}</td></tr>`).join('')}</tbody></table></div></div>` : ''}`;
  }
  return { title: 'Backups and restore tests', crumb: 'Administration', keepScroll: true, html: head + body };
}
// 130 (8 Dec 2026): while a test waits or runs, read the log quietly every 5 s and redraw only when something changed
// (it used to empty the page and reload it every 5 s, so the screen blinked "Loading..." the whole time)
function bkPoll(){
  if (!currentPath().startsWith('/backups')) return;
  api(LAB + '/backups').then(d => {
    if (!currentPath().startsWith('/backups')) return;
    if (JSON.stringify(d) !== JSON.stringify(labCache['/backups'])) { labCache['/backups'] = d; render(); }
    else { clearTimeout(bkTimer); bkTimer = setTimeout(bkPoll, 5000); }
  }).catch(() => { clearTimeout(bkTimer); bkTimer = setTimeout(bkPoll, 15000); });
}
// a test the server has not picked up (it looks once a minute), or one that stopped writing steps: say so instead of "running" forever
function bkStale(r){
  const mins = t => t ? (Date.now() - new Date(t).getTime()) / 60000 : 0;
  if (r.status === 'requested' && mins(r.requested_at) > 3) return `The server has not started this test yet (asked ${Math.round(mins(r.requested_at))} minutes ago; it looks every minute). Leave the page: the result is saved in History. If it is still waiting in an hour, tell the system administrator.`;
  const last = ((r.steps || []).slice(-1)[0] || {}).at || r.started_at;
  if (r.status === 'running' && mins(last) > 20) return `No new step for ${Math.round(mins(last))} minutes: the test may have stopped. Tell the system administrator.`;
  return '';
}
function bkToggle(id){ bkState.open[id] = !bkState.open[id]; render(); }
// 130 (8 Dec 2026, user): the test can rebuild a batch you choose (besides the latest closed one); its Restore certificate is the evidence
function bkRestore(){
  const list = (labCache['/backups'] || {}).closed_batches || [];
  openModal({ title: 'Run a restore test', size: 'narrow',
    body: `<p class="small">The newest backup is loaded into a separate copy, checked, and the copy is deleted. The live data is never touched. It takes a few minutes; this page shows each step.</p>
      <p class="small">The test rebuilds the batch report of the latest closed batch from the backup. You can name one more batch to rebuild, for example one you know well:</p>
      <div class="field"><label for="bkBatch">Batch to rebuild (optional)</label><select class="inp" id="bkBatch"><option value="">Only the latest closed batch</option>
        ${list.map(b => `<option value="${esc(b.request_no)}">${esc(b.request_no)} - ${esc(b.product_name)} ${esc(b.batch_no)} (${esc(b.stage || '')})</option>`).join('')}</select></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="bkGo">Run it</button>` });
  const btn = $('#bkGo');
  if (btn) btn.onclick = async () => {
    btn.disabled = true;
    try { await labPost('/backups/restore', { request_no: ($('#bkBatch') || {}).value || '' }); document.querySelectorAll('.overlay').forEach(o => o.remove());
      toast('Restore test asked', 'The server starts it within a minute; the steps show here.', 'ok'); bkState.tab = 'restore'; labRefresh(); }
    catch (e) { btn.disabled = false; toast('Could not start it', e.message, 'err'); }
  };
}
function bkCertBtn(r){ return r.kind.startsWith('restore_') && ['ok', 'failed'].includes(r.status) ? `<button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();go('/backups/certificate/${r.id}')">${I.doc || ''} Restore certificate</button>` : ''; }

/* ---- the Restore certificate: what was restored, from which file, and the proof, on one printable page ---- */
const RC_FP = 'How the comparison works: when the nightly backup is made, the server reads every row of each QSync table and turns it into a short code, its fingerprint (any change to any row gives a different code). After the restore, the same is done on the restored copy. Equal codes mean every row came back exactly as it was backed up.';
function viewRestoreCert(id){
  const d = labGet('/backups/evidence?id=' + id);
  if (!d) return labWait('Restore certificate', 'Administration');
  if (d.error) return labFail('Restore certificate', 'Administration', d.error);
  const r = d.run, det = r.details || {}, bk = det.backup || {}, cmp = det.compare || [], reps = det.reports || [], nw = det.newest || {}, ch = det.chromatogram || null;
  const mods = det.modules_restored || {}, diff = cmp.filter(c => !c.same).length;
  const dur = r.started_at && r.finished_at ? Math.max(1, Math.round((new Date(r.finished_at) - new Date(r.started_at)) / 60000)) + ' min' : '--';
  const ok = r.status === 'ok';
  const body = `
    <div class="notice ${ok ? 'info' : 'warn'}" style="margin-bottom:12px"><div><b>${ok ? 'PASSED' : r.status === 'failed' ? 'FAILED' : 'NOT FINISHED'}:</b> ${esc(r.message || '')}</div></div>
    <h4>1. The backup that was restored</h4>
    <table class="kv"><tr><th>Backup file</th><td class="mono">${esc(bk.file || r.backup_file || '--')}</td><th>Made</th><td>${bk.made_at ? fmtDateTime(bk.made_at) : '--'}</td></tr>
      <tr><th>Size</th><td>${bk.size_bytes ? fmtBytes(bk.size_bytes) : '--'}</td><th>Kept at</th><td class="small">${esc(bk.location || '--')}</td></tr>
      <tr><th>File checksum (SHA-256)</th><td colspan="3" class="mono small">${esc(bk.sha256 || '--')}</td></tr></table>
    <h4>2. The restore</h4>
    <table class="kv"><tr><th>Test</th><td>${esc(BK_KIND[r.kind] || r.kind)} #${esc(r.id)}${r.requested_by ? ', asked by ' + esc(r.requested_by) : ''}</td><th>Restored into</th><td class="mono small">${esc(det.scratch || 'a separate scratch database')} (deleted after the test)</td></tr>
      <tr><th>Started</th><td>${fmtDateTime(r.started_at)}</td><th>Finished</th><td>${fmtDateTime(r.finished_at)} (${dur})</td></tr></table>
    ${Object.keys(mods).length ? `<table class="summary"><tr><th>Module</th><th>Tables restored</th><th>Rows restored</th></tr>${Object.entries(mods).map(([m, x]) => `<tr><td>${esc(m)}</td><td>${x.tables}</td><td>${Number(x.rows).toLocaleString()}</td></tr>`).join('')}</table>` : ''}
    <h4>3. The backup is recent: the newest records it holds</h4>
    ${Object.keys(nw).length ? `<table class="kv">
      ${nw.request_no ? `<tr><th>Newest test request</th><td>${esc(nw.request_no)} - ${esc(nw.request_product || '')} ${esc(nw.request_batch || '')}</td><th>Raised</th><td>${fmtDateTime(nw.request_at)}</td></tr>` : ''}
      ${nw.audit_at ? `<tr><th>Newest QSync audit entry</th><td>${esc(nw.audit_what || '')}</td><th>At</th><td>${fmtDateTime(nw.audit_at)}</td></tr>` : ''}
      ${nw.result_at ? `<tr><th>Newest result recorded</th><td>${esc(nw.result_what || '')}</td><th>At</th><td>${fmtDateTime(nw.result_at)}</td></tr>` : ''}</table>` : '<p class="small muted">Not recorded by this test.</p>'}
    <h4>4. Batch reports rebuilt from the restored copy</h4>
    ${reps.length ? `<table class="summary"><tr><th>Batch</th><th>Tests</th><th>Results</th><th>Rebuilt</th><th>Same data as live</th><th class="no-print"></th></tr>
      ${reps.map(x => { const ev = (d.evidence || []).find(v => v.label.startsWith(x.request_no)); return `<tr><td>${esc(x.request_no)} - ${esc(x.product_name)} ${esc(x.batch_no)}${x.chosen ? ' <span class="badge b-brand">chosen</span>' : ''}</td>
        <td>${x.tests}</td><td>${x.results}</td><td>${x.built === false ? 'No' : 'Yes'}</td><td>${x.same ? 'Yes' : '<b style="color:var(--danger)">No</b>'}</td>
        <td class="no-print">${ev ? `<a class="btn btn-ghost btn-sm" href="#/backups/report/${ev.id}">Open the report rebuilt from the backup</a>` : ''}</td></tr>`; }).join('')}</table>
      <p class="tiny muted">Each report is built from the restored copy alone and kept with this test, so it can be opened and printed after the copy is deleted. "Same data as live": the batch's request, tests and results in the copy are identical to the live ones.</p>` : '<p class="small muted">No closed batch to rebuild.</p>'}
    <h4>5. A chromatogram file from the backup</h4>
    ${ch ? `<table class="kv"><tr><th>File</th><td>${esc(ch.file_name || '--')}${ch.analysis_id ? ' (worksheet #' + esc(ch.analysis_id) + ')' : ''}</td><th>Found in the backup</th><td>${ch.checked === false ? 'Not checked' : ch.found ? 'Yes' + (ch.size_bytes ? ', ' + fmtBytes(ch.size_bytes) : '') : '<b style="color:var(--danger)">No</b>'}</td></tr>
      <tr><th>Fingerprint when uploaded</th><td colspan="3" class="mono small">${esc(ch.sha256_recorded || '--')}</td></tr>
      <tr><th>Fingerprint of the restored file</th><td colspan="3" class="mono small">${esc(ch.sha256_restored || '--')} ${ch.same === true ? '<span class="badge b-ok">identical</span>' : ch.same === false ? '<span class="badge b-danger">different</span>' : ''}</td></tr></table>
      ${ch.note ? `<p class="tiny muted">${esc(ch.note)}</p>` : ''}` : '<p class="small muted">Not checked by this test.</p>'}
    <h4>6. Every QSync table compared with the backup</h4>
    <p class="small">${cmp.length} tables compared with ${esc(det.basis || 'the backup')}: ${diff ? `<b style="color:var(--danger)">${diff} differ</b>` : '<b>all identical</b>'}.</p>
    ${cmp.length ? `<table class="summary"><tr><th>QSync table</th><th>Rows at the backup</th><th>Rows restored</th><th>Same content</th></tr>
      ${cmp.map(c => `<tr><td class="mono small">${esc(c.table)}</td><td>${c.rows_backup ?? '--'}</td><td>${c.rows_restored ?? '--'}</td><td>${c.same ? 'Yes' : '<b style="color:var(--danger)">No</b>'}</td></tr>`).join('')}</table>` : ''}
    <p class="tiny muted">${esc(RC_FP)}</p>
    <h4>7. Steps, as the server wrote them</h4>
    <ol class="small" style="padding-left:18px">${(r.steps || []).map(s => `<li>${fmtDateTime(s.at)} - ${esc(s.text)}</li>`).join('')}</ol>
    <h4>Verified by QA</h4>
    <div class="sign-grid"><div class="sign-box"><div class="tiny muted">Name</div><div style="height:26px"></div></div><div class="sign-box"><div class="tiny muted">Signature and date</div><div style="height:26px"></div></div></div>`;
  return { title: 'Restore certificate', crumb: 'Administration',
    html: pageHead(`Restore certificate #${esc(r.id)}`, 'The evidence of one restore test',
      `<button class="btn btn-primary" onclick="window.print()">${I.print} Print / save as PDF</button><a class="btn btn-ghost" href="#/backups">Back</a>`)
      + reportFrame('QSync Backup Restoration Certificate', 'SOP QCD 048, 6.10', body, 'Quality Assurance Department') };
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
  signDialog({ title: 'QSync go-live (one-off)', sub: 'Backup e-mail to the QC and QA Managers, Form-02 reminder to QA', ok: 'Go live',
    meaning: 'The QC and QA Managers start getting the daily QSync backup e-mail, and QA gets a daily reminder to verify Form-02. Then this button and its access line are removed.',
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
