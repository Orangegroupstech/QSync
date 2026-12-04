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
function rvItemsHtml(items, answers, ro){
  return items.map((it, i) => {
    const a = answers[it.key] || {};
    const head = `<div class="strong" style="margin-bottom:4px">${i + 1}. ${esc(it.question)}</div>${it.detail ? `<div class="tiny muted" style="margin-bottom:6px">In the records: ${esc(it.detail)}${it.link ? ` · <a href="${esc(it.link)}" target="_blank" rel="noopener">look</a>` : ''}</div>` : ''}`;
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
function rvPrint(id){
  const r = ((labCache['/review'] || {}).reviews || []).find(x => x.id === id); if (!r) return;
  const show = items => openModal({ title: 'System review ' + fmtDate(r.period_from) + ' to ' + fmtDate(r.period_to), size: 'wide',
    body: `<div class="small" style="margin-bottom:8px">${r.status === 'signed' ? `Signed by <b>${esc(r.signed_by)}</b>${r.title ? ' (' + esc(r.title) + ')' : ''}, ${fmtDateTime(r.signed_at)}` : 'Draft'}</div>
      <div class="card">${rvItemsHtml(items, r.answers || {}, true)}<div class="card-b" style="border-top:1px solid var(--line-2)"><b>Conclusion:</b> ${esc(r.summary || '--')}</div></div>`,
    footer: `<button class="btn btn-ghost" data-close>Close</button><button class="btn btn-primary" onclick="window.print()">${I.print} Print</button>` });
  if (r.counts) show(r.counts);
  else labPost('/review/save', { action: 'items', id: r.id }).then(x => show(x.items || [])).catch(e => toast('Could not load', e.message, 'err'));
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
  clearTimeout(bkTimer); if (live) bkTimer = setTimeout(() => { if (currentPath().startsWith('/backups')) { delete labCache['/backups']; render(); } }, 5000);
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
          <div class="sub">${bkSummary(latest)}</div></div></div><div class="card-b">${bkDetails(latest)}</div></div>`
        : `<div class="card"><div class="card-b">${emptyState('clock', 'No restore test yet', 'Press Run restore test, or wait for the nightly check.')}</div></div>`}
      <div class="notice info">${I.info}<div>Form-02 (QSync Backup and Restoration Verification Log) is filled automatically, one row a day, in the Google Sheet${d.form02_sheet ? ` (<a href="https://docs.google.com/spreadsheets/d/${esc(d.form02_sheet)}" target="_blank" rel="noopener">open Form-02</a>)` : ''}. QA verifies each row from the evidence in History and types their name in the Sheet.
        The daily QSync backup e-mail goes to: ${esc(((d.email_roles || []).map(x => x.replace(/_/g, ' ')).join(', ')) || '--')} and the admins.${d.golive_done ? '' : ' The QC and QA Managers are added at go-live.'}</div></div>`;
  } else {
    const kinds = [['', 'All'], ['nightly', 'Nightly backups'], ['restore', 'Restore tests']];
    const list = runs.filter(r => !bkState.kind || (bkState.kind === 'nightly' ? r.kind === 'nightly' : r.kind.startsWith('restore_')));
    body = `<div class="row" style="gap:8px;margin-bottom:10px;flex-wrap:wrap">${kinds.map(([k, l]) => `<button class="btn btn-sm ${bkState.kind === k ? 'btn-primary' : 'btn-ghost'}" onclick="bkState.kind='${k}';render()">${l}</button>`).join('')}</div>
      ${list.length ? `<div class="card" style="margin-bottom:14px"><div class="tbl-wrap"><table class="tbl"><thead><tr><th style="width:28px"></th><th>When</th><th>What</th><th>Result</th><th>Summary</th></tr></thead><tbody>
        ${list.map(r => { const o = !!bkState.open[r.id];
          return `<tr class="clickable" onclick="bkToggle(${r.id})"><td>${o ? '&#9662;' : '&#9656;'}</td><td class="small">${fmtDateTime(r.started_at || r.requested_at)}</td><td class="small">${esc(BK_KIND[r.kind] || r.kind)}</td><td>${bkBadge(r.status)}</td><td class="small">${bkSummary(r)}</td></tr>`
            + (o ? `<tr><td></td><td colspan="4" style="background:var(--surface-3, #f6f8f6)">${bkDetails(r)}</td></tr>` : ''); }).join('')}</tbody></table></div></div>`
        : `<div class="card" style="margin-bottom:14px"><div class="card-b">${emptyState('clock', 'Nothing recorded yet', 'The first nightly backup writes its result here.')}</div></div>`}
      ${(d.form02 || []).length ? `<div class="card"><div class="card-h"><h3>Form-02 rows</h3><div class="sub">What was written to the Sheet</div></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Sr. No.</th><th>Date</th><th>Backup verification</th><th>Restoration attempt</th><th>Completed by</th><th>Remarks</th></tr></thead><tbody>
        ${d.form02.map(f => `<tr><td>${f.sr_no}</td><td>${fmtDate(f.day)}</td><td>${esc(f.backup_status)}</td><td>${esc(f.restore_status)}</td><td>${esc(f.completed_by)}</td><td class="small muted">${esc(f.remarks || '')}</td></tr>`).join('')}</tbody></table></div></div>` : ''}`;
  }
  return { title: 'Backups and restore tests', crumb: 'Administration', keepScroll: true, html: head + body };
}
function bkToggle(id){ bkState.open[id] = !bkState.open[id]; render(); }
async function bkRestore(){
  if (!(await confirmDialog('Run a restore test?', 'The newest backup is loaded into a separate copy, compared with what it held, and the copy is deleted. The live data is never touched. It takes a few minutes; this page shows each step.', 'Run it'))) return;
  try { await labPost('/backups/restore', {}); toast('Restore test asked', 'The server starts it within a minute; the steps show here.', 'ok'); bkState.tab = 'restore'; labRefresh(); } catch (e) { toast('Could not start it', e.message, 'err'); }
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
route('/backups', () => viewBackups());
