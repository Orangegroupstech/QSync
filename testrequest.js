/* The "New test request" form (8 Nov 2026): ONE form for QSync and the Production console (no copies to drift apart).
   Loaded by a console's index.html before app.js. oklTestRequest.page(cfg) returns { html, bind() } for a console page.
   cfg: { api (base url), products [{name, shelfLifeMonths}] (optional: the QSync product list, used for the expiry shown),
          icons {box, send, info}, toast(title, msg, kind), pageHead(title, lede, actionsHtml), cancelHref, onDone(res) }
   The server (POST admin/api/requests) checks the person may raise it (qsync.requests submit) and works out the request number and
   the expiry itself; what the form shows is only a preview. */
(function () {
  'use strict';
  if (window.oklTestRequest) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r) => (r || document).querySelector(s);
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const PRODUCTS_META = {
    Mixagrip: { prefix: 'A', type: 'OSD', defaultBatchSize: 1200000 },
    Procold: { prefix: 'B', type: 'OSD', defaultBatchSize: 1200000 },
    'Cannon Extra': { prefix: 'C', type: 'OSD', defaultBatchSize: 1200000 },
    'Medik 55': { prefix: 'D', type: 'OSD', defaultBatchSize: 1200000 },
    Cypron: { prefix: 'E', type: 'OSD', defaultBatchSize: 600000 },
    Corhinza: { prefix: 'F', type: 'OSD', defaultBatchSize: 600000 },
    'Cannon PM': { prefix: 'G', type: 'OSD', defaultBatchSize: 500000 },
    Zaiki: { prefix: 'H', type: 'OSD', defaultBatchSize: 1200000, noStages: ['Compression'] },
    Mintacid: { prefix: 'I', type: 'OLD' },
  };
  // 148 (18 Dec 2026): the unit fits the stage (the server checks the same): Granulation kg or tablets (choose), Compression tablets,
  // Mixing litres, Finished Product tablets for a product with a Compression stage and sachets for one without (Zaiki, Mintacid)
  const unitsFor = (meta, stage) => !meta || !stage ? [] : stage === 'Granulation' ? ['kg', 'tablets'] : stage === 'Compression' ? ['tablets'] : stage === 'Mixing' ? ['litres']
    : stage === 'Finished Product' ? (meta.type === 'OSD' && !(meta.noStages || []).includes('Compression') ? ['tablets'] : ['sachets']) : [];
  window.oklUnitsFor = unitsFor;
  const STAGE_OPTIONS = {
    OSD: ['Granulation', 'Finished Product'],      // primary packaging is not raised any more (QC, 29 Oct 2026); Compression is raised by IPQA
    OLD: ['Mixing', 'Finished Product'],           // filling/sacheting is skipped (QC, 30 Oct 2026)
  };
  const thisMonthLagos = () => { const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit' }).formatToParts(new Date()).forEach(x => { p[x.type] = x.value; }); return p.year + '-' + p.month; };
  const newToken = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  let subToken = '';

  function page(cfg) {
    const I = cfg.icons || {};
    const back = cfg.cancelHref || '#/requests';
    const options = Object.keys(PRODUCTS_META).map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join('');
    const head = cfg.pageHead ? cfg.pageHead('Raise a test request', 'Complete the batch details below and submit to IPQA. A unique request number is generated automatically and the expiry date is calculated from the approved shelf life.', `<a class="btn btn-ghost" href="${back}">Cancel</a>`) : '';
    const html = `${head}
    <div class="grid g-2-1">
      <form id="reqForm" class="card" novalidate>
        <div class="card-b">
          <div class="sec-title">${I.box || ''} Product and batch</div>
          <div class="field"><label for="rqProduct">Product name<span class="req">*</span></label>
            <select class="inp" id="rqProduct"><option value="">-- Select a product --</option>${options}</select>
            <div class="err-msg hide" data-err="rqProduct"></div></div>
          <div class="field"><label for="rqBatch">Batch number<span class="req">*</span></label>
            <div class="inp-group"><div class="addon" id="rqPrefix" style="min-width:52px">--</div>
              <input class="inp" id="rqBatch" inputmode="numeric" maxlength="8" placeholder="e.g. 260345 - numeric part only"></div>
            <div class="err-msg hide" data-err="rqBatch"></div></div>
          <div class="grid g2">
            <div class="field"><label for="rqSize">Batch size<span class="req">*</span></label>
              <div class="inp-group"><input class="inp" id="rqSize" inputmode="numeric" placeholder="e.g. 1200000">
                <select class="inp fixed" id="rqUnit" style="max-width:130px" disabled><option value="">Unit</option></select></div>
              <div class="err-msg hide" data-err="rqSize"></div></div>
            <div class="field"><label for="rqMfg">Manufacturing date (month / year)<span class="req">*</span></label>
              <input class="inp" id="rqMfg" type="month"><div class="hint" id="rqMfgNote"></div><div class="err-msg hide" data-err="rqMfg"></div></div>
          </div>
          <div class="field"><label for="rqExp">Expiry date (calculated)</label>
            <input class="inp" id="rqExp" type="text" readonly tabindex="-1" placeholder="Select a product and manufacturing date"><div class="hint" id="rqExpHint"></div></div>
          <div class="field"><label for="rqStage">Stage of manufacture<span class="req">*</span></label>
            <select class="inp" id="rqStage" disabled><option value="">-- Select a product first --</option></select>
            <div class="err-msg hide" data-err="rqStage"></div></div>
          <div id="rqOrder"></div>
        </div>
        <div class="card-f row end sticky-actions"><a class="btn btn-ghost" href="${back}">Cancel</a>
          <button class="btn btn-primary btn-lg" type="submit">${I.send || ''} Submit request</button></div>
      </form>
      <div class="stack"><div class="card"><div class="card-h"><h3>What happens next</h3></div><div class="card-b"><div class="timeline">
        <div class="tl-item current"><div class="tl-dot">1</div><div class="tl-t">You submit this request</div><div class="tl-m">A request number is generated and IPQA is notified by e-mail.</div></div>
        <div class="tl-item"><div class="tl-dot">2</div><div class="tl-t">IPQA records the results</div><div class="tl-m">Every value is checked against the approved specification.</div></div>
        <div class="tl-item"><div class="tl-dot">3</div><div class="tl-t">QA Supervisor reviews and releases</div><div class="tl-m">Approval notifies QC and generates the QSync sheet.</div></div>
      </div></div></div></div>
    </div>`;

    function bind() {
      const f = $('#reqForm'); if (!f) return;
      if (!subToken) subToken = newToken();
      const err = (id, msg) => { const i = $('#' + id, f), e = $('[data-err="' + id + '"]', f); if (i) i.classList.add('err'); if (e) { e.textContent = msg; e.classList.remove('hide'); } return false; };
      const clear = () => { f.querySelectorAll('.err-msg').forEach(e => { e.classList.add('hide'); e.textContent = ''; }); f.querySelectorAll('.inp.err').forEach(e => e.classList.remove('err')); };
      const expiry = () => {
        const out = $('#rqExp', f), hint = $('#rqExpHint', f), name = $('#rqProduct', f).value, mfg = $('#rqMfg', f).value;
        $('#rqMfg', f).max = thisMonthLagos();
        if (!name || !/^\d{4}-\d{2}$/.test(mfg) || mfg > thisMonthLagos()) { out.value = ''; hint.textContent = mfg > thisMonthLagos() ? 'The manufacturing month cannot be later than this month.' : ''; return; }
        const prod = (cfg.products || []).find(p => p.name === name), months = Number(prod && prod.shelfLifeMonths);
        if (!months) { out.value = ''; out.placeholder = 'Worked out when you submit'; hint.textContent = ''; return; }
        const [y, m] = mfg.split('-').map(Number), total = y * 12 + (m - 1) + months;
        out.value = MONTHS[total % 12] + ' ' + Math.floor(total / 12);
        hint.textContent = 'Calculated from the ' + months + '-month shelf life of ' + name + '.';
      };
      const productChanged = () => {
        const meta = PRODUCTS_META[$('#rqProduct', f).value], unit = $('#rqUnit', f), stage = $('#rqStage', f), size = $('#rqSize', f);
        $('#rqPrefix', f).textContent = meta ? meta.prefix : '--';
        if (size && (!size.value || size.dataset.auto === '1')) { const std = meta && meta.defaultBatchSize ? String(meta.defaultBatchSize) : ''; size.value = std; size.dataset.auto = std ? '1' : ''; }
        expiry();
        if (!meta) { unit.innerHTML = '<option value="">Unit</option>'; unit.disabled = true; stage.innerHTML = '<option value="">-- Select a product first --</option>'; stage.disabled = true; return; }
        stage.innerHTML = '<option value="">-- Select a stage --</option>' + STAGE_OPTIONS[meta.type].filter(s => !(meta.noStages || []).includes(s)).map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join(''); stage.disabled = false;
        unitsShow();
      };
      // 148: the units of the stage; one = fixed, two (Granulation) = the person chooses
      const unitsShow = () => {
        const meta = PRODUCTS_META[$('#rqProduct', f).value], unit = $('#rqUnit', f), us = unitsFor(meta, $('#rqStage', f).value), was = unit.value;
        if (!us.length) { unit.innerHTML = '<option value="">Unit</option>'; unit.disabled = true; return; }
        unit.innerHTML = (us.length > 1 ? '<option value="">Choose</option>' : '') + us.map(u => `<option value="${u}">${u}</option>`).join('');
        unit.disabled = us.length === 1; unit.value = us.includes(was) ? was : us.length === 1 ? us[0] : '';
      };
      // 148: what the batch's earlier stages say. The month = when the batch was dispensed: filled from the first stage
      // (Granulation / Mixing first), still editable; a different month is pointed out. The size and unit follow the earlier stage too.
      let mfgAuto = '';
      const batchInfo = r => {
        const st = (r && r.batch_info && r.batch_info.stages) || [], first = st[0], mfgEl = $('#rqMfg', f), note = $('#rqMfgNote', f);
        if (!note) return;
        if (!first) { note.textContent = ''; if (mfgAuto && mfgEl.value === mfgAuto) { mfgEl.value = ''; expiry(); } mfgAuto = ''; return; }
        if (first.mfg_date && (!mfgEl.value || mfgEl.value === mfgAuto)) { mfgEl.value = first.mfg_date; mfgAuto = first.mfg_date; expiry(); }
        const others = st.filter(x => x.mfg_date && x.mfg_date !== first.mfg_date);
        note.innerHTML = mfgEl.value && mfgEl.value !== first.mfg_date
          ? `<span style="color:var(--warn-ink, #8a5a00)"><b>${esc(first.stage)} (${esc(first.request_no)}) says ${esc(first.mfg_date)}.</b> The manufacturing month is when the batch was dispensed: all stages should have the same. Send a different month only if ${esc(first.stage)} was wrong.</span>`
          : `Filled from ${esc(first.stage)} (${esc(first.request_no)}): when the batch was dispensed. Change it if that was wrong.${others.length ? ` <span style="color:var(--warn-ink, #8a5a00)">${others.map(x => esc(x.stage) + ' says ' + esc(x.mfg_date)).join('; ')}.</span>` : ''}`;
        const size = $('#rqSize', f), same = st.find(x => x.batch_size && unitsFor(PRODUCTS_META[$('#rqProduct', f).value], $('#rqStage', f).value).includes(x.batch_size_unit));
        if (same && size && (!size.value || size.dataset.auto === '1')) { size.value = same.batch_size; size.dataset.auto = '1'; $('#rqUnit', f).value = same.batch_size_unit; }
      };
      // 144: batch order, checked as soon as product, batch and stage are filled in (and again when sending)
      const want = () => { const meta = PRODUCTS_META[$('#rqProduct', f).value], d = $('#rqBatch', f).value.trim();
        return { product: $('#rqProduct', f).value, batch: meta && /^[0-9]{1,8}$/.test(d) ? meta.prefix + d : '', stage: $('#rqStage', f).value }; };
      const orderCfg = w => ({ api: cfg.api, product: w.product, batch: w.batch, stage: w.stage,
        onChangeBatch: () => { const b = $('#rqBatch', f); b.focus(); b.select(); } });
      let orderTimer = null;
      const orderCheck = async () => {
        const w = want(), box = $('#rqOrder', f);
        if (!w.product || !w.batch || !w.stage || !window.oklBatchOrder) { if (box) box.innerHTML = ''; return null; }
        const r = await window.oklBatchOrder.check(cfg.api, w.product, w.batch, w.stage);
        const now = want();
        if (now.product === w.product && now.batch === w.batch && now.stage === w.stage) { window.oklBatchOrder.mount($('#rqOrder', f), orderCfg(w)); batchInfo(r); }
        return r;
      };
      const orderSoon = () => { clearTimeout(orderTimer); orderTimer = setTimeout(orderCheck, 450); };
      $('#rqProduct', f).onchange = () => { productChanged(); orderSoon(); };
      $('#rqBatch', f).oninput = orderSoon;
      $('#rqStage', f).onchange = () => { unitsShow(); orderSoon(); };
      $('#rqSize', f).oninput = e => { e.target.dataset.auto = '0'; const v = e.target.value.replace(/[^0-9.]/g, ''); if (v !== e.target.value) e.target.value = v; };   // 148: digits only
      $('#rqMfg', f).oninput = $('#rqMfg', f).onchange = () => { expiry(); orderSoon(); };
      f.onsubmit = async e => {
        e.preventDefault(); clear();
        const product = $('#rqProduct', f).value, meta = PRODUCTS_META[product];
        if (!product || !meta) return err('rqProduct', 'Select a product.');
        const suffix = $('#rqBatch', f).value.trim(); if (!/^[0-9]{1,8}$/.test(suffix)) return err('rqBatch', 'Enter 1 to 8 digits.');
        const size = $('#rqSize', f).value.trim(); if (!size || isNaN(Number(size)) || Number(size) <= 0) return err('rqSize', 'Enter a batch size greater than zero.');
        const unit = $('#rqUnit', f).value; if (!unit) return err('rqSize', 'Choose the unit (kg or tablets).');
        const stage = $('#rqStage', f).value; if (!stage) return err('rqStage', 'Select a stage.');
        const mfg = $('#rqMfg', f).value; if (!mfg) return err('rqMfg', 'Select a manufacturing month.');
        if (mfg > thisMonthLagos()) return err('rqMfg', 'Manufacturing date cannot be later than the current month.');
        const btn = f.querySelector('button[type=submit]'); btn.disabled = true;
        const ord = await orderCheck();   // 144: null = could not ask (the server checks again)
        if (ord && !ord.ok) { btn.disabled = false; const box = $('#rqOrder', f); if (box && box.scrollIntoView) box.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
        try {
          const tok = (function () { try { return sessionStorage.getItem('okl.token') || ''; } catch (x) { return ''; } })();
          const body = { product_name: product, batch_no: $('#rqPrefix', f).textContent + suffix, batch_size: size, batch_size_unit: unit, mfg_date: mfg, stage, submission_token: subToken };
          const res = await fetch(cfg.api + '/webhook/admin/api/requests', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: tok }, body: JSON.stringify(body) });
          const j = await res.json().catch(() => ({}));
          if (res.status === 401) throw new Error('Your session has expired. Please sign in again.');
          if (res.status === 403) throw new Error('You cannot raise a test request. Ask an admin to give you "submit" access to Test requests.');
          if (!res.ok || j.error) { orderCheck(); throw new Error(j.error || j.message || 'The server refused it. Check every field (the manufacturing month cannot be in the future) and try again.'); }
          subToken = '';
          if (j.duplicate) { if (cfg.toast) cfg.toast('Already sent', (j.requestNo || 'This request') + ' was already raised for this batch and stage a moment ago. Nothing new was sent.', 'info', 9000); }   // 133
          else if (cfg.toast) cfg.toast('Request submitted', (j.requestNo || 'Your request') + ' has been raised and IPQA/QC notified.', 'ok');
          if (window.oklFormKeep && window.oklFormKeep.sent) window.oklFormKeep.sent(body);
          if (cfg.onDone) await cfg.onDone(j);
        } catch (x) {
          if (cfg.toast) cfg.toast('Could not submit this request', x.message, 'err');
        } finally { btn.disabled = false; }
      };
    }
    return { html, bind };
  }
  /* ---------- 144 (17 Dec 2026): batch order. Batches come in order within a stage, and a batch's stage before comes first
     (tablets Granulation -> Compression -> Finished Product; Mintacid Mixing -> Finished Product). A missing batch is raised first
     or skipped on purpose (reason, tick, password; no approval). The server checks again when the request is sent.
     oklBatchOrder.mount(el, { api, product, batch, stage, onChangeBatch, onSkipped }) draws the box for one batch;
     oklBatchOrder.check(api, product, batch, stage) -> Promise<result | null> (null = could not ask: the server decides). */
  const BO_CACHE = {};
  const boKey = (p, b, s) => [p, String(b || '').toUpperCase(), s].join('|');
  const boToken = () => { try { return sessionStorage.getItem('okl.token') || ''; } catch (x) { return ''; } };
  async function boPost(api, path, body) {
    const res = await fetch(api + '/webhook/qsync/lab/api/' + path, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: boToken() }, body: JSON.stringify(body) });
    const j = await res.json().catch(() => ({}));
    return { status: res.status, j };
  }
  async function boCheck(api, product, batch, stage) {
    if (!product || !batch || !stage) return null;
    try {
      const { status, j } = await boPost(api, 'batch-order', { product_name: product, batch_no: batch, stage });
      if (status !== 200 || !j || j.error) return null;
      BO_CACHE[boKey(product, batch, stage)] = j;
      return j;
    } catch (x) { return null; }
  }
  const boLabel = m => m.length === 1 ? 'Skip ' + m[0].batch_no : 'Skip these ' + m.length + ' batches';
  function boMount(el, cfg) {
    if (!el) return;
    const r = BO_CACHE[boKey(cfg.product, cfg.batch, cfg.stage)];
    if (!r) { el.innerHTML = ''; return; }
    if (r.ok) {
      el.innerHTML = (r.notes || []).map(n => `<div class="small" style="background:#f1f3f5;border:1px solid #dde1e5;color:#555;border-radius:8px;padding:8px 12px;margin-top:8px">
        ${esc(n.batch_no)} (${esc(n.stage)}) was skipped by ${esc(n.by)} on ${esc(n.at)}: ${esc(n.reason)}.</div>`).join('');
      return;
    }
    const miss = r.missing || [], other = miss.some(m => m.stage !== cfg.stage);
    el.innerHTML = `<div class="notice warn" style="margin-top:10px;display:block">
        <div><b>${esc(r.message)}</b></div>
        ${other && r.order_text ? `<div class="small" style="margin-top:4px">${esc(r.order_text)}</div>` : ''}
        ${r.problem === 'missing' && r.can_skip ? `<div class="small" style="margin-top:4px">${miss.length === 1 ? 'Raise it first, or skip it if it will not come through QSync' : 'Raise them first, or skip them if they will not come through QSync'}. A skip is recorded with your name and cannot be undone.</div>` : ''}
        <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
          <button type="button" class="btn btn-ghost btn-sm" data-bo="change">Change batch number</button>
          ${r.problem === 'missing' && r.can_skip ? `<button type="button" class="btn btn-primary btn-sm" data-bo="skip">${esc(boLabel(miss))}</button>` : ''}
        </div>
        <div data-bo="panel" style="display:none;margin-top:12px;border-top:1px solid rgba(0,0,0,.1);padding-top:12px">
          <div class="strong" style="margin-bottom:6px">Skip ${miss.map(m => esc(m.batch_no) + ' (' + esc(m.stage) + ')').join(', ')}</div>
          <div class="small" style="margin-bottom:6px">Why is it skipped?</div>
          ${[['not_made', 'Not made (the number was not used)'], ['paper', 'Tested on paper'], ['other', 'Other']].map(([v, t]) =>
            `<label style="display:flex;gap:8px;align-items:center;margin:4px 0;cursor:pointer"><input type="radio" name="boWhy" value="${v}"> ${t}</label>`).join('')}
          <input class="inp" data-bo="text" maxlength="300" placeholder="Say why" style="display:none;margin:4px 0 0;max-width:420px">
          <label style="display:flex;gap:8px;align-items:center;margin:10px 0;cursor:pointer"><input type="checkbox" data-bo="tick">
            I am skipping ${miss.length === 1 ? esc(miss[0].batch_no) : 'these ' + miss.length + ' batches'} on purpose.</label>
          <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">
            <input class="inp" type="password" data-bo="pw" autocomplete="current-password" placeholder="Your password" style="max-width:220px">
            <button type="button" class="btn btn-primary btn-sm" data-bo="go">Skip</button>
            <button type="button" class="btn btn-ghost btn-sm" data-bo="cancel">Cancel</button>
          </div>
          <div class="small" data-bo="err" style="color:var(--danger);margin-top:6px"></div>
        </div></div>`;
    const q = s => el.querySelector('[data-bo="' + s + '"]');
    q('change').onclick = () => { if (cfg.onChangeBatch) cfg.onChangeBatch(); };
    const sk = q('skip'); if (sk) sk.onclick = () => { q('panel').style.display = ''; sk.style.display = 'none'; };
    el.querySelectorAll('input[name="boWhy"]').forEach(x => x.onchange = () => { q('text').style.display = x.value === 'other' && x.checked ? '' : 'none'; });
    q('cancel').onclick = () => { q('panel').style.display = 'none'; if (sk) sk.style.display = ''; };
    q('go').onclick = async () => {
      const why = (el.querySelector('input[name="boWhy"]:checked') || {}).value, err = q('err');
      if (!why) { err.textContent = 'Choose why it is skipped.'; return; }
      if (why === 'other' && q('text').value.trim().length < 5) { err.textContent = 'Say why (at least 5 characters).'; return; }
      if (!q('tick').checked) { err.textContent = 'Tick that you are skipping on purpose.'; return; }
      if (!q('pw').value) { err.textContent = 'Enter your password.'; return; }
      q('go').disabled = true; err.textContent = '';
      try {
        const { status, j } = await boPost(cfg.api, 'batch-skip', { product_name: cfg.product, batch_no: cfg.batch, stage: cfg.stage, skip: miss,
          reason: why, reason_text: q('text').value.trim(), on_purpose: true, password: q('pw').value });
        if (status === 401) { err.textContent = 'Your session has expired. Sign in again.'; return; }
        if (j && j.error) { if (j.check) BO_CACHE[boKey(cfg.product, cfg.batch, cfg.stage)] = j.check; err.textContent = j.error; if (j.check) boMount(el, cfg); return; }
        BO_CACHE[boKey(cfg.product, cfg.batch, cfg.stage)] = j;
        boMount(el, cfg);
        if (cfg.onSkipped) cfg.onSkipped(j);
      } catch (x) { err.textContent = 'Could not reach the server. Try again.'; }
      finally { const g = q('go'); if (g) g.disabled = false; }
    };
  }
  window.oklBatchOrder = { check: boCheck, mount: boMount, cached: (p, b, s) => BO_CACHE[boKey(p, b, s)] };

  window.oklTestRequest = { page, PRODUCTS_META };
})();
