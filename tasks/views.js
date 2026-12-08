"use strict";
/* ============================================================
   My tasks (105, 27 Nov 2026; was Production tasks): the user's own work, moved from the n8n-served pages into the console.
     To do           what is waiting today
     Daily output    Zaiki, Mintacid and Cannon PM: end-of-day cartons and downtime (was secondary-packaging-output),
                     and the Mintacid release evidence (Batch Release Certificate) for QSync
     (Review)        merged into Daily output: a day the OKL file prefilled opens with its figures (was production-report/zaiki-mintacid?t=)
     Stock reports   the RM/PM stock reports from the e-mail: check and approve (was stock-report/review)
     Targets         the daily targets (was admin/targets)
   The dashboard, the OBC pages and api/history stay where they were.
   Server: GET production-tasks/api/get?part&date, POST .../save {op}, POST .../evidence.
   ============================================================ */
const TK = { cache: {}, at: {}, loading: {}, err: {}, busy: false, day: '', draft: {}, ev: { batches: [] }, tgt: null };
const TK_API = '/webhook/production-tasks/api/';
const TK_BRANDS = [['Zaiki', 'Zaiki'], ['Mintacid', 'Mintacid'], ['Cannon PM', 'Cannon Para/Cannon PM']];
const TK_TBRANDS = ['Zaiki', 'Mintacid', 'Cannon PM'];   // OBC's (Delta Multipurpose, Gardia) stay on their own targets page
const TK_METRIC = { output: 'Output', batches_mixed: 'Batches mixed' };
const tkInfo = t => (typeof oklInfo === 'function' ? oklInfo(t) : '');
const tkToday = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
const tkDay = iso => { if (!iso) return ''; const d = new Date(String(iso).slice(0, 10) + 'T12:00:00Z'); return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); };
const tkWhen = ts => { if (!ts) return ''; return new Date(ts).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Lagos' }); };
const tkNum = v => v == null || v === '' ? '' : Number(v).toLocaleString('en-GB', { maximumFractionDigits: 2 });

function tkKey(part, q){ return part + (q ? '?' + q : ''); }
async function tkLoad(part, q){
  const k = tkKey(part, q);
  if (TK.loading[k]) return;
  TK.loading[k] = true;
  try { TK.cache[k] = await api(TK_API + 'get?part=' + part + (q ? '&' + q : '')); TK.err[k] = ''; TK.at[k] = Date.now(); }
  catch (e) { TK.err[k] = e.message; }
  TK.loading[k] = false;
  render();
}
function tkData(part, q){
  const k = tkKey(part, q);
  if (!TK.loading[k] && (!TK.cache[k] && !TK.err[k] || (TK.cache[k] && Date.now() - (TK.at[k] || 0) > 60000))) tkLoad(part, q);
  return { d: TK.cache[k], err: TK.err[k] };
}
function tkWait(title, err, part, q){
  return { title, crumb: 'My tasks', html: pageHead(title) + `<div class="card"><div class="card-b">${err
    ? `<div class="notice danger">${I.alert}<div>${esc(err)} <button class="btn btn-ghost btn-sm" id="tkRetry">Try again</button></div></div>` : '<div class="small muted">Loading...</div>'}</div></div>`,
    bind(){ const b = $('#tkRetry'); if (b) b.onclick = () => { TK.err[tkKey(part, q)] = ''; tkLoad(part, q); }; } };
}
async function tkSave(body, okMsg){
  if (TK.busy) return null;
  TK.busy = true; render();
  try {
    const r = await api(TK_API + 'save', { method: 'POST', body });
    if (okMsg) toast(okMsg[0], okMsg[1] || '', 'ok', 4500);
    TK.at = {};   // everything reloads
    return r;
  } catch (e) { toast('Not saved', e.message, 'err', 8000); return null; }
  finally { TK.busy = false; render(); }
}
// the menu's number: reviews waiting + stock reports to approve
window.TK_COUNT = () => { const h = TK.cache.home; return h ? (h.reviews || []).length + (h.stock || 0) : 0; };

/* ---------------- the output form (Daily output and Review) ---------------- */
// entries: [{brand, output_cartons (the day's total), night_cartons?, downtime: [{minutes, reason, comment, shift?}]}]; one block per brand,
// a brand left empty is not sent. Day and night shift (110, 1 Dec 2026): the form takes each shift's cartons and sends the total + the night.
const tkNumOk = v => /^\s*\d+(\.\d+)?\s*$/.test(String(v));
function tkTotal(e){
  const d = String(e.output).trim(), n = String(e.night || '').trim();
  if (!n) return d;
  if (!d) return n;
  return tkNumOk(d) && tkNumOk(n) ? String(Math.round((Number(d) + Number(n)) * 100) / 100) : 'x';   // 'x': the server says what is wrong
}
function tkEntryForm(id, entries, can){
  const by = {}; (entries || []).forEach(e => { by[e.brand] = e; });
  const draft = TK.draft[id] = TK.draft[id] || TK_BRANDS.map(([b]) => {
    const e = by[b] || {}, tot = e.output_cartons == null ? null : Number(e.output_cartons), nt = e.night_cartons == null ? null : Number(e.night_cartons);
    return { brand: b, output: tot === null ? '' : String(nt === null ? tot : Math.round((tot - nt) * 100) / 100), night: nt === null ? '' : String(nt),
             downtime: (e.downtime || []).map(x => ({ minutes: x.minutes == null ? '' : String(Number(x.minutes)), reason: x.reason || '', comment: x.comment || '', shift: x.shift === 'night' ? 'night' : 'day' })) };
  });
  const dis = can ? '' : 'disabled';
  return `<div class="grid g3" style="gap:12px">${draft.map((e, i) => `<div class="card" style="margin:0"><div class="card-b">
      <div class="strong" style="margin-bottom:8px">${esc(TK_BRANDS[i][1])}</div>
      <div class="row" style="gap:8px;align-items:flex-end">
        <div class="field" style="flex:1;margin:0"><label>Day shift (cartons)</label><input class="inp" inputmode="decimal" data-tk-out="${id}:${i}" value="${esc(e.output)}" placeholder="empty = not entered" ${dis}></div>
        <div class="field" style="flex:1;margin:0"><label>Night shift ${tkInfo('The cartons the night shift made.\nLeave it empty when there was no night shift; the day\'s output is day + night.\nThe dashboard shows the split on hover.')}</label><input class="inp" inputmode="decimal" data-tk-night="${id}:${i}" value="${esc(e.night)}" placeholder="no night shift" ${dis}></div></div>
      <div class="tiny muted" style="margin:4px 0 0">Day&#39;s output: <b data-tk-tot="${id}:${i}">${esc(tkTotal(e) === 'x' ? '?' : (tkTotal(e) || '-'))}</b> cartons</div>
      <div class="small strong" style="margin:8px 0 4px">Downtime</div>
      ${e.downtime.map((x, j) => `<div style="border:1px solid var(--line-2);border-radius:var(--r-sm);padding:8px;margin-bottom:6px">
          <div class="row" style="gap:6px"><select class="inp" style="width:86px" title="Shift" data-tk-ds="${id}:${i}:${j}" ${dis}><option value="day"${x.shift === 'night' ? '' : ' selected'}>Day</option><option value="night"${x.shift === 'night' ? ' selected' : ''}>Night</option></select>
            <input class="inp" style="width:70px" inputmode="numeric" placeholder="min" data-tk-dm="${id}:${i}:${j}" value="${esc(x.minutes)}" ${dis}>
            <input class="inp" style="flex:1" placeholder="Reason" maxlength="200" data-tk-dr="${id}:${i}:${j}" value="${esc(x.reason)}" ${dis}>
            ${can ? `<button class="btn-icon" title="Remove" data-tk-ddel="${id}:${i}:${j}">${I.x}</button>` : ''}</div>
          <input class="inp" style="margin-top:6px" placeholder="Comment (what was done), optional" maxlength="500" data-tk-dc="${id}:${i}:${j}" value="${esc(x.comment)}" ${dis}></div>`).join('') || '<div class="tiny muted">No downtime.</div>'}
      ${can ? `<button class="btn btn-ghost btn-sm" data-tk-dadd="${id}:${i}">${I.plus} Add downtime</button>` : ''}
    </div></div>`).join('')}</div>`;
}
function tkEntryBind(id){
  const at = s => s.slice(id.length + 1).split(':').map(Number);   // the id has colons of its own (a date, a token)
  const d = () => TK.draft[id];
  const tot = i => { const t = $(`[data-tk-tot="${id}:${i}"]`), v = tkTotal(d()[i]); if (t) t.textContent = v === 'x' ? '?' : (v || '-'); };
  $$(`[data-tk-out^="${id}:"]`).forEach(el => el.oninput = () => { const [i] = at(el.dataset.tkOut); d()[i].output = el.value; tot(i); });
  $$(`[data-tk-night^="${id}:"]`).forEach(el => el.oninput = () => { const [i] = at(el.dataset.tkNight); d()[i].night = el.value; tot(i); });
  $$(`[data-tk-ds^="${id}:"]`).forEach(el => el.onchange = () => { const [i, j] = at(el.dataset.tkDs); d()[i].downtime[j].shift = el.value; });
  $$(`[data-tk-dm^="${id}:"]`).forEach(el => el.oninput = () => { const [i, j] = at(el.dataset.tkDm); d()[i].downtime[j].minutes = el.value; });
  $$(`[data-tk-dr^="${id}:"]`).forEach(el => el.oninput = () => { const [i, j] = at(el.dataset.tkDr); d()[i].downtime[j].reason = el.value; });
  $$(`[data-tk-dc^="${id}:"]`).forEach(el => el.oninput = () => { const [i, j] = at(el.dataset.tkDc); d()[i].downtime[j].comment = el.value; });
  $$(`[data-tk-dadd^="${id}:"]`).forEach(el => el.onclick = () => { const [i] = at(el.dataset.tkDadd); d()[i].downtime.push({ minutes: '', reason: '', comment: '', shift: 'day' }); render(); });
  $$(`[data-tk-ddel^="${id}:"]`).forEach(el => el.onclick = () => { const [i, j] = at(el.dataset.tkDdel); d()[i].downtime.splice(j, 1); render(); });
}
// what is sent: the brands with an output or a downtime line
function tkEntries(id){
  return (TK.draft[id] || []).filter(e => String(e.output).trim() !== '' || String(e.night || '').trim() !== '' || e.downtime.length)
    .map(e => ({ brand: e.brand, output_cartons: tkTotal(e), night_cartons: String(e.night || '').trim(),
                 downtime: e.downtime.map(x => ({ minutes: String(x.minutes).trim(), reason: x.reason.trim(), comment: x.comment.trim(), shift: x.shift === 'night' ? 'night' : '' })) }));
}

/* ---------------- To do ---------------- */
function viewTkHome(){
  const { d, err } = tkData('home');
  if (!d) return tkWait('To do', err, 'home');
  const row = (what, say, href, btn, warn) => `<div class="row between" style="gap:12px;padding:12px 0;border-bottom:1px solid var(--line-2);flex-wrap:wrap">
      <div style="min-width:0;flex:1 1 260px"><div class="strong">${warn ? `<span style="color:var(--warn)">${I.alert}</span> ` : `<span style="color:var(--ok)">${I.check}</span> `}${what}</div><div class="small muted" style="margin-top:2px">${say}</div></div>
      ${href ? `<a class="btn ${warn ? 'btn-primary' : 'btn-ghost'} btn-sm" href="#${href}">${btn}</a>` : ''}</div>`;
  const out = d.output_yesterday || [];
  const rows = [];
  // the daily production report (report.js) and Machine issues (issues.js), for those with the pages
  if (canOpen('/report') && typeof prLoad === 'function') {
    if (!PR.loading && ((!PR.data && !PR.err) || (PR.data && Date.now() - (PR.at || 0) > 60000))) prLoad();
    const p = PR.data;
    if (p) {
      const c = p.companies || {}, missing = ['OKL', 'OBC'].filter(k => !(c[k] || {}).in), dr = p.drafts || {};
      rows.push(missing.length ? row('Daily production report, ' + esc(prDay(p.report_day)), missing.join(' and ') + ' file not in yet. Check the mailbox, or upload the file.', '/report', 'Check mailbox', true)
        : row('Daily production report, ' + esc(prDay(p.report_day)), 'Both files are in.' + (dr.daily ? ' The daily draft' + (p.weekly && p.weekly.due && dr.weekly ? ' and the weekly draft are' : ' is') + ' ready to copy.' : ''), '/report', 'Open'));
    } else rows.push(row('Daily production report', PR.err ? esc(PR.err) : 'Loading...', '/report', 'Open'));
  }
  if (canOpen('/issues') && typeof miOpenCount === 'function') {
    const n = miOpenCount();
    rows.push(n ? row('Machine issues', n + ' to do: say what each stop was, then Process the day.', '/issues', 'Open', true)
      : row('Machine issues', MI.data ? 'Nothing left to do.' : 'Loading...', '/issues', 'Open'));
  }
  rows.push(
    ...((d.reviews || []).length ? [row('Daily output from the OKL file', (d.reviews || []).map(r => esc(tkDay(r.day))).join(', ') + ': filled from the OKL file, check and save.', '/output', 'Check and save', true)] : []),
    d.stock ? row('Stock reports', d.stock + ' stock report' + (d.stock === 1 ? '' : 's') + ' to check and approve.', '/stock', 'Check and approve', true) : row('Stock reports', 'Nothing to approve.', '/stock', 'Open'),
    out.length ? row('Daily output, ' + esc(tkDay(d.yesterday)), out.map(o => esc(o.brand) + ' ' + esc(tkNum(o.output_cartons)) + ' ctns').join(' · '), '/output', 'Open')
      : row('Daily output, ' + esc(tkDay(d.yesterday)), 'Not entered yet.', '/output', 'Enter it', !(d.reviews || []).some(r => r.day === d.yesterday)),
    row('Mintacid release evidence', (d.evidence_14d || 0) + ' file' + (d.evidence_14d === 1 ? '' : 's') + ' in the last 14 days.', '/output#evidence', 'Upload'));
  return { title: 'To do', crumb: 'My tasks', html: pageHead('My tasks', 'Your work: what is waiting today.')
    + `<div class="card"><div class="card-b" style="padding-top:0">${rows.join('')}</div></div>` };
}

/* ---------------- Daily output + release evidence ---------------- */
function viewTkOutput(){
  const day = TK.day || '';
  const q = day ? 'date=' + day : '';
  const { d, err } = tkData('output', q);
  if (!d) return tkWait('Daily output', err, 'output', q);
  const can = d.can_edit, id = 'out:' + d.day;
  const saved = d.saved || [];
  const pre = d.prefill && (d.prefill.entries || []).length ? d.prefill : null;
  // one page (27 Nov 2026): a day the OKL file's figures wait to be checked opens with them in the form
  const fromFile = !!(d.review_token && pre && !saved.length);
  const form = tkEntryForm(id, saved.length ? saved : (fromFile ? pre.entries : []), can);
  const waiting = d.waiting || [];
  const waitBar = waiting.length ? `<div class="notice warn" style="margin-bottom:12px">${I.alert}<div><b>From the OKL file, to check and save:</b>
      <span class="row" style="gap:6px;flex-wrap:wrap;display:inline-flex;margin-left:6px">${waiting.map(w => `<a href="javascript:void 0" class="chip ${w.day === d.day ? 'on' : ''}" data-tk-wday="${esc(w.day)}">${esc(tkDay(w.day))}</a>`).join('')}</span></div></div>` : '';
  const notice = fromFile ? `<div class="notice info" style="margin-bottom:12px">${I.info}<div><b>Filled from the OKL file</b>. Check each brand, correct what is wrong, then save.</div></div>`
    : (d.review_token && saved.length ? `<div class="notice info" style="margin-bottom:12px">${I.info}<div>The OKL file has figures for this day too. ${can && pre ? '<button class="btn btn-ghost btn-sm" id="tkUsePre">Use the OKL file&#39;s figures</button>' : ''} Saving clears it from the list.</div></div>`
    : (can && pre && !saved.length ? `<div class="notice info" style="margin-bottom:12px">${I.info}<div>The OKL file has figures for this day. <button class="btn btn-ghost btn-sm" id="tkUsePre">Fill from the OKL file</button></div></div>` : ''));
  const ev = d.evidence || [];
  return { title: 'Daily output', crumb: 'My tasks', keepScroll: true,
    html: pageHead('Daily output', 'Zaiki, Mintacid and Cannon Para/Cannon PM: the end-of-day output in cartons and the downtime of the day, from the OKL file or typed in.')
      + waitBar + `<div class="card" style="margin-bottom:14px"><div class="card-b row" style="gap:10px;flex-wrap:wrap;align-items:flex-end">
          <div class="field" style="margin:0"><label>Production date</label><input class="inp" type="date" id="tkDay" value="${esc(d.day)}" max="${esc(d.today)}"></div>
          <div class="small muted">${saved.length ? 'Saved: ' + saved.map(o => esc(o.brand) + ' ' + esc(tkNum(o.output_cartons)) + ' ctns' + (o.night_cartons != null ? ' (night ' + esc(tkNum(o.night_cartons)) + ')' : '')).join(' · ') : 'Nothing saved for this day yet.'}</div></div></div>`
      + notice + form
      + (can ? `<div class="row" style="gap:8px;margin:12px 0 22px"><button class="btn btn-primary" id="tkOutSave" ${TK.busy ? 'disabled' : ''}>Save ${esc(tkDay(d.day))}</button>
          <span class="small muted">${tkInfo('A brand left empty (no output, no downtime) is not sent and keeps what it has.\nSaving a brand replaces its output and downtime for the day.')}</span></div>` : '')
      + `<div class="card" id="evidence"><div class="card-h"><div><h3>Release evidence (Mintacid) ${tkInfo('The Batch Release Certificate, PDF or picture, for one or more batches. QSync shows it on those batches.\nFinal once submitted; kept for 14 days.')}</h3>
          <div class="sub">Separate from the output above: submit either on its own.</div></div></div><div class="card-b">
          ${can ? `<div class="grid g2" style="gap:12px">
            <div class="field"><label>File (PDF, JPG or PNG, up to 10 MB)</label><input class="inp" type="file" id="tkEvFile" accept="application/pdf,image/jpeg,image/png"></div>
            <div class="field"><label>Batch numbers</label><div id="tkEvChips" class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:6px">${TK.ev.batches.map((b, i) => `<span class="chip on">${esc(b)} <a href="javascript:void 0" data-tk-evdel="${i}" title="Remove">&times;</a></span>`).join('')}</div>
              <input class="inp" id="tkEvBatch" placeholder="Type a batch number, then Enter (e.g. I26049)" autocomplete="off"></div></div>
            <button class="btn btn-primary" id="tkEvGo" ${TK.busy ? 'disabled' : ''}>Upload the evidence</button>` : ''}
          <div class="tbl-wrap" style="margin-top:14px"><table class="tbl"><thead><tr><th>Uploaded</th><th>File</th><th>Batches</th><th>Kept until</th></tr></thead><tbody>
            ${ev.map(e => `<tr><td class="small">${esc(tkWhen(e.uploaded_at))}</td><td class="small">${esc(e.file_name)} <span class="muted">(${Math.max(1, Math.round((e.size_bytes || 0) / 1024))} KB)</span></td><td class="small">${(e.batches || []).map(esc).join(', ')}</td><td class="small">${esc(tkDay(e.expires_at))}</td></tr>`).join('')
              || '<tr><td colspan="4" class="muted">No evidence kept at the moment.</td></tr>'}</tbody></table></div></div></div>`,
    bind(){
      tkEntryBind(id);
      const dy = $('#tkDay'); if (dy) dy.onchange = () => { if (dy.value) { TK.day = dy.value; render(); } };
      $$('[data-tk-wday]').forEach(a => a.onclick = () => { TK.day = a.dataset.tkWday; render(); });
      const up = $('#tkUsePre'); if (up) up.onclick = () => { delete TK.draft[id]; tkEntryForm(id, pre.entries, can); render(); };
      const sv = $('#tkOutSave'); if (sv) sv.onclick = async () => {
        const entries = tkEntries(id);
        if (!entries.length) { toast('Nothing to save', 'Enter the output of at least one brand.', 'warn'); return; }
        const r = await tkSave({ op: 'output', production_date: d.day, entries }, ['Saved', tkDay(d.day) + ': ' + entries.map(e => e.brand).join(', ') + '.']);
        if (r) { delete TK.draft[id]; if (waiting.some(w => w.day === d.day)) TK.day = ''; }   // a day from the OKL file: the next one waiting opens
      };
      tkEvBind();
    } };
}
const TK_BATCH = /^[A-Z0-9][A-Z0-9/._-]{1,29}$/;
function tkEvTake(){
  const inp = $('#tkEvBatch'); if (!inp) return [];
  const typed = inp.value.split(/[\s,;]+/).map(s => s.trim().toUpperCase()).filter(Boolean), bad = typed.filter(b => !TK_BATCH.test(b));
  if (bad.length) return bad;
  typed.forEach(b => { if (!TK.ev.batches.includes(b)) TK.ev.batches.push(b); });
  inp.value = '';
  return [];
}
function tkEvBind(){
  const inp = $('#tkEvBatch');
  if (inp) inp.onkeydown = e => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); const bad = tkEvTake(); if (bad.length) toast('Not a batch number', '"' + bad.join('", "') + '": letters, numbers, / . - only.', 'warn'); else render(); } };
  $$('[data-tk-evdel]').forEach(a => a.onclick = () => { TK.ev.batches.splice(+a.dataset.tkEvdel, 1); render(); });
  const go = $('#tkEvGo'); if (!go) return;
  go.onclick = async () => {
    const bad = tkEvTake(), f = ($('#tkEvFile').files || [])[0], errs = [];
    if (!f) errs.push('Choose the file.');
    else if (!['application/pdf', 'image/jpeg', 'image/png'].includes(f.type)) errs.push('Only PDF, JPG or PNG files can be uploaded.');
    else if (f.size > 10 * 1024 * 1024) errs.push('The file is larger than 10 MB.');
    if (bad.length) errs.push('"' + bad.join('", "') + '" is not a batch number.');
    if (!TK.ev.batches.length) errs.push('Enter at least one batch number.');
    if (errs.length) { toast('Check the evidence', errs.join(' '), 'warn', 7000); return; }
    const batches = TK.ev.batches.slice();
    if (!await confirmDialog('Upload the release evidence?', `<b>${esc(f.name)}</b> for ${batches.length} Mintacid batch${batches.length === 1 ? '' : 'es'}: ${batches.map(esc).join(', ')}.<br>Once submitted it cannot be changed.`, 'Upload')) return;
    const b64 = await new Promise((res, rej) => { const rd = new FileReader(); rd.onload = () => res(String(rd.result).split(',')[1] || ''); rd.onerror = () => rej(new Error('The file could not be read.')); rd.readAsDataURL(f); });
    TK.busy = true; render();
    try {
      const r = await api(TK_API + 'evidence', { method: 'POST', body: { batches, file_name: f.name, data_base64: b64 } });
      toast('Evidence uploaded', (r.file_name || f.name) + ' for ' + (r.batches || batches).join(', ') + '. Kept 14 days.', 'ok', 6000);
      TK.ev.batches = []; TK.at = {};
    } catch (e) { toast('Not uploaded', e.message, 'err', 8000); }
    TK.busy = false; render();
  };
}

