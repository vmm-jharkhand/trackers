// Signage Printing as its own app: signage/ opened directly asks for a store code; inside the main portal (?embed=1) nothing here runs.
// The store code only says which store is printing. It opens signage only and never touches the main portal's sign-in or data.
(function () {
  'use strict';
  const root = document.documentElement;
  if (root.classList.contains('embed')) return;
  const STORES = { HJ04: 'RANCHI-2-HARMU RD', HJ05: 'RAMGARH', HJ09: 'JAMSHEDPUR', HJ10: 'DHANBAD-3 OZONE PLAZA', HJ11: 'DEOGHAR-JHARKHAND', HJ13: 'RANCHI-3- BARIATU COLONY', HJ16: 'GHATSILA', HJ17: 'DHANBAD-5', HJ18: 'GIRIDIH', HJ19: 'DALTONGUNJ', HJ20: 'JUGSALAI', HJ21: 'JAMSHEDPUR JAWAHARNAGAR', HJ22: 'RANCHI-5 MAIN ROAD', HJ23: 'HAZARIBAGH NURA', HJ25: 'DUMKA', HJ26: 'DHANBAD KOLAKUSHMA', HJ27: 'PHUSRO', HJ28: 'CHAS BOKARO', HJ29: 'ADITYAPUR', HJ30: 'RANCHI SHELTER MALL' };
  const KEY = 'vmm_sg_store', $ = id => document.getElementById(id);
  const read = () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
  const save = v => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} };
  // the user name is the full store code, HJ and two digits (small letters are fine)
  const code = t => t.trim().toUpperCase();

  function show(st) {
    const on = Object.prototype.hasOwnProperty.call(STORES, st);
    root.classList.toggle('out', !on);
    $('stName').textContent = on ? st + ' · ' + STORES[st] : '';
    if (!on) { $('stCode').value = ''; $('stErr').textContent = ''; }
  }
  $('stForm').onsubmit = e => {
    e.preventDefault();
    const st = code($('stCode').value);
    if (!Object.prototype.hasOwnProperty.call(STORES, st)) { $('stErr').textContent = $('stCode').value.trim() ? 'Wrong User Name. Enter your store code starting with HJ, e.g. HJ04.' : 'Enter your User Name.'; $('stCode').focus(); return; }
    save(st); show(st); $('stCode').blur(); window.scrollTo(0, 0);
    window.dispatchEvent(new Event('resize'));   // a preview made before signing out is sized again
  };
  $('stCode').oninput = () => { $('stErr').textContent = ''; };
  $('stOut').onclick = () => { save(''); location.reload(); };   // reload: the next store starts with an empty form

  // Install as an app: Chrome / Edge offer a button; iPhone has no such offer, so show the steps
  let ask = null; const btns = [...document.querySelectorAll('.inst')];
  const inst = on => btns.forEach(b => { b.hidden = !on; });
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; inst(true); });
  window.addEventListener('appinstalled', () => { ask = null; inst(false); });
  btns.forEach(b => b.onclick = () => { if (!ask) return; ask.prompt(); ask = null; inst(false); });
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios && !navigator.standalone) $('iosTip').hidden = false;

  if (location.protocol === 'https:' && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  show(read());
})();
