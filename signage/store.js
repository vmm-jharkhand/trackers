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

  /* ---------- theme: chosen in the header, remembered on this PC (index.html sets it before the page is drawn) ---------- */
  const BAR = { magenta: '#D81B84', green: '#0B6B4F', print: '#24425C', white: '#FFFFFF' }, ths = [...document.querySelectorAll('#thBox button')];
  function theme(t) { root.dataset.theme = t; document.querySelector('meta[name=theme-color]').content = BAR[t]; ths.forEach(b => b.setAttribute('aria-pressed', b.dataset.th === t)); }
  const box = on => { $('thBox').hidden = !on; $('thBtn').setAttribute('aria-expanded', on); };
  $('thBtn').onclick = () => box($('thBox').hidden);
  ths.forEach(b => b.onclick = () => { theme(b.dataset.th); try { localStorage.setItem('vmm_sg_theme', b.dataset.th); } catch (e) {} box(false); $('thBtn').focus(); });
  document.addEventListener('click', e => { if (!e.target.closest('.act')) box(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('thBox').hidden) { box(false); $('thBtn').focus(); } });
  theme(root.dataset.theme);

  /* ---------- which page to show: PC / laptop only, and the app is installed before the User Name is asked ---------- */
  const app = matchMedia('(display-mode: standalone), (display-mode: minimal-ui), (display-mode: window-controls-overlay)');
  const phone = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const SKIP = 'vmm_sg_browser';   // "use in the browser" lasts until the browser is closed, so the next visit asks to install again
  let skip = false; try { skip = sessionStorage.getItem(SKIP) === '1'; } catch (e) {}
  let ask = null, timer = 0;
  const view = n => ['pPhone', 'pInst', 'pDone', 'stForm'].forEach(id => { $(id).hidden = id !== n; });
  function route() {
    if (phone) { show(''); view('pPhone'); }
    else if (app.matches || skip) { view('stForm'); show(read()); }
    else { show(''); view('pInst'); wait(); }
  }
  // Chrome and Edge say when the app can be installed. If they do not (already installed, blocked, other browser), show the other ways.
  function wait() { clearTimeout(timer); $('insGo').disabled = !ask; $('insGo').textContent = ask ? 'Install App' : 'Please wait…'; if (ask) $('insHelp').hidden = true; else timer = setTimeout(help, 4000); }
  function help() {
    if (ask) return;
    const ok = /Chrome\//.test(navigator.userAgent);
    $('insGo').hidden = true; $('insHelp').hidden = false; $('insBad').hidden = ok; $('insMenu').hidden = !ok;
    $('insMenu').textContent = /Edg\//.test(navigator.userAgent) ? 'Not installed yet? Open the Edge menu (…), then Apps, then Install this site as an app.' : 'Not installed yet? Open the Chrome menu (⋮), then Cast, save and share, then Install page as app.';
  }
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; $('insGo').hidden = false; if (!$('pInst').hidden) wait(); });
  window.addEventListener('appinstalled', () => { ask = null; clearTimeout(timer); if (!app.matches && !phone) { show(''); view('pDone'); } });
  app.addEventListener('change', route);   // Chrome moves this same page into the new app window
  $('insGo').onclick = async () => { const a = ask; if (!a) return; ask = null; $('insGo').disabled = true; a.prompt(); const r = await a.userChoice; if (r.outcome !== 'accepted' && !$('pInst').hidden) wait(); };
  $('insSkip').onclick = () => { skip = true; try { sessionStorage.setItem(SKIP, '1'); } catch (e) {} route(); $('stCode').focus(); };

  if (location.protocol === 'https:' && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  route();
})();
