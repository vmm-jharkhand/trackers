// Signage Printing as its own app: signage/ opened directly asks for a store code; inside the main portal (?embed=1) nothing here runs.
// The store code only says which store is printing. It opens signage only and never touches the main portal's sign-in or data.
(function () {
  'use strict';
  const root = document.documentElement;
  if (root.classList.contains('embed')) return;
  const STORES = { HJ04: 'Ranchi-2 Harmu Rd', HJ05: 'Ramgarh', HJ09: 'Jamshedpur', HJ10: 'Dhanbad-3 Ozone Plaza', HJ11: 'Deoghar', HJ13: 'Ranchi-3 Bariatu Colony', HJ16: 'Ghatsila', HJ17: 'Dhanbad-5', HJ18: 'Giridih', HJ19: 'Daltongunj', HJ20: 'Jugsalai', HJ21: 'Jamshedpur Jawaharnagar', HJ22: 'Ranchi-5 Main Road', HJ23: 'Hazaribagh Nura', HJ25: 'Dumka', HJ26: 'Dhanbad Kolakushma', HJ27: 'Phusro', HJ28: 'Chas Bokaro', HJ29: 'Adityapur', HJ30: 'Ranchi Shelter Mall' };
  const KEY = 'vmm_sg_store', $ = id => document.getElementById(id);
  const read = () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
  const save = v => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} };
  // "hj17", "HJ 17", "HJ-17" and "17" all mean HJ17
  const code = t => { const m = /^(?:HJ)?(\d{1,2})$/.exec(t.toUpperCase().replace(/[^A-Z0-9]/g, '')); return m ? 'HJ' + m[1].padStart(2, '0') : ''; };

  function show(st) {
    const on = Object.prototype.hasOwnProperty.call(STORES, st);
    root.classList.toggle('out', !on);
    $('stName').textContent = on ? st + ' · ' + STORES[st] : '';
    if (!on) { $('stCode').value = ''; $('stErr').textContent = ''; }
  }
  $('stForm').onsubmit = e => {
    e.preventDefault();
    const st = code($('stCode').value);
    if (!STORES[st]) { $('stErr').textContent = $('stCode').value.trim() ? 'This store code is not in the Jharkhand list. Please check it.' : 'Enter your store code.'; $('stCode').focus(); return; }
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
