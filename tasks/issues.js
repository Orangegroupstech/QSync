"use strict";
/* ============================================================
   Machine issues (23 Nov 2026, migration 095): Daily production report > tab "Machine issues".
   One screen per report day. The OKL file's machine stops and Engineering's daily activity report (pasted) are put side
   by side; the user checks each issue and decides what happens, then "Move to jobs". Nothing becomes an Engineering job
   before that. Server: production/api/issues (GET ?day), production/api/issues/save (POST {op, day, ...}).
   miParse() reads Engineering's WhatsApp text in the browser (also used by workflow/tests/machine_issues_parse_test.js).
   ============================================================ */

/* ---------------- reading Engineering's report ---------------- */
const MI_LABELS = [['problem', /^problem/i], ['occurred', /^occur/i], ['resolved', /^resolv/i], ['downtime', /^down\s*time/i],
  ['action', /^action/i], ['status', /^status/i], ['follow_up', /^follow/i]];
function miTwo(n){ return String(n).padStart(2, '0'); }
function miHM(m){ m = ((m % 1440) + 1440) % 1440; return miTwo(Math.floor(m / 60)) + ':' + miTwo(m % 60); }
function miClean(v){ return String(v == null ? '' : v).replace(/^\s*\[\s*/, '').replace(/\s*\]\s*$/, '').replace(/^\s*\[\s*\]\s*$/, '').trim(); }
// every time in a value: "9:20AM", "09:42 am", "13:45", "1.18pm", "10am" -> [{m: minutes of the day, ap: 'am'|'pm'|'', text}]
function miTimes(v){
  const out = [], re = /(\d{1,2})(?:\s*[:.]\s*(\d{2}))?\s*([ap])?\.?\s*(m\b\.?)?/gi;
  let x;
  const s = String(v || '');
  while ((x = re.exec(s))) {
    const h = +x[1], mm = x[2] != null ? +x[2] : null, ap = x[3] && x[4] ? x[3].toLowerCase() + 'm' : '';
    if (mm == null && !ap) continue;                          // a bare number is not a time
    if (h > 23 || (mm != null && mm > 59) || (ap && (h < 1 || h > 12))) continue;
    let m = (ap ? (h % 12) + (ap === 'pm' ? 12 : 0) : h) * 60 + (mm || 0);
    out.push({ m, ap, text: x[0].trim() });
  }
  return out;
}
// "183 mins", "1hr 30mins", "2 hours" -> minutes, or null
function miMinutes(v){
  const s = String(v || '').toLowerCase();
  const h = s.match(/(\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hour|hours)\b/), m = s.match(/(\d+)\s*(?:m|min|mins|minute|minutes)\b/);
  if (!h && !m) { const n = s.match(/^\D*(\d{1,4})\D*$/); return n ? +n[1] : null; }
  return Math.round((h ? +h[1] * 60 : 0) + (m ? +m[1] : 0));
}
function miParse(text){
  const raw = String(text || '').replace(/\r/g, '').replace(/[•●▪‣]/g, '*');
  const res = { date: null, prepared_by: '', shift: '', entries: [], pending: '', total_stated: null, flags: [] };
  const dm = raw.match(/date\s*:\s*\[?\s*(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{2,4})/i);
  if (dm) { const y = dm[3].length === 2 ? 2000 + +dm[3] : +dm[3]; if (+dm[2] >= 1 && +dm[2] <= 12 && +dm[1] >= 1 && +dm[1] <= 31) res.date = y + '-' + miTwo(dm[2]) + '-' + miTwo(dm[1]); }
  if (!res.date) res.flags.push('No date found ("Date: [19/11/2026]").');
  const pb = raw.match(/prepared\s*by\s*:\s*\[?([^\]\n]*)\]?/i);
  res.prepared_by = pb ? pb[1].trim() : '';
  // 124: the shift, from the heading (before the first machine): "NIGHT SHIFT", "Morning shift", "Day shift"
  const top = raw.split(/\n\s*1\s*[.)]/)[0];
  res.shift = /\bnight\b|\bnite\b|\bn\s*\/\s*s\b/i.test(top) ? 'night' : /\bmorning\b|\bday\s*shift\b|\bd\s*\/\s*s\b/i.test(top) ? 'day' : '';
  // split: the summary, then one block per numbered machine ("1. WIFA", "2. . [WIFA]", "3. CHE-MEI 1")
  const sumAt = raw.search(/daily\s+summary/i);
  const body = sumAt >= 0 ? raw.slice(0, sumAt) : raw, summary = sumAt >= 0 ? raw.slice(sumAt) : '';
  const lines = body.split('\n'), heads = [];
  lines.forEach((l, i) => {
    const h = l.match(/^\s*(\d{1,2})\s*[.)]\s*(?:\.\s*)*\[?\s*([A-Za-z][^\]:\n]*?)\s*\]?\s*$/);
    if (h && !/^(problem|occur|resolv|down|action|status|follow)/i.test(h[2])) heads.push({ i, n: +h[1], machine: h[2].trim() });
  });
  heads.forEach((h, k) => {
    const block = lines.slice(h.i + 1, k + 1 < heads.length ? heads[k + 1].i : lines.length).join('\n');
    const f = {}, at = [];
    const lab = /^[ \t]*([A-Za-z][A-Za-z \-()]{1,24}?)\s*:/gm;
    let x;
    while ((x = lab.exec(block))) { const key = (MI_LABELS.find(([, re]) => re.test(x[1].trim())) || [])[0]; if (key) at.push({ key, start: x.index, val: x.index + x[0].length }); }
    at.forEach((a, j) => { f[a.key] = block.slice(a.val, j + 1 < at.length ? at[j + 1].start : block.length).trim(); });
    const e = { n: h.n, machine: h.machine, problem: miClean(f.problem), windows: [], minutes_stated: miMinutes(miClean(f.downtime).replace(/[\[\]]/g, '')),
                action: miClean(f.action), status: miClean(f.status), follow_up: miClean(f.follow_up), flags: [] };
    const occ = miTimes(f.occurred), rsv = miTimes(f.resolved);
    if (!e.problem) e.flags.push('No problem written.');
    if (occ.length !== rsv.length) e.flags.push('Occurred has ' + occ.length + ' time' + (occ.length === 1 ? '' : 's') + ', Resolved ' + rsv.length + ': check the windows.');
    for (let j = 0; j < Math.min(occ.length, rsv.length); j++) {
      const o = occ[j], r = rsv[j];
      let rm = r.m;
      if (rm < o.m) {
        // "Resolved 12:02AM" after "Occurred 9:20AM": a slip for 12:02 PM; any am/none +12 h when that makes sense
        if (r.ap === 'am' && rm + 720 >= o.m && rm + 720 - o.m <= 720) { rm += 720; e.flags.push('Resolved "' + r.text + '" read as ' + miHM(rm) + ' (it was before the start).'); }
        else if (!r.ap && rm + 720 >= o.m && rm + 720 - o.m <= 720) { rm += 720; e.flags.push('Resolved "' + r.text + '" read as ' + miHM(rm) + ' (no am/pm).'); }
        else e.flags.push('Resolved ' + r.text + ' is before Occurred ' + o.text + ': counted past midnight.');
      }
      if (!o.ap && o.m < 7 * 60) e.flags.push('Occurred "' + o.text + '" has no am/pm: read as ' + miHM(o.m) + '.');
      e.windows.push({ from: miHM(o.m), to: miHM(rm) });
    }
    if (!occ.length) e.flags.push('No times found.');
    e.minutes = e.windows.length ? e.windows.reduce((s, w) => s + ((miHMm(w.to) - miHMm(w.from) + 1440) % 1440), 0) : null;
    if (e.minutes != null && e.minutes_stated != null && Math.abs(e.minutes - e.minutes_stated) > 2)
      e.flags.push('Says ' + e.minutes_stated + ' min; the times give ' + e.minutes + ' min.');
    if (!e.status) e.flags.push('No status given.');
    if (!e.action) e.flags.push('No action written.');
    // 113: one entry with several times and as many problems ("1) ... 2) ..." or "a; b; c") = several stops: one entry each
    const parts = e.windows.length > 1 ? miParts(e.problem) : [];
    if (parts.length === e.windows.length) {
      const mins = (String(f.downtime || '').match(/\d+\s*(?:h|hr|hrs|hour|hours|m|min|mins|minutes)\b[^,;\n]*/gi) || []).map(miMinutes);
      e.windows.forEach((w, j) => res.entries.push(Object.assign({}, e, { problem: parts[j], windows: [w], minutes: (miHMm(w.to) - miHMm(w.from) + 1440) % 1440,
        minutes_stated: mins.length === e.windows.length ? mins[j] : null, flags: e.flags.filter(x => !/^Says /.test(x)).concat(['One of ' + e.windows.length + ' problems written in one entry: read as its own stop.']) })));
      return;
    }
    res.entries.push(e);
  });
  const pend = summary.match(/pending[^:\n]*:\s*\[?([^\]\n]*)\]?/i);
  res.pending = pend ? pend[1].trim() : '';
  const tot = summary.match(/total\s*down\s*time\s*:\s*\[?([^\]\n]*)\]?/i);
  res.total_stated = tot ? miMinutes(tot[1]) : null;
  const said = res.entries.reduce((s, e) => s + (e.minutes_stated || 0), 0);
  if (res.total_stated != null && res.entries.length && Math.abs(said - res.total_stated) > 2)
    res.flags.push('The summary says ' + res.total_stated + ' min in total; the machines add up to ' + said + ' min.');
  if (!res.entries.length) res.flags.push('No machine found. Each machine starts on its own line with a number: "1. WIFA".');
  return res;
}
// "1) cutter 2) sealing" / "cutter; sealing" / one per line -> the parts (only when clearly listed)
function miParts(v){
  const s = String(v || '').trim();
  let parts = s.split(/\s*(?:^|\s)\(?\d{1,2}[.)]\s+/).map(x => x.trim()).filter(Boolean);
  if (parts.length < 2) parts = s.split(/\s*(?:;|\n|\s\/\s)\s*/).map(x => x.trim()).filter(Boolean);
  return parts.length >= 2 ? parts : [];
}
function miHMm(t){ const p = String(t || '').split(':'); return (+p[0]) * 60 + (+p[1] || 0); }
if (typeof module !== 'undefined' && module.exports) { module.exports = { miParse, miTimes, miMinutes }; }