/* ---------------- Stock reports ---------------- */
function viewTkStock(){
  const { d, err } = tkData('stock');
  if (!d) return tkWait('Stock reports', err, 'stock');
  const can = d.can_edit, list = d.reports || [];
  const r2 = v => v == null || v === '' ? '' : String(Number(Math.round(Number(Number(v).toFixed(9) + 'e2')) + 'e-2'));
  const body = list.length ? list.map((s, k) => `<div class="card" style="margin-bottom:16px" data-tk-stock="${k}"><div class="card-h"><div><h3>${esc(s.subject || 'OKL RM/PM stock report')}</h3>
      <div class="sub">Came in ${esc(tkWhen(s.staged_at))} · ${(s.matched || []).length} material${(s.matched || []).length === 1 ? '' : 's'} matched${(s.unmatched || []).length ? ', ' + s.unmatched.length + ' not matched' : ''}${s.source && s.source !== 'primary' ? ' · ' + esc(s.source) + ' report' : ''}</div></div></div>
    <div class="card-b">
      <div class="field" style="max-width:220px"><label>Entry date ${tkInfo('The day the stock figures are for: the day the e-mail came, not the day you approve.')}</label><input class="inp" type="date" data-tk-sdate="${k}" value="${esc(s.entry_date)}" max="${esc(d.today)}" ${can ? '' : 'disabled'}></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Material</th><th>Brand</th><th>Stock balance</th><th>Months of stock</th></tr></thead><tbody>
        ${(s.matched || []).map((m, j) => `<tr><td>${esc(m.material_name)}<div class="tiny muted">as "${esc(m.vendor_name || '')}" in the report</div></td><td class="small">${esc(m.brand)}</td>
          <td><input class="inp" style="max-width:140px" inputmode="decimal" data-tk-sb="${k}:${j}" value="${esc(r2(m.stock_balance))}" ${can ? '' : 'disabled'}></td>
          <td><input class="inp" style="max-width:110px" inputmode="decimal" data-tk-ms="${k}:${j}" value="${esc(r2(m.months_of_stock))}" ${can ? '' : 'disabled'}></td></tr>`).join('')}</tbody></table></div>
      ${(s.unmatched || []).length ? `<div class="small muted" style="margin-top:10px">Not matched (not saved): ${s.unmatched.map(u => esc(u.vendor_name || u.material_name || u.name || '')).join(', ')}</div>` : ''}
      ${can ? `<button class="btn btn-primary" style="margin-top:12px" data-tk-sapprove="${k}" ${TK.busy ? 'disabled' : ''}>Approve</button>` : ''}</div></div>`).join('')
    : `<div class="card"><div class="card-b">${emptyState('check', 'No stock report waiting', 'The RM/PM stock reports from the e-mail wait here to be checked and approved.')}</div></div>`;
  return { title: 'Stock reports', crumb: 'My tasks', keepScroll: true,
    html: pageHead('Stock reports', 'The RM/PM stock reports from the e-mail: check the figures, then approve.') + body,
    bind(){
      $$('[data-tk-sapprove]').forEach(b => b.onclick = async () => {
        const k = +b.dataset.tkSapprove, s = list[k];
        const items = (s.matched || []).map((m, j) => ({ material_name: m.material_name, brand: m.brand, stock_balance: ($(`[data-tk-sb="${k}:${j}"]`) || {}).value || '', months_of_stock: ($(`[data-tk-ms="${k}:${j}"]`) || {}).value || '' }));
        const date = ($(`[data-tk-sdate="${k}"]`) || {}).value;
        if (!await confirmDialog('Approve this stock report?', `${items.length} material${items.length === 1 ? '' : 's'} saved for <b>${esc(tkDay(date))}</b>.`, 'Approve')) return;
        await tkSave({ op: 'stock', token: s.token, entry_date: date, items }, ['Approved', 'The stock figures are saved.']);
      });
    } };
}

