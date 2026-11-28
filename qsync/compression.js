"use strict";
/* ============================================================
   New Compression request (IPQA), 28 Nov 2026 (migration 106). IPQA raises the Compression request in the console:
   the batch, the sample, then the in-process sheet (Forms 01-07: thickness and hardness readings, the 20 weights...),
   signed by ticking your name. One signature makes the request (OKL/OSD/...) and records the IPQA sheet; the QA
   Supervisor is told to review it, as before.
   Who: the IPQA role in Users (it carries the IPQA sign-off). Admins see the page; only IPQA can sign.
   Server: GET test-request/ipqa/compression (the lists), POST test-request/ipqa (the same step the old page used:
   okl_qcd_ipqa_save checks and works out everything again; 401 = not signed, 400 = the reason, 200 = made).
   The page only helps: the server decides pass / fail.
   ============================================================ */
const CP = { d: null, err: '', loading: false, v: null, busy: false, done: null, token: '' };
const CP_UNITS = ['tablets', 'capsules', 'sachets', 'kg', 'g', 'ml', 'litres'];
const cpNum = v => { v = String(v == null ? '' : v).trim(); return /^[0-9]+(\.[0-9]+)?$/.test(v) ? Number(v) : null; };
const cpRound = (n, d) => String(Math.round(n * Math.pow(10, d)) / Math.pow(10, d));
const cpInfo = t => (typeof qInfo === 'function' ? qInfo(t) : '');

