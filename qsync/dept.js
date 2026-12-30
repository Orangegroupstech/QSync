/* ============================================================
   Department requests (042, unified 7 Nov 2026) is gone since 16 Dec 2026 (user): procurement requests and overtime are raised
   only in Overtime & Requests (../requests/), by each department's requesters. An old link here opens it.
   ============================================================ */
function deptMoved(kind){
  location.replace('../requests/#/' + (kind === 'overtime' ? 'overtime' : 'requests'));
  return { title: 'Overtime & Requests', crumb: 'Requests', html: '<div class="card"><div class="card-b small muted">Opening Overtime &amp; Requests...</div></div>' };
}
route('/dept/procurement', () => deptMoved('item'));
route('/dept/overtime', () => deptMoved('overtime'));

/* ============================================================
   How to use (#/help): the short version of each task, for the people doing it. Update it with every feature people
   will notice (rule of 7 Nov 2026). One card per task, steps in the order they are done, plain words.
   ============================================================ */
const QSYNC_HELP = [
  ['inbox', 'What waits for you', [
    'An orange number on the menu (QC inbox, My analyses, OOS log, Lab master data) is how many things wait for <b>you</b>.',
    'Open that page: the tab with the orange number is where they are.',
    'The number goes down by itself when you have acted.']],
  ['doc', 'IPQA: fill the in-process sheet', [
    'Open the link from the WhatsApp or e-mail (or <b>My approvals</b>). It opens in the console: sign in with your e-mail and password if asked.',
    'Enter the sample quantity, the tests QC must do, then each check.',
    'A check marked <b>optional</b> (e.g. Mintacid pH while the probe is faulty) may be left blank: it is saved as "Not tested".',
    'Sign by <b>ticking the box with your name</b> (no password, no typing: you are already signed in), then <b>Submit</b>. The QA Supervisor is told.']],
  ['plus', 'IPQA: raise a Compression request', [
    'Menu > Workspace > <b>New Compression Request</b> (people with the IPQA role in Users). One page raises the request and records your in-process checks: QC does not test the compression sample.',
    '<b>1 The batch</b>: product, the batch digits (the letter is added), size, manufacturing month (Cypron: the lot number). <b>2 The sample</b>: the quantity you take.',
    '<b>3 In-process checks</b>: type each reading (thickness, hardness, the 20 weights...). Fewer readings than the boxes is fine; red = outside the limits; the average and PASS / FAIL show as you type. Average weight is worked out from the weights.',
    '<b>4 Sign and send</b>: tick the box with your name, then <b>Raise the Compression request</b>. It gets its number (OKL/OSD/...) and the QA Supervisor is told to review it. The old IPQA compression link is closed.']],
  ['box', 'Batch size, unit and manufacturing month', [
    'The <b>unit</b> fits the stage: Granulation in <b>kg or tablets</b> (choose one), Compression in tablets, Mixing in litres, Finished Product in tablets (sachets for Zaiki and Mintacid). The QA screens offer the same choices.',
    'The <b>batch size</b> is a number only: commas and spaces are taken out (47,142 is saved as 47142).',
    'The <b>manufacturing month</b> is when the batch was dispensed, so every stage of a batch has the same month. Once the batch\'s Granulation (or Mixing) is raised, the later stages fill the month from it. Change it only if that month was wrong: the form then says what the earlier stage says.']],
  ['alert', 'Batch order and skipped batches', [
    'Batches come <b>in order</b>: within a stage, batch A26097 needs A26096 raised first (or skipped). And a batch\'s stage before comes first: tablets go Granulation, then Compression, then Finished Product (Zaiki: Granulation, then Finished Product); Mintacid goes Mixing, then Finished Product.',
    'Type the batch as the year and a 3-digit number after the letter (A<b>26096</b>). The year must be this year or last year: a December batch may still be raised in January; the first batch of a new year is 001 (A27001).',
    'A batch is raised <b>once per stage</b>: if A26096 already has a Granulation request, a second one is refused and the box names the first. Raised by mistake? QA voids it, then it can be raised again. Only a batch QC did not release may be raised again for the same stage (a re-test).',
    'If one is missing, a yellow box says which. If it is a typo, use <b>Change batch number</b>. If the missing batch will not come through QSync (not made, tested on paper...), use <b>Skip</b>: choose why, tick that it is on purpose, type your password. Several missing batches are skipped in one go. No approval.',
    'A skip cannot be changed or deleted. It is kept in the QSync Google Sheet (tab <b>Skipped batches</b>) and the audit trail. A skipped batch can still be raised later: the Sheet then says <b>Sent later</b>.']],
  ['check', 'QA Supervisor: review an IPQA sheet', [
    'The e-mail shows every check: the specification, what IPQA recorded (each reading too) and PASS / FAIL.',
    'Open it from <b>My approvals</b>, the request\'s sheet (<b>Review and approve</b>) or the e-mail. Look at the table, then <b>Approve</b>, or <b>Reject</b> with a comment to send it back to IPQA.',
    'Sign by ticking the box with your name.']],
  ['inbox', 'QC inbox: samples and tests', [
    'QC inbox is for samples only. <b>With IPQA</b>: samples still with IPQA or waiting for the QA Supervisor, so you see what is coming. IPQA can tap <b>Fill the sheet</b> there.',
    '<b>Waiting for receipt</b>: the QC Supervisor taps <b>Receive</b> and assigns the tests. The QC number can be entered then or later: all tests and reports for that product, batch and stage share it.',
    'No QC number yet? Tests, worksheets and approval for production all go on. The QC Supervisor taps <b>Assign QC number</b> on the QC lab view. <b>The batch cannot go from QC to QA without it</b>: the QC Manager\'s review is refused until it is there.',
    'From <b>In the lab</b> on, every tab has a <b>QC number</b> column ("Not assigned" until it is given), and the search finds a batch by its QC number.',
    'Analysts work in <b>My analyses</b>; the QC Supervisor checks the worksheets (after each check you are back on the batch, to pick the next one); the QC Manager <b>reviews</b> (released or not released); the QA Manager <b>approves</b>.',
    'QC Analysts, Supervisors and the QC Manager can select <b>Approve for production</b> directly on eligible QC inbox rows or in the worksheet\'s <b>Production approval</b> section. Each batch/stage is signed separately; this does not submit or check results. Approved entries show the signer and time. <b>Finished Product</b> is approved by the QA Manager instead (see Approve for production).',
    '<b>Compression</b> (QC does not test it): the QC Supervisor taps <b>Receive and close</b>, types the QC number (needed) and signs once. That receives the sample, closes it and gives the shop floor pass with the WhatsApp notice. There is no QC Manager review and no QA Manager approval for Compression. If IPQA recorded a result out of specification, it is received but closed only after the IPQA OOS entry is closed or invalidated (then <b>Close Compression</b> on the batch).',
    'The batch page shows each step on one line and a <b>History</b> of the whole life of the batch, from the request to the end.']],
  ['check', 'Approve for production: QC, or QA for Finished Product', [
    '<b>Granulation and Mixing:</b> a QC Analyst, QC Supervisor or QC Manager approves. <b>Compression:</b> the QC Supervisor\'s close gives it. <b>Finished Product:</b> only the QA Manager, when approving the batch after the QC Manager\'s review (released), with <b>Approve, and approve for production</b>. That one signature does everything below; a Not released review approves nothing.',
    'After QC receives a sample, select <b>Approve for production</b> on its row in the existing <b>QC inbox</b> tabs, or in the worksheet\'s <b>Production approval</b> section. No need to leave the worksheet; unsaved entries are kept.',
    'Check the <b>product, batch and stage</b>, enter your password, then choose <b>Sign production approval</b>. Each batch/stage is approved separately, even on a shared worksheet.',
    'This records your approval for production to proceed, attempts <b>Quality Passed</b> in the shop floor app, and sends the supervisors\' group notification. Approval may be given before or after tests; it does not submit/check results or stop unfinished laboratory work.',
    '<b>This decision is final: no recall or resend.</b> Delivery failures are shown immediately; <b>Approved, but shop floor app was not updated</b> means approval was recorded but the app update failed. Group delivery failures are reported separately.',
    'Approved entries show who signed and when. The QC Manager\'s <b>Released / Not released</b> decision remains separate.',
    '<b>Compression</b> needs no separate approval: the QC Supervisor\'s <b>Receive and close</b> gives the shop floor pass.']],
  ['edit', 'Change a QC number given by mistake', [
    'Open the request in the QC lab. Beside <b>QC number</b> at the top: <b>Change</b> (QC Supervisor and QC Manager only).',
    'Type the new number and sign with your password. No reason is asked. The number must not be used by any other product, batch or stage: QSync says which one has it.',
    'It changes the number on every test of that product, batch and stage, on their worksheets and on the report. The audit trail keeps the old number.',
    'Once the QC Manager has approved the results of that batch and stage, the number can no longer change (the link is gone).']],
  ['settings', 'A worksheet on an older method', [
    'A worksheet keeps the method version it was started with. When the method changes and is approved (for example tailing factor and resolution added), an orange note on your worksheet says so.',
    '<b>Save draft</b> first, then <b>Use the latest method</b>. The worksheet moves to the approved version; everything you typed stays, and the new fields appear to fill.',
    '<b>Moving is your choice.</b> You can also submit on the version you started with: the Submit dialog reminds you a newer one is approved. The QC Supervisor sees which version it was done on when checking, and returns it if the change must apply.',
    'Only your own worksheet, while it is with you (also after the QC Supervisor sent it back). Already submitted? Ask the QC Supervisor to send it back. A checked worksheet stays on its method.']],
  ['undo', 'Recall something you sent', [
    'Sent something by mistake? Open it and tap <b>Recall</b>, say why (and enter your password in the lab).',
    'It comes back to you to correct, and the person who was waiting gets an e-mail. <b>Production approval cannot be recalled</b>: it notifies the group and attempts to pass the batch in the shop floor app.',
    'You can recall only until the next person signs: IPQA checks (until the QA Supervisor reviews), QA Supervisor review (until QC receives), receipt (until an analyst starts), worksheet (until it is checked), check (until the QC Manager reviews), QC Manager review (until the QA Manager approves), a change or method (until the QC Manager acts).',
    'If you were about to sign something that was just recalled, nothing is signed and you are told who recalled it and why.']],
  ['doc', 'Paper record of a downtime', [
    'When QSync cannot be used for more than 30 minutes, keep working on the controlled paper forms from QA (SOP QCD 048, 6.7). Record the downtime in Form-01.',
    'When QSync is back, type the data in as usual, then open the batch (QC lab view) and tap <b>Paper record (downtime)</b> (QC Analyst or QC Supervisor only; everyone can open the scans): the day of the downtime, one PDF scan of the paper records of that batch, and the reason (left empty it reads "Entered from attached paper record during downtime of ...").',
    'The batch, its History and its Analysis Report say that it contains data entered from paper. File the paper with the batch record.']],
  ['check', 'System review (QA Manager)', [
    'Menu > Administration > <b>System review</b>, every quarter. Pick the period (it starts on the last finished quarter).',
    'Each line shows what the records hold for the period. <b>Show the records</b> opens them in a pop-up on the same screen (for example the method versions approved, who approved them and the change note). Answer Yes, No or Not applicable (a No needs a comment); type the deviations and actions found, and the conclusion.',
    '<b>Save draft</b> to continue later. The QA Manager <b>signs</b> it with their password; a signed review never changes. <b>History</b> > <b>View / print</b>: the review as a document (checklist, answers, conclusion, signatures); tick <b>Add the records (annex)</b> to print the records of each line with it.']],
  ['layers', 'Backups and restore files', [
    'Menu > Administration > <b>Backups and restores</b> (the restoration e-mail\'s button opens the same page). At the top: <b>QSync Google Sheet</b> (the live copy of QSync) and <b>Annexure-02 log (Sheet)</b>; under them, when the last nightly backup ran and who gets the e-mails.',
    'Backups run every night. Every week (Monday 03:40) QSync is restored from the backup into a separate copy, each QSync table is compared with what the backup held, the newest closed batch reports are rebuilt and compared with live, the files are made, and the copy is deleted. <b>The live data is never touched.</b>',
    '<b>Every day</b>: the <b>QSync Excel copy</b> (made at 07:30 from last night\'s copy; only the newest is kept). <b>Every week</b>: the restore test\'s result (like the restoration e-mail) and its files, the <b>QSync restore file</b> and the <b>Offline restore page</b>. The How-to card on the page is the mini restore, step by step.',
    '<b>Restore certificate</b> (on each finished test, for those with this page): the backup file and its checksum, what was restored (QSync: tables and rows), the batch reports rebuilt from the backup, a chromatogram read back with its fingerprint, every QSync table compared, and the steps, on A4 pages with the Annexure-03 heading (logo, Page No., Title, Format No. OKL/QCD/048/A3-00). The test\'s <b>Restore certificate</b> button opens it: <b>Download (PDF)</b> (the print window opens: choose <b>Save as PDF</b>) or <b>Print</b>; QA writes Name, Signature and Date in <b>Verified by QA</b>.',
    'The Annexure-02 log (QSync Backup and Restoration Verification Log, OKL/QCD/048/A2-00) is filled automatically in the Google Sheet, one row a day, each value in its own column, under the annexure heading (logo, title, format number); QA verifies it and types their name in "Action Verified By QA" in the Sheet.']],
  ['download', 'Weekly restore files: your mini restore', [
    'Every day you get <b>QSync backup successful</b> (or FAILED) with the link to the QSync Google Sheet. Every Monday, after the restore test, you also get the <b>restoration e-mail</b>.',
    'Its button opens QSync > <b>Backups and restores</b> (sign in): download the <b>QSync restore file</b>, the <b>Excel copy</b> and the <b>offline restore page</b> into one folder. Each week\'s restore file can be downloaded for 7 days; the Excel copy is new every morning.',
    'Double-click <b>restore-offline.html</b> (no internet needed) and choose the restore file. Green <b>File complete and unchanged</b> means nothing is missing or altered; a red warning means do not use it and tell the system administrator.',
    'Check the counts (every QSync table, rows in the file against the restore test\'s log), then open a batch you know: results, sign-offs, history, audit trail; print its Analysis Report and, for a closed batch, its CoA.',
    'The offline restore page also opens the <b>QSync Excel copy</b> (.xlsx): the daily one from the Backups page, or the QSync Google Sheet downloaded with File > Download > Microsoft Excel. It shows the batches, Analysis Reports, sign-offs, results and worksheets; an Excel copy has no seal and no CoA, BRC or audit trail, so use the restore file for those.',
    'The files hold QSync data: keep them on work computers only.']],
  ['undo', 'Send a batch back (returns)', [
    '<b>QC Manager to QC Supervisor:</b> in <b>Review (QC Manager)</b> choose <b>Return to QC Supervisor</b>, write what to look at and, if it is about a test, tick it. Ticked tests go back to the QC Supervisor to check again; the others stay checked. A worksheet also used for another batch you already reviewed cannot be ticked (its results are locked): write the problem in the comment.',
    'The QC Supervisor gets an e-mail. They check the ticked worksheets again, or return them to the analyst (the analyst gets an e-mail). When all are checked again the batch goes back to the QC Manager by itself. Nothing ticked? The QC Supervisor signs <b>Send back to QC Manager</b> on the batch.',
    '<b>QA Manager to QC Manager:</b> <b>Return to QC Manager</b> on the batch, with a comment. The QC Manager\'s review is undone; they review it again or return it to the QC Supervisor.',
    '<b>QC to QA Supervisor (request details):</b> <b>Receive</b> first shows the batch details. If one is wrong, <b>Return to QA Supervisor</b> with what to correct. After receipt the button is on the batch page, until a worksheet is submitted.',
    '<b>QA Supervisor:</b> open it from <b>My approvals</b> or the request\'s sheet, tap <b>Correct and send to QC</b>, cross-check every item against the batch documents, correct the batch number, size, dates or tests, and sign. Before QC receipt you can also <b>Reject</b> it to IPQA. Product and stage cannot change (void and raise it again).',
    '<b>QA Supervisor review (before QC):</b> the review page asks you to cross-check every item and shows the batch details to correct directly. A correction needs a comment and is saved when you <b>Approve</b>; a <b>Reject</b> sends the sheet back to IPQA as it is.',
    'Every return and how it ended is in the batch\'s <b>History</b>. After you return something you go back to where you were.']],
  ['alert', 'OOS log: open, closed, invalidated', [
    'A result outside its limit opens an OOS entry: <b>QC</b> results when the worksheet is submitted, <b>IPQA</b> results when QC receives the sample. The <b>Source</b> column says which.',
    'While an entry is open the batch <b>cannot be approved for production</b> and the QC Manager <b>cannot review it</b>. The QC Supervisor is warned when checking a worksheet of that batch.',
    '<b>Close</b> = a confirmed OOS: enter the investigation number and reason and the <b>CAPA</b>. <b>Invalidate</b> = not a true OOS (for example a laboratory error): enter why. Sign with your password.',
    'QC OOS: the QC Supervisor or QC Manager. IPQA OOS: the QC Supervisor, QC Manager, QA Supervisor or QA Manager.',
    'Nothing leaves the log: filter by state (open, closed, invalidated), source, stage and product. Reports and trends count closed OOS only; the APQR lists closed and invalidated ones.']],
  ['layers', 'One standard for several tests', [
    'Several batches of the <b>same product and test</b>, including different stages: in <b>My analyses</b> tick them, then <b>Start worksheet</b>. Each sample shows its stage and QC number. Different products cannot share a worksheet yet, even within a group.',
    'Another test with the same standard solution (e.g. assay and content uniformity): on the new worksheet, under the standard, pick <b>Reuse a standard already run</b>. It lists worksheets of the last 7 days that used the same working standard, with the product and batch.',
    'Nothing is typed again: its weight, dilution and injections are used. If that worksheet is corrected, yours recalculates.']],
  ['layers', 'Assay: one sample weight for every API', [
    'On an HPLC or UV assay worksheet with several APIs (e.g. Mixagrip), the sample is weighed once. Type the weight of prep a on any API tab: prep a of the <b>same sample</b> on the other API tabs is filled in (shaded). Prep b fills prep b, and so on.',
    'Every box stays open. If one API was weighed separately, change its box: a weight you typed yourself is never overwritten. Changing the first weight again updates only the boxes that are still shaded.',
    'Nothing is saved until you save the worksheet, as before. The report shows the weight of each API as it was saved.']],
  ['box', 'QC tests: pH, weight variation, changing a limit', [
    'Weight variation and pH are QC tests now. They need an approved method for the product (Method templates: New template). A new pH method takes its limits from the product\'s IPQA pH spec.',
    'Mintacid only: <b>QC also tests pH</b> (Products and specs, Mintacid). While it is on, every Mintacid sample received gets a pH test. Switching it is a change request.',
    'To change a QC limit: Products and specs, the product, <b>QC tests</b>: click the version (e.g. v1), then <b>New version</b>. It opens filled in; change only what is different and send it.',
    'Reagent / mobile phase lots: type them separated by commas, or choose <b>Reuse a previous entry</b>. Confirm its preparation and lots are still suitable; edit before saving.']],
  ['settings', 'Product groups', [
    '<b>Lab master data > Products and specs</b> lists every product and its method group.',
    'QC Supervisors and QC Managers open a product and choose <b>Change group</b>, select or create a group, and give a reason.',
    'Groups help maintain related methods. They do <b>not</b> allow different products in one worksheet in this release.']],
  ['doc', 'Chromatogram / result', [
    'Every test has a <b>Chromatogram / result</b> section (for a microbial test, the result printout). Add PDFs on the worksheet. On the batch <b>Chromatogram / result</b> page, download one PDF or all files for a test as a ZIP; fingerprints are checked before download.',
    'On your worksheet or its Chromatogram / result page, choose <b>Replace</b> (then pick the new PDF) or <b>Delete</b>. It happens at once, with no questions, even on a signed worksheet, until the batch is closed. Only the analyst of the worksheet can do it.',
    'Removed files are permanently deleted from storage. Storage retention or legal holds prevent removal. An unfinished file operation must be resolved before signing.']],
  ['doc', 'Worksheet: start time, end, identification, equipment used', [
    '<b>Analysis started</b>: the date and time you started, as in your notebook (it cannot be in the future). There is no end field: the end is the moment you <b>Submit</b>, kept by the system.',
    'The batch\'s test start is the earliest start on its worksheets; the end of tests is the last worksheet submitted. These feed the step times in Reports and trends.',
    '<b>Identification</b>: for each sample choose <b>Complies</b> or <b>Does not comply</b>. Does not comply asks for the reason. No retention times, instrument or reagent lots are asked any more.',
    '<b>Equipment used</b>: pick an instrument, then <b>Add another instrument</b> for each one more you used (tap &times; to remove one). If no equipment was used, tick <b>Not applicable</b>. The report lists them all.']],
  ['doc', 'The Analysis Report (Reports on a batch)', [
    'Open the batch, then <b>Reports</b>. The title follows the stage: Finished Product, Granules, Bulk (Mixing) or Core Tablet (Compression) Analysis Report. <b>Print / save as PDF</b> puts the SOP Annexure-01 heading (logo, Title, Format No. OKL/QCD/048/A1-00, Effective Date) at the top of every page and "Page x of y" at the foot.',
    'Order: batch details (sampled date, tests done), physical checks with <b>Checks done by</b> (IPQA; <b>Sample taken by</b> at Granulation, where IPQA only takes the sample) and <b>Reviewed by</b> (QA Supervisor), the chemical and microbial summaries, then the <b>Analytical Worksheet</b> of each test.',
    'Signatures at the end: <b>Performed by</b> (each analyst, with their tests), <b>Checked by</b>, <b>Reviewed by</b> (QC Manager, released or not) and <b>Approved by</b> (QA Manager). Each shows the person\'s job from the employee directory. Content uniformity has a legend of its short forms (SD, M, k, AV).',
    '<b>If QSync is down</b> (an audit): download <a href="report-printer.html" download="QSync report printer.html">QSync report printer</a> once and keep it on the QC computer and in Drive. In Google Sheets open the QSync backup, File > Download > Microsoft Excel, then open the printer, choose that file and the batch, and print. It works with no internet; the printout says it came from the backup copy.']],
  ['chart', 'Reports and trends', [
    'The cards stay on top. <b>Overview</b> as before; <b>Timing and durations</b>: each step from the request to the QA Manager\'s approval (QC receipt, first test started, end of tests, worksheets checked, QC Manager review...), analyst time per test, month by month, the slowest runs (a run = one product, batch and stage) and what is waiting now.',
    '<b>Parameter trends</b>: choose the product, IPQA or QC, the stage and the parameter. The <b>capability summary</b> lists each parameter with its mean, SD, RSD and <b>Cpk</b> (1.33 or more: capable; 1.00 to 1.32: marginal; below 1.00: not capable), and whether any result fell outside 3-sigma or 8 in a row sat on one side of the mean.',
    'Tap a row for its <b>control chart</b> (mean, 3-sigma limits, specification limits) and the review of the chart, as in the APQR. Amber points: outside 3-sigma or in a run of 8. Crosses: out of specification.',
    '<b>Product performance</b>: each product\'s pass rates, OOS, release time and how many parameters are capable. Tap a product to see its trends.']],
  ['doc', 'Annual product review (APQR)', [
    'Records > <b>Annual product review</b>. Pick the product and the year, then <b>Open</b>.',
    'The sections follow the APQR template. Sections marked <b>(system)</b> are calculated: the batches, the IPQA and QC trends with Cpk and control charts, compliance to specification, OOS, method changes and the comparison with last year. Tick the parameters to include under Manufacturing trends.',
    'QA writes the other sections (materials, equipment, monitoring, deviations, complaints...). Some start with a draft from the system: edit it freely; <b>Use the calculated text again</b> brings the draft back.',
    'Press <b>Save</b> often. <b>Download Word</b> gives the full report with charts, for signatures on paper.',
    '<b>Make final</b> freezes the figures and the text. To change it afterwards, <b>Reopen</b> with a reason. The recommendations carry into next year\'s review.']],
  ['box', 'Change a product\'s IPQA checks', [
    'Lab master data > <b>Products and specs</b> (first tab). Tap the product.',
    'Change limits or make a check optional: <b>Request change</b> on that check. Remove it: <b>Remove</b>. New check: <b>Add a check</b>.',
    'Say why, enter your password. The <b>QA Supervisor</b> (or Assistant QA Manager) starts it; the QA Manager does not start changes.',
    'The <b>QA Manager approves</b> it (Lab master data > <b>Approvals</b>, or My approvals). The IPQA sheet changes only after that. A new product, shelf life and Mintacid pH work the same way.']],
  ['check', 'Approvals and History (Lab master data)', [
    '<b>Approvals</b> is everything not finished: product and standard changes and method templates, in one list.',
    '<b>Waiting for you</b> comes first, with the button in the row: Approve, or Correct and send again. Products and specs go to the QA Manager; product details, standards, equipment and methods to the QC Manager. No need to look anywhere else.',
    '<b>Drafts not sent yet</b>: methods you (or the system) drafted: edit, try it out, then Send for review. <b>Waiting for someone else</b>: where the rest is.',
    'A link from <b>My approvals</b> or an e-mail opens that item straight away (the sign dialog when it is yours). Methods to approve are in My approvals too.',
    '<b>History</b>: what is finished (changes of the last 90 days, every approved method version), with a search.']],
  ['settings', 'Method templates and working standards', [
    'Lab master data > <b>Method templates</b>: one card per product group; in each, a grid per product (tests down, APIs across) with the version in use in each cell. Pick a product or group at the top, or search a test or API.',
    'Click a version (e.g. v2) to see the method, try it, make a <b>New version</b>, or see its older versions. An empty cell with <b>+</b> starts a new method for it.',
    'The <b>QC Supervisor</b> (or Assistant QC Manager) drafts (one template per API), then <b>Send for review</b>.',
    'A method that is not complete (no label claim, a dilution step missing ...) is marked <b>not complete</b> and cannot be sent or approved; View lists what is missing.',
    'The QC Manager approves it or returns it with a reason. Working standards: same, on their tab.',
    'A draft that was never sent for review can be <b>deleted</b> (Delete draft): no reason is asked, it was never in use. A draft that was sent and returned stays: correct it and send it again.']],
  ['settings', 'Equipment: add or change', [
    'Lab master data > <b>Equipment</b>: the QC Supervisor taps <b>Add equipment</b> (or <b>Request change</b> on a row), fills the number, type, description, calibration date and whether it is in use, says why, and signs.',
    'Nothing changes until the <b>QC Manager approves</b> it (Lab master data > Approvals, or My approvals). Returned? Correct it and send it again.',
    'Every change is in the History with who started it, who approved it and why.']],
  ['settings', 'Product details: spec number, composition, packaging', [
    'Lab master data > Products and specs: a product that is missing its specification number, CoA code, composition or packaging <b>flashes</b> red with what is missing. A Certificate of Analysis cannot be made until all four are filled. The <b>CoA code</b> is the short name in the CoA number (MNT in OKL/QC/MNT/26/065).',
    'Open the product > <b>Product details</b> > <b>Fill in</b> (or <b>Request change</b>). Each product has its own specification number: one already used by another product is refused. No reason is asked: sign with your password.',
    'The <b>QC Supervisor</b> (or Assistant QC Manager) starts it and signs; nothing changes until the <b>QC Manager approves</b> it (Approvals, or My approvals). The spec number then shows on the Analysis Report, in Batch details.']],
  ['doc', 'Certificate of Analysis (CoA)', [
    '<b>Finished Product only.</b> Open the batch (Reports, or the QC lab view) > <b>CoA</b>. A CoA is made once the batch is <b>closed</b> (approved by the QA Manager) and the product details are complete.',
    'A QC Supervisor, the QC Manager or QA taps <b>Make the CoA</b>. QSync suggests the next number of the product this year, OKL/QC/&lt;CoA code&gt;/&lt;year&gt;/&lt;number&gt;; the count starts again at 001 each year by itself. You can type another number; a number already used is refused. Only the very first CoA of a product in QSync asks for the last paper CoA number.',
    'A number given by mistake: <b>Change the CoA number</b> on the CoA, with the reason (kept in the audit trail).',
    'It is laid out as the paper CoA: Appearance and the other IPQA checks first (a check not done at this stage, such as Mintacid viscosity, comes from the batch\'s Mixing), then pH, then QC\'s tests, microbiology last. Date of release = the QA Manager\'s approval date.',
    '<b>Print / save as PDF</b> on the <b>letterhead paper</b> (space is left at the top and bottom for it), then sign by hand: Prepared, Reviewed, Approved.']],
  ['doc', 'Batch Release Certificate (BRC)', [
    'Finished Product only, once the batch is closed: open the batch > <b>BRC</b> (QA Officers also find it in My approvals).',
    'A <b>QA Officer</b> (sign-off in Users) taps <b>Fill in and save</b>: certificate number (QSync suggests the next one), total released quantity (e.g. 384 Master Box and 1 Doo) and the release date, then the password. There is no review or approval in QSync.',
    'It can be printed at once: <b>Print / save as PDF</b> on the <b>letterhead paper</b>, then QA signs by hand (Prepared, Reviewed, Approved). The format number OKL/QAD/010/A2-00 is at the base.',
    'A mistake: a QA Officer taps <b>Change</b> and saves again with the password (kept in the audit trail).',
    'Units of the quantity are kept in Lab master data > <b>Lists</b>: the QA Supervisor or the QA Manager changes them there and saves, with no approval. The Mintacid scan upload on Daily output stays as it is for now.']],
  ['search', 'Find a request or a worksheet', [
    '<b>All test requests</b>: click a column heading (Request, Product / Batch, Stage, Status, Updated) to sort the whole list by it; click again for the other way. The order holds when you press Show 50 more.',
    '<b>My analyses</b>: type in the search box (request, batch, QC number, product or worksheet number). Without a search you see open worksheets and those of the last 30 days; a search looks through all of yours.',
    '<b>QC number</b>: an analyst can now assign it too (Assign QC number on the batch, with your password). Changing one given by mistake stays with the QC Supervisor or QC Manager.']],
  ['play', 'Start a worksheet from the batch page', [
    'On a batch, <b>What happens next</b> shows <b>Start it</b> beside each test assigned to you: it starts that worksheet and opens it.',
    'To put several batches of the same product and test in one run (one HPLC sequence), start it from <b>My analyses</b> instead: tick the batches, then Start worksheet.']],
  ['settings', 'Set up a method: HPLC or UV', [
    '<b>New template</b>: pick the product, the test and the API. <b>Start from an existing method</b> fills everything in from any approved method (e.g. Cannon Extra from Medik 55); change only what is different.',
    'Pick the <b>technique</b> first: <b>HPLC</b> (peak areas, injections), <b>UV with a standard</b> (absorbance, e.g. Cypron dissolution) or <b>UV with a fixed A1%</b> (absorbance, no standard, e.g. Cypron assay and CU). The worksheet then uses those words.',
    'Readings per tablet or preparation: the same number for least and most (e.g. 2 and 2) shows that many boxes every time (Cypron: reading A and B).',
    'A new product with the same methods as another (e.g. Cannon Para from Cypron): <b>Copy methods from another product</b>. Every method becomes a draft; edit the label claim and average weight, then send each one.',
    'Products of the same group (e.g. Mixagrip, Procold, Corhinza) share methods: on <b>New version</b>, tick <b>Same change for the group</b>. Each product gets its own draft and keeps its own label claim, average weight and dosage form. The group is shown on the product (Products and specs).',
    'Microbiology and identification worksheets ask for no instrument and no reagent lots.']],
  ['settings', 'Suspension methods (Mintacid): titration, IR, density', [
    '<b>New template</b> > Test <b>Assay</b> > Technique: <b>Titration with a blank</b> (e.g. aluminium hydroxide), <b>Titration, direct</b> (magnesium hydroxide) or <b>IR with a standard</b> (simethicone). One method per API.',
    'Enter the label claim and its volume (250 mg in 7 mL), how much suspension is weighed (22.4 mL), the dilution, the mg per mL of titrant (3.900 / 2.916) and the density limits (1.0 to 1.2 g/mL).',
    'On the assay worksheet the <b>density</b> is entered once per sample (empty flask, flask + sample, flask volume) and is reported with the assay. Then type the sample weight, the titrant factor, the blank and the burette readings, or the IR peak heights.',
    'Identification by wet chemistry or IR spectrum: Test <b>Identification</b> > Technique <b>Observation</b>, with the acceptance criteria. The analyst writes what was seen and chooses Complies or Does not comply.',
    'Weight variation: Kind <b>Content by weight</b>, one method per API named like its assay method. The analyst enters the gross and empty weight of 10 sachets; QSync gives the AV of each API.',
    'The <b>Assay</b> box of each API is filled from the batch\'s assay worksheet as soon as it has a saved result (saved, submitted or checked) and says which worksheet. It cannot be typed. With no saved assay yet, the box is empty and says why: do the assay first.',
    'The weight variation can be checked once that assay is submitted. If the assay is corrected afterwards, Save the weight variation again: it takes the new value.']],
  ['chart', 'Try a method', [
    'Method templates > <b>Try it</b> (or View > <b>Try it out</b>). The worksheet boxes of the method open for one sample.',
    'Type one run of numbers whose result you know (the standard purity too), then the <b>Expected result</b>. QSync shows <b>Same</b> or <b>Different</b>.',
    'Type the expected result to the decimals you expect (e.g. 1.87). If it has more decimals than the method\'s <b>Reported to (decimal places)</b>, QSync says Different and tells you to change Reported to. Every screen and printout shows results to the method\'s decimals.',
    'On a draft, <b>Save this check</b>: the QC Manager sees the QSync result next to the expected result when approving. Change the method afterwards and the check must be done again.',
    'On a worksheet, system suitability (%RSD) now shows as soon as the standard readings are in.']],
  ['x', 'Void a request raised by mistake (QA)', [
    'For a request that should never have been raised: twice for the same batch, the wrong product or batch. Only the <b>QA Supervisor</b> or the <b>QA Manager</b>, and only until QC receives the sample.',
    'QC inbox > <b>With IPQA</b>: <b>Void</b> on the request\'s row (or open the request: <b>Void</b> at the top).',
    'Say why (at least 10 characters) and enter your password. The person who raised it, IPQA and QA are told by e-mail.',
    'It stays in the records as <b>Void (wrongly raised)</b>, with who and why in its history, and is no longer counted in Reports. It cannot be undone: if the batch still needs testing, raise a new request.']],
  ['users', 'Relievers (someone away)', [
    'Administration > <b>Relievers</b>: the QC Manager, QA Manager or an admin sets who signs for whom, and the dates.',
    'The reliever gets the role on the first day and loses it after the last.']],
  ['check', 'My approvals', [
    'Menu > <b>My approvals</b> (the first item) lists everything waiting for you in this console.',
    '<b>Overtime</b> (Department Managers): when your department submits overtime it shows under <b>To approve</b>. <b>Review</b> opens it here with the pictures of the work: <b>Reject</b> anyone who did not work (with the reason), then <b>Approve all</b>. It goes to HR after you approve.',
    'Four groups: <b>To approve</b> (requests that need your decision), <b>Assigned to you</b> (work to do), <b>Returned to you</b> (things you raised that were returned or rejected) and <b>Overdue in your area</b>.',
    'The orange number on the menu is the number of items on this page. It falls as you act.',
    '<b>Open</b> takes you straight to the item. A link in an e-mail or WhatsApp message does the same: sign in once with your e-mail or staff number and your PIN and you land on that item.']],
  ['layers', 'Long lists', [
    'A list longer than 80 rows shows its first 50, with <b>Show 50 more</b> and <b>Show all</b> under it. It opens faster, mostly on phones.',
    'Search, the filters, sorting by a column heading and the Excel / CSV downloads still cover every row, not only the 50 on screen. Printing prints them all.',
    '<b>All test requests</b> come from the server 50 at a time, newest first: <b>Show 50 more</b> asks for the next 50. Old requests opened from a link still open.']],
  ['info', 'Phone or laptop', [
    'The small <b>Phone view / Laptop view</b> green button at the top right of the screen switches the layout. It starts from your screen and is remembered on this device.']],
  ['edit', 'Suggestions', [
    'The orange <b>Suggestions</b> button at the bottom right of every page lets you tell us what is wrong or missing. Tap it, write a line or two about what is confusing, slow or missing on that page, and send.',
    'It goes to the system team only. It changes nothing in the system.']],
  ['activity', 'Audit trail: find who changed what', [
    'Open <b>Audit Trail</b> (Administration). It starts with the last 7 days. Pick <b>From</b> and <b>To</b>, up to one year, and press <b>Show</b>.',
    '<b>Search</b> looks through all entries of those days: a person, a request number (OKL/OSD/...), a reason or a value. Press <b>Show</b> after typing.',
    '<b>All roles</b> and <b>All actions</b> then choose among the entries on the page. The page shows the latest 1,000; if there are more, it says so. <b>Export</b> takes up to 10,000.']],
  ['box', 'Procurement requests and overtime (QC / QA)', [
    'They are raised in <b>Overtime &amp; Requests</b> (the home page), no longer in QSync. Only each department\'s <b>requesters</b> and its manager can (Users &gt; Approvers and requesters).']],
  ['info', 'Install as an app', [
    '<b>Android phone (Chrome):</b> open the console, tap the menu <b>⋮</b> at the top right, then <b>Add to Home screen</b> or <b>Install app</b>. An OKL icon appears with your other apps.',
    '<b>Laptop (Chrome or Edge):</b> click the small install icon at the right end of the address bar, or menu <b>⋮</b> > <b>Cast, save and share</b> > <b>Install page as app</b>.',
    '<b>iPhone (Safari):</b> tap <b>Share</b>, then <b>Add to Home Screen</b>.',
    'The app opens the same console: you still sign in, and everything comes fresh from the server. Engineering staff who use maintenance-call alerts install it from the Engineering page.']],
];
// How to use shows a card only to people who can open its page; `true` = everyone in this console. A card missing here is HIDDEN
// (fail closed, 12 Nov 2026): workflow/tests/help_cards_test.js fails until every card says who sees it.
const QSYNC_HELP_PAGE = { 'Batch size, unit and manufacturing month': () => canRaiseRequest() || hasSignoff('ipqa') || hasSignoff('qa_supervisor'), 'Install as an app': true, 'Audit trail: find who changed what': '/audit', 'Batch order and skipped batches': () => canRaiseRequest() || hasSignoff('ipqa'), 'IPQA: raise a Compression request': () => typeof hasSignoff === 'function' && hasSignoff('ipqa'), 'Change a QC number given by mistake': () => !!S.lab && typeof hasLabRole === 'function' && (hasLabRole('qc_supervisor') || hasLabRole('qc_manager')), 'A worksheet on an older method': '/lab/my', 'Approve for production: QC, or QA for Finished Product': '/lab/inbox', 'Product groups': '/lab/master', 'Chromatogram / result': '/lab/my', 'QC inbox: samples and tests': '/lab/inbox', 'One standard for several tests': '/lab/my', 'Assay: one sample weight for every API': '/lab/my', 'QC tests: pH, weight variation, changing a limit': '/lab/master', 'Reports and trends': '/reports', 'Worksheet: start time, end, identification, equipment used': '/lab/my', 'The Analysis Report (Reports on a batch)': () => !!S.lab, 'Annual product review (APQR)': '/apqr','Change a product\'s IPQA checks': '/lab/master', 'Approvals and History (Lab master data)': '/lab/master', 'Method templates and working standards': '/lab/master', 'Set up a method: HPLC or UV': '/lab/master', 'Suspension methods (Mintacid): titration, IR, density': '/lab/master', 'Try a method': '/lab/master', 'Relievers (someone away)': () => !!S.lab, 'Void a request raised by mistake (QA)': () => !!S.lab && typeof hasLabRole === 'function' && (hasLabRole('qa_supervisor') || hasLabRole('qa_manager')), 'Procurement requests and overtime (QC / QA)': true,'What waits for you': true, 'IPQA: fill the in-process sheet': () => hasSignoff('ipqa'), 'QA Supervisor: review an IPQA sheet': () => hasSignoff('qa_supervisor'), 'Recall something you sent': () => canRaiseRequest() || !!S.lab || hasSignoff('ipqa') || hasSignoff('qa_supervisor') || hasSignoff('qa_manager') || hasSignoff('qc_manager'), 'My approvals': true, 'Phone or laptop': true, 'Suggestions': true , 'Long lists': true, 'Send a batch back (returns)': () => !!S.lab || hasSignoff('qa_supervisor'), 'OOS log: open, closed, invalidated': '/lab/oos', 'Equipment: add or change': '/lab/master', 'Product details: spec number, composition, packaging': '/lab/master', 'Certificate of Analysis (CoA)': () => !!S.lab || hasSignoff('qa_supervisor') || hasSignoff('qa_manager') || hasSignoff('qa_officer'), 'Batch Release Certificate (BRC)': () => hasSignoff('qa_officer') || hasSignoff('qa_supervisor') || hasSignoff('qa_manager') || !!S.lab, 'Find a request or a worksheet': () => canOpen('/requests') || !!S.lab, 'Start a worksheet from the batch page': '/lab/my', 'Paper record of a downtime': () => !!S.lab, 'System review (QA Manager)': '/review', 'Backups and restore files': '/backups', 'Weekly restore files: your mini restore': () => canOpen('/backups') || ['qc_supervisor', 'qa_supervisor', 'qc_manager', 'qa_manager'].some(r => hasSignoff(r))};
const QSYNC_HELP_MINE = () => QSYNC_HELP.filter(h => { const g = QSYNC_HELP_PAGE[h[1]]; return g === true || (!!g && (typeof g === 'function' ? g() : canOpen(g))); });
function viewQsyncHelp(){
  return { title: 'How to use', crumb: 'Help', html: pageHead('How to use', 'The short version of each task. Ask the QC or QA Supervisor if something is not clear.')
    + `<div class="grid g2">${QSYNC_HELP_MINE().map(([ic, t, steps]) => `<div class="card"><div class="card-h"><div><h3>${I[ic] || ''} ${esc(t)}</h3></div></div>
        <div class="card-b"><ol class="small" style="margin:0;padding-left:18px;line-height:1.55">${steps.map(x => `<li style="margin-bottom:4px">${x}</li>`).join('')}</ol></div></div>`).join('')}</div>` };
}
route('/help', viewQsyncHelp);
