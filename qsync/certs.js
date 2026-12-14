/* ============================================================ Certificates (135, user round 11 Dec 2026) ============================================================
 * Certificate of Analysis (any stage) and Batch Release Certificate (Finished Product) of a CLOSED batch (approved by the QA Manager).
 * CoA: built from the batch's results and the sign-offs already on it (Prepared = the QC Supervisor who checked, Reviewed = the QC Manager,
 *      Approved = the QA Manager); the number OKL/QC/<CoA code>/<yy>/<nnn> is given once ("Make the CoA").
 * BRC: QA Officer prepares (certificate no., released quantity, release date) and signs, a QA Supervisor reviews, the QA Manager approves.
 * Each prints as the system copy (names and dates of the electronic sign-offs) or as a paper copy with blank spaces to sign by hand.
 * The server (okl_qcl_certs / _coa_issue / _brc_save / _brc_decide) checks every rule; this file only shows and asks.
 */
const COA_FORMAT_NO = 'OKL/QCD/048/A2-00';
const BRC_FORMAT_NO = 'OKL/QAD/010/A2-00';
const COA_STAGE_TITLE = { 'Finished Product': 'Finished Product', 'Granulation': 'Granules', 'Mixing': 'Bulk', 'Compression': 'Core Tablets' };
const BRC_TEXT = 'This is to certify that a batch of this product has been manufactured, including packaging and testing (Quality Control) at our Manufacturing location '
  + 'in full compliance with the cGMP requirements of the Regulatory authority and with the authorized Batch Manufacturing Record, Packaging Record, Method of Analysis and '
  + 'Finished product specification. All the operational steps were scrutinized and approved. The batch manufacturing, packaging and analysis record were reviewed prior to '
  + 'release of the batch for distribution and found to be in compliance with the approved finished product specification.';
let certPaper = false;   // the paper copy: blank spaces to sign by hand