/* ---------------- the page ---------------- */
if (typeof window !== 'undefined') {

const MI = { data: null, err: '', loading: false, day: '', busy: false, paste: '', parsed: null, repaste: false, shift: '', showRaw: false, showMoved: false, howOpen: null,
  rc: {}, rcEdit: {} };   // 104: Reconcile choices being made (issue id -> {decision, reason, job, dup_of}); decisions reopened
const MI_API = '/webhook/production/api/issues';
const MI_EXAMPLE = 'ENGINEERING DAILY ACTIVITY REPORT FOR MAINTENANCE\n\nDate: [18/11/2026]\nPrepared by: [Chukwudi, Joseph and Victor]\n\n1. KUNGLONG 2\nProblem: [Power switch issue]\nOccurred: [09:42 am]\nResolved: [10:03 am]\nDowntime: [21 mins]\nAction Taken: [glued the push lever]\nStatus: Resolved\nFollow-up: [Spare part required]\n\n2. WIFA\nProblem: [Vibrating table]\nOccurred: [9:15AM] - [1:45PM]\nResolved: [11:53AM] - [2:10PM]\n...\n\nDAILY SUMMARY\nTotal Downtime: [254 mins]';
// 113: what a stop was. Machine: the operator fixed it, or Engineering (a job to fill in Calls and jobs > To fill); Operational; Delete.
const MI_DEC = {
  operator: 'Machine: the operator fixed it', job_new: 'Machine: Engineering fills it in', job_fill: 'Machine: Engineering (the job that exists)',
  operational: 'Operational', delete: 'Delete (vague or a duplicate)',
  job_empty: 'Machine: Engineering fills it in', keep: 'Kept here', not_machine: 'Operational',
};
const MI_DEC_BTN = [['operator', 'Operator fixed it', 'Machine stop the operator fixed: stays here; counts for Engineering and the RCAs'],
  ['job_new', 'Engineering', 'Machine stop Engineering worked on: a job for them to fill in (Calls and jobs > To fill), with what their report said'],
  ['operational', 'Operational', 'Not a machine fault (waiting, set-up, material...): never goes to Engineering'],
  ['delete', 'Delete', 'Vague or the same stop twice: counted nowhere']];
// 104: Reconcile with the OEE file (one record per stop; the OEE file's minutes are final once it is uploaded)
const MI_RECON = { job: 'Machine: a job for Engineering (new or linked)', operator: 'Machine: the operator fixed it', operational: 'Operational (choose the reason)',
  idle: 'Idle', planned: 'Planned', duplicate: 'Same stop as...', not_stop: 'Not a stop' };
const MI_NEED = {};
const MI_STATUS = { live: 'Live', reported: 'Processed', reconciled: 'OEE file in' };
const MI_FLAG = { no_report: 'OKL report not in', no_eng_report: 'Engineering\'s report not pasted', not_processed: 'Not processed', eng_total_wrong: 'Engineering\'s total does not add up',
  oee_gap: 'Reports and the OEE file differ' };
const MI_OEE_COLOR = '#6250d6';
function miCan(){ return levelOf('tasks.issues') === 'edit'; }
function miHere(){ const p = currentPath().split('?')[0]; return p === '/issues' || p === '/report/issues'; }
// 130: a day before yesterday (Lagos time) is old: its Engineering jobs go in as Done, with no WhatsApp
function miIsOld(iso){ const y = new Date(Date.now() + 3600e3 - 86400e3).toISOString().slice(0, 10); return String(iso || '') < y; }
function miDayLabel(iso){ return typeof prDay === 'function' ? prDay(iso) : String(iso || ''); }

async function miLoad(day){
  const first = !MI.data;
  MI.loading = true;
  try {
    const d = await api(MI_API + (day ? '?day=' + encodeURIComponent(day) : ''));
    MI.data = d; MI.err = ''; MI.day = d.day ? d.day.day : ''; MI.at = Date.now();
  } catch (e) { MI.err = e.message; }
  MI.loading = false;
  if (miHere() || first || currentPath().split('?')[0] === '/home') render();   // the menu and To do show the count too
}
async function miSave(body, okMsg){
  if (MI.busy) return null;
  MI.busy = true; if (miHere()) render();
  let r = null;
  try {
    r = await api(MI_API + '/save', { method: 'POST', body: Object.assign({ day: MI.day }, body) });
    if (r.day) { MI.data = Object.assign({}, MI.data, { day: r.day }); }
    if (okMsg) toast(okMsg[0], okMsg[1] || '', 'ok', 4000);
    miLoad(MI.day);   // the day list (dots, counts) too
  } catch (e) { toast('Not saved', e.message, 'err', 7000); }
  MI.busy = false; if (miHere()) render();
  return r;
}

// 27 Nov 2026 (My tasks): Machine issues is a menu item of its own; the menu and To do show what is left to do
function miOpenCount(){
  if (canOpen('/issues') && !MI.data && !MI.loading && !MI.err) miLoad();
  return ((MI.data && MI.data.days) || []).reduce((s, d) => s + (d.open || 0), 0);
}
window.miOpenCount = miOpenCount; window.MI = MI;

function miHow(){
  if (MI.howOpen === null) { try { MI.howOpen = localStorage.getItem('okl.mi.how') !== 'closed'; } catch (e) { MI.howOpen = true; } }
  const step = (n, t, s) => `<div style="flex:1 1 200px;display:flex;gap:10px"><div style="flex:0 0 26px;height:26px;border-radius:50%;background:var(--brand);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px">${n}</div>
    <div><div class="strong">${t}</div><div class="small muted" style="margin-top:2px">${s}</div></div></div>`;
  if (!MI.howOpen) return `<div class="small" style="margin-bottom:10px"><a href="javascript:void 0" id="miHowOpen">${I.info} How this works</a></div>`;
  return `<div class="card" style="margin-bottom:14px"><div class="card-b">
      <div class="row between" style="margin-bottom:10px"><div class="strong">How this works</div><button class="btn btn-ghost btn-sm" id="miHowClose">Hide</button></div>
      <div class="row" style="gap:14px;flex-wrap:wrap;align-items:flex-start">
        ${step(1, 'Pick the day', 'The days below. The OKL report\'s machine stops are already here once the file came in (Daily production report > Check mailbox).')}
        ${step(2, 'Paste Engineering\'s report', 'Copy their WhatsApp message as it is and paste it. Check what was read, then <b>Save</b>. Anything odd is marked in orange.')}
        ${step(3, 'Say what each stop was, then Process', '<b>Operator fixed it</b>, <b>Engineering</b> (a job they fill in), <b>Operational</b> or <b>Delete</b>. Then <b>Process the day</b>. Nothing reaches Engineering before that.')}
        ${step(4, 'The OEE file adds the rest', 'When the OEE file comes in, its planned, idle and operational time is added by itself and replaces the reports\' operational stops. Its machine time is only a check (Downtime check).')}
      </div>
      <div class="small muted" style="margin-top:10px">Full steps: <a href="#/help">How to use</a> > Machine issues.</div></div></div>`;
}

// 104: the days with work left (any age) and the last 7 days; any other day from the date picker
function miDayBar(days){
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' }), from = MI.data && MI.data.from;
  const shown = days.some(x => x.day === MI.day);
  const chips = days.map(d => {
    const on = d.day === MI.day;
    const state = d.open ? `<span class="badge b-warn" style="padding:0 6px">${d.open}</span>`
      : d.status === 'reconciled' ? `<span style="color:var(--ok)" title="Reconciled with the OEE file">&#10003;&#10003;</span>`
      : d.status === 'reported' ? `<span style="color:var(--ok)" title="Moved to jobs">&#10003;</span>` : '';
    const dots = `<span title="${d.report_in ? 'OKL report in' : 'OKL report not in'}" style="color:${d.report_in ? 'var(--ok)' : 'var(--line)'}">&#9679;</span><span title="${d.eng_in ? 'Engineering\'s report pasted' : 'Engineering\'s report not pasted'}" style="color:${d.eng_in ? 'var(--brand)' : 'var(--line)'}">&#9679;</span><span title="${d.oee_in ? 'OEE file in' : 'OEE file not in yet'}" style="color:${d.oee_in ? MI_OEE_COLOR : 'var(--line)'}">&#9679;</span>`;
    return `<button type="button" class="chip ${on ? 'on' : ''}" data-mi-day="${esc(d.day)}" style="gap:6px">${esc(miDayLabel(d.day))} ${dots} ${state}</button>`;
  }).join('');
  const older = `<label class="small muted" style="display:inline-flex;gap:6px;align-items:center;margin-left:4px">Older day
      <input class="inp" type="date" id="miOlder" style="width:auto;padding:4px 8px" ${from ? `min="${esc(from)}"` : ''} max="${esc(today)}" value="${!shown && MI.day ? esc(MI.day) : ''}"></label>`;
  return `<div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:14px;align-items:center">${chips}${older}</div>
  <div class="tiny muted" style="margin:-8px 0 14px"><span style="color:var(--ok)">&#9679;</span> OKL report in &nbsp; <span style="color:var(--brand)">&#9679;</span> Engineering's report pasted &nbsp; <span style="color:${MI_OEE_COLOR}">&#9679;</span> OEE file in &nbsp; <span class="badge b-warn" style="padding:0 6px">2</span> left to do &nbsp; <span style="color:var(--ok)">&#10003;</span> moved &nbsp; <span style="color:var(--ok)">&#10003;&#10003;</span> reconciled
    ${oklInfo('Shown: every day with something left to do, and the last 7 days. A finished older day folds away; open it with Older day.')}</div>`;
}

// 124 (4 Dec 2026): two Engineering reports a day, the morning (day) shift's and the night shift's; each is pasted on its own
const MI_SHIFT = { day: 'morning', night: 'night' };
function miEngReports(d){ return [['day', d.eng], ['night', d.eng_night]].filter(([, e]) => e); }
function miEngCard(d, can){
  const reps = miEngReports(d);
  const pasting = can && (MI.parsed || MI.repaste || !reps.length);
  const summary = reps.filter(([sh]) => !(pasting && MI.shift === sh)).map(([sh, e]) => {
    const ppl = (e.people || []).map(p => p.name ? `<b>${esc(p.said)}</b> = ${esc(p.name)}`
      : (p.many || []).length ? `<b>${esc(p.said)}</b> <span style="color:var(--warn)">(${p.many.length} people in Engineering: ${esc(p.many.join(' or '))}. Left off: ask them to write the surname, then paste again)</span>`
      : `<b>${esc(p.said)}</b> <span style="color:var(--warn)">(not found in Engineering)</span>`).join(', ');
    const tot = e.total_stated != null && e.total != null && Math.abs(e.total_stated - e.total) > 2
      ? ` <span style="color:var(--warn)">(the summary says ${e.total_stated} min)</span>` : '';
    const n = (d.issues || []).reduce((s, i) => s + i.lines.filter(l => l.kind === 'eng' && (l.shift || 'day') === sh).length, 0);
    const open = MI.showRaw === sh;
    return `<div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>Engineering's ${MI_SHIFT[sh]} report ${I.check}</h3>
        <div class="sub">Pasted ${esc(prWhen(e.pasted_at))}${e.pasted_by ? ' by ' + esc(e.pasted_by) : ''}. ${n} machines, ${e.total || 0} min of repair time${tot}.</div></div>
        ${can ? `<div class="row" style="gap:6px"><button class="btn btn-ghost btn-sm" data-mi-raw="${sh}">${open ? 'Hide the text' : 'Show the text'}</button><button class="btn btn-ghost btn-sm" data-mi-repaste="${sh}">Paste again</button></div>` : ''}</div>
      <div class="card-b small">
        ${ppl ? `<div>Prepared by: ${ppl}. ${oklInfo('The people who wrote this shift\'s report. They are put on its new jobs as the technicians, and get the WhatsApp about them.\nA name not found in Engineering is left off; check the spelling in their report or in HR.')}</div>` : ''}
        ${e.pending ? `<div style="margin-top:6px">Pending: ${esc(e.pending)}</div>` : ''}
        ${open ? `<pre style="white-space:pre-wrap;margin-top:10px;font-size:12.5px;background:var(--surface-3, #F6F8F6);padding:10px;border-radius:var(--r-sm)">${esc(e.raw || '')}</pre>` : ''}
      </div></div>`;
  }).join('');
  if (!can) return summary || `<div class="notice info" style="margin-bottom:14px">${I.info}<div>Engineering's report is not pasted for this day yet.</div></div>`;
  if (!pasting) {
    const missing = ['day', 'night'].find(sh => !reps.some(([x]) => x === sh));
    return summary + (missing ? `<div style="margin:-4px 0 14px"><button class="btn btn-ghost btn-sm" data-mi-repaste="${missing}">${I.plus} Paste the ${MI_SHIFT[missing]} shift's report</button></div>` : '');
  }
  const p = MI.parsed;
  const sh = MI.shift || (p && p.shift) || (d.eng ? 'night' : 'day');
  let preview = '';
  if (p) {
    const other = p.date && p.date !== MI.day;
    const again = reps.some(([x]) => x === sh);
    preview = `<div style="margin-top:12px">
      ${p.flags.length ? `<div class="notice warn" style="margin-bottom:10px">${I.alert}<div>${p.flags.map(esc).join('<br>')}</div></div>` : ''}
      ${other ? `<div class="notice info" style="margin-bottom:10px">${I.info}<div>The report is dated <b>${esc(miDayLabel(p.date))}</b>, not ${esc(miDayLabel(MI.day))}. It will be saved to <b>${esc(miDayLabel(p.date))}</b>.</div></div>` : ''}
      <div class="field" style="margin-bottom:8px"><span class="lbl">Which shift's report?</span>
        <div class="seg">${['day', 'night'].map(x => `<button type="button" class="${sh === x ? 'on' : ''}" data-mi-shift="${x}">${x === 'day' ? 'Morning' : 'Night'}</button>`).join('')}</div>
        <div class="tiny muted" style="margin-top:4px">${p.shift && !MI.shift ? 'Read from the report. ' : ''}${again ? `It replaces the ${MI_SHIFT[sh]} report's lines not processed yet.` : `Its writers become the technicians of its jobs.`}</div></div>
      <div class="small" style="margin-bottom:6px">Read: <b>${p.entries.length}</b> machine${p.entries.length === 1 ? '' : 's'}${p.prepared_by ? ', prepared by ' + esc(p.prepared_by) : ''}. Check them, then save.</div>
      <div class="tbl-wrap"><table class="tbl" style="min-width:640px"><thead><tr><th>Machine</th><th>Problem</th><th>Times</th><th>Minutes</th><th>Status</th></tr></thead><tbody>
      ${p.entries.map(x => `<tr><td><b>${esc(x.machine)}</b></td><td class="small">${esc(x.problem)}</td>
        <td class="small mono">${x.windows.map(w => esc(w.from + '-' + w.to)).join('<br>') || '-'}</td>
        <td class="small">${x.minutes != null ? x.minutes : '-'}${x.minutes_stated != null && x.minutes_stated !== x.minutes ? ` <span class="muted">(says ${x.minutes_stated})</span>` : ''}</td>
        <td class="small">${esc(x.status || '-')}${x.flags.length ? `<div style="color:var(--warn);margin-top:3px">${x.flags.map(esc).join('<br>')}</div>` : ''}</td></tr>`).join('')}
      </tbody></table></div>
      <div class="row" style="gap:8px;margin-top:10px">
        <button class="btn btn-primary" id="miPasteSave" ${!p.entries.length || MI.busy ? 'disabled' : ''}>Save the ${MI_SHIFT[sh]} report to ${esc(miDayLabel(p.date || MI.day))}</button>
        <button class="btn btn-ghost" id="miPasteCancel">Cancel</button></div></div>`;
  }
  return summary + `<div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>Engineering's ${MI.shift ? MI_SHIFT[MI.shift] + ' ' : ''}report</h3>
      <div class="sub">Paste their "Daily activity report for maintenance" for this day, exactly as they sent it: the morning and the night shift's reports one at a time.</div></div>
      ${reps.length ? `<button class="btn btn-ghost btn-sm" id="miPasteCancel">Cancel</button>` : ''}</div>
    <div class="card-b">
      <textarea class="inp" id="miPaste" rows="${p ? 4 : 9}" style="width:100%;font-family:var(--mono);font-size:12.5px" placeholder="${esc(MI_EXAMPLE)}">${esc(MI.paste)}</textarea>
      ${p ? '' : `<button class="btn btn-primary" id="miRead" style="margin-top:10px">Read the report</button>`}
      ${preview}
    </div></div>`;
}

function miLineHtml(l, iss, d, can){
  const asset = l.asset_name || '';
  const pick = !l.asset && can && !iss.moved_at
    ? `<div style="margin-top:6px"><select class="inp" data-mi-asset="${l.id}" style="min-width:200px;padding:5px 8px"><option value="">Choose the machine...</option>${(d.assets || []).map(a => `<option value="${esc(a.code)}">${esc(a.name)}</option>`).join('')}</select>
       <label class="tiny" style="display:block;margin-top:3px"><input type="checkbox" data-mi-remember="${l.id}" checked> Remember "${esc(l.machine_text || '')}" for next time</label></div>` : '';
  const head = `<div class="tiny muted" style="text-transform:uppercase;letter-spacing:.05em;font-weight:700${l.kind === 'oee' ? ';color:' + MI_OEE_COLOR : ''}">${l.kind === 'prod' ? 'OKL production report' : l.kind === 'oee' ? 'OEE file' : 'Engineering\'s ' + (l.shift === 'night' ? 'night ' : d.eng_night ? 'morning ' : '') + 'report'}</div>`;
  const sep = l.kind === 'oee'
    ? (can && iss.lines.length > 1 ? `<button class="btn btn-ghost btn-sm" data-mi-oee-split="${l.id}" title="Not this stop: the OEE line becomes a stop of its own">Take off</button>` : '')
    : (can && !iss.moved_at && iss.lines.length > 1 ? `<button class="btn btn-ghost btn-sm" data-mi-split="${l.id}" title="Take this line out of the pair: it becomes an issue on its own">Separate</button>` : '');
  const edit = can && !iss.moved_at && l.kind === 'eng' ? `<button class="btn btn-ghost btn-sm" data-mi-edit="${l.id}">Correct</button>${(l.windows || []).length > 1 ? ` <button class="btn btn-ghost btn-sm" data-mi-engsplit="${l.id}" title="Several problems in one entry: one stop per time">Split</button>` : ''}` : '';
  const flags = (l.flags || []).length ? `<div class="small" style="color:var(--warn);margin-top:4px">${I.alert} ${(l.flags || []).map(esc).join('<br>')}</div>` : '';
  if (l.kind === 'oee') {
    const pickO = !l.asset && can
      ? `<div style="margin-top:6px"><select class="inp" data-mi-asset="${l.id}" style="min-width:200px;padding:5px 8px"><option value="">Choose the machine...</option>${(d.assets || []).map(a => `<option value="${esc(a.code)}">${esc(a.name)}</option>`).join('')}</select>
         <label class="tiny" style="display:block;margin-top:3px"><input type="checkbox" data-mi-remember="${l.id}" checked> Remember "${esc(l.machine_text || '')}" for next time</label></div>` : '';
    return `<div style="flex:1 1 280px;min-width:0;padding:10px 12px;border:1px solid var(--line-2);border-left:3px solid ${MI_OEE_COLOR};border-radius:var(--r-sm);background:var(--surface)">
      <div class="row between" style="gap:6px">${head}<div class="row" style="gap:4px">${sep}</div></div>
      <div class="small" style="margin-top:4px"><div><b>${esc(l.product || '')}</b> · ${esc(l.machine_text || '')}${asset && asset !== l.machine_text ? ` <span class="muted">(${esc(asset)})</span>` : ''}</div>
        <div style="margin-top:2px">${esc(l.problem)} <b>${l.minutes} min</b> <span class="muted">· ${esc(l.oee_class || '')} downtime</span></div></div>${pickO}</div>`;
  }
  const body = l.kind === 'prod'
    ? `<div><b>${esc(l.product || '')}</b> · ${esc(l.machine_text || '')}${asset && asset !== l.machine_text ? ` <span class="muted">(${esc(asset)})</span>` : ''}</div>
       <div style="margin-top:2px">${esc(l.problem)} <b>${l.minutes} min</b></div>${l.action ? `<div class="small muted" style="margin-top:2px">Action in the file: ${esc(l.action)}</div>` : ''}`
    : `<div><b>${esc(l.machine_text || '')}</b>${asset && asset !== l.machine_text ? ` <span class="muted">(${esc(asset)})</span>` : ''}: ${esc(l.problem)}</div>
       <div class="small" style="margin-top:2px"><span class="mono">${(l.windows || []).map(w => esc(w.from + '-' + w.to)).join(', ') || 'no times'}</span>
         · <b>${l.minutes != null ? l.minutes : (l.minutes_stated != null ? l.minutes_stated : '?')} min</b>${l.minutes_stated != null && l.minutes != null && Math.abs(l.minutes - l.minutes_stated) > 2 ? ` <span style="color:var(--warn)">(says ${l.minutes_stated})</span>` : ''}
         ${l.status ? ' · ' + esc(l.status) : ''}${l.follow_up ? ' · ' + esc(l.follow_up) : ''}</div>
       ${l.action ? `<div class="small muted" style="margin-top:3px;white-space:pre-wrap">${esc(l.action)}</div>` : ''}`;
  return `<div style="flex:1 1 280px;min-width:0;padding:10px 12px;border:1px solid var(--line-2);border-radius:var(--r-sm);background:var(--surface)">
    <div class="row between" style="gap:6px">${head}<div class="row" style="gap:4px">${edit}${sep}</div></div>
    <div class="small" style="margin-top:4px">${body}</div>${pick}${flags}</div>`;
}

function miDecLabel(k, iss){ return k === 'job_fill' && iss.job_id ? 'Machine: Engineering (fills ' + iss.job_id + ')' : MI_DEC[k] || k; }
function miDecButtons(iss){
  const eff = iss.effective, sug = iss.decision === 'auto';
  const btn = ([k, l, tip]) => {
    const key = k === 'job_new' && iss.job_id ? 'job_fill' : k, on = eff === key || (k === 'job_new' && eff === 'job_fill');
    const label = k === 'job_new' && iss.job_id ? 'Engineering (' + iss.job_id + ')' : l;
    return `<button type="button" class="btn btn-sm ${on ? 'btn-primary' : 'btn-ghost'}" data-mi-dec-b="${iss.id}" data-v="${key}" title="${esc(tip)}" style="${on ? '' : 'border:1px solid var(--line)'}">${esc(label)}</button>`;
  };
  return `<div class="row" style="gap:6px;flex-wrap:wrap;align-items:center"><span class="tiny muted" style="text-transform:uppercase;letter-spacing:.05em;font-weight:700">Machine</span>${MI_DEC_BTN.slice(0, 2).map(btn).join('')}
    <span class="tiny muted" style="margin-left:6px">or</span>${MI_DEC_BTN.slice(2).map(btn).join('')}
    ${sug ? '<span class="tiny muted">(suggested)</span>' : `<button class="btn btn-ghost btn-sm" data-mi-dec-auto="${iss.id}">Back to suggested</button>`}</div>`;
}
function miJobLine(j){
  const src = { call: 'floor call', stop: 'machine stop', console: 'console job', report: 'from a report', import: 'imported' }[j.source] || j.source;
  return esc(j.job_id) + ' · ' + esc(j.asset_name || j.asset_code || '') + ' · ' + esc(src) + (j.at ? ' ' + esc(prTime(j.at)) : '') + ' · ' + esc(j.status) + (j.what ? ' · ' + esc(String(j.what).slice(0, 50)) : '');
}

// 104: the stop's reason (Settings > Downtime reasons), class and minutes; the OEE file's minutes are final once it is in
function miFactsHtml(iss, can){
  const f = iss.facts || {};
  const how = { set: 'chosen', oee: 'from the OEE file', list: 'from the reasons list' }[f.reason_how] || '';
  let reason;
  if (f.reason) reason = `Reason: <b>${esc(f.reason)}</b> <span class="muted">(${esc(how)})</span>${can ? ` <button class="btn btn-ghost btn-sm" data-mi-reason="${iss.id}">Change</button>` : ''}`;
  else if (iss.suggest) reason = `Reason: <span style="color:var(--warn)">${esc(iss.suggest)}?</span> <span class="muted">(closest in the reasons list)</span>${can ? ` <button class="btn btn-ghost btn-sm" data-mi-reason-ok="${iss.id}">Yes, that</button> <button class="btn btn-ghost btn-sm" data-mi-reason="${iss.id}">Choose another</button>` : ''}`;
  else reason = `Reason: <span class="muted">not in the reasons list</span>${can ? ` <button class="btn btn-ghost btn-sm" data-mi-reason="${iss.id}">Choose</button>` : ''}`;
  // 125 (4 Dec 2026): one downtime figure: typed, else Engineering's report (all its lines), else the daily report
  const src = { typed: 'typed', eng: 'Engineering\'s report', prod: 'daily report', oee: 'OEE file', job: 'the job' }[f.minutes_from] || '';
  const edit = can && !iss.moved_at;
  const pick = (label, v) => v == null ? '' : edit && v !== f.minutes
    ? `<button class="btn btn-ghost btn-sm" data-mi-min-pick="${iss.id}" data-v="${v}" title="Use this">${label} ${v}</button>`
    : `<span class="muted">${label} ${v}</span>`;
  const both = f.report_minutes != null && f.eng_minutes != null;
  const differ = both ? ` <span${f.report_minutes !== f.eng_minutes ? ' style="color:var(--warn)"' : ''}>${pick('Engineering', f.eng_minutes)} · ${pick('Daily report', f.report_minutes)}</span>`
    : f.minutes_from === 'typed' ? ` <span class="muted">${f.eng_minutes != null ? 'Engineering ' + f.eng_minutes : f.report_minutes != null ? 'Daily report ' + f.report_minutes : ''}</span>` : '';
  const minBox = edit
    ? `<input class="inp" type="number" min="0" max="1440" step="1" data-mi-min="${iss.id}" value="${f.minutes != null ? f.minutes : ''}" style="width:78px;padding:4px 8px;display:inline-block"> min`
      + (f.minutes_from === 'typed' ? ` <button class="btn btn-ghost btn-sm" data-mi-min-clear="${iss.id}" title="Back to the reports' figure">Undo typed</button>` : '')
    : `<b>${f.minutes != null ? f.minutes : '?'} min</b>`;
  const cls = { Machine: 'Machine downtime', Operational: 'Operational downtime', Idle: 'Idle', Planned: 'Planned', none: 'Not a stop', duplicate: 'Same stop as another (not counted)',
    deleted: 'Deleted (not counted)', replaced: 'Replaced by the OEE file (not counted)' }[f.class] || f.class || '';
  return `<div class="small" style="margin-top:8px;display:flex;gap:14px;flex-wrap:wrap;align-items:center">
      <span>${reason} ${oklInfo('The reason from Settings > Downtime reasons (all spellings of a reason together), so RCAs and the Pareto count it once.\nA word match is only a suggestion until you say yes; then this spelling is remembered in the list.')}</span>
      <span>${esc(cls)} · ${minBox} <span class="muted">(${esc(src)})</span>${differ} ${oklInfo('The downtime of this stop: Engineering\'s report (all its lines added), else the daily production report. When they differ, tap the right one or type it.\nThat figure goes into the system: the job, the OEE dashboard and the RCAs.')}</span></div>`;
}
function miReconHtml(iss, d, can){
  const f = iss.facts || {};
  if (!iss.recon && !iss.dup_of && !MI.rcEdit[iss.id]) return '';   // 113: no more Reconcile; decisions made before still show
  if (!f.oee_in || !iss.moved_at) return '';
  const done = iss.recon || iss.dup_of;
  if (done && !MI.rcEdit[iss.id]) {
    const other = iss.dup_of ? (d.issues || []).find(o => o.id === iss.dup_of) : null;
    const lbl = iss.recon === 'duplicate' || iss.dup_of ? 'Same stop as ' + (other ? miIssueName(other) : '#' + iss.dup_of)
      : iss.recon === 'operational' ? 'Operational: ' + (f.reason || '') : MI_RECON[iss.recon] || iss.recon;
    return `<div class="small" style="margin-top:8px;color:var(--ok)">&#10003; Reconciled: ${esc(lbl)}${iss.job_id && iss.recon === 'job' ? ` · <a href="../engineering/#/jobs/${esc(iss.job_id)}" target="_blank" rel="noopener">${esc(iss.job_id)}</a>` : ''}
      <span class="muted">· ${esc(prWhen(iss.recon_at))}${iss.recon_by ? ' by ' + esc(iss.recon_by) : ''}</span>${can ? ` <button class="btn btn-ghost btn-sm" data-mi-recon-edit="${iss.id}">Change</button>` : ''}</div>`;
  }
  if (!f.need && !MI.rcEdit[iss.id]) return `<div class="small muted" style="margin-top:8px">${I.check} Matches the OEE file${can ? ` <button class="btn btn-ghost btn-sm" data-mi-recon-edit="${iss.id}">Reconcile anyway</button>` : ''}</div>`;
  const need = MI_NEED[f.need] || ['Reconcile', ''];
  if (!can) return `<div class="small" style="margin-top:8px;color:var(--warn)">${I.alert} ${esc(need[0])}: waiting for a decision.</div>`;
  const def = f.need === 'class' ? 'operational' : f.need === 'not_in_oee' ? (iss.job_id ? 'job' : 'operator') : '';
  const rc = MI.rc[iss.id] = MI.rc[iss.id] || { decision: iss.recon || def, reason: f.need === 'class' || iss.recon === 'operational' ? (f.reason || '') : '', job: '', dup_of: iss.dup_of || '' };
  const reasons = (d.reasons || []);
  const groups = ['Operational', 'Machine', 'Planned', 'Idle'].map(g => { const l = reasons.filter(r => r.grp === g); return l.length ? `<optgroup label="${g}">${l.map(r => `<option value="${esc(r.value)}" ${r.value === rc.reason ? 'selected' : ''}>${esc(r.value)}</option>`).join('')}</optgroup>` : ''; }).join('');
  const others = (d.issues || []).filter(o => o.id !== iss.id && !o.dup_of && o.recon !== 'duplicate');
  const asset = (iss.lines.find(l => l.asset) || {}).asset;
  const jobs = (d.jobs || []).filter(j => !(d.issues || []).some(o => o.job_id === j.job_id)).sort((a, b) => (b.asset_code === asset) - (a.asset_code === asset));
  let extra = '';
  // 132: a reason not in the list is added where it is chosen (as an operational reason)
  if (rc.decision === 'operational') extra = `<select class="inp" data-mi-rc-reason="${iss.id}" style="padding:5px 8px;max-width:280px"><option value="">Choose the reason...</option>${groups}<option value="__new" ${rc.isNew ? 'selected' : ''}>+ A new reason...</option></select>`
    + (rc.isNew ? `<input class="inp" data-mi-rc-new="${iss.id}" maxlength="100" placeholder="The new reason (added to the list)" value="${esc(rc.reason || '')}" style="padding:5px 8px;max-width:260px">` : '');
  else if (rc.decision === 'duplicate') extra = `<select class="inp" data-mi-rc-dup="${iss.id}" style="padding:5px 8px;max-width:320px"><option value="">The same stop as...</option>${others.map(o => `<option value="${o.id}" ${String(o.id) === String(rc.dup_of) ? 'selected' : ''}>${esc(miIssueName(o) + ': ' + miIssueWhat(o))}</option>`).join('')}</select>`;
  else if (rc.decision === 'job' && !iss.job_id) extra = `<select class="inp" data-mi-rc-job="${iss.id}" style="padding:5px 8px;max-width:320px"><option value="">A new job for Engineering to fill</option>${jobs.map(j => `<option value="${esc(j.job_id)}" ${j.job_id === rc.job ? 'selected' : ''}>Link ${miJobLine(j)}</option>`).join('')}</select>`;
  return `<div style="margin-top:10px;padding:10px 12px;border-radius:var(--r-sm);background:var(--warn-bg, #fff7e6)">
    <div class="small strong" style="color:var(--warn)">${I.alert} ${esc(need[0])} ${oklInfo(need[1] + '\nThe OEE file\'s minutes are final once it is uploaded.')}</div>
    <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center">
      <select class="inp" data-mi-rc-dec="${iss.id}" style="padding:6px 8px;min-width:260px;font-weight:600"><option value="">What was it?</option>${Object.keys(MI_RECON).map(k => `<option value="${k}" ${k === rc.decision ? 'selected' : ''}>${esc(MI_RECON[k])}</option>`).join('')}</select>
      ${extra}
      <button class="btn btn-primary btn-sm" data-mi-rc-save="${iss.id}" ${MI.busy || !rc.decision ? 'disabled' : ''}>Save</button>
      ${MI.rcEdit[iss.id] ? `<button class="btn btn-ghost btn-sm" data-mi-rc-cancel="${iss.id}">Cancel</button>` : ''}
      ${(iss.recon || iss.dup_of) ? `<button class="btn btn-ghost btn-sm" data-mi-rc-clear="${iss.id}">Clear the decision</button>` : ''}</div></div>`;
}
function miIssueName(o){ const l = (o.lines || []).find(x => x.asset_name) || (o.lines || [])[0] || {}; return l.asset_name || l.machine_text || 'Machine?'; }
function miIssueWhat(o){ const l = (o.lines || [])[0] || {}; return String(l.problem || '').slice(0, 40) + ' (' + ((o.facts || {}).minutes != null ? o.facts.minutes : l.minutes) + ' min)'; }

function miIssueHtml(iss, d, can){
  const moved = !!iss.moved_at;
  const order = { prod: 0, eng: 1, oee: 2 };
  const lines = iss.lines.slice().sort((a, b) => (order[a.kind] || 0) - (order[b.kind] || 0));
  const hasProd = lines.some(l => l.kind === 'prod'), hasEng = lines.some(l => l.kind === 'eng'), hasOee = lines.some(l => l.kind === 'oee');
  const name = (lines.find(l => l.asset_name) || {}).asset_name || (lines[0] || {}).machine_text || 'Machine?';
  const oeeTag = hasOee && (hasProd || hasEng) ? ` <span class="badge" style="background:#efedfb;color:${MI_OEE_COLOR}">+ OEE file</span>` : '';
  const kind = (hasProd && hasEng ? '<span class="badge b-ok">In both reports</span>'
    : hasProd ? `<span class="badge b-warn">Only in the production report</span> ${oklInfo('Engineering did not report this stop. Often the operator fixed it.\nIt does not become a job unless you choose one. It stays here for the Process Improvement work.')}`
    : hasEng ? `<span class="badge">Only in Engineering's report</span>`
    : `<span class="badge" style="background:#efedfb;color:${MI_OEE_COLOR}">OEE file</span>`) + oeeTag;
  let job = '';
  if (iss.job) job = `<div class="small" style="margin-top:8px">${I.check} Linked job: <a href="../engineering/#/jobs/${esc(iss.job.job_id)}" target="_blank" rel="noopener">${miJobLine(iss.job)}</a>
      ${oklInfo('A job that already exists for this machine on this day (a floor call, a stop or a job started in the console).\nOn Move to jobs only its EMPTY fields are filled; nothing in it is overwritten.')}</div>`;
  let ctl = '';
  if (moved) {
    const what = { job_fill: 'Engineering: fills ' + (iss.job_id || ''), job_new: 'Engineering: ' + (iss.job_id || '') + ' to fill in', job_empty: 'Engineering: ' + (iss.job_id || '') + ' to fill in',
                   keep: 'Kept here', operator: 'Machine: the operator fixed it', not_machine: 'Operational', operational: 'Operational', delete: 'Deleted (counted nowhere)',
                   oee: 'From the OEE file (' + String((iss.facts || {}).class || '').toLowerCase() + ')' }[iss.moved_as] || iss.moved_as;
    ctl = iss.moved_as === 'oee' ? `<div class="small muted" style="margin-top:8px">${esc(what)} · ${esc(prWhen(iss.moved_at))}${iss.job_id ? ` · <a href="../engineering/#/jobs/${esc(iss.job_id)}" target="_blank" rel="noopener">open</a>` : ''}</div>`
      : `<div class="small" style="margin-top:8px;color:var(--ok)">&#10003; ${esc(what)}${iss.job_id && iss.moved_as && iss.moved_as.indexOf('job') === 0 ? ` · <a href="../engineering/#/jobs/${esc(iss.job_id)}" target="_blank" rel="noopener">open</a>` : ''}
      <span class="muted">· ${esc(prWhen(iss.moved_at))}${iss.moved_by ? ' by ' + esc(iss.moved_by) : ''}</span></div>`;
  } else if (can) {
    const others = (d.issues || []).filter(o => o.id !== iss.id && !o.moved_at);
    const pairSel = lines.length === 1 && others.length ? `<select class="inp" data-mi-pair="${lines[0].id}" style="padding:5px 8px;max-width:260px"><option value="">Pair with...</option>${
      others.map(o => { const l0 = o.lines[0] || {}; return `<option value="${o.id}">${esc((l0.asset_name || l0.machine_text || '') + ': ' + String(l0.problem || '').slice(0, 40))}</option>`; }).join('')}</select>` : '';
    const asset = (lines.find(l => l.asset) || {}).asset;
    const jobs = (d.jobs || []).filter(j => !(d.issues || []).some(o => o.id !== iss.id && o.job_id === j.job_id));
    const jobsSorted = jobs.slice().sort((a, b) => (b.asset_code === asset) - (a.asset_code === asset));
    const jobSel = `<select class="inp" data-mi-link="${iss.id}" style="padding:5px 8px;max-width:300px"><option value="">${iss.job_id ? 'No job (unlink)' : 'Link an existing job...'}</option>${
      jobsSorted.map(j => `<option value="${esc(j.job_id)}" ${j.job_id === iss.job_id ? 'selected' : ''}>${miJobLine(j)}</option>`).join('')}</select>`;
    ctl = `<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center">
      <span class="small strong">What was it?</span> ${oklInfo('Suggested: Engineering when it is in their report (or a floor call is linked), Operational when its reason is an operational one, else the operator fixed it.\nChange it and it stays as you set it. Nothing happens until you Process the day.')}</div>
      <div style="margin-top:6px">${miDecButtons(iss)}</div>
      <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">${pairSel}${jobs.length || iss.job_id ? jobSel : ''}</div>`;
  } else {
    ctl = `<div class="small" style="margin-top:8px">Will be: <b>${esc(miDecLabel(iss.effective, iss))}</b></div>`;
  }
  const waits = false;
  return `<div class="card" style="margin-bottom:10px${moved && !waits ? ';opacity:.85' : ''}" data-mi-issue="${iss.id}"><div class="card-b">
    <div class="row between" style="gap:8px;flex-wrap:wrap;margin-bottom:8px"><div class="strong" style="font-size:15px">${esc(name)}</div><div>${kind}</div></div>
    <div class="row" style="gap:10px;flex-wrap:wrap;align-items:stretch">${lines.map(l => miLineHtml(l, iss, d, can)).join('')}</div>
    ${miFactsHtml(iss, can)}${job}${ctl}${miReconHtml(iss, d, can)}</div></div>`;
}

function miMoveBar(d, can){
  const open = (d.issues || []).filter(i => !i.moved_at);
  if (!open.length || !can) return '';
  const n = k => open.filter(i => i.effective === k).length;
  const parts = [[n('job_new'), 'job', 'jobs', ' for Engineering to fill in'], [n('job_fill'), 'existing job', 'existing jobs', ' filled (empty fields only)'],
                 [n('operator'), 'machine stop', 'machine stops', ' the operator fixed'], [n('operational'), 'operational stop', 'operational stops', ''],
                 [n('delete'), 'deleted', 'deleted', '']]
    .filter(p => p[0]).map(p => '<b>' + p[0] + '</b> ' + (p[0] === 1 ? p[1] : p[2]) + p[3]);
  const noEng = !d.eng && !d.eng_night ? `<div class="notice warn" style="margin-bottom:10px">${I.alert}<div>Engineering's report is not pasted for this day. You can still move: their entries can be pasted later and moved then.</div></div>` : '';
  const noMachine = open.filter(i => i.effective === 'job_new' && !i.lines.some(l => l.asset));
  return `<div class="card" style="margin:14px 0;border-color:var(--brand-100)"><div class="card-b">${noEng}
    <div class="row between" style="gap:12px;flex-wrap:wrap"><div class="small">Processing the day makes: ${parts.join(', ')}.${noMachine.length ? `<div style="color:var(--danger);margin-top:4px">${noMachine.length} issue${noMachine.length === 1 ? ' needs' : 's need'} the machine chosen first.</div>` : ''}</div>
    <button class="btn btn-primary" id="miMove" ${MI.busy || noMachine.length ? 'disabled' : ''}>Process the day</button></div></div></div>`;
}

function viewMachineIssues(){
  // a link with ?day= (the OEE upload's list) opens that day once
  const qd = (currentPath().split('?')[1] || '').match(/(?:^|&)day=(\d{4}-\d{2}-\d{2})/);
  if (qd && MI.linked !== qd[1]) { MI.linked = qd[1]; MI.want = qd[1]; }
  if (MI.want && !MI.loading) { const w = MI.want; MI.want = null; miLoad(w); }
  if (!MI.loading && ((!MI.data && !MI.err) || (MI.data && Date.now() - (MI.at || 0) > 60000))) miLoad(MI.day);
  const can = miCan();
  const head = pageHead('Machine issues', 'Machine stops from the OKL report and Engineering\'s own report, side by side, before they become Engineering jobs.');
  const tabs = '';
  if (!MI.data) return { title: 'Machine issues', crumb: 'My tasks', html: head + tabs + `<div class="card"><div class="card-b">${MI.err
      ? `<div class="notice danger">${I.alert}<div>${esc(MI.err)} <button class="btn btn-ghost btn-sm" id="miRetry">Try again</button></div></div>` : '<div class="small muted">Loading...</div>'}</div></div>`,
    bind: () => { const b = $('#miRetry'); if (b) b.onclick = () => { MI.err = ''; miLoad(MI.day); render(); }; } };
  const days = MI.data.days || [], d = MI.data.day;
  let main;
  if (!d) main = `<div class="card"><div class="card-b">${emptyState('info', 'No report days yet', 'Machine issues start on ' + esc(miDayLabel(MI.data.from)) + '. The days appear once the OKL report for them is in (Daily production report > Check mailbox), or when you paste Engineering\'s report.')}</div></div>`
      + (can ? miEngCard({ issues: [], assets: [] }, can) : '');
  else {
    const open = (d.issues || []).filter(i => !i.moved_at), moved = (d.issues || []).filter(i => i.moved_at);
    const toRecon = moved.filter(i => MI.rcEdit[i.id]), rest = moved.filter(i => !toRecon.includes(i));
    const steps = ['live', 'reported', 'reconciled'], at = steps.indexOf(d.status);
    const stepHtml = `<div class="row" style="gap:4px;align-items:center" title="Live: floor calls only. Processed: every stop decided. OEE file in: its planned, idle and operational time added.">${steps.map((s, k) =>
      `<span class="tiny" style="padding:2px 9px;border-radius:10px;${k <= at ? 'background:var(--ok-bg);color:var(--ok);font-weight:700' : 'background:#eef0ee;color:var(--text-3)'}">${k < at ? '&#10003; ' : ''}${MI_STATUS[s]}</span>`).join('<span class="tiny muted">&rarr;</span>')}</div>`;
    const top = `<div class="row between" style="gap:10px;flex-wrap:wrap;margin-bottom:10px"><div class="row" style="gap:12px;flex-wrap:wrap;align-items:center"><h2 style="margin:0;font-size:18px">${esc(typeof prLong === 'function' ? prLong(d.day) : d.day)}</h2>${stepHtml}</div>
      <div class="small muted">${d.report ? 'OKL report in' : '<span style="color:var(--warn)">OKL report not in yet</span>'}${d.processed_at ? ' · moved ' + esc(prWhen(d.processed_at)) + (d.processed_by ? ' by ' + esc(d.processed_by) : '') : ''}${d.oee ? ' · OEE file in (' + esc(d.oee.file_name || '') + ')' : ' · OEE file not in yet'}</div></div>`;
    const list = open.length ? open.map(i => miIssueHtml(i, d, can)).join('')
      : `<div class="card"><div class="card-b">${emptyState('check', moved.length ? 'Everything on this day is moved' : 'No machine issues on this day',
          moved.length ? 'New lines appear here if the report changes or Engineering\'s report is pasted again.' : (d.report ? 'The OKL report has no machine stops for this day.' : 'Waiting for the OKL report or Engineering\'s report.'))}</div></div>`;
    const reconHtml = toRecon.map(i => miIssueHtml(i, d, can)).join('');
    const movedHtml = rest.length ? `<div style="margin-top:14px"><button class="btn btn-ghost btn-sm" id="miMovedToggle">${MI.showMoved ? 'Hide' : 'Show'} the ${rest.length} ${d.oee ? 'stops that agree' : 'moved'}</button>
      ${MI.showMoved ? `<div style="margin-top:10px">${rest.map(i => miIssueHtml(i, d, can)).join('')}</div>` : ''}</div>` : '';
    main = top + miCheckCard(d) + miEngCard(d, can) + `<div class="small strong" style="margin:4px 0 8px">Stops to decide (${open.length})</div>` + list
      + miMoveBar(d, can) + reconHtml + movedHtml;
  }
  return { title: 'Machine issues', crumb: 'My tasks', keepScroll: true, html: head + tabs + miHow() + miDayBar(days) + main, bind: miBind };
}

// 113: the day's minutes by source, and what is missing (Downtime check)
function miCheckCard(d){
  const c = d.check; if (!c) return '';
  const bc = c.by_class || {}, m = k => (bc[k] || {}).minutes || 0;
  const cell = (l, v, sub) => `<div style="flex:1 1 120px"><div class="tiny muted">${l}</div><div class="strong">${v}</div>${sub ? `<div class="tiny muted">${sub}</div>` : ''}</div>`;
  const flags = (c.flags || []).map(f => `<span class="badge ${f === 'oee_gap' || f === 'eng_total_wrong' ? 'b-warn' : 'b-slate'}">${esc(MI_FLAG[f] || f)}</span>`).join(' ');
  return `<div class="card" style="margin-bottom:14px"><div class="card-b">
    <div class="row between" style="gap:8px;flex-wrap:wrap;margin-bottom:8px"><div class="small strong">Downtime check ${oklInfo('Each source\'s minutes for this day, and the decided totals.\nThe OEE file\'s machine minutes are only a check: machine stops come from the reports.')}</div><div>${flags || '<span class="badge b-ok">All in</span>'}</div></div>
    <div class="row" style="gap:10px;flex-wrap:wrap">
      ${cell('OKL report', c.report_min + ' min', c.report_n + ' stops')}
      ${cell('Engineering\'s report', c.eng_in ? c.eng_min + ' min' : 'not pasted', c.eng_stated != null ? 'their total: ' + c.eng_stated + ' min' : '')}
      ${cell('OEE file, machine', c.oee_in ? c.oee_machine_min + ' min' : 'not in', c.oee_in ? 'operational ' + c.oee_operational_min + ' · idle/planned ' + c.oee_idle_planned_min : '')}
      ${cell('Machine (decided)', m('Machine') + ' min', 'operator ' + c.machine_operator_min + ' · Engineering ' + c.machine_engineering_min)}
      ${cell('Operational', m('Operational') + ' min', 'idle ' + m('Idle') + ' · planned ' + m('Planned'))}</div></div></div>`;
}

function miEditLine(l){
  const d = MI.data.day;
  openModal({ title: 'Correct Engineering\'s line', sub: l.machine_text + ': ' + l.problem, size: 'wide',
    body: `<div class="grid g2" style="gap:12px">
      <div class="field"><label>Machine</label><select class="inp" id="miEA"><option value="">Choose the machine...</option>${(d.assets || []).map(a => `<option value="${esc(a.code)}" ${a.code === l.asset ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select></div>
      <div class="field"><label>Problem</label><input class="inp" id="miEP" maxlength="300" value="${esc(l.problem)}"></div>
      <div class="field"><label>Times (start-end, a comma between)</label><input class="inp mono" id="miEW" value="${esc((l.windows || []).map(w => w.from + '-' + w.to).join(', '))}" placeholder="09:15-11:53, 13:45-14:10"></div>
      <div class="field"><label>Minutes they wrote</label><input class="inp" id="miEM" inputmode="numeric" maxlength="5" value="${l.minutes_stated == null ? '' : l.minutes_stated}"></div>
      <div class="field"><label>Status</label><input class="inp" id="miES" maxlength="60" value="${esc(l.status || '')}" placeholder="Resolved, Monitoring, Pending"></div>
      <div class="field"><label>Follow-up</label><input class="inp" id="miEF" maxlength="300" value="${esc(l.follow_up || '')}"></div></div>
      <div class="field" style="margin-top:12px"><label>Action taken</label><textarea class="inp" id="miEX" rows="4" maxlength="2000">${esc(l.action || '')}</textarea></div>
      <span class="err-msg hide" data-err="miE"></span>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="miESave">Save</button>`,
    onMount: (w, close) => {
      $('#miESave', w).onclick = async () => {
        const txt = $('#miEW', w).value.trim(), windows = [];
        for (const part of txt ? txt.split(',') : []) {
          const m = part.trim().match(/^(\d{1,2})[:.](\d{2})\s*-\s*(\d{1,2})[:.](\d{2})$/);
          if (!m) { setErr('miE', 'Write each time as 09:15-11:53.', w); return; }
          windows.push({ from: miTwo(m[1]) + ':' + m[2], to: miTwo(m[3]) + ':' + m[4] });
        }
        const r = await miSave({ op: 'line', line: l.id, asset: $('#miEA', w).value, problem: $('#miEP', w).value, windows,
          minutes_stated: $('#miEM', w).value.trim(), status: $('#miES', w).value, follow_up: $('#miEF', w).value, action: $('#miEX', w).value }, ['Saved']);
        if (r) close();
      };
    } });
}

// 104: choose the stop's reason from Settings > Downtime reasons; "remember" puts the report's spelling into that list
function miReasonPick(iss){
  const d = MI.data.day, f = iss.facts || {}, cur = f.reason || iss.suggest || '';
  const texts = [...new Set(iss.lines.filter(l => l.kind !== 'oee').map(l => l.problem).filter(Boolean))];
  const groups = ['Machine', 'Operational', 'Planned', 'Idle'].map(g => { const l = (d.reasons || []).filter(r => r.grp === g);
    return l.length ? `<optgroup label="${g}">${l.map(r => `<option value="${esc(r.value)}" ${r.value === cur ? 'selected' : ''}>${esc(r.value)}</option>`).join('')}</optgroup>` : ''; }).join('');
  openModal({ title: 'The reason', sub: miIssueName(iss) + ': ' + texts.concat(iss.lines.filter(l => l.kind === 'oee').map(l => l.problem)).join(' / '), size: 'narrow',
    body: `<div class="field"><label>Reason (Settings &gt; Downtime reasons)</label><select class="inp" id="miRP"><option value="">No reason (clear)</option>${groups}<option value="__new">+ A new reason...</option></select></div>
      <div class="grid g2 hide" id="miRN"><div class="field"><label for="miRNt">The new reason</label><input class="inp" id="miRNt" maxlength="100"></div>
        <div class="field"><label for="miRNk">Usually a</label><select class="inp" id="miRNk">${['Machine', 'Operational', 'Planned', 'Idle'].map(g => `<option>${g}</option>`).join('')}</select>
          <div class="tiny muted">Only the usual kind: what is decided for this stop below still wins.</div></div></div>
      ${texts.length ? `<label class="small" style="display:block;margin-top:8px"><input type="checkbox" id="miRR" checked> Remember ${texts.map(t => '"' + esc(t) + '"').join(', ')} as this reason</label>
        <div class="tiny muted" style="margin-top:4px">Next time the same words come in, the reason is filled by itself. The spellings show in Process Improvement &gt; Settings &gt; Downtime reasons.</div>` : ''}
      <div class="tiny muted" style="margin-top:8px">Not in the list? Choose <b>+ A new reason</b>: it is added to Process Improvement &gt; Settings &gt; Downtime reasons.</div>`,
    footer: `<button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="miRS">Save</button>`,
    onMount: (w, close) => {
      $('#miRP', w).onchange = e => { const on = e.target.value === '__new'; $('#miRN', w).classList.toggle('hide', !on); if (on) $('#miRNt', w).focus(); };
      $('#miRS', w).onclick = async () => {
        const isNew = $('#miRP', w).value === '__new', v = isNew ? $('#miRNt', w).value.trim() : $('#miRP', w).value, rem = $('#miRR', w);
        if (isNew && v.length < 3) { toast('Give the new reason', '3 to 100 characters.', 'warn'); return; }
        const r = await miSave({ op: 'reason', issue: iss.id, reason: v || null, remember: !!(v && rem && rem.checked), new_kind: isNew ? $('#miRNk', w).value : undefined },
          ['Reason saved', isNew ? '"' + v + '" is added to the downtime reasons.' : '']);
        if (r) close();
      }; } });
}

function miBind(){
  const on = (sel, ev, fn) => $$(sel).forEach(el => { el[ev] = () => fn(el); });
  const pickDay = day => { MI.parsed = null; MI.paste = ''; MI.repaste = false; MI.shift = ''; MI.showRaw = false; MI.rc = {}; MI.rcEdit = {}; MI.day = day; miLoad(MI.day); };
  on('[data-mi-day]', 'onclick', el => pickDay(el.dataset.miDay));
  const od = $('#miOlder'); if (od) od.onchange = () => { if (od.value) pickDay(od.value); };
  // 104: reasons and Reconcile
  const issueOf = id => (MI.data.day.issues || []).find(i => i.id === +id);
  on('[data-mi-reason-ok]', 'onclick', el => { const i = issueOf(el.dataset.miReasonOk); if (i && i.suggest) miSave({ op: 'reason', issue: i.id, reason: i.suggest, remember: true }, ['Reason saved', 'This spelling is remembered in the Downtime reasons list.']); });
  on('[data-mi-reason]', 'onclick', el => { const i = issueOf(el.dataset.miReason); if (i) miReasonPick(i); });
  on('[data-mi-oee-split]', 'onclick', el => miSave({ op: 'oee_split', line: +el.dataset.miOeeSplit }, ['Taken off', 'The OEE line is a stop of its own now: reconcile it.']));
  on('[data-mi-recon-edit]', 'onclick', el => { MI.rcEdit[el.dataset.miReconEdit] = true; render(); });
  on('[data-mi-rc-cancel]', 'onclick', el => { delete MI.rcEdit[el.dataset.miRcCancel]; delete MI.rc[el.dataset.miRcCancel]; render(); });
  on('[data-mi-rc-dec]', 'onchange', el => { const rc = MI.rc[el.dataset.miRcDec] = MI.rc[el.dataset.miRcDec] || {}; rc.decision = el.value; render(); });
  on('[data-mi-rc-reason]', 'onchange', el => { const rc = MI.rc[el.dataset.miRcReason] = MI.rc[el.dataset.miRcReason] || {};
    if (el.value === '__new') { rc.isNew = true; rc.reason = ''; render(); const n = $(`[data-mi-rc-new="${el.dataset.miRcReason}"]`); if (n) n.focus(); }
    else { const was = rc.isNew; rc.isNew = false; rc.reason = el.value; if (was) render(); } });
  on('[data-mi-rc-new]', 'oninput', el => { (MI.rc[el.dataset.miRcNew] = MI.rc[el.dataset.miRcNew] || {}).reason = el.value.trim(); });
  on('[data-mi-rc-dup]', 'onchange', el => { (MI.rc[el.dataset.miRcDup] = MI.rc[el.dataset.miRcDup] || {}).dup_of = el.value; });
  on('[data-mi-rc-job]', 'onchange', el => { (MI.rc[el.dataset.miRcJob] = MI.rc[el.dataset.miRcJob] || {}).job = el.value; });
  on('[data-mi-rc-clear]', 'onclick', async el => { const id = +el.dataset.miRcClear; const r = await miSave({ op: 'recon', issue: id, decision: 'clear' }, ['Decision cleared']); if (r) { delete MI.rc[id]; delete MI.rcEdit[id]; } });
  on('[data-mi-rc-save]', 'onclick', async el => {
    const id = +el.dataset.miRcSave, rc = MI.rc[id] || {};
    if (!rc.decision) { toast('Choose what it was', '', 'warn'); return; }
    if (rc.decision === 'operational' && !rc.reason) { toast('Choose the reason', 'An operational stop needs its reason: from the list, or a new one.', 'warn'); return; }
    if (rc.decision === 'operational' && rc.isNew && rc.reason.length < 3) { toast('Give the new reason', '3 to 100 characters.', 'warn'); return; }
    if (rc.decision === 'duplicate' && !rc.dup_of) { toast('Choose the stop', 'Which stop is it the same as?', 'warn'); return; }
    const r = await miSave({ op: 'recon', issue: id, decision: rc.decision, reason: rc.reason || null, job: rc.job || null, dup_of: rc.dup_of ? +rc.dup_of : null,
        new_kind: rc.decision === 'operational' && rc.isNew ? 'Operational' : undefined },
      ['Saved', rc.decision === 'job' && !rc.job ? 'A job for Engineering to fill was made.' : rc.isNew ? '"' + rc.reason + '" is added to the downtime reasons.' : '']);
    if (r) { delete MI.rc[id]; delete MI.rcEdit[id]; }
  });
  const ho = $('#miHowOpen'); if (ho) ho.onclick = () => { MI.howOpen = true; try { localStorage.removeItem('okl.mi.how'); } catch (e) { /* ignore */ } render(); };
  const hc = $('#miHowClose'); if (hc) hc.onclick = () => { MI.howOpen = false; try { localStorage.setItem('okl.mi.how', 'closed'); } catch (e) { /* ignore */ } render(); };
  const ta = $('#miPaste'); if (ta) ta.oninput = () => { MI.paste = ta.value; };
  const rd = $('#miRead'); if (rd) rd.onclick = () => { MI.paste = $('#miPaste').value; if (!MI.paste.trim()) { toast('Nothing to read', 'Paste Engineering\'s report first.', 'warn'); return; } MI.parsed = miParse(MI.paste); render(); };
  const pc = $('#miPasteCancel'); if (pc) pc.onclick = () => { MI.parsed = null; MI.paste = ''; MI.repaste = false; MI.shift = ''; render(); };
  $$('[data-mi-repaste]').forEach(b => b.onclick = () => { MI.parsed = null; MI.paste = ''; MI.repaste = true; MI.shift = b.dataset.miRepaste; render(); });   // 124: per shift
  $$('[data-mi-shift]').forEach(b => b.onclick = () => { MI.shift = b.dataset.miShift; render(); });
  // 125: the stop's minutes
  $$('[data-mi-min]').forEach(el => el.onchange = () => { const v = el.value.trim(); if (v !== '' && !(/^\d{1,4}$/.test(v) && +v <= 1440)) { toast('Minutes', 'Type 0 to 1440.', 'warn'); return; }
    miSave({ op: 'minutes', issue: +el.dataset.miMin, minutes: v }, ['Minutes saved']); });
  $$('[data-mi-min-pick]').forEach(b => b.onclick = () => miSave({ op: 'minutes', issue: +b.dataset.miMinPick, minutes: b.dataset.v }, ['Minutes saved']));
  $$('[data-mi-min-clear]').forEach(b => b.onclick = () => miSave({ op: 'minutes', issue: +b.dataset.miMinClear, minutes: '' }, ['Back to the reports\' figure']));
  $$('[data-mi-raw]').forEach(b => b.onclick = () => { MI.showRaw = MI.showRaw === b.dataset.miRaw ? false : b.dataset.miRaw; render(); });
  const ps = $('#miPasteSave'); if (ps) ps.onclick = async () => {
    const p = MI.parsed, day = p.date || MI.day;
    if (day !== MI.day && !(MI.data.days || []).some(x => x.day === day)) {
      if (!await confirmDialog('Save to ' + miDayLabel(day) + '?', 'The report is dated ' + esc(miDayLabel(day)) + '. The OKL report for that day is not in yet; its stops will join when it comes.', 'Save', 'primary')) return;
    }
    MI.day = day;
    const shift = MI.shift || p.shift || (MI.data && MI.data.day === day && MI.data.eng ? 'night' : 'day');   // 124
    const r = await miSave({ op: 'paste', day, shift, raw: MI.paste, prepared_by: p.prepared_by, pending: p.pending, total_stated: p.total_stated,
      entries: p.entries.map(e => ({ machine: e.machine, problem: e.problem, windows: e.windows, minutes_stated: e.minutes_stated, action: e.action, status: e.status, follow_up: e.follow_up, flags: e.flags })) },
      ['Engineering\'s report saved', p.entries.length + ' machines. Check each issue below.']);
    if (r) { MI.parsed = null; MI.paste = ''; MI.repaste = false; MI.shift = ''; }
  };
  on('[data-mi-asset]', 'onchange', el => { if (!el.value) return; const id = +el.dataset.miAsset, rem = $(`[data-mi-remember="${id}"]`);
    miSave({ op: 'line', line: id, asset: el.value, remember: !!(rem && rem.checked) }, ['Machine chosen']); });
  on('[data-mi-dec-b]', 'onclick', el => miSave({ op: 'decide', issue: +el.dataset.miDecB, decision: el.dataset.v }));
  on('[data-mi-engsplit]', 'onclick', async el => {
    const id = +el.dataset.miEngsplit; let l = null; for (const i of MI.data.day.issues) { l = i.lines.find(x => x.id === id) || l; }
    if (!l) return;
    if (!await confirmDialog('Split into ' + l.windows.length + ' stops?', 'One stop for each time (' + l.windows.map(w => esc(w.from + '-' + w.to)).join(', ') + '). Correct the problem of each afterwards if it differs.', 'Split', 'primary')) return;
    miSave({ op: 'eng_split', line: id }, ['Split', l.windows.length + ' stops now.']);
  });
  on('[data-mi-dec-auto]', 'onclick', el => miSave({ op: 'decide', issue: +el.dataset.miDecAuto, decision: 'auto' }));
  on('[data-mi-pair]', 'onchange', el => { if (el.value) miSave({ op: 'pair', line: +el.dataset.miPair, issue: +el.value }, ['Paired']); });
  on('[data-mi-split]', 'onclick', el => miSave({ op: 'pair', line: +el.dataset.miSplit, issue: null }, ['Separated', 'It is an issue on its own now.']));
  on('[data-mi-link]', 'onchange', el => miSave({ op: 'link', issue: +el.dataset.miLink, job: el.value || null }, [el.value ? 'Job linked' : 'Job unlinked']));
  on('[data-mi-edit]', 'onclick', el => { const id = +el.dataset.miEdit; for (const i of MI.data.day.issues) { const l = i.lines.find(x => x.id === id); if (l) { miEditLine(l); return; } } });
  const mt = $('#miMovedToggle'); if (mt) mt.onclick = () => { MI.showMoved = !MI.showMoved; render(); };
  const mv = $('#miMove'); if (mv) mv.onclick = async () => {
    const d = MI.data.day, open = d.issues.filter(i => !i.moved_at);
    const list = open.map(i => { const l0 = i.lines[0] || {}; return '<li>' + esc((l0.asset_name || l0.machine_text || '') + ': ' + String(l0.problem || '').slice(0, 50)) + ' &rarr; <b>' + esc(miDecLabel(i.effective, i)) + '</b></li>'; }).join('');
    if (!await confirmDialog('Process ' + miDayLabel(d.day) + '?', '<ul class="small" style="margin:0;padding-left:18px;line-height:1.6">' + list + '</ul>' + (miIsOld(d.day)
      ? '<div class="notice warn" style="margin-top:8px">This day is before yesterday, so its stops are old. The new Engineering jobs go straight to <b>Done</b> (Calls and jobs &gt; History), each with a note. <b>No WhatsApp is sent.</b></div><div class="small muted" style="margin-top:8px">Processed stops cannot be changed here afterwards.</div>'
      : '<div class="small muted" style="margin-top:8px">The Engineering jobs go to Calls and jobs &gt; To fill. The people who wrote that shift&#39;s report get a WhatsApp within about 15 minutes, with what is left on each of their jobs. Processed stops cannot be changed here afterwards.</div>'), 'Process the day', 'primary')) return;
    const r = await miSave({ op: 'move' });
    if (r && r.moved) { const m = r.moved; toast('Processed', (m.made || []).length + (m.old ? ' old job(s) sent to Engineering as Done (no WhatsApp), ' : ' job(s) for Engineering to fill in, ') + (m.filled || []).length + ' filled, ' + (m.kept || 0) + ' stay here.', 'ok', 6000); }
  };
}

route('/issues', viewMachineIssues);
route('/report/issues', viewMachineIssues);   // the old address
}