async function cpLoad(){
  CP.loading = true;
  try {
    const r = await api('/webhook/test-request/ipqa/compression');
    if (!r || r.ok === false) { CP.err = (r && r.error) || 'The page could not be opened.'; CP.d = null; }
    else { CP.d = r; CP.err = ''; }
  } catch (e) { CP.err = e.message; }
  CP.loading = false;
  if (currentPath().split('?')[0] === '/compression') render();
}
function cpFresh(){
  const f = (CP.d && CP.d.form) || {};
  CP.v = { product: '', digits: '', size: '', unit: 'tablets', mfg: f.this_month || '', lot: '', sample: '', sampleUnit: 'tablets', readings: {}, values: {}, otherName: '', otherValue: '', signed: false };
  CP.token = 'ipqa-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}
const cpSpecs = () => (((CP.d && CP.d.form) || {}).specs || []).filter(s => s.product === CP.v.product);
const cpLimits = s => s.spec_min == null || s.spec_max == null ? '' : (Number(s.spec_min) === 0 ? 'NMT ' + s.spec_max : s.spec_min + ' - ' + s.spec_max) + (s.unit ? ' ' + s.unit : '');
const cpChip = pass => `<span class="badge ${pass ? 'b-ok' : 'b-danger'}" style="margin-left:6px">${pass ? 'PASS' : 'FAIL'}</span>`;
const cpOpt = s => s.optional ? ' <span class="small" style="color:var(--warn)">(optional: leave blank if not tested)</span>' : '';

function cpParamHtml(s, i){
  const v = CP.v, key = s.parameter.toLowerCase();
  if (s.derived_from) return `<div class="cp-p" data-cp-i="${i}" data-kind="derived" style="padding:12px 0;border-top:1px solid var(--line-2)">
      <div class="strong">${esc(s.parameter)} <span class="small muted">(spec ${esc(cpLimits(s))})</span></div><div class="small muted cp-sum">Worked out from the weights under ${esc(s.derived_from)}.</div></div>`;
  if (s.readings) {
    const vals = v.readings[key] || [];
    const head = s.rule === 'uniformity' ? esc(s.spec_text || '') : 'spec ' + esc(cpLimits(s));
    let cells = '';
    for (let k = 0; k < s.readings; k++) cells += `<input class="inp cp-rd" inputmode="decimal" placeholder="${k + 1}" data-cp-key="${esc(key)}" data-cp-k="${k}" value="${esc(vals[k] == null ? '' : vals[k])}" style="text-align:center;padding:8px 4px">`;
    return `<div class="cp-p" data-cp-i="${i}" data-kind="${s.rule === 'uniformity' ? 'uniformity' : 'readings'}" style="padding:12px 0;border-top:1px solid var(--line-2)">
      <div class="strong">${esc(s.parameter)}${s.unit ? ' (' + esc(s.unit) + ')' : ''} <span class="small muted">(${head}; up to ${s.readings} readings)</span>${cpOpt(s)}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px;margin-top:8px">${cells}</div><div class="small cp-sum" style="margin-top:6px"></div></div>`;
  }
  if (s.spec_text) {
    const cur = v.values[key] || '';
    return `<div class="cp-p" data-cp-i="${i}" data-kind="text" style="padding:12px 0;border-top:1px solid var(--line-2)">
      <div class="strong">${esc(s.parameter)} <span class="small muted">(spec ${esc(s.spec_text)})</span>${cpOpt(s)}</div>
      <select class="inp cp-val" data-cp-key="${esc(key)}" style="max-width:260px;margin-top:6px"><option value="">${s.optional ? '-- Not tested --' : '-- Choose --'}</option>
        ${['Complies', 'Does Not Comply'].map(o => `<option ${cur === o ? 'selected' : ''}>${o}</option>`).join('')}</select></div>`;
  }
  return `<div class="cp-p" data-cp-i="${i}" data-kind="value" style="padding:12px 0;border-top:1px solid var(--line-2)">
      <div class="strong">${esc(s.parameter)} <span class="small muted">(${cpLimits(s) ? 'spec ' + esc(cpLimits(s)) : 'no specification set'})</span>${cpOpt(s)}</div>
      <div class="row" style="gap:8px;margin-top:6px;align-items:center"><input class="inp cp-val" inputmode="decimal" data-cp-key="${esc(key)}" value="${esc(v.values[key] || '')}" style="max-width:160px">${s.unit ? `<span class="small muted">${esc(s.unit)}</span>` : ''}<span class="cp-sum"></span></div></div>`;
}

// the live summaries (averages, pass / fail) without drawing the page again
function cpUpdate(){
  const list = cpSpecs(), weights = {};
  $$('.cp-p').forEach(b => {
    const s = list[+b.dataset.cpI], kind = b.dataset.kind, sum = $('.cp-sum', b);
    if (!s || !sum) return;
    if (kind === 'readings' || kind === 'uniformity') {
      const vals = (CP.v.readings[s.parameter.toLowerCase()] || []).map(cpNum).filter(x => x != null), n = vals.length;
      if (kind === 'uniformity') weights[s.parameter.toLowerCase()] = vals;
      $$('.cp-rd', b).forEach(inp => { const x = cpNum(inp.value);
        const bad = x != null && kind === 'readings' && s.spec_min != null && s.spec_max != null && (x < Number(s.spec_min) || x > Number(s.spec_max));
        inp.style.borderColor = bad ? 'var(--danger)' : ''; inp.style.color = bad ? 'var(--danger)' : ''; });
      if (!n) { sum.innerHTML = `<span class="muted">0 of ${s.readings} entered.</span>`; return; }
      const avg = vals.reduce((a, x) => a + x, 0) / n;
      if (kind === 'uniformity') {
        const o5 = vals.filter(w => Math.abs(w - avg) / avg > 0.05).length, o10 = vals.filter(w => Math.abs(w - avg) / avg > 0.10).length;
        sum.innerHTML = `${n} of ${s.readings} weights, average <b>${cpRound(avg, 2)}${s.unit ? ' ' + esc(s.unit) : ''}</b>: ${o5} off by more than 5 %, ${o10} by more than 10 % ${cpChip(o5 <= 2 && o10 === 0)}`;
      } else {
        const out = s.spec_min == null || s.spec_max == null ? 0 : vals.filter(x => x < Number(s.spec_min) || x > Number(s.spec_max)).length;
        sum.innerHTML = `${n} of ${s.readings} entered, average <b>${cpRound(avg, 3)}${s.unit ? ' ' + esc(s.unit) : ''}</b>${out ? ', ' + out + ' outside the limits' : ''}${s.spec_min != null && s.spec_max != null ? cpChip(!out) : ''}`;
      }
    } else if (kind === 'value') {
      const x = cpNum(CP.v.values[s.parameter.toLowerCase()]);
      sum.innerHTML = x == null || s.spec_min == null || s.spec_max == null ? '' : cpChip(x >= Number(s.spec_min) && x <= Number(s.spec_max));
    }
  });
  $$('.cp-p[data-kind="derived"]').forEach(b => {
    const s = list[+b.dataset.cpI], w = weights[String(s.derived_from).toLowerCase()] || [], sum = $('.cp-sum', b);
    if (!w.length) return;
    const a = Math.round(w.reduce((x, y) => x + y, 0) / w.length * 100) / 100;
    sum.innerHTML = `Average of ${w.length} weights: <b>${a}${s.unit ? ' ' + esc(s.unit) : ''}</b>${s.spec_min != null && s.spec_max != null ? cpChip(a >= Number(s.spec_min) && a <= Number(s.spec_max)) : ''}`;
  });
}

// what the server needs, or the first thing still missing
function cpCollect(){
  const v = CP.v, f = CP.d.form || {};
  if (!v.product) return 'Choose the product.';
  if (!/^[0-9]{1,8}$/.test(v.digits)) return 'Batch No.: enter 1 to 8 digits after the product letter.';
  if (!(cpNum(v.size) > 0)) return 'Enter the batch size.';
  if (!/^[0-9]{4}-[0-9]{2}$/.test(v.mfg) || (f.this_month && v.mfg > f.this_month)) return 'Choose the manufacturing month (not later than this month).';
  if (cpNum(v.sample) == null) return 'Enter the sample quantity.';
  const p = { submission_token: CP.token, params: [], tests: [],
    new: { product_name: v.product, batch_digits: v.digits, batch_size: v.size, batch_size_unit: v.unit, mfg_date: v.mfg, lot_no: v.product === 'Cypron' ? v.lot : '' },
    sample_qty: v.sample, sample_qty_unit: v.sampleUnit, other_param_name: v.otherName, other_param_value: v.otherValue };
  for (const s of cpSpecs()) {
    if (s.derived_from) continue;
    const key = s.parameter.toLowerCase();
    if (s.readings) {
      const raw = (v.readings[key] || []).map(x => String(x == null ? '' : x).trim());
      if (s.optional && !raw.some(x => x !== '')) continue;
      if (!raw.some(x => cpNum(x) != null)) return s.parameter + ': enter at least one reading.';
      if (raw.some(x => x !== '' && cpNum(x) == null)) return s.parameter + ': one reading is not a number.';
      p.params.push({ name: s.parameter, readings: raw.filter(x => x !== '') });
    } else {
      const x = String(v.values[key] || '').trim();
      if (!x && s.optional) continue;
      if (!x) return s.parameter + ': ' + (s.spec_text ? 'choose Complies or Does Not Comply.' : 'enter the value.');
      if (!s.spec_text && cpNum(x) == null) return s.parameter + ': enter a number.';
      p.params.push({ name: s.parameter, value: x });
    }
  }
  if (!v.signed) return 'Tick the box with your name to sign.';
  return p;
}

async function cpSubmit(){
  if (CP.busy) return;
  const p = cpCollect();
  if (typeof p === 'string') { toast('Not sent yet', p, 'warn', 6000); return; }
  CP.busy = true; render();
  try {
    const body = new URLSearchParams({ name: CP.d.name || '', pin: '', payload: JSON.stringify(p) }).toString();
    const res = await fetch(API_BASE + '/webhook/test-request/ipqa', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Authorization: getToken() || '' }, body });
    const html = await res.text();
    if (res.status === 401) toast('Not signed', 'Only IPQA can sign this sheet (the IPQA role in Users). Everything you entered is kept.', 'err', 8000);
    else if (res.status === 400) {
      const m = /<div class="card">[\s\S]*?<p>([\s\S]*?)<\/p>/.exec(html);
      toast('Not saved', m ? m[1].replace(/<[^>]+>/g, '').trim() : 'Some entries are not valid. Check them and try again.', 'err', 9000);
    } else if (!res.ok) toast('Not saved', 'Something went wrong on the server. Your entries are kept: try again.', 'err', 8000);
    else {
      const m = /Request No:<\/strong>\s*([^<]+)</.exec(html);
      CP.done = { no: m ? m[1].trim() : '', product: CP.v.product, batch: CP.v.digits };
      cpFresh();
    }
  } catch (e) { toast('Not sent', 'Could not reach the server. Your entries are kept: check your connection and try again.', 'err', 8000); }
  CP.busy = false; render();
}

