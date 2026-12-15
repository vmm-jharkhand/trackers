
/***** VISIT CHECKLIST (15 Dec 2026) *****
 * Store visit checklist: SM / ASM fill it for their own store (one per store per day,
 * re-saving the same day updates it). Store team sees its own store; AM sees all stores.
 * Sheet tab "Visit": one row per store per day, full answers in the json column. */
var VC_FILL = ['SM', 'ASM'];
var VC_ST = { 'Done': 1, 'Partially Done': 1, 'Not Done': 1, 'N/A': 1 };
function vcSheet_() {
  var s = ss_(), sh = s.getSheetByName('Visit');
  if (!sh) {
    sh = s.insertSheet('Visit');
    sh.appendRow(['key', 'store', 'date', 'at', 'by', 'designation', 'emp', 'done', 'not_done', 'na', 'total', 'score_pct', 'not_done_points', 'json']);
    sh.setFrozenRows(1);
  }
  return sh;
}
function vcAt_(v) { return v instanceof Date ? Utilities.formatDate(v, TZ, "yyyy-MM-dd'T'HH:mm") : String(v || ''); }
function vcDay_(v) { return v instanceof Date ? Utilities.formatDate(v, TZ, 'yyyy-MM-dd') : String(v || ''); }
function vcRows_() {
  var sh = vcSheet_(), v = sh.getDataRange().getValues(), out = [];
  for (var i = 1; i < v.length; i++) out.push({ row: i + 1, key: String(v[i][0]), store: up_(v[i][1]), date: String(v[i][0]).split('|')[1] || vcDay_(v[i][2]), at: vcAt_(v[i][3]), by: String(v[i][4] || ''),
    des: String(v[i][5] || ''), done: +v[i][7] || 0, nd: +v[i][8] || 0, na: +v[i][9] || 0, total: +v[i][10] || 0, json: v[i][13] });
  return { sh: sh, rows: out };
}
function vc_(q, u) {
  var am = u.role === 'AM';
  if (q.action === 'vcLoad') {
    var days = Math.min(Math.max(+q.days || 45, 1), 120);
    var from = Utilities.formatDate(new Date(Date.now() - days * 86400000), TZ, 'yyyy-MM-dd');
    var list = vcRows_().rows.filter(function (r) { return r.date >= from && (am || r.store === u.store); }).map(function (r) {
      var o = {}; try { o = JSON.parse(r.json || '{}'); } catch (e) {}
      return { store: r.store, date: r.date, at: r.at, by: r.by, des: r.des, done: r.done, pd: o.pd || 0, nd: r.nd, na: r.na, total: r.total, ndl: o.ndl || [], pdl: o.pdl || [] };
    });
    return { list: list, me: u, today: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'), canFill: VC_FILL.indexOf(u.role) >= 0 };
  }
  if (q.action === 'vcGet') {
    var st = up_(q.store), d = String(q.date || '');
    if (!am && st !== u.store) throw new Error('Not allowed.');
    var hit = vcRows_().rows.filter(function (r) { return r.store === st && r.date === d; })[0];
    if (!hit) return { rec: null };
    var o2 = {}; try { o2 = JSON.parse(hit.json || '{}'); } catch (e) {}
    return { rec: o2 };
  }
  if (q.action === 'vcSave') {
    if (VC_FILL.indexOf(u.role) < 0) throw new Error('Only SM and ASM can fill the Visit Checklist.');
    var store = u.store;
    if (!/^[A-Z]{2}\d{2}$/.test(store)) throw new Error('No store on your login.');
    var ans = q.ans || {}, keys = Object.keys(ans), clean = {}, done = 0, pd = 0, nd = 0, na = 0, ndl = [], pdl = [];
    if (keys.length > 150) throw new Error('Bad request.');
    keys.forEach(function (k) {
      if (!/^[0-9a-z-]{1,8}$/.test(k)) return;
      var a = ans[k] || {}, s = String(a.s || '');
      if (!VC_ST[s]) return;
      var r = String(a.r || '').slice(0, 300).trim();
      if (!r) throw new Error('Remarks are mandatory – missing for point ' + k + '.');
      clean[k] = { s: s, r: r };
      if (s === 'Done') done++; else if (s === 'Partially Done') { pd++; pdl.push(k); } else if (s === 'Not Done') { nd++; ndl.push(k); } else na++;
    });
    var total = Math.min(Math.max(+q.total || 0, 0), 150);
    if (!total || done + pd + nd + na < total) throw new Error('Mark every point before saving.');
    var day = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'), key = store + '|' + day;
    var rec = { store: store, date: day, at: now_(), by: u.name, des: String(q.des || '').slice(0, 40), emp: u.emp,
      visitor: String(q.visitor || '').slice(0, 80), gen: String(q.gen || '').slice(0, 1000), ans: clean, done: done, pd: pd, nd: nd, na: na, total: total, ndl: ndl, pdl: pdl };
    var score = done + pd + nd ? Math.round((done + pd / 2) * 1000 / (done + pd + nd)) / 10 : '';
    var row = [key, store, day, rec.at, rec.by, rec.des, rec.emp, done, nd, na, total, score, (pdl.length ? 'Partial: ' + pdl.join(', ') + (ndl.length ? ' | ' : '') : '') + (ndl.length ? 'Not done: ' + ndl.join(', ') : ''), JSON.stringify(rec)];
    var lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      var R = vcRows_(), ex = R.rows.filter(function (r) { return r.key === key; })[0];
      if (ex) R.sh.getRange(ex.row, 1, 1, row.length).setValues([row]); else R.sh.appendRow(row);
    } finally { lock.releaseLock(); }
    log_(u, 'visit', key + ' ' + done + '/' + pd + '/' + nd + '/' + na);
    return { rec: rec };
  }
  throw new Error('Unknown action');
}