const ddmmyyyy = v => { if (!v) return ''; const d = new Date(String(v).length === 10 ? v + 'T12:00:00' : v); return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { timeZone: 'Africa/Lagos' }); };
function certGet(id){ return labGet('/certificates?id=' + id); }
function certNav(id, here, d){
  const r = (d && d.request) || {}, b = (key, href, label) => key === here ? `<span class="btn btn-ink" aria-current="page">${label}</span>` : `<a class="btn btn-ghost" href="${href}">${label}</a>`;
  return `<button class="btn btn-primary" onclick="window.print()">${I.print} Print / save as PDF</button>
    <label class="small no-print" style="display:inline-flex;gap:6px;align-items:center;margin:0 6px" title="Blank spaces to sign by hand, for the paper file">
      <input type="checkbox" ${certPaper ? 'checked' : ''} onchange="certPaper=this.checked;render()"> Paper copy</label>
    ${b('coa', '#/coa/' + id, 'Certificate of Analysis')}${r.stage === 'Finished Product' ? b('brc', '#/brc/' + id, 'Batch Release Certificate') : ''}
    ${canOpen('/lab/detail/' + id) ? `<a class="btn btn-ghost" href="#/lab/detail/${id}">${I.doc} Reports</a>` : ''}
    <a class="btn btn-ghost" href="#/requests">${I.chevL} Back to requests</a>`;
}
// one signature box: the system copy shows who signed electronically and when; the paper copy a line to sign on
function certSign(label, role, people){
  const done = (people || []).filter(p => p && p.name);
  const line = `<div class="cert-line">(Sign/ Date) ..............................</div>`;
  return `<div class="cert-sign"><div class="cert-sign-l">${esc(label)}</div><div class="cert-sign-r">${esc(role)}</div>
    ${certPaper ? line : done.length ? done.map(p => `<div class="cert-signed">${esc(p.name)}<div class="tiny">${p.title ? esc(p.title) + ' - ' : ''}signed electronically ${esc(fmtDateTime(p.at))}</div></div>`).join('')
      : `<div class="cert-unsigned">Not signed yet</div>${line}`}</div>`;
}
// "who has signed, who has not": under every certificate, on screen and on the printed copy
function certSignState(list){
  return `<div class="cert-state">${list.map(([what, p]) => `${esc(what)}: ${p && p.name ? `<b>${esc(p.name)}</b> ${esc(fmtDateTime(p.at))}` : '<b>not signed yet</b>'}`).join(' &middot; ')}
    <div class="tiny">Electronic sign-offs in QSync (user name and password).${certPaper ? ' Paper copy: sign by hand in the spaces above.' : ''}</div></div>`;
}
function certHead(title, docNo, plain){
  return `<div class="cert-head"><img src="../logo.png" alt="" class="cert-logo"><div class="cert-co"><div class="cert-name">${plain ? 'ORANGE KALBE LIMITED' : 'Orange Kalbe Ltd.'}</div>
      <div class="cert-addr">${plain ? 'Plot 66/68 Town Planning, Ilupeju, Lagos' : '66/68, Town Planning Way, Ilupeju, Lagos, Nigeria.'}</div></div>
      <div class="cert-docno">${esc(docNo)}</div></div><div class="cert-title">${esc(title)}</div>`;
}
function certNotices(d, kind){
  const out = [];
  if (!d.closed) out.push(`The ${kind} is made once the batch is closed (approved by the QA Manager). Now: <b>${esc(labStatusText(d.request.status))}</b>.`);
  if (kind === 'CoA' && d.product.missing.length) out.push(`Product details missing: <b>${esc(d.product.missing.join(', '))}</b>. A QC or QA Supervisor fills them in Lab master data > Products and specs > ${esc(d.product.name || '')} (the QC Manager approves).`
    + (canOpen('/lab/master') ? ` <a href="#/lab/master" onclick="mdTab='products';mdProduct=${Number(d.product.id) || 'null'}">Open the product</a>` : ''));
  return out.map(t => `<div class="notice warn no-print" style="margin-bottom:12px">${I.info} <span>${t}</span></div>`).join('');
}