function viewCompression(){
  const title = 'New Compression request';
  if (CP.done) {
    const d = CP.done;
    return { title, crumb: 'Workspace', html: pageHead(title, 'Raised by IPQA with the in-process sheet.')
      + `<div class="card"><div class="card-b">${emptyState('check', 'Compression request raised' + (d.no ? ': ' + d.no : ''),
          'The in-process sheet is signed and the QA Supervisor has been told to review it. It is in All Requests.')}
        <div class="row" style="gap:8px;justify-content:center;margin-top:10px"><a class="btn btn-ghost" href="#/requests">All Requests</a><button class="btn btn-primary" id="cpAgain">Raise another</button></div></div></div>`,
      bind(){ const b = $('#cpAgain'); if (b) b.onclick = () => { CP.done = null; render(); }; } };
  }
  if (!CP.loading && !CP.d && !CP.err) cpLoad();
  if (!CP.d) return { title, crumb: 'Workspace', html: pageHead(title) + `<div class="card"><div class="card-b">${CP.err
      ? `<div class="notice danger">${I.alert}<div>${esc(CP.err)} <button class="btn btn-ghost btn-sm" id="cpRetry">Try again</button></div></div>` : '<div class="small muted">Loading...</div>'}</div></div>`,
    bind(){ const b = $('#cpRetry'); if (b) b.onclick = () => { CP.err = ''; cpLoad(); render(); }; } };
  if (!CP.v) cpFresh();
  const v = CP.v, f = CP.d.form || {}, prods = f.products || [], pr = prods.find(x => x.name === v.product), list = cpSpecs();
  const step = (n, t, sub, body) => `<div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:var(--brand);color:#fff;align-items:center;justify-content:center;font-size:13px;margin-right:8px">${n}</span>${t}</h3>${sub ? `<div class="sub">${sub}</div>` : ''}</div></div><div class="card-b">${body}</div></div>`;
  const html = pageHead(title, 'For IPQA, at the compression stage: this one page raises the Compression request and records your in-process checks. QC does not test the compression sample; the QA Supervisor reviews your sheet next.')
    + (CP.d.can_sign ? '' : `<div class="notice warn" style="margin-bottom:14px">${I.alert}<div>You can see this page as an admin, but only IPQA can sign it (the IPQA role in Users).</div></div>`)
    + step(1, 'The batch', 'Which tablets this is.', `<div class="grid g2" style="gap:12px">
        <div class="field"><label>Product</label><select class="inp" id="cpProduct"><option value="">Choose the product</option>${prods.map(x => `<option ${x.name === v.product ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Batch No. ${cpInfo('The product letter is added for you: type only the digits after it (1 to 8).')}</label><div class="row" style="gap:6px;align-items:center"><span class="badge b-slate" style="font-size:13px">${esc(pr ? pr.prefix : '--')}</span><input class="inp" id="cpDigits" inputmode="numeric" maxlength="8" placeholder="e.g. 26063" value="${esc(v.digits)}"></div></div>
        <div class="field"><label>Batch size</label><div class="row" style="gap:6px"><input class="inp" id="cpSize" inputmode="decimal" value="${esc(v.size)}"><select class="inp" id="cpUnit" style="max-width:120px">${['tablets', 'kg'].map(u => `<option ${u === v.unit ? 'selected' : ''}>${u}</option>`).join('')}</select></div></div>
        <div class="field"><label>Manufacturing month ${cpInfo('The month the batch was made, not later than this month.\nThe expiry is worked out from the product\'s shelf life.')}</label><input class="inp" type="month" id="cpMfg" max="${esc(f.this_month || '')}" value="${esc(v.mfg)}"></div>
        ${v.product === 'Cypron' ? `<div class="field"><label>Lot No.</label><input class="inp" id="cpLot" maxlength="50" value="${esc(v.lot)}"></div>` : ''}</div>`)
    + step(2, 'The sample', 'What you take for the checks.', `<div class="row" style="gap:6px;max-width:360px"><input class="inp" id="cpSample" inputmode="decimal" placeholder="Quantity" value="${esc(v.sample)}"><select class="inp" id="cpSampleUnit" style="max-width:130px">${CP_UNITS.map(u => `<option ${u === v.sampleUnit ? 'selected' : ''}>${u}</option>`).join('')}</select></div>`)
    + step(3, 'In-process checks', v.product ? 'Type each reading as you measure it. Fewer readings than the boxes is fine: the average is of what you enter. Red = outside the limits.' : '',
        !v.product ? '<div class="small muted">Choose the product first: its in-process sheet appears here.</div>'
          : (list.length ? list.map(cpParamHtml).join('') : '<div class="small muted">No in-process checks are set for this product. Contact QA.</div>')
          + `<div style="padding:12px 0;border-top:1px solid var(--line-2)"><div class="strong">Another check (not listed above) <span class="small muted">optional</span></div>
              <div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap"><input class="inp" id="cpOtherName" placeholder="Check" value="${esc(v.otherName)}" style="max-width:240px"><input class="inp" id="cpOtherValue" placeholder="Result" value="${esc(v.otherValue)}" style="max-width:200px"></div></div>`)
    + step(4, 'Sign and send', '', `<label style="display:flex;gap:12px;align-items:center;border:1.5px solid var(--line);border-radius:10px;padding:12px 14px;cursor:pointer;max-width:420px">
          <input type="checkbox" id="cpSign" ${v.signed ? 'checked' : ''} ${CP.d.can_sign ? '' : 'disabled'} style="width:20px;height:20px;accent-color:var(--brand)"><span>Sign as <b>${esc(CP.d.name || '')}</b></span></label>
        <div class="small muted" style="margin:8px 0 12px">Your tick is your signature (IPQA). The request number is given when it is sent.</div>
        <button class="btn btn-primary" id="cpSend" ${CP.busy || !CP.d.can_sign ? 'disabled' : ''}>${CP.busy ? 'Sending...' : 'Raise the Compression request'}</button>`);
  return { title, crumb: 'Workspace', keepScroll: true, html, bind: cpBind };
}

function cpBind(){
  const v = CP.v, val = id => ($(id) || {}).value || '';
  const keep = () => { v.digits = val('#cpDigits').replace(/[^0-9]/g, ''); v.size = val('#cpSize').replace(/[^0-9.]/g, ''); v.unit = val('#cpUnit') || v.unit; v.mfg = val('#cpMfg');
    v.lot = val('#cpLot'); v.sample = val('#cpSample').replace(/[^0-9.]/g, ''); v.sampleUnit = val('#cpSampleUnit') || v.sampleUnit; v.otherName = val('#cpOtherName'); v.otherValue = val('#cpOtherValue'); };
  ['#cpDigits', '#cpSize', '#cpSample'].forEach(s => { const el = $(s); if (el) el.oninput = () => { el.value = el.value.replace(s === '#cpDigits' ? /[^0-9]/g : /[^0-9.]/g, ''); keep(); }; });
  ['#cpUnit', '#cpMfg', '#cpLot', '#cpSampleUnit', '#cpOtherName', '#cpOtherValue'].forEach(s => { const el = $(s); if (el) el.oninput = el.onchange = keep; });
  const p = $('#cpProduct'); if (p) p.onchange = () => { keep(); v.product = p.value; v.readings = {}; v.values = {}; render(); };
  $$('.cp-rd').forEach(inp => inp.oninput = () => { inp.value = inp.value.replace(/[^0-9.]/g, ''); const k = inp.dataset.cpKey; (v.readings[k] = v.readings[k] || [])[+inp.dataset.cpK] = inp.value; cpUpdate(); });
  $$('.cp-val').forEach(inp => inp.oninput = inp.onchange = () => { v.values[inp.dataset.cpKey] = inp.value; cpUpdate(); });
  const sg = $('#cpSign'); if (sg) sg.onchange = () => { v.signed = sg.checked; };
  const go2 = $('#cpSend'); if (go2) go2.onclick = () => { keep(); cpSubmit(); };
  cpUpdate();
}
route('/compression', viewCompression);
route('/ipqa-new', () => { go('/compression'); return { title: 'New Compression request', crumb: 'Workspace', html: '' }; });   // the old address