/* ---------------- Targets ---------------- */
function viewTkTargets(){
  const { d, err } = tkData('targets');
  if (!d) return tkWait('Targets', err, 'targets');
  const can = d.can_edit, cur = d.current || [];
  const f = TK.tgt = TK.tgt || { brand: '', metric: '', machine: '', value: '', from: d.today };
  const label = t => (TK_METRIC[t.metric] || t.metric) + (t.machine ? ' (' + t.machine + ')' : '');
  const rows = TK_TBRANDS.flatMap(b => ['output', 'batches_mixed'].map(m => ({ brand: b, metric: m, machine: null })));
  return { title: 'Targets', crumb: 'My tasks', keepScroll: true,
    html: pageHead('Targets', 'Zaiki, Mintacid and Cannon PM: the daily targets the dashboard and the reports compare against. OBC&#39;s targets stay on their own page.')
      + `<div class="grid g2" style="gap:14px;align-items:start">
        <div class="card"><div class="card-h"><h3>In use today</h3></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Brand</th><th>Metric</th><th style="text-align:right">Target</th><th>From</th><th></th></tr></thead><tbody>
          ${rows.map(r => { const t = cur.find(c => c.brand === r.brand && c.metric === r.metric && (c.machine || null) === r.machine);
            return `<tr><td>${esc(r.brand)}</td><td class="small">${esc(label(r))}</td><td class="mono" style="text-align:right">${t ? esc(tkNum(t.target_value)) : '<span class="muted">--</span>'}</td><td class="small">${t ? esc(tkDay(t.effective_from)) : ''}</td>
              <td>${can ? `<button class="btn btn-ghost btn-sm" data-tk-tset="${esc(r.brand)}|${r.metric}|${r.machine || ''}|${t ? t.target_value : ''}">Change</button>` : ''}</td></tr>`; }).join('')}</tbody></table></div></div>
        ${can ? `<div class="card"><div class="card-h"><h3>Set a target</h3></div><div class="card-b">
          <div class="field"><label>Brand</label><select class="inp" id="tkTB"><option value="">Select brand</option>${TK_TBRANDS.map(b => `<option ${b === f.brand ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></div>
          <div class="field"><label>Metric</label><select class="inp" id="tkTM"><option value="">Select metric</option>${Object.entries(TK_METRIC).map(([k, l]) => `<option value="${k}" ${k === f.metric ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
          <div class="field"><label>Target value</label><input class="inp" id="tkTV" inputmode="decimal" value="${esc(f.value)}"></div>
          <div class="field"><label>Effective from ${tkInfo('The target applies from this day on, until a newer one starts. A day in the future is kept as planned.')}</label><input class="inp" type="date" id="tkTF" value="${esc(f.from)}"></div>
          <button class="btn btn-primary" id="tkTSave" ${TK.busy ? 'disabled' : ''}>Save the target</button></div></div>` : ''}</div>
      ${(d.planned || []).length ? `<div class="card" style="margin-top:14px"><div class="card-h"><h3>Planned</h3></div><div class="tbl-wrap"><table class="tbl"><tbody>${d.planned.map(t => `<tr><td>${esc(t.brand)}</td><td class="small">${esc(label(t))}</td><td class="mono">${esc(tkNum(t.target_value))}</td><td class="small">from ${esc(tkDay(t.effective_from))}</td></tr>`).join('')}</tbody></table></div></div>` : ''}
      <div class="card" style="margin-top:14px"><div class="card-h"><h3>Changes</h3><div class="sub">The last 40, newest first</div></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Saved</th><th>Brand</th><th>Metric</th><th>Target</th><th>From</th></tr></thead><tbody>
        ${(d.history || []).map(t => `<tr><td class="small">${esc(tkWhen(t.created_at))}</td><td>${esc(t.brand)}</td><td class="small">${esc(label(t))}</td><td class="mono">${esc(tkNum(t.target_value))}</td><td class="small">${esc(tkDay(t.effective_from))}</td></tr>`).join('') || '<tr><td colspan="5" class="muted">None.</td></tr>'}</tbody></table></div></div>`,
    bind(){
      const keep = () => { f.brand = ($('#tkTB') || {}).value || ''; f.metric = ($('#tkTM') || {}).value || ''; f.machine = ''; f.value = ($('#tkTV') || {}).value || ''; f.from = ($('#tkTF') || {}).value || ''; };
      ['#tkTB', '#tkTM'].forEach(s => { const el = $(s); if (el) el.onchange = () => { keep(); render(); }; });
      ['#tkTV', '#tkTF'].forEach(s => { const el = $(s); if (el) el.oninput = keep; });
      $$('[data-tk-tset]').forEach(b => b.onclick = () => { const [br, m, mc, v] = b.dataset.tkTset.split('|'); Object.assign(f, { brand: br, metric: m, machine: mc, value: v, from: d.today }); render(); const v2 = $('#tkTV'); if (v2) v2.focus(); });
      const sv = $('#tkTSave'); if (sv) sv.onclick = async () => {
        keep();
        const r = await tkSave({ op: 'target', brand: f.brand, metric: f.metric, machine: '', target_value: f.value, effective_from: f.from },
          ['Target saved', f.brand + ' ' + (TK_METRIC[f.metric] || '') + ': ' + f.value + ' from ' + tkDay(f.from) + '.']);
        if (r) TK.tgt = null;
      };
    } };
}

/* ---------------- How to use ---------------- */
const TK_HELP = [
  ['check', 'To do', [
    'Menu > <b>To do</b>: what is waiting today: the daily production report (files in, drafts to copy), machine issues left to do, the days filled from the OKL file to check, stock reports to approve, yesterday&#39;s output, the release evidence. The number on the menu = those days + stock reports waiting; Machine issues has its own.',
    'Everything you process for the daily report is here. Only the OEE file is uploaded elsewhere (Process Improvement &gt; OEE dashboard); its stops then show on Machine issues to reconcile.']],
  ['checkCircle', 'Daily production report', [
    'Menu > <b>Daily production report</b>. It is for the report day (the working day before today). No WhatsApp or e-mail is sent about it any more: everything is on this page.',
    '<b>Check mailbox</b> reads the OKL and OBC reports and the OKL RM PM stock report from the e-mail (the last 3 days; each e-mail only once). Press it when the files have come in: Engineering then gets the OKL stops, the Zaiki review is prefilled and the Google Sheet updates.',
    'A file that did not come by e-mail: choose it under <b>A file that did not come by e-mail</b>, then <b>Upload</b>. It goes in exactly as if it had come by e-mail.',
    '<b>Waiting for you</b>: the Zaiki, Mintacid and Cannon PM review, stock reports to approve, and stops of 30+ minutes that have no action yet. <b>Review and save</b> and <b>Review and approve</b> open <b>Daily output</b> and <b>Stock reports</b> here. <b>Open</b> on Machine issues to check opens <b>Machine issues</b>.',
    '<b>Daily draft</b> (and <b>Weekly draft</b> on the first working day of the week): read the "Before you send" notes, press <b>Copy</b> and paste it into WhatsApp. Downtime in the drafts, the Daily Summary and the weekly report is <b>primary and secondary packaging machines only</b>: compression, granulation and the like are left out (the notes say which). A machine&#39;s stage is set in Process Improvement &gt; Settings &gt; Machines.',
    'The weekly % of each product = its quantity / (the daily target x the days a report came in that week), so a public holiday does not lower it.',
    '<b>A new month</b>: the senders start a month by copying last month&#39;s file. Rows of another month left in it are <b>ignored</b> (the e-mail&#39;s line on this page says how many), and so is a day dated after the e-mail. A day of the next month typed in the old file counts until the new month&#39;s own file has it.',
    '<b>The senders change a day already in</b>: taken by itself when the day is no more than 7 days old. An older day, or a day someone edited in the Google Sheet, waits under <b>Waiting for you</b>: <b>Keep what is there</b> or <b>Take the sender&#39;s</b>. A file you upload yourself is taken whatever the day&#39;s age (never over a day edited in the sheet).',
    '<b>Day and night shifts</b>: the file has a DAY and a NIGHT row for the day ("30/11/2026 NIGHT"). The drafts, the Daily Summary and Daily output add them into one day; a night stop says "(night shift)". Raise the targets yourself for two-shift days. <b>Before you send</b> flags a row with no date, two rows without DAY / NIGHT, or the same figure on both rows: have the file corrected and press Check mailbox again.',
    '<b>Google Sheet</b>: <b>Open</b> the live sheet. Its file tabs are built day by day from the reports: only that month&#39;s days, in date order. A week that runs into the next month stays on the old month&#39;s sheet (with those new days); the new month&#39;s sheet starts with its first full week (December 2026: Monday 7 Dec, from Tuesday 8 Dec) and shows the shared week again as its Week 1. The finished month then downloads here as Excel.',
    '<b>Editing the Google Sheet</b>: change a day&#39;s cells on the MT tabs, a Daily Summary cell or a Note on Downtime cell, and it stays: the next report does not overwrite it. A change on the MT tabs also goes into the drafts, dashboards and Engineering. The Weekly Summary is written once a month, then left to you. Cells typed outside the days&#39; rows on the MT tabs are not kept.']],
  ['wrench', 'Machine issues', [
    'Menu > <b>Machine issues</b>. One screen per report day: every downtime of the day comes in here first. Nothing reaches Engineering until you press <b>Process the day</b>.',
    '<b>Pick the day</b> at the top: every day with something left to do, and the last 7 days. Green dot = OKL report in, orange dot = Engineering&#39;s report pasted, purple dot = OEE file in, the number = left to do, &#10003; = processed. Any other day: <b>Older day</b>.',
    '<b>Downtime check</b> (top of the day): the OKL report&#39;s minutes, Engineering&#39;s (and the total they wrote), the OEE file&#39;s machine minutes as a check, and what is missing. Every day at once: Process Improvement &gt; OEE dashboard &gt; <b>Check</b>.',
    '<b>Paste Engineering&#39;s report</b>: copy their WhatsApp message as it is, paste it, <b>Read the report</b>, check the table and the shift (<b>Morning</b> or <b>Night</b>: read from the report&#39;s heading when it says), <b>Save</b>. Engineering sends one report per shift: paste the other with <b>Paste the night shift&#39;s report</b> (or morning). Pasting a shift again replaces only that shift&#39;s lines. An entry with several problems written one per time ("1) ... 2) ...") is read as separate stops. Several times for one problem: <b>Split</b> on the line makes one stop per time.',
    'Each stop: the OKL report&#39;s line and Engineering&#39;s line about it, side by side. <b>What was it?</b> <b>Operator fixed it</b> (a machine stop: stays here, counts for Engineering and the RCAs), <b>Engineering</b> (a job they fill in: Calls and jobs &gt; To fill; with what their report said), <b>Operational</b> (never goes to Engineering) or <b>Delete</b> (vague or the same stop twice: counted nowhere). The page suggests one; change it if it is wrong.',
    'Wrong pair? <b>Separate</b> a line, or <b>Pair with...</b> another stop. A wrong time or machine in their report: <b>Correct</b>. An unknown machine name: choose the machine once; "Remember" keeps it for next time (Engineering &gt; Equipment).',
    'A day <b>before yesterday</b> is old: its new Engineering jobs go straight to <b>Done</b> (Calls and jobs &gt; History) with a note, and <b>no WhatsApp</b> is sent. Today and yesterday work as below.',
    '<b>Process the day</b> (bottom) says what it will make, then does it. The Engineering jobs are never closed by themselves: the technicians fill them in. The people who wrote that shift&#39;s report get a WhatsApp within about 15 minutes: their open jobs, grouped by what is left (everything, only the parts, how it was left...).',
    '<b>Reason</b> (on each stop): from Process Improvement &gt; Settings &gt; Downtime reasons. A word match is shown with a question mark: <b>Yes, that</b> keeps it and remembers the spelling. <b>Choose</b> picks another.',
    '<b>Minutes</b>: one downtime figure per stop, filled in from Engineering&#39;s report (all its lines added), else the OKL report. When both have it, the two figures show beside it: tap the right one, or type it in the box. <b>Undo typed</b> goes back. That figure goes into the job, the OEE dashboard and the RCAs. Pairing goes by the shift: a night Engineering line pairs with a production stop marked (night), a morning line with an unmarked one; <b>Pair with...</b> joins any two by hand. <b>The OEE file</b> (once uploaded) adds the planned, idle and operational time by itself (purple lines); it replaces the reports&#39; operational stops of that day. Its machine time is only a check.']],
  ['box', 'Daily output', [
    'Menu > <b>Daily output</b>: one page for the day&#39;s output of Zaiki, Mintacid and Cannon Para/Cannon PM, whether the OKL file brought it or you type it.',
    'When the OKL file of a day comes in, that day shows in orange at the top (<b>From the OKL file, to check and save</b>) and opens with the file&#39;s figures in the form. Each brand has <b>Day shift</b> and <b>Night shift</b> cartons (night empty = one shift) and the day&#39;s output under them; each stop has <b>Day</b> or <b>Night</b>. Only primary and secondary packaging stops are brought in (no JCMCO or granulation). The dashboard shows day and night when you hover on a day. Check each brand, correct what is wrong, <b>Save</b>; the next day waiting opens.',
    'Any other day: pick the <b>Production date</b>, type the end-of-day output in cartons and <b>Add downtime</b> for each stop (minutes, reason, a comment if you want), <b>Save</b>. A brand left empty is not sent and keeps what it has; a brand you save replaces its output and downtime for that day.']],
  ['layers', 'Release evidence (Mintacid)', [
    'On <b>Daily output</b>, at the bottom: choose the Batch Release Certificate (PDF, JPG or PNG, up to 10 MB), type each batch number and press Enter, then <b>Upload the evidence</b>. QSync shows it on those batches. Final once uploaded; kept 14 days. The same file twice is refused.']],
  ['layers', 'Stock reports', [
    'The RM/PM stock reports from the e-mail wait on <b>Stock reports</b>. Check the <b>Entry date</b> (the day the e-mail came) and the figures, then <b>Approve</b>. Materials the report names differently from our list show as not matched and are not saved.']],
  ['chart', 'Targets', [
    'Menu > <b>Targets</b>: the targets of Zaiki, Mintacid and Cannon PM in use today. <b>Change</b> on a line (or the form): brand, metric, the value and the day it starts, <b>Save the target</b>. A start day in the future shows under Planned; every change is listed. OBC&#39;s targets (Delta Multipurpose, Gardia) are set on their own page, as before.']],
];
// a card shows only to people who can open its page; a card missing here is HIDDEN (workflow/tests/help_cards_test.js)
const TK_HELP_PAGE = { 'To do': true, 'Daily production report': '/report', 'Machine issues': '/issues', 'Daily output': '/output', 'Release evidence (Mintacid)': '/output', 'Stock reports': '/stock', 'Targets': '/targets' };
const TK_HELP_MINE = () => TK_HELP.filter(h => { const g = TK_HELP_PAGE[h[1]]; return g === true || (!!g && canOpen(g)); });
function viewTkHelp(){
  return { title: 'How to use', crumb: 'My tasks', html: pageHead('How to use', 'My tasks: the daily production report, machine issues and your daily entries.')
    + TK_HELP_MINE().map(([ic, t, ps]) => `<div class="card" style="margin-bottom:12px"><div class="card-h"><h3><span style="color:var(--brand)">${I[ic] || I.info}</span> ${esc(t)}</h3></div><div class="card-b">${ps.map(p => `<p class="small" style="margin:0 0 8px">${p}</p>`).join('')}</div></div>`).join('') };
}

route('/home', viewTkHome);
route('/output', viewTkOutput);
route('/review', () => { go('/output'); return { title: 'Daily output', crumb: 'My tasks', html: '' }; });   // merged into Daily output (27 Nov 2026)
route('/stock', viewTkStock);
route('/targets', viewTkTargets);
route('/help', viewTkHelp);
