/* engine.js – shared by the team app and the admin panel:
   template renderer (positions in points, exactly as in the approved samples) + English spell checker */
(function (g) {
  'use strict';
  const PX = 96 / 72;                 // 1 pt in CSS px
  const ASC = 0.714;                  // Helvetica Neue LT Pro Cn ascent (em) – baseline = top + ASC*size at line-height 1
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------------- fonts ---------------- */
  const EXACT = ' Exact';
  function installFonts(cfg) {
    let st = document.getElementById('vmm-fonts');
    if (!st) { st = document.createElement('style'); st.id = 'vmm-fonts'; document.head.appendChild(st); }
    st.textContent = (cfg.fonts || []).map(f =>
      `@font-face{font-family:'${f.family}';src:url('${f.url}');font-display:block;` +
      (f.id === 'rupee' ? 'ascent-override:71.4%;descent-override:28.6%;line-gap-override:0%;' : '') + '}').join('\n') +
      // Windows reads other height values from this font (0.943 instead of 0.714) and prints the text 0.15 em too low, so A5/A4 use a copy with fixed values
      '\n' + (cfg.fonts || []).filter(f => f.id !== 'rupee').map(f => `@font-face{font-family:'${f.family}${EXACT}';src:url('${f.url}');font-display:block;ascent-override:71.4%;descent-override:28.6%;line-gap-override:0%}`).join('\n');
    return Promise.all((cfg.fonts || []).flatMap(f => f.id === 'rupee' ? [f.family] : [f.family, f.family + EXACT]).map(n => document.fonts.load(`40px '${n}'`, '0123456789`ABC').catch(() => 0))).then(() => document.fonts.ready);
  }

  /* ---------------- price text ---------------- */
  function cleanNum(v) { return String(v == null ? '' : v).replace(/[₹,\s]/g, '').replace(/^`/, ''); }
  function priceHTML(item, fam) {
    const a = cleanNum(item.price), b = cleanNum(item.price2);
    const one = n => `<span class="rs">\`</span>${esc(n)}`;
    return one(a) + (b ? '<span class="sl">/</span>' + one(b) : '');
  }

  /* ---------------- element rendering ---------------- */
  function mk(cls, css) { const d = document.createElement('div'); d.className = 'sg-el ' + cls; Object.assign(d.style, css); return d; }

  function buildElement(el, item, opts, cfg) {
    const hi = item && item.lang === 'hi', HF = hi ? ",'VMM Hindi'" : '', WS = hi ? '.12em' : '';   // Hindi signage: Hindi letters come from the Hindi font, numbers and MRP stay Helvetica
    const fam = ((cfg && (cfg.fonts || []).find(f => f.id === el.font))?.family || 'HN Cn') + (opts && opts.exact ? EXACT : '');
    if (el.t === 'rule') {
      const th = el.th || 1;
      if (el.x1 === el.x2) return mk('rule', { left: (el.x1 - th / 2) + 'pt', top: el.y1 + 'pt', width: th + 'pt', height: (el.y2 - el.y1) + 'pt', background: '#000' });   // vertical line
      return mk('rule', { left: el.x1 + 'pt', top: (el.y1 - th / 2) + 'pt', width: (el.x2 - el.x1) + 'pt', height: th + 'pt', background: '#000' });
    }
    if (el.t === 'text') {
      const d = mk('text', { left: el.x + 'pt', width: (el.w || 200) + 'pt', fontSize: el.size + 'pt', textAlign: el.align || 'left', lineHeight: 1, fontFamily: `'${fam}','Noto Sans Devanagari','Mangal','Nirmala UI',Arial,sans-serif`, top: (el.baseline - ASC * el.size) + 'pt', whiteSpace: 'nowrap' });
      d.textContent = el.text || ''; return d;
    }
    if (el.t === 'line') {   // one text line built from parts: {k:'lit',v} {k:'rs'} {k:'f',f:'mrp'} {k:'strk',parts:[…],l,r,t,h}; part s = size, r = rise, mr = gap after (pt)
      const base = Math.max(el.size, ...(el.parts || []).map(p => p.s || 0));
      const d = mk('line', { left: el.x + 'pt', width: el.w + 'pt', textAlign: el.align || 'center', whiteSpace: 'nowrap', lineHeight: 1, fontFamily: `'${fam}'${HF}`, wordSpacing: WS });
      const val = f => { if (f === 'price.i' || f === 'price.d') { const p = cleanNum(item.price).split('.'); return f === 'price.i' ? p[0] : (p[1] ? '.' + (p[1] + '00').slice(0, 2) : ''); }   // price split: rupees / paise (paise printed smaller)
        const v = item[f]; return /^(mrp|price|price2|bx|gy|pct|voff)$/.test(f) ? cleanNum(v) : hi ? String(v || '').trim() : String(v || '').trim().toUpperCase(); };
      const part = p => { const sz = p.s || el.size, st = `position:relative;${p.mr ? 'margin-right:' + p.mr + 'pt;' : ''}`, at = `data-s="${sz}"${p.r ? ` data-r="${p.r}"` : ''}${(p.b || (el.bold && p.b !== 0)) ? ` data-b="${el.boldBy || 30}"` : ''} style="${st}"`;
        if (p.k === 'rs') return `<span class="rs" ${at}>\`</span>`;
        if (p.k === 'f') return `<span ${at}>${esc(val(p.f))}</span>`;
        if (p.k === 'strk') return `<span ${at}><span style="position:relative;display:inline-block">${(p.parts || []).map(part).join('')}<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;overflow:visible;left:${p.l || 0}em;width:calc(100% - ${(p.l || 0) + (p.r2 || 0)}em);top:${p.t || 0}em;height:${p.h || 0.6}em"><line x1="0" y1="100" x2="100" y2="0" stroke="#000" stroke-width="1.33" vector-effect="non-scaling-stroke"/></svg></span></span>`;
        return `<span ${at}>${esc(p.v || '')}</span>`; };
      d.innerHTML = (el.parts || []).map(part).join('');
      d._fit = () => { let k = 1; const set = () => { d.style.fontSize = base * k + 'pt'; d.style.top = (el.baseline - ASC * base * k) + 'pt';
          d.querySelectorAll('[data-s]').forEach(s => { s.style.fontSize = (+s.dataset.s * k) + 'pt'; if (s.dataset.r) s.style.top = (-s.dataset.r * k) + 'pt'; if (s.dataset.b) s.style.webkitTextStroke = (+s.dataset.s * k / +s.dataset.b) + 'pt #000'; }); };   // bold = outline stroke of size/30, as in the artwork (el.boldBy = another divisor)
        set(); while (d.scrollWidth > el.w * PX + 0.5 && k > 0.4) { k -= 0.03; set(); } };
      return d;
    }
    if (el.t === 'price') {
      const d = mk('price', { left: el.x + 'pt', width: el.w + 'pt', textAlign: el.align || 'center', whiteSpace: 'nowrap', lineHeight: 1, fontFamily: `'${fam}'` });
      d.innerHTML = priceHTML(item, fam); d._el = el;
      d._fit = () => { let s = el.size; const min = el.minSize || 10; d.style.fontSize = s + 'pt'; d.style.top = (el.baseline - ASC * s) + 'pt';
        while (d.scrollWidth > el.w * PX + 0.5 && s > min) { s -= Math.max(0.5, s * 0.02); d.style.fontSize = s + 'pt'; d.style.top = (el.baseline - ASC * s) + 'pt'; } d.dataset.size = s.toFixed(1); if (el.boldBy) d.style.webkitTextStroke = s / el.boldBy + 'pt #000'; };
      return d;
    }
    // name
    const d = mk('name', { left: el.x + 'pt', width: el.w + 'pt', textAlign: el.align || 'center', fontFamily: `'${fam}'${HF},Arial,sans-serif`, wordSpacing: WS, wordBreak: 'normal', overflowWrap: 'anywhere' });
    let txt = String(item.name || '').trim().replace(/[ \t]+/g, ' ');
    if (hi) { /* keep 900g, 1kg as typed */ } else if (el.case === 'upper') txt = txt.toUpperCase(); else if (el.case === 'lower') txt = txt.toLowerCase();
    if (opts.spell) {
      d.innerHTML = txt.split('\n').map(line => { let out = '', last = 0; line.replace(/[A-Za-z][A-Za-z']*/g, (w, i) => { out += esc(line.slice(last, i)) + (opts.spell.isWrong(w) ? `<span class="miss">${esc(w)}</span>` : esc(w)); last = i + w.length; return w; }); return out + esc(line.slice(last)); }).join('<br>');
    } else d.innerHTML = txt.split('\n').map(esc).join('<br>');
    const lh = Math.max(el.lineHeight || 1.1, hi ? 1.15 : 0), maxLines = el.lines || 1;
    d._fit = () => { let s = el.size; const min = el.minSize || 8;
      const place = () => { d.style.fontSize = s + 'pt'; d.style.lineHeight = lh; d.style.top = (el.baseline - ((lh - 1) / 2 + ASC) * s) + 'pt'; };
      place();
      while (s > min && (d.scrollHeight > maxLines * lh * s * PX + 1 || d.scrollWidth > el.w * PX + 1)) { s -= Math.max(0.25, s * 0.03); place(); }
      if (el.upAfter) { const n = Math.round(d.scrollHeight / (lh * s * PX)); if (n > el.upAfter) d.style.top = (parseFloat(d.style.top) - (n - el.upAfter) * (el.upBy || lh * s)) + 'pt'; }   // 3-line names move up, as in the artwork
      d.dataset.size = s.toFixed(1); };
    return d;
  }

  function buildBox(tpl, item, w, h, opts, cfg) {
    const box = document.createElement('div');
    box.className = 'sg-box'; Object.assign(box.style, { position: 'relative', width: w + 'pt', height: h + 'pt', background: '#fff', overflow: 'hidden', color: '#000' });
    if (tpl.background) { const im = document.createElement('img'); im.src = tpl.background; im.className = 'sg-bg'; Object.assign(im.style, { position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }); box.appendChild(im); }
    (tpl.elements || []).forEach(el => box.appendChild(buildElement(el, item, opts, cfg)));
    return box;
  }

  /* A4 signs: the templates hold the A5 design (upper half of a portrait A4 sheet). For A4 the same design is enlarged √2,
     which is exactly a landscape A4 page, and centred top to bottom so it covers the page. */
  const R2 = Math.SQRT2, NUM = ['x', 'w', 'x1', 'x2', 'y1', 'y2', 'th', 'baseline', 'size', 'minSize', 's', 'r', 'mr', 'upBy'];
  function grow(o) { const n = Object.assign({}, o); NUM.forEach(k => { if (typeof n[k] === 'number') n[k] *= R2; }); if (n.parts) n.parts = n.parts.map(grow); return n; }
  const A4L = { w: 842, h: 595 }, A5L = { w: 595, h: 420 };   // A5 signs keep their size and sit in the middle of a real A5 page
  function landscape(tpl) {
    const a4 = tpl.type === 'A4', pg = a4 ? A4L : A5L;
    if (!(a4 || (tpl.type === 'A5' && tpl.page.w === 595)) || tpl.slots || tpl.grid || tpl.background || !tpl.elements || !tpl.elements.length || tpl.page.w > tpl.page.h) return tpl;
    const els = tpl.elements.map(a4 ? grow : e => Object.assign({}, e)), text = els.filter(e => e.baseline);
    if (text.length) {
      const top = Math.min(...text.map(e => e.baseline - ASC * e.size)), bottom = Math.max(...text.map(e => e.baseline)), dy = (pg.h - top - bottom) / 2;
      els.forEach(e => ['baseline', 'y1', 'y2'].forEach(k => { if (typeof e[k] === 'number') e[k] += dy; }));
    }
    return Object.assign({}, tpl, { elements: els, page: pg });
  }

  /* One look for every English A5 / A4 sign (Ajay, 26 Dec, after real prints): same letter weight, product name and MRP size,
     line midway between its neighbours, everything centred on a landscape A5 page; A4 = the same × √2.
     The order of the rows comes from the template (Apps Flat Price has the name on top). Sizes in pt at A5. */
  const LOOK = { offer: 105.6, step: 94.1, price: 170, text: 35.2, line: 41.3, gap: 18.4, boldBy: 150, th: 1.15, tc: 34, x: 22, w: 551, x1: 91.3, x2: 503.7 };
  const given = (els, item) => (els || []).filter(e => !e.opt || cleanNum(item && item[e.opt]));   // optional rows (MRP on "Off on Second") only when filled
  function fillPage(tpl, item) {
    const all = given(tpl.elements, item), tc = all.find(e => e.tc), els = all.filter(e => !e.tc), rule = els.filter(e => e.t === 'rule'), text = els.filter(e => e.baseline).sort((a, b) => a.baseline - b.baseline), L = LOOK;
    if (!['A5', 'A4'].includes(tpl.type) || tpl.slots || tpl.grid || tpl.background || tpl.page.w !== 595 || rule.length !== 1 || els.length !== text.length + 1 || els.filter(e => e.t === 'name').length !== 1) return landscape(tpl);
    const isText = e => e.t === 'name' || (e.parts || []).some(p => p.v && /^MRP/.test(p.v)), isPrice = e => e.t === 'price' || (e.parts || []).some(p => /^price/.test(p.f || ''));
    const out = []; let y = 0, prev = null;   // y = baseline of the row above
    const line = () => { y += L.gap; out.push(Object.assign({}, rule[0], { x1: L.x1, x2: L.x2, y1: y, y2: y, th: L.th })); y += L.gap; prev = null; };
    text.forEach((e, i) => {
      if (i && text[i - 1].baseline < rule[0].y1 && e.baseline > rule[0].y1) line();
      const small = isText(e), size = small ? L.text : isPrice(e) ? L.price : L.offer;
      y += prev === null ? ASC * size : small ? L.line : L.step; prev = e;
      const n = Object.assign({}, e, { x: L.x, w: L.w, size, baseline: y }, small ? {} : { bold: true, boldBy: L.boldBy });
      if (n.parts) n.parts = n.parts.map(p => p.s ? Object.assign({}, p, { s: p.s * size / e.size }) : p);   // small paise
      out.push(n);
    });
    const dy = (A5L.h - y) / 2;
    out.forEach(e => ['baseline', 'y1', 'y2'].forEach(k => { if (typeof e[k] === 'number') e[k] += dy; }));
    if (tc) out.push(Object.assign({}, tc, { baseline: y + dy + L.tc }));   // small *T & C Apply. on the right, below the last row
    return Object.assign({}, tpl, tpl.type === 'A4' ? { elements: out.map(grow), page: A4L } : { elements: out, page: A5L });
  }

  /* Printers take the sheet short side first, so a landscape sign is turned 90° on an upright page of its own size (A5 or A4). */
  function turnForPrint(page, w, h) {
    const sheet = document.createElement('div'); sheet.className = 'sg-page';
    Object.assign(sheet.style, { position: 'relative', width: (h - 1) + 'pt', height: (w - 1) + 'pt', overflow: 'hidden', contain: 'strict', background: '#fff' });
    page.classList.remove('sg-page'); Object.assign(page.style, { position: 'absolute', left: h + 'pt', top: 0, transformOrigin: '0 0', transform: 'rotate(90deg)' });
    sheet.appendChild(page); return sheet;
  }

  /* One print job → array of page elements (each exactly the template's paper size). */
  function buildPages(tpl, item, copies, opts = {}, cfg = null) {
    copies = Math.max(1, Math.min(1000, parseInt(copies) || 1));
    const pages = []; if (!tpl.slots && !tpl.grid) opts = Object.assign({}, opts, { exact: true });   // A5 / A4
    if (tpl.slots) {   // fixed positions on the sheet, exactly as in the artwork (e.g. SEL strips): fill slot 1, 2, 3 … then next sheet
      const per = tpl.slots.length;
      for (let i = 0; i < copies; i += per) {
        const n = Math.min(per, copies - i), els = [];
        for (let k = 0; k < n; k++) els.push.apply(els, tpl.slots[k]);
        const pg = buildBox({ elements: els, background: tpl.background }, item, tpl.page.w, tpl.page.h, opts, cfg); pg.classList.add('sg-page'); pages.push(pg);
      }
    } else if (tpl.grid) {
      const G = tpl.grid, per = G.cols * G.rows;
      for (let i = 0; i < copies; i += per) {
        const pg = document.createElement('div'); pg.className = 'sg-page';
        Object.assign(pg.style, { position: 'relative', width: tpl.page.w + 'pt', height: tpl.page.h + 'pt', background: '#fff', overflow: 'hidden' });
        for (let k = 0; k < Math.min(per, copies - i); k++) {
          const c = k % G.cols, r = Math.floor(k / G.cols);
          const cell = buildBox(tpl, item, G.cellW, G.cellH, opts, cfg);
          Object.assign(cell.style, { position: 'absolute', left: (G.offX + c * (G.cellW + G.gapX)) + 'pt', top: (G.offY + r * (G.cellH + G.gapY)) + 'pt' });
          if (G.cutGuide && !opts.noGuides) cell.style.outline = '0.4pt dashed #999';
          pg.appendChild(cell);
        }
        pages.push(pg);
      }
    } else {
      for (let i = 0; i < copies; i++) { const pg = buildBox(tpl, item, tpl.page.w, tpl.page.h, opts, cfg); pg.classList.add('sg-page'); pages.push(pg); }
    }
    return pages;
  }
  function fitAll(root) { root.querySelectorAll('.sg-el').forEach(e => e._fit && e._fit()); }

  /* ---------------- English spell checker ---------------- */
  function Speller() { this.words = new Set(); this.byLen = {}; this.custom = new Set(); this.ignored = new Set(); this.ready = false; }
  Speller.prototype.load = async function (url, custom) {
    const txt = await (await fetch(url)).text();
    for (const w of txt.split('\n')) { if (!w) continue; this.words.add(w); (this.byLen[w.length] = this.byLen[w.length] || []).push(w); }
    this.setCustom(custom || []); this.ready = true;
  };
  Speller.prototype.setCustom = function (list) {
    this.custom = new Set((list || []).map(w => String(w).toLowerCase().trim()).filter(Boolean));
    this.custom.forEach(w => { if (!this.words.has(w)) (this.byLen[w.length] = this.byLen[w.length] || []).push(w); });
  };
  Speller.prototype.known = function (lw) {
    if (this.words.has(lw) || this.custom.has(lw) || this.ignored.has(lw)) return true;
    if (lw.endsWith("'s") && this.known(lw.slice(0, -2))) return true;
    if (lw.endsWith('s') && lw.length > 3 && this.words.has(lw.slice(0, -1))) return true;      // plurals missing from list
    if (lw.endsWith('es') && lw.length > 4 && this.words.has(lw.slice(0, -2))) return true;
    return false;
  };
  Speller.prototype.isWrong = function (w) {
    if (!this.ready) return false;
    const lw = w.toLowerCase().replace(/'/g, '').replace(/^'+|'+$/g, '');
    if (lw.length <= 1) return false;
    return !this.known(lw);
  };
  Speller.prototype.wrongWords = function (text) {
    const out = [], seen = new Set(); String(text || '').replace(/[A-Za-z][A-Za-z']*/g, (w, i) => { if (this.isWrong(w) && !seen.has(w.toLowerCase())) { seen.add(w.toLowerCase()); out.push(w); } return w; }); return out;
  };
  function dl(a, b) { // Damerau-Levenshtein (optimal string alignment) with early exit at 3
    const n = a.length, m = b.length; if (Math.abs(n - m) > 2) return 9;
    let p2 = null, p1 = Array.from({ length: m + 1 }, (_, j) => j);
    for (let i = 1; i <= n; i++) { const cur = [i]; let min = i;
      for (let j = 1; j <= m; j++) { let v = Math.min(p1[j] + 1, cur[j - 1] + 1, p1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        cur[j] = v; if (v < min) min = v; }
      if (min > 2) return 9; p2 = p1; p1 = cur; }
    return p1[m];
  }
  Speller.prototype.suggest = function (w, max = 5) {
    const lw = w.toLowerCase(), res = [];
    for (let L = lw.length - 2; L <= lw.length + 2; L++) for (const c of (this.byLen[L] || [])) {
      const d = dl(lw, c); if (d <= 2) res.push([d * 2 + (c[0] !== lw[0] ? 1.5 : 0) + Math.abs(c.length - lw.length) * 0.1, c]);
    }
    res.sort((a, b) => a[0] - b[0]);
    const out = []; for (const [, c] of res) { if (!out.includes(c)) out.push(c); if (out.length >= max) break; }
    const up = w === w.toUpperCase(), cap = w[0] === w[0].toUpperCase();
    return out.map(s => up && w.length > 1 ? s.toUpperCase() : cap ? s[0].toUpperCase() + s.slice(1) : s);
  };

  g.VMM = { PX, esc, installFonts, buildPages, grow, landscape, fillPage, given, turnForPrint, buildBox, fitAll, Speller, cleanNum };
})(window);