/* ---------------- Certificate of Analysis ---------------- */
function viewCoa(id){
  const d = certGet(id);
  if (!d) return labWait('Certificate of Analysis', 'QSync');
  if (d.error) return labFail('Certificate of Analysis', 'QSync', d.error);
  const r = d.request, c = d.coa;
  let action = '';
  if (!c && d.can.coa) action = `<div class="notice no-print" style="margin-bottom:12px">${I.info} <span>No CoA number yet. Making the CoA gives it the next number of ${esc(d.product.name)}
      (OKL/QC/${esc(d.product.coa_code || '')}/${esc(String(d.coa_year).padStart(2, '0'))}/...). Everything on it comes from the batch and its sign-offs.
      <button class="btn btn-primary btn-sm" style="margin-left:8px" onclick="coaIssue(${id})">Make the CoA</button></span></div>`;
  else if (!c && d.closed && !d.product.missing.length) action = `<div class="notice no-print" style="margin-bottom:12px">${I.info} <span>Not made yet: a QC Supervisor, the QC Manager or QA makes it (it then gets its number).</span></div>`;
  const body = d.closed && !d.product.missing.length ? coaSheet(d) : '';
  return { title: `Certificate of Analysis - ${r.request_no}`, crumb: 'QSync',
    html: `${pageHead(`${esc(r.request_no)} - Certificate of Analysis`, `${esc(r.product_name)} - batch <span class="mono">${esc(r.batch_no)}</span> - ${esc(r.stage)}${c ? ' - <b>' + esc(c.cert_no) + '</b>' : ''}`, certNav(id, 'coa', d))}
      ${certNotices(d, 'CoA')}${action}${body}` };
}
function coaSheet(d){
  const r = d.request, p = d.product, c = d.coa || {};
  // the order of the paper CoA (OKL/QCD/048/A2-00): appearance, weight per mL, the other IPQA checks, pH, viscosity, then the QC tests, microbiology last
  const qcRank = { density: 2, ph: 4, identification: 6, assay: 7, dissolution: 8, content_uniformity: 9, weight_variation: 9 };
  const rows = (r.results || []).slice().sort((a, b) => (qcRank[a.result_name] ?? 10) - (qcRank[b.result_name] ?? 10) || String(testOfResult(a.result_name)).localeCompare(String(testOfResult(b.result_name)))
    || String(a.api || '').localeCompare(String(b.api || '')));
  const chem = rows.filter(x => x.result_name !== 'microbiology'), micro = rows.filter(x => x.result_name === 'microbiology');
  const qcHas = n => rows.some(x => x.result_name === n);
  const isDesc = n => /^(description|appearance)$/i.test(n);
  const ipqa = (d.ipqa || []).filter(x => !(/^ph$/i.test(x.name) && qcHas('ph')) && !(/density|weight per ml/i.test(x.name) && qcHas('density')));
  const lines = ipqa.map((x, i) => ({ test: isDesc(x.name) ? 'Appearance' : x.name, sub: '', spec: x.spec, res: x.result, pass: x.status !== 'fail',
      rank: isDesc(x.name) ? 0 : /^ph$/i.test(x.name) ? 4 : /viscosity/i.test(x.name) ? 5 : 3, ord: i }))
    .concat(chem.map((x, i) => { const test = testOfResult(x.result_name);
      return { test: x.result_name === 'density' ? 'Weight per mL (Density)' : test, sub: ['ph', 'density'].includes(x.result_name) || x.api === test ? '' : (x.api || ''), spec: specShown(x), res: resShown(x, true), pass: x.pass === true, rank: qcRank[x.result_name] ?? 10, ord: 1000 + i }; }))
    .sort((a, b) => a.rank - b.rank || a.ord - b.ord);
  let n = 0;   // as on paper: every row counts, the number shows on the first row of a test (Identification 6, 7, 8 -> Assay 9)
  const block = lines.map((x, i) => {
    const first = i === 0 || lines[i - 1].test !== x.test; n++;
    let span = 1; if (first) while (i + span < lines.length && lines[i + span].test === x.test) span++;
    const one = first && span === 1 && !x.sub;
    return `<tr>${first ? `<td rowspan="${span}" class="cert-sr">${n}.</td><td rowspan="${span}"${one ? ' colspan="2"' : ''}>${esc(x.test)}</td>` : ''}${one ? '' : `<td>${esc(x.sub)}</td>`}
      <td>${esc(x.spec || '')}</td><td>${esc(x.res || '')}</td></tr>`; }).join('');
  const counts = micro.filter(x => /count/i.test(x.api || '')), organisms = micro.filter(x => !/count/i.test(x.api || ''));
  const mrow = x => `<tr><td></td><td>${esc(x.api || '')}</td><td colspan="2">${esc(specShown(x))}</td><td>${esc(resShown(x, true))}</td></tr>`;
  const microHtml = micro.length ? `<tr><td class="cert-sr">${n + 1}.</td><td colspan="4"><b>Microbial Limit Test</b></td></tr>${counts.map(mrow).join('')}
      ${organisms.length ? `<tr><td></td><td colspan="4"><b>Test for Specified microorganisms</b></td></tr>${organisms.map(mrow).join('')}` : ''}` : '';
  const allPass = rows.length && rows.every(x => x.pass === true) && ipqa.every(x => x.status !== 'fail') && r.qc_decision === 'released';
  const remark = allPass ? 'complies' : 'does not comply';
  const kv = (k, v) => `<th>${esc(k)}</th><td>${v ? esc(v) : ''}</td>`;
  const checkers = (r.checkers || []).map(x => ({ name: x.name, title: x.title, at: x.at }));
  const qcm = { name: r.qc_manager, at: r.qc_manager_signed_at, title: (r.titles || {}).qc_manager }, qam = { name: r.qa_manager, at: r.qa_manager_signed_at, title: (r.titles || {}).qa_manager };
  return `<div class="sheet cert">${certHead('CERTIFICATE OF ANALYSIS FOR ' + (COA_STAGE_TITLE[r.stage] || r.stage).toUpperCase(), COA_FORMAT_NO)}
    <table class="cert-kv"><tr><th>Composition</th><td colspan="3" style="white-space:pre-wrap">${esc(p.composition || '')}</td></tr>
      <tr><th>Product Name</th><td colspan="3">${esc(r.product_name)}</td></tr>
      <tr>${kv('Batch No.', r.batch_no)}${kv('Q.C No.', r.qc_number)}</tr>
      <tr>${kv('Batch Size', r.batch_size ? (Number(r.batch_size) ? Number(r.batch_size).toLocaleString('en-GB') : r.batch_size) + ' ' + (r.batch_size_unit || '') : '')}${kv('Mfg. Date', fmtMonthYear(r.mfg_date))}</tr>
      <tr>${kv('Packaging', p.packaging)}${kv('Exp. Date', fmtMonthYear(r.exp_date))}</tr>
      <tr>${kv('CoA No.', c.cert_no || '')}${kv('Date of Release', ddmmyyyy(d.closed_at))}</tr></table>
    <table class="cert-res"><tr><th style="width:44px">Sr. No.</th><th colspan="2">Test</th><th>Specification</th><th style="width:130px">Results</th></tr>
      ${block}${microHtml}
      ${!lines.length && !micro.length ? '<tr><td colspan="5">No results on this batch.</td></tr>' : ''}</table>
    <p class="cert-remark"><b>Remark:</b> The above referred product <b>${remark}</b> to approved specifications.</p>
    <div class="cert-signs">${certSign('Prepared By', 'QC Supervisor/Designee', checkers)}${certSign('Reviewed By', 'QC Manager', [qcm])}${certSign('Approved By', 'QA Manager', [qam])}</div>
    ${certSignState([['Prepared (checked)', checkers[0] ? { name: checkers.map(x => x.name).join(', '), at: checkers[checkers.length - 1].at } : null], ['Reviewed', qcm], ['Approved', qam]])}
    ${c.cert_no ? `<div class="cert-foot">CoA ${esc(c.cert_no)} made in QSync by ${esc(c.prepared_by || '')} on ${esc(fmtDateTime(c.prepared_at))}</div>` : ''}
    <div class="cert-tag">Quality for better health and life</div></div>`;
}
async function coaIssue(id){
  const d = labCache['/certificates?id=' + id]; if (!d) return;
  const send = async extra => { const res = await labPost('/coa/issue', Object.assign({ id }, extra || {})); toast('CoA made', res.cert_no || '', 'ok'); labRefresh(); };
  if (!d.coa_first) { try { await send(); } catch (e) { toast('Could not make the CoA', e.message, 'err'); } return; }
  openModal({ title: 'First CoA of ' + d.product.name + ' in 20' + String(d.coa_year).padStart(2, '0'), sub: 'So the numbers go on from the paper CoAs', size: 'narrow',
    body: `<div class="field"><label for="coaLast">Number of the last paper CoA of ${esc(d.product.name)} this year (e.g. 65 for OKL/QC/${esc(d.product.coa_code)}/${esc(String(d.coa_year).padStart(2, '0'))}/065; 0 if none)</label>
      <input class="inp" id="coaLast" inputmode="numeric" maxlength="4"></div><div class="err-msg hide" id="coaErr" style="color:var(--danger);font-size:12.5px"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="coaOk">Make the CoA</button>`,
    onMount: (w, close) => { const inp = $('#coaLast', w); setTimeout(() => inp.focus(), 30);
      $('#coaOk', w).onclick = async () => { const err = $('#coaErr', w); err.classList.add('hide');
        if (!/^\d{1,4}$/.test(inp.value.trim())) { err.textContent = 'Enter a number (0 if none).'; err.classList.remove('hide'); return; }
        try { await send({ last_paper_no: inp.value.trim() }); close(); } catch (e) { err.textContent = e.message; err.classList.remove('hide'); } }; } });
}

