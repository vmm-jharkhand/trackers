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
  const SEEN = 'vmm_sg_seen';   // the install / open choice is only for the first time on a PC; later the link goes straight in
  let seen = false; try { seen = localStorage.getItem(SEEN) === '1'; } catch (e) {}
  const done = () => { seen = true; try { localStorage.setItem(SEEN, '1'); } catch (e) {} };
  const back = /[?&]open=1/.test(location.search);   // "Open in app" was pressed; if the browser opened a tab instead of the app, show its own button
  if (back) history.replaceState(null, '', './');
  const chrome = /Chrome\//.test(navigator.userAgent), edge = /Edg\//.test(navigator.userAgent);
  let ask = null, timer = 0, have = false, just = back;   // have = this PC already has the app; just = installed or Open in app pressed a moment ago
  const view = n => ['pPhone', 'pInst', 'stForm'].forEach(id => { $(id).hidden = id !== n; });
  const text = (id, t) => { $(id).textContent = t; $(id).hidden = !t; };
  function route() {
    if (phone) { show(''); view('pPhone'); }
    else if (app.matches || (seen && !just)) { view('stForm'); show(read()); headBtn(); }
    else { show(''); view('pInst'); clearTimeout(timer); first(have ? 'open' : ask ? 'install' : 'wait'); }
  }
  // In a browser tab the header keeps one button: Install app, or Open in app
  function headBtn() { const on = !app.matches && !phone; $('hdInst').hidden = !(on && ask && !have); $('hdOpen').hidden = !(on && have); }
  // First page in a browser. Chrome and Edge say when the app can be installed (install) or is installed (open); if they say neither, offer both ways.
  function first(s) {
    const go = s === 'install' || s === 'wait', bad = s === 'unknown' && !chrome;
    $('insGo').hidden = !go; $('insGo').disabled = s !== 'install'; $('insGo').textContent = s === 'wait' ? 'Please wait…' : 'Install App';
    $('insOpen').hidden = go || bad; $('insTab').hidden = go || bad || !back;
    text('insH', go ? 'Install the app first' : bad ? 'Use Chrome or Edge' : 'Open the app');
    text('insP', go ? 'Install it once on this PC. Then open the app and enter your User Name.' : bad ? 'This browser cannot install the app. Open this link in Google Chrome or Microsoft Edge, or use it here.' : s === 'open' ? 'VMM Signage is installed on this PC.' : 'Open VMM Signage if it is already installed on this PC.');
    text('insMenu', s !== 'unknown' || bad ? '' : edge ? 'Not installed yet? Open the Edge menu (…), then Apps, then Install this site as an app.' : 'Not installed yet? Open the Chrome menu (⋮), then Cast, save and share, then Install page as app.');
    if (s === 'wait') timer = setTimeout(() => { if (!ask && !have) first('unknown'); }, 3000);
  }
  const again = () => { if ($('pInst').hidden) headBtn(); else route(); };
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; again(); });
  window.addEventListener('appinstalled', () => { ask = null; have = true; if (!seen) { just = true; done(); } again(); });
  const related = !phone && navigator.getInstalledRelatedApps ? navigator.getInstalledRelatedApps().then(a => { if (a.length) { have = true; done(); again(); } }).catch(() => {}) : Promise.resolve();
  app.addEventListener('change', route);   // Chrome moves this same page into the new app window
  const install = async () => { const a = ask; if (!a) return; ask = null; $('insGo').disabled = true; a.prompt(); const r = await a.userChoice; if (r.outcome !== 'accepted') again(); };
  $('insGo').onclick = install; $('hdInst').onclick = install;
  $('insOpen').onclick = done;
  $('insSkip').onclick = () => { just = false; done(); route(); if (root.classList.contains('out')) $('stCode').focus(); };

  // Phone page: help the store get the link onto the PC
  const LINK = 'https://vmm-jharkhand.github.io/trackers/signage/';
  if (navigator.share) { $('phShare').hidden = false; $('phShare').onclick = () => navigator.share({ title: 'VMM Signage Printing', url: LINK }).catch(() => {}); }
  $('phCopy').onclick = async () => { try { await navigator.clipboard.writeText(LINK); $('phCopy').textContent = 'Link copied'; } catch (e) { $('phCopy').textContent = 'Copy did not work. Type the link shown above.'; } };

  if (location.protocol === 'https:' && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  // a known PC opens at once; on a new one first ask the browser whether the app is installed
  if (seen || phone || app.matches) route(); else Promise.race([related, new Promise(ok => setTimeout(ok, 800))]).then(route);
})();
