/***** LOYALTY-STAFF TRAINING (30 Dec 2026) *****
 * SM / ASM mark an associate of their own store Completed (or undo it). AM, SM and ASM read all stores.
 * Sheet tab "Loyalty": one row per store + associate; Undo keeps the row with status "Undone". */
function lstSheet_() {
  var s = ss_(), sh = s.getSheetByName('Loyalty');
  if (!sh) {
    sh = s.insertSheet('Loyalty');
    sh.appendRow(['key', 'store', 'emp', 'name', 'status', 'at', 'by', 'role', 'by_emp']);
    sh.setFrozenRows(1);
  }
  return sh;
}
function lst_(q, u) {
  var role = String(u.role || '').toUpperCase(), store = String(u.store || '').trim().toUpperCase();
  if (!/^(AM|SM|ASM)$/.test(role)) throw new Error('Loyalty-Staff Training is only for AM, SM and ASM.');
  if (q.action === 'lstLoad') {
    var v = lstSheet_().getDataRange().getValues(), list = [];
    for (var i = 1; i < v.length; i++) if (v[i][4] === 'Completed') list.push({ e: String(v[i][2]), s: String(v[i][1]),
      at: v[i][5] instanceof Date ? Utilities.formatDate(v[i][5], TZ, "yyyy-MM-dd'T'HH:mm") : String(v[i][5]), by: String(v[i][6]), r: String(v[i][7]) });
    return { list: list };
  }
  if (q.action === 'lstMark') {
    if (role === 'AM') throw new Error('Only the SM or ASM of the store can mark completion.');
    if (!/^[A-Z]{2}\d{2}$/.test(store)) throw new Error('No store on your login.');
    var emp = String(q.emp || '');
    if (!/^\d{5,9}$/.test(emp)) throw new Error('Bad request.');
    var on = !!q.on, key = store + '|' + emp, at = now_(), name = String(q.name || '').replace(/[^\w .'-]/g, '').replace(/^[^A-Za-z]+/, '').slice(0, 60);
    var row = [key, store, emp, name, on ? 'Completed' : 'Undone', at, u.name, role, u.emp];
    var lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      var sh = lstSheet_(), k = sh.getRange(1, 1, sh.getLastRow(), 1).getValues(), hit = 0;
      for (var j = 1; j < k.length; j++) if (String(k[j][0]) === key) { hit = j + 1; break; }
      if (hit) sh.getRange(hit, 1, 1, row.length).setValues([row]); else if (on) sh.appendRow(row);
    } finally { lock.releaseLock(); }
    log_(u, on ? 'loyalty' : 'loyalty-undo', key);
    return { rec: on ? { e: emp, s: store, at: String(at).slice(0, 16), by: u.name, r: role } : null };
  }
  throw new Error('Unknown action');
}