/* ---------------- Batch Release Certificate ---------------- */
function viewBrc(id){
  const d = certGet(id);
  if (!d) return labWait('Batch Release Certificate', 'QSync');
  if (d.error) return labFail('Batch Release Certificate', 'QSync', d.error);
  const r = d.request, c = d.brc;
  const st = !c ? 'Not prepared yet' : { prepared: 'Prepared: waiting for a QA Supervisor (review)', reviewed: 'Reviewed: waiting for the QA Manager (approval)', approved: 'Approved', returned: 'Returned to the QA Officer' }[c.status] || c.status;
  const acts = [];
  if (d.can.brc_prepare) acts.push(`<button class="btn btn-primary btn-sm" onclick="brcPrepare(${id})">${!c ? 'Prepare and sign' : c.status === 'returned' ? 'Correct and sign again' : 'Change and sign again'}</button>`);
  if (d.can.brc_review) acts.push(`<button class="btn btn-primary btn-sm" onclick="brcDecide(${id})">Review and sign</button>`);
  if (d.can.brc_approve) acts.push(`<button class="btn btn-primary btn-sm" onclick="brcDecide(${id})">Approve and sign</button>`);
  const notFp = r.stage !== 'Finished Product' ? `<div class="notice warn" style="margin-bottom:12px">${I.info} <span>A Batch Release Certificate is for Finished Product only.</span></div>` : '';
  const state = d.closed && !notFp ? `<div class="notice no-print" style="margin-bottom:12px">${I.info} <span><b>${esc(st)}</b>${c && c.status === 'returned' ? ` by ${esc(c.returned_by)}: ${esc(c.return_reason || '')}` : ''}.
      ${!c && !d.can.brc_prepare ? ' A QA Officer prepares it (sign-off "QA Officer" in Users).' : ''} ${acts.join(' ')}</span></div>` : '';
  return { title: `Batch Release Certificate - ${r.request_no}`, crumb: 'QSync',
    html: `${pageHead(`${esc(r.request_no)} - Batch Release Certificate`, `${esc(r.product_name)} - batch <span class="mono">${esc(r.batch_no)}</span>${c && c.cert_no ? ' - <b>' + esc(c.cert_no) + '</b>' : ''}`, certNav(id, 'brc', d))}
      ${notFp}${notFp ? '' : certNotices(d, 'BRC')}${state}${d.closed && !notFp ? brcSheet(d) : ''}` };
}
function brcSheet(d){
  const r = d.request, c = d.brc || {};
  const signed = c.status && c.status !== 'returned';
  const prep = signed ? { name: c.prepared_by, at: c.prepared_at, title: c.prepared_title } : null;
  const rev = c.reviewed_by ? { name: c.reviewed_by, at: c.reviewed_at, title: c.reviewed_title } : null, app = c.approved_by ? { name: c.approved_by, at: c.approved_at, title: c.approved_title } : null;
  const size = r.batch_size ? (Number(r.batch_size) ? Number(r.batch_size).toLocaleString('en-GB') : r.batch_size) + ' ' + (r.batch_size_unit || '') : '';
  return `<div class="sheet cert cert-brc">${certHead('BATCH RELEASE CERTIFICATE', '', true)}
    <p><b>Certificate No.:</b> ${esc(c.cert_no || '')}</p>
    <p class="cert-text">"${esc(BRC_TEXT)}"</p>
    <table class="cert-kv brc"><tr><th>Name of Product</th><td>${esc(r.product_name)}</td></tr><tr><th>Batch Number</th><td>${esc(r.batch_no)}</td></tr>
      <tr><th>Batch Size</th><td>${esc(size)}</td></tr><tr><th>Mfg. Date</th><td>${esc(fmtMonthYear(r.mfg_date))}</td></tr><tr><th>Exp. Date</th><td>${esc(fmtMonthYear(r.exp_date))}</td></tr>
      <tr><th>Total Released Quantity</th><td>${esc(c.qty_text || '')}</td></tr><tr><th>Release Date</th><td>${esc(ddmmyyyy(c.release_date))}</td></tr></table>
    <div class="cert-signs">${certSign('Prepared By QA:', 'QA Officer', [prep])}${certSign('Reviewed By: QA', 'QA Supervisor / Assistant QA Manager', [rev])}${certSign('Approved By: QA', 'QA Manager', [app])}</div>
    ${certSignState([['Prepared', prep], ['Reviewed', rev], ['Approved', app]])}
    <div class="cert-foot brc">Format No.: ${BRC_FORMAT_NO}</div></div>`;
}
function brcPrepare(id){
  const d = labCache['/certificates?id=' + id]; if (!d) return;
  const c = d.brc || {}, units = d.units || [], today = new Date(Date.now() + 3600e3).toISOString().slice(0, 10);
  const opt = (sel, blank) => (blank ? '<option value="">--</option>' : '') + units.concat(sel && !units.includes(sel) ? [sel] : []).map(u => `<option ${u === sel ? 'selected' : ''}>${esc(u)}</option>`).join('');
  signDialog({ title: 'Batch Release Certificate - ' + d.request.product_name + ' ' + d.request.batch_no, sub: 'You prepare it as QA Officer; a QA Supervisor reviews it, the QA Manager approves it.', ok: 'Sign as prepared', size: 'narrow',
    meaning: 'You sign that these figures are right. Changing them later (before the review) means signing again.',
    body: `<div class="field"><label for="brNo">Certificate number</label><input class="inp" id="brNo" maxlength="40" value="${esc(c.cert_no || d.brc_suggest || '')}"></div>
      <div class="field"><label>Total released quantity</label><div style="display:flex;gap:8px"><input class="inp" id="brQ1" inputmode="numeric" style="max-width:120px" value="${esc(c.qty1 != null ? c.qty1 : '')}" placeholder="e.g. 384">
        <select class="inp" id="brU1">${opt(c.unit1 || units[0], false)}</select></div>
        <div style="display:flex;gap:8px;margin-top:6px"><span class="small" style="align-self:center">and</span><input class="inp" id="brQ2" inputmode="numeric" style="max-width:120px" value="${esc(c.qty2 != null ? c.qty2 : '')}" placeholder="optional">
        <select class="inp" id="brU2">${opt(c.unit2 || '', true)}</select></div><div class="hint">e.g. 384 Master Box and 1 Doo. The QA Manager keeps the units in Lab master data > Lists.</div></div>
      <div class="field"><label for="brDate">Release date</label><input class="inp" id="brDate" type="date" max="${today}" value="${esc(c.release_date || today)}"></div>`,
    submit: async ({ password, wrap }) => {
      await labPost('/brc/save', { id, password, cert_no: $('#brNo', wrap).value.trim(), qty1: $('#brQ1', wrap).value.trim(), unit1: $('#brU1', wrap).value,
        qty2: $('#brQ2', wrap).value.trim(), unit2: $('#brU2', wrap).value, release_date: $('#brDate', wrap).value });
      toast('BRC prepared', 'Sent to the QA Supervisors for review', 'ok'); labRefresh();
    } });
}
function brcDecide(id){
  const d = labCache['/certificates?id=' + id]; if (!d || !d.brc) return;
  const c = d.brc, review = c.status === 'prepared';
  signDialog({ title: (review ? 'Review' : 'Approve') + ' the Batch Release Certificate', sub: `${d.request.product_name} batch ${d.request.batch_no} - ${c.cert_no}: ${c.qty_text}, released ${ddmmyyyy(c.release_date)}`,
    ok: review ? 'Sign as reviewed' : 'Sign as approved', alternate: 'Return to the QA Officer', size: 'narrow',
    meaning: review ? 'You sign as QA Supervisor that you checked the certificate against the batch record.' : 'You approve the release of this batch as QA Manager.',
    body: `<p class="small">Prepared by <b>${esc(c.prepared_by)}</b> ${esc(fmtDateTime(c.prepared_at))}${c.reviewed_by ? `, reviewed by <b>${esc(c.reviewed_by)}</b> ${esc(fmtDateTime(c.reviewed_at))}` : ''}.</p>`,
    reason: 'Comment (needed to return it)',
    submit: async ({ password, reason, alternate }) => {
      if (alternate && !reason) throw new Error('Say why it is returned.');
      await labPost('/brc/decide', { id, password, decision: alternate ? 'return' : 'sign', reason });
      toast(alternate ? 'BRC returned' : review ? 'BRC reviewed' : 'BRC approved', alternate ? 'The QA Officer is told by e-mail' : review ? 'Sent to the QA Manager' : c.cert_no, 'ok'); labRefresh();
    } });
}

