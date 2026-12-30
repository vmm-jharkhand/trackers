
/***** BRILLIANT BASICS (19 Dec 2026) *****
 * Each area has a date. Store team sends photos (0-5, or the area's own min-max up to 10), an optional PPT/PDF and mandatory remarks
 * for their own store; AM sees all stores, can Approve / Ask redo. Sheet tab "BB": one row per
 * area + date + store (re-sending replaces it). Files in Drive folder "BB-<area>" under the photos folder. */
var BB_MAXP = 10, BB_FMAX = 10 * 1024 * 1024;
function bbSheet_() {
  var s = ss_(), sh = s.getSheetByName('BB');
  if (!sh) {
    sh = s.insertSheet('BB');
    sh.appendRow(['key', 'area', 'date', 'store', 'at', 'by', 'designation', 'emp', 'status', 'approved', 'late', 'remarks', 'photos', 'file', 'json']);
    sh.setFrozenRows(1);
  }
  return sh;
}
function bbRows_() {
  var sh = bbSheet_(), v = sh.getDataRange().getValues(), out = [];
  for (var i = 1; i < v.length; i++) { var o = {}; try { o = JSON.parse(v[i][14] || '{}'); } catch (e) {} out.push({ row: i + 1, key: String(v[i][0]), rec: o }); }
  return { sh: sh, rows: out };
}
function bbFile_(dir, f, name) {
  if (!f || !f.d) return null;
  var m = String(f.d).match(/^data:([^;,]*);base64,(.+)$/), fn = String(f.name || '').replace(/[^\w .()&-]/g, '').slice(0, 80);
  var ext = (fn.match(/\.(pdf|pptx?)$/i) || [])[1];
  if (!m || !ext) throw new Error('Only PPT, PPTX or PDF files.');
  var bytes = Utilities.base64Decode(m[2]);
  if (bytes.length > BB_FMAX) throw new Error('The file is too large (max 10 MB).');
  var mime = { pdf: 'application/pdf', ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' }[ext.toLowerCase()];
  return { id: dir.createFile(Utilities.newBlob(bytes, mime, name + '.' + ext.toLowerCase())).getId(), name: fn, size: bytes.length };
}
function bb_(q, u) {
  var am = u.role === 'AM', today = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  if (q.action === 'bbLoad') {
    var list = bbRows_().rows.filter(function (r) { return am || r.rec.store === u.store; }).map(function (r) { return r.rec; });
    return { list: list, me: u, today: today };
  }
  var area = String(q.area || '').replace(/[^a-z0-9]/g, '').slice(0, 12), date = String(q.date || ''), store = up(q.store);
  if (!area || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^[A-Z]{2}\d{2}$/.test(store)) throw new Error('Bad request.');
  var key = area + '|' + date + '|' + store;
  if (q.action === 'bbSave') {
    if (!am && !/^(SM|ASM)$/.test(String(u.role || '').toUpperCase())) throw new Error('Only the SM or ASM can upload for Brilliant Basics.');
    if (!am && u.store !== store) throw new Error('You can send only for your own store (' + u.store + ').');
    var rem = String(q.rem || '').slice(0, 1000).trim();
    if (!rem) throw new Error('Remarks are mandatory.');
    var dir = sub_('BB-' + area), tag = store + '_BB-' + area + '_' + date + '_' + Utilities.formatDate(new Date(), TZ, 'HHmm');
    var ids = (q.photos || []).slice(0, BB_MAXP).map(function (p, i) { return p ? savePhoto_(dir, p, tag + '_' + (i + 1)) : null; }).filter(Boolean);
    var geo = (q.geo || []).slice(0, BB_MAXP).map(function (g) { return okGeo_(g) ? { lat: +g.lat, lng: +g.lng } : null; });
    var file = bbFile_(dir, q.file, tag + '_file');
    var rec = { area: area, date: date, store: store, at: now_(), by: u.name, des: String(q.des || '').slice(0, 40), emp: u.emp, photos: ids, geo: geo, file: file, rem: rem, st: '', late: today > date };
    var row = [key, area, date, store, rec.at, rec.by, rec.des, rec.emp, 'Sent', 'N', rec.late ? 'Y' : 'N', rem, ids.length, file ? file.name : '', JSON.stringify(rec)];
    var lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      var R = bbRows_(), ex = R.rows.filter(function (r) { return r.key === key; })[0];
      if (ex) R.sh.getRange(ex.row, 1, 1, row.length).setValues([row]); else R.sh.appendRow(row);
    } finally { lock.releaseLock(); }
    log_(u, 'bb', key + ' ' + ids.length + ' photos' + (file ? ' + file' : ''));
    return { rec: rec };
  }
  if (q.action === 'bbMark') {
    if (!am) throw new Error('Only AM can approve or ask for redo.');
    var lock2 = LockService.getScriptLock(); lock2.waitLock(20000);
    try {
      var R2 = bbRows_(), hit = R2.rows.filter(function (r) { return r.key === key; })[0];
      if (!hit) throw new Error('Not sent yet.');
      var o = hit.rec; o.st = q.st === 'redo' ? 'redo' : 'ok'; o.amRem = String(q.amRem || '').slice(0, 500).trim(); o.amBy = u.name; o.amAt = now_();
      R2.sh.getRange(hit.row, 9, 1, 2).setValues([[o.st === 'redo' ? 'Disapproved' + (o.amRem ? ': ' + o.amRem : '') : 'Approved' + (o.amRem ? ': ' + o.amRem : ''), o.st === 'ok' ? 'Y' : 'N']]);
      R2.sh.getRange(hit.row, 15).setValue(JSON.stringify(o));
    } finally { lock2.releaseLock(); }
    log_(u, 'bb-' + o.st, key);
    return { rec: o };
  }
  throw new Error('Unknown action');
}
