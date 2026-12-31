/***** KEEP ONLY THE LAST 10 DAYS OF COMMUNICATIONS (31 Dec 2026) *****
 * A communication older than 10 calendar days (today included, by its received date) is wiped:
 * its rows in "Conf" are deleted and its photo folder "C<id>" goes to the Drive bin (Drive empties it after 30 days).
 * Visit, BB, Loyalty, Stores, Log and the "BB-..." folders are never touched.
 * The AM's portal calls cuWipe with { id: received date }; the 10 days are always counted on this server's clock.
 * In handle_:  if (q.action === 'cuWipe') return cuWipe_(q, u);
 * In cuConfirm, after the 'Bad request.' check:  if (cuOld_().indexOf(comm) >= 0) throw new Error(CU_CLOSED); */
var CU_KEEP_DAYS = 10, CU_CLOSED = 'This communication is more than 10 days old and is closed. Please refresh the portal.';
function cuCut_() { return Utilities.formatDate(new Date(Date.now() - (CU_KEEP_DAYS - 1) * 86400000), TZ, 'yyyy-MM-dd'); }
function cuOld_() { try { return JSON.parse(P_().getProperty('CU_OLD') || '[]'); } catch (e) { return []; } }
function cuWipe_(q, u) {
  if (u.role !== 'AM') throw new Error('Only AM can wipe old communications.');
  var cut = cuCut_(), m = q.recv || {};
  var ids = Object.keys(m).filter(function (k) { return /^\d{1,6}$/.test(k) && /^\d{4}-\d{2}-\d{2}/.test(String(m[k])) && String(m[k]).slice(0, 10) < cut; });
  return cuWipeIds_(ids, u);
}
function cuWipeIds_(ids, u) {
  if (!ids.length) return { ids: [], rows: 0, folders: 0 };
  var rows = 0, folders = 0, lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = ss_().getSheetByName('Conf'), v = sh.getDataRange().getValues(), end = 0;
    for (var i = v.length - 1; i >= 0; i--) {   // from the bottom, one call per run of neighbouring rows
      var hit = i > 0 && ids.indexOf(String(v[i][1])) >= 0;
      if (hit) { rows++; if (!end) end = i + 1; } else if (end) { sh.deleteRows(i + 2, end - i - 1); end = 0; }
    }
    var old = cuOld_(); ids.forEach(function (k) { if (old.indexOf(k) < 0) old.push(k); });
    P_().setProperty('CU_OLD', JSON.stringify(old.slice(-1000)));
  } finally { lock.releaseLock(); }
  ids.forEach(function (k) { var it = folder_().getFoldersByName('C' + k); while (it.hasNext()) { it.next().setTrashed(true); folders++; } });
  log_(u, 'wipe', 'C' + ids.join(',') + ' rows ' + rows + ' folders ' + folders);
  return { ids: ids, rows: rows, folders: folders };
}
// Run by hand from the editor: only counts, deletes nothing.
function cuWipeCheck() {
  var v = ss_().getSheetByName('Conf').getDataRange().getValues(), n = {}, who = {}, fo = [], it = folder_().getFolders();
  for (var i = 1; i < v.length; i++) { var k = String(v[i][1]); n[k] = (n[k] || 0) + 1; (who[k] = who[k] || []).push(v[i][2]); }
  while (it.hasNext()) fo.push(it.next().getName());
  console.log('keep from ' + cuCut_() + ' | rows ' + (v.length - 1) + ' | ' + JSON.stringify(n));
  console.log('part: ' + JSON.stringify(Object.keys(who).filter(function (k) { return n[k] < 20; }).map(function (k) { return [k, who[k].join(' ')]; })));
  console.log('folders ' + fo.sort().join(' ')); console.log('closed ' + cuOld_().join(' '));
}