/* ---------------- Lab master data > Lists (QA Manager) ---------------- */
function mdListsBody(d){
  const list = ((d.lists || {}).release_unit) || [], ed = hasLabRole('qa_manager') || !!(S.me && S.me.is_admin);
  const on = list.filter(x => x.active), off = list.filter(x => !x.active);
  return `<div class="card"><div class="card-h"><div><h3>Units of the released quantity</h3><div class="sub">The units a QA Officer picks on a Batch Release Certificate ("384 Master Box and 1 Doo"). Changed by the QA Manager; a unit taken out stays on the certificates that used it.</div></div>
      ${ed ? `<button class="btn btn-primary btn-sm" onclick="mdListsEdit()">${I.edit} Change</button>` : ''}</div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>Unit</th><th>Last change</th></tr></thead><tbody>
      ${on.map((x, i) => `<tr><td>${i + 1}</td><td class="strong">${esc(x.value)}</td><td class="small muted">${x.updated_by ? esc(x.updated_by) + ' ' + esc(fmtDateTime(x.updated_at)) : 'Set up by the system'}</td></tr>`).join('')}
      ${off.map(x => `<tr class="muted"><td></td><td>${esc(x.value)} <span class="badge b-slate">Not offered</span></td><td class="small">${x.updated_by ? esc(x.updated_by) + ' ' + esc(fmtDateTime(x.updated_at)) : ''}</td></tr>`).join('')}
    </tbody></table></div></div>`;
}
function mdListsEdit(){
  const d = labCache['/masterdata']; if (!d) return;
  const on = (((d.lists || {}).release_unit) || []).filter(x => x.active).map(x => x.value);
  openModal({ title: 'Units of the released quantity', sub: 'One per line, in the order they are offered', size: 'narrow',
    body: `<div class="field"><label for="luVals">Units (singular, e.g. Master Box)</label><textarea class="inp" id="luVals" rows="7">${esc(on.join('\n'))}</textarea>
      <div class="hint">A unit taken out is no longer offered; certificates that used it keep it.</div></div><div class="err-msg hide" id="luErr" style="color:var(--danger);font-size:12.5px"></div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="luOk">Save</button>`,
    onMount: (w, close) => { $('#luOk', w).onclick = async () => { const err = $('#luErr', w); err.classList.add('hide');
      try { await labPost('/lists/save', { list: 'release_unit', values: $('#luVals', w).value.split('\n').map(s => s.trim()).filter(Boolean) }); close(); toast('Saved', 'Units of the released quantity', 'ok'); labRefresh(); }
      catch (e) { err.textContent = e.message; err.classList.remove('hide'); } }; } });
}

route('/coa/:id', p => viewCoa(p.id));
route('/brc/:id', p => viewBrc(p.id));
