/* Overtime approval (140, 16 Dec 2026): the pieces every console shares. Loaded by a console's index.html before app.js.
     oklOt.upload(file)                    shrink a picture on the device (longest side 1600 px, JPEG) and send it:
                                           POST okl/overtime/photo -> { id, url } (url = the shrunk picture, for the form)
     oklOt.thumbs(photos, size)            small pictures [{id, gone}] as <img data-otp> (filled by hydrate)
     oklOt.hydrate(root)                   loads those pictures with the sign-in (GET okl/overtime/photo?id=); a click shows it big
     oklOt.review(box, batch, stage, done) one submission: work lines with pictures and people; the Department Manager (stage
                                           'manager') or HR ('hr') approves all, or rejects people with a reason (they are voided)
     oklOt.week(start, route)              { html, bind } the Overtime week page (HR > Overtime > Overtime week, 142): whole plant, Monday-Sunday
   The server decides who may see and decide (okl_ot_review / okl_ot_decide / okl_ot_week). */
(function () {
  'use strict';
  if (window.oklOt) return;
  const API = 'https://orangegroupsai.online/webhook/';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const token = () => { try { return sessionStorage.getItem('okl.token') || ''; } catch (e) { return ''; } };
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const dayName = iso => { const d = new Date(String(iso || '').slice(0, 10) + 'T12:00:00Z'); return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }); };
  const num = v => Math.round(Number(v || 0) * 100) / 100;
  const TYPE = { weekday: 'Weekday', weekend: 'Weekend', public_holiday: 'Public holiday' };
  const STATE = { approved: ['Approved', 'b-ok'], waiting_manager: ['Waiting for the manager', 'b-warn'], waiting_hr: ['Waiting for HR', 'b-info'],
    rejected: ['Rejected', 'b-danger'], void: ['Void', 'b-slate'] };
  const badge = s => { const x = STATE[s] || [s, 'b-slate']; return `<span class="badge ${x[1]}">${esc(x[0])}</span>`; };

  async function call(path, opts) {
    const res = await fetch(API + path, Object.assign({ headers: { Authorization: token(), 'Content-Type': 'application/json' } }, opts || {}));
    if (res.status === 401) throw new Error('Your session has expired. Please sign in again.');
    const j = await res.json().catch(() => null);
    if (!res.ok || !j || j.ok === false) throw new Error((j && j.error) || 'Something went wrong (' + res.status + ').');
    return j;
  }

  /* ---- pictures ---- */
  function shrink(file) {
    return new Promise((resolve, reject) => {
      if (!file || !/^image\//.test(file.type || 'image/')) return reject(new Error('That is not a picture.'));
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        try {
          const max = 1600, k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
          const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
          const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
          const data = c.toDataURL('image/jpeg', 0.75); URL.revokeObjectURL(url);
          resolve({ url: data, base64: data.split(',')[1], name: String(file.name || 'photo').replace(/\.[^.]+$/, '') + '.jpg' });
        } catch (e) { URL.revokeObjectURL(url); reject(new Error('The picture could not be read.')); }
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This picture format cannot be read here. Take the photo again or use a JPG.')); };
      img.src = url;
    });
  }
  async function upload(file) {
    const s = await shrink(file);
    const j = await call('okl/overtime/photo', { method: 'POST', body: JSON.stringify({ file_name: s.name, data_base64: s.base64 }) });
    return { id: j.id, url: s.url };
  }
  const BLOB = new Map();   // id -> object URL (or 'gone' / 'err')
  function thumbs(photos, size) {
    size = size || 72;
    if (!(photos || []).length) return '<span class="tiny muted">No picture</span>';
    return `<span class="row" style="gap:6px;flex-wrap:wrap">${photos.map(p => p.gone
      ? `<span class="tiny muted" style="display:inline-flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border:1px dashed var(--line);border-radius:6px;text-align:center">removed after 2 months</span>`
      : `<img data-otp="${esc(p.id)}" alt="Picture of the work" style="width:${size}px;height:${size}px;object-fit:cover;border-radius:6px;border:1px solid var(--line);background:var(--line-2);cursor:zoom-in">`).join('')}</span>`;
  }
  function big(src) {
    const o = document.createElement('div');
    o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:9999;display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:12px';
    o.innerHTML = `<img src="${esc(src)}" alt="Picture of the work" style="max-width:100%;max-height:100%;border-radius:6px">`;
    o.onclick = () => o.remove();
    document.body.appendChild(o);
  }
  function hydrate(root) {
    $$('img[data-otp]', root).forEach(async el => {
      const id = el.dataset.otp;
      el.onclick = () => { const u = BLOB.get(id); if (u && u !== 'err') big(u); };
      if (BLOB.has(id)) { const u = BLOB.get(id); if (u !== 'err') el.src = u; else el.alt = 'Could not load'; return; }
      try {
        const res = await fetch(API + 'okl/overtime/photo?id=' + encodeURIComponent(id), { headers: { Authorization: token() } });
        if (!res.ok) throw new Error(String(res.status));
        const u = URL.createObjectURL(await res.blob()); BLOB.set(id, u); el.src = u;
      } catch (e) { BLOB.set(id, 'err'); el.alt = 'Could not load'; el.title = 'The picture could not be loaded.'; }
    });
  }

  /* ---- one submission: look and decide ---- */
  const REV = {};   // batch -> { data, reject: {id: reason}, busy, error }
  async function review(box, batch, stage, done) {
    const r = REV[batch] = REV[batch] || { reject: {} };
    const draw = () => paint(box, batch, stage, done);
    if (!r.data) { box.innerHTML = '<div class="small muted" style="padding:8px 0">Loading...</div>';
      try { r.data = await call('okl/overtime/review?batch=' + encodeURIComponent(batch)); r.error = ''; } catch (e) { r.error = e.message; } }
    draw();
  }
  function paint(box, batch, stage, done) {
    const r = REV[batch], d = r.data;
    if (!d) { box.innerHTML = `<div class="err-msg" style="margin:6px 0">${esc(r.error || 'Could not load.')}</div>`; return; }
    const mayDecide = (stage === 'manager' && d.can_manager) || (stage === 'hr' && d.can_hr);
    const open = row => stage === 'manager' ? row.state === 'waiting_manager' : row.state === 'waiting_hr';
    const nOpen = (d.lines || []).reduce((n, l) => n + l.rows.filter(open).length, 0), nRej = Object.keys(r.reject).length;
    box.innerHTML = `<div class="small muted" style="margin:4px 0 8px">${esc(d.department)} · ${esc(dayName(d.work_date))} · ${esc(TYPE[d.day_type] || '')}${d.night ? ', night shift' : ''} · submitted by ${esc(d.submitted_by || '')}</div>
      ${(d.lines || []).map(l => `<div style="border:1px solid var(--line);border-radius:8px;padding:10px;margin-bottom:10px">
        <div class="row between" style="gap:8px;flex-wrap:wrap"><div><span class="strong">${esc(l.start)} - ${esc(l.end)}</span> · ${esc(l.duty || 'no work typed')}</div><span class="small muted">${esc(num(l.hours))} h in total</span></div>
        <div style="margin:8px 0">${thumbs(l.photos, 88)}</div>
        <div class="tbl-wrap"><table class="tbl tbl-tight"><tbody>${l.rows.map(p => `<tr ${['rejected', 'void'].includes(p.state) ? 'style="opacity:.55"' : ''}>
          <td data-label="Who">${esc(p.name || p.enroll_id)}${p.void_reason ? `<div class="tiny muted">${esc(p.void_reason)}</div>` : ''}${p.edit_note ? `<div class="tiny muted">${esc(p.edit_note)}</div>` : ''}</td>
          <td data-label="Hours" class="tnum">${esc(num(p.hours))} h</td>
          <td data-label="Status">${badge(p.state)}${p.mgr_by && p.state !== 'waiting_manager' ? `<div class="tiny muted">manager: ${esc(p.mgr_by)}</div>` : ''}</td>
          ${mayDecide ? `<td>${open(p) ? (r.reject[p.id] !== undefined
              ? `<div class="row" style="gap:6px;flex-wrap:nowrap"><input class="inp" data-otr-why="${esc(p.id)}" placeholder="Why? (e.g. was not at work)" maxlength="200" value="${esc(r.reject[p.id])}" style="min-width:160px"><button type="button" class="btn btn-ghost btn-sm" data-otr-undo="${esc(p.id)}">Keep</button></div>`
              : `<button type="button" class="btn btn-ghost btn-sm" data-otr-rej="${esc(p.id)}">Reject</button>`) : ''}</td>` : ''}</tr>`).join('')}</tbody></table></div></div>`).join('')}
      ${mayDecide && nOpen ? `<div class="err-msg hide" data-otr-err style="margin:6px 0"></div>
        <div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-primary" data-otr-go>${nRej ? (nOpen - nRej ? 'Approve ' + (nOpen - nRej) + ', reject ' + nRej : 'Reject ' + nRej) : 'Approve all ' + nOpen}</button>
          <span class="tiny muted">${stage === 'manager' ? (d.manager_too ? 'You are also the HR Manager: this approval counts for HR too.' : 'It goes to HR after you approve. Rejected people are taken off (voided) and the submitter is told.') : 'Only what you approve counts. Rejected people are taken off (voided).'}</span></div>`
        : !mayDecide && stage !== 'view' ? `<div class="small muted">${stage === 'manager' ? 'Only the department manager (' + esc((d.managers || []).join(', ') || 'none set in Users > Approvers') + ') approves this.' : 'Nothing for HR to approve here.'}</div>` : ''}`;
    hydrate(box);
    $$('[data-otr-rej]', box).forEach(b => b.onclick = () => { r.reject[b.dataset.otrRej] = ''; paint(box, batch, stage, done); const i = box.querySelector(`[data-otr-why="${b.dataset.otrRej}"]`); if (i) i.focus(); });
    $$('[data-otr-undo]', box).forEach(b => b.onclick = () => { delete r.reject[b.dataset.otrUndo]; paint(box, batch, stage, done); });
    $$('[data-otr-why]', box).forEach(i => i.oninput = () => { r.reject[i.dataset.otrWhy] = i.value; });
    const go = box.querySelector('[data-otr-go]');
    if (go) go.onclick = async () => {
      const e = box.querySelector('[data-otr-err]'), say = m => { e.textContent = m; e.classList.toggle('hide', !m); };
      const rej = Object.entries(r.reject).map(([id, reason]) => ({ id: Number(id), reason: String(reason || '').trim() }));
      if (rej.some(x => x.reason.length < 3)) return say('Say why for each person you reject.');
      go.disabled = true; say('');
      try {
        const j = await call('okl/overtime/decide', { method: 'POST', body: JSON.stringify({ batch_id: batch, stage, reject: rej, approve_rest: true }) });
        delete REV[batch];
        if (done) done(j);
      } catch (err) { say(err.message); go.disabled = false; }
    };
  }

  /* ---- the week (HR > Overtime > Overtime week) ---- */
  const WK = { start: '', data: null, loading: false, error: '' };
  const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  async function weekLoad(start) {
    WK.loading = true; WK.start = start || ''; WK.error = '';
    try { WK.data = await call('okl/overtime/week' + (start ? '?start=' + encodeURIComponent(start) : '')); } catch (e) { WK.data = null; WK.error = e.message; }
    WK.loading = false; if (window.render) window.render();
  }
  function week(start, route) {
    if ((!WK.data && !WK.loading && !WK.error) || ((start || '') !== WK.start && !WK.loading)) { weekLoad(start || ''); }
    const d = WK.data;
    if (WK.error) return { html: `<div class="card"><div class="card-b"><div class="empty"><h4>Could not load</h4><div class="small">${esc(WK.error)}</div></div></div></div>`, bind() {} };
    if (!d || WK.loading) return { html: '<div class="card"><div class="card-b small muted">Loading...</div></div>', bind() {} };
    const t = d.totals || {}, from = String(d.from).slice(0, 10), thisWeek = String(d.this_week || '').slice(0, 10);
    const nav = `<div class="row" style="gap:8px;margin-bottom:14px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" data-wk="${addDays(from, -7)}">Previous week</button>
      <span class="strong">${esc(dayName(d.from))} to ${esc(dayName(d.to))}</span>${from < thisWeek ? `<button class="btn btn-ghost btn-sm" data-wk="${addDays(from, 7)}">Next week</button>` : ''}</div>`;
    const stat = (l, v, s) => `<div class="stat"><div class="lbl">${esc(l)}</div><div class="val">${esc(v)}</div>${s ? `<div class="tiny muted">${esc(s)}</div>` : ''}</div>`;
    const deps = (d.departments || []).map(x => `<tr><td data-label="Department" class="strong">${esc(x.department || 'No department')}</td><td data-label="People" class="tnum">${esc(x.people)}</td>
      <td data-label="Approved h" class="tnum strong">${esc(num(x.hours))}</td><td data-label="Weekday h" class="tnum">${esc(num(x.weekday))}</td><td data-label="Weekend h" class="tnum">${esc(num(x.weekend))}</td>
      <td data-label="Holiday h" class="tnum">${esc(num(x.holiday))}</td><td data-label="Night h" class="tnum">${esc(num(x.night))}</td>
      <td data-label="Waiting" class="tnum">${esc((x.waiting_manager || 0) + (x.waiting_hr || 0))}${x.pending_hours ? ' <span class="tiny muted">(' + esc(num(x.pending_hours)) + ' h)</span>' : ''}</td><td data-label="Rejected" class="tnum">${esc(x.rejected || 0)}</td></tr>`).join('');
    const subs = (d.submissions || []).map(s => `<div class="card" style="margin-bottom:12px"><div class="card-h"><div><h3>${esc(s.department)} · ${esc(dayName(s.work_date))}</h3>
        <div class="sub">${esc(TYPE[s.day_type] || '')}${s.night ? ', night shift' : ''} · submitted by ${esc(s.submitted_by || '')} · ${esc(num(s.hours))} h</div></div>
        <div class="row" style="gap:4px;flex-wrap:wrap">${s.approved ? `<span class="badge b-ok">${esc(s.approved)} approved</span>` : ''}${s.waiting_manager ? `<span class="badge b-warn">${esc(s.waiting_manager)} with the manager</span>` : ''}${s.waiting_hr ? `<span class="badge b-info">${esc(s.waiting_hr)} with HR</span>` : ''}${s.rejected ? `<span class="badge b-danger">${esc(s.rejected)} rejected</span>` : ''}</div></div>
      <div class="card-b">${(s.lines || []).map(l => `<div style="margin-bottom:10px"><div><span class="strong">${esc(l.start)} - ${esc(l.end)}</span> · ${esc(l.duty || 'no work typed')} <span class="small muted">· ${esc(num(l.hours))} h</span></div>
        <div style="margin:6px 0">${thumbs(l.photos, 96)}</div>
        <div class="small muted">${(l.people || []).map(p => esc(p.name) + (p.state === 'rejected' ? ' <span class="badge b-danger">rejected</span>' : p.state !== 'approved' ? ' <span class="tiny">(pending)</span>' : '')).join(', ')}</div></div>`).join('')}</div></div>`).join('');
    return {
      html: nav + `<div class="grid g3" style="margin-bottom:14px">${stat('Approved hours', num(t.hours), (t.entries || 0) + ' entries')}${stat('People', t.people || 0, 'with approved overtime')}${stat('Still waiting', t.pending || 0, num(t.pending_hours) + ' h, not counted')}</div>
        <div class="card" style="margin-bottom:14px"><div class="card-h"><div><h3>By department</h3><div class="sub">Only overtime approved by the department manager and HR counts. Night hours are already in the day type columns.</div></div></div>
        ${deps ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Department</th><th>People</th><th>Approved h</th><th>Weekday h</th><th>Weekend h</th><th>Holiday h</th><th>Night h</th><th>Waiting</th><th>Rejected</th></tr></thead><tbody>${deps}</tbody></table></div>` : '<div class="card-b small muted">No overtime was submitted this week.</div>'}</div>
        ${subs ? '<h3 style="margin:18px 0 10px">Work done</h3>' + subs : ''}`,
      bind() {
        $$('[data-wk]').forEach(b => b.onclick = () => { location.hash = '#' + (route || '/overtime/week') + '?start=' + b.dataset.wk; });
        hydrate(document);
      },
    };
  }

  window.oklOt = { upload, thumbs, hydrate, review, week, badge, STATE };
})();
