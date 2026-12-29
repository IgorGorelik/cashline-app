// The site of Finance: the live line, the month on scroll, the guide, the films, the report. Every page reads whole without it.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, L = root.lang, rtl = root.dir === 'rtl', move = root.classList.contains('move');
  const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
  if (new URLSearchParams(location.search).get('app')) root.classList.add('app');

  // Another language, if the reader's system asks for it: offered, never forced.
  const bar = $('.suggest'), named = $$('#langs a');
  if (bar && !keep('lang')) {
    const pick = (navigator.languages || []).map(l => l.slice(0, 2).replace('iw', 'he')).find(l => named.some(a => a.lang === l));
    if (pick && pick !== L) {
      const a = $('a', bar), to = named.find(x => x.lang === pick);
      a.href = to.href; a.lang = pick; a.dir = to.dir; a.textContent = to.dataset.say;
      a.onclick = () => keep('lang', pick);
      $('button', bar).onclick = () => { keep('lang', L); bar.hidden = true; };
      bar.hidden = false;
    }
  }
  named.forEach(a => a.addEventListener('click', () => { keep('lang', a.lang); if (location.hash) a.hash = location.hash; }));

  $$('#menu a').forEach(a => a.addEventListener('click', () => $('#menu').hidePopover?.()));

  // The holidays of the reader's language and country, from FestiveKit; nothing at all on an ordinary day. ?holiday=hanukkah shows one.
  if ($('.sky')) addEventListener('DOMContentLoaded', () => {
    if (!window.Festive) return;
    const fest = Festive.start({ hero: $('.sky'), caps: '.pill', words: 'h1, .lead', dark: true, holiday: new URLSearchParams(location.search).get('holiday') || undefined });
    if (!fest.holiday) return;
    $('.sky').classList.add('hung');  // the menu stands under the garland
    // The kit stops when its element leaves the screen, so the rest of the page has a layer that stands while the page scrolls.
    // What falls and the answer to a tap both go behind the words and the pictures: nothing passes over an amount.
    const fall = document.createElement('div'), dusk = matchMedia('(prefers-color-scheme: dark)'); let rest, from;
    fall.className = 'fall'; document.body.prepend(fall);  // before the first screen, whose own ground then covers it
    const lay = () => { rest?.stop(); rest = Festive.start({ hero: fall, garland: false, dark: dusk.matches, holiday: fest.holiday }); };
    lay(); dusk.addEventListener('change', lay);
    document.addEventListener('pointerdown', e => { from = e.isPrimary && !e.button && !e.target.closest('.hero, [popover]') ? e : null; }, { passive: true });
    document.addEventListener('pointerup', e => {
      if (from && Math.hypot(e.clientX - from.clientX, e.clientY - from.clientY) <= 10 && e.timeStamp - from.timeStamp <= 500) rest.tap(e.clientX, e.clientY);
      from = null;
    }, { passive: true });
    const all = ['.top nav', '#menu'].map(s => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'fest'; b.textContent = fest.label; b.setAttribute('role', 'switch');
      b.onclick = () => { fest.toggle(); rest.set(fest.on); show(); }; $(s).append(b); return b;
    }), show = () => { all.forEach(b => b.setAttribute('aria-checked', fest.on)); document.documentElement.classList.toggle('feast', fest.on); };
    show();
  });

  // The example's month: day 0 is 18 November 2026, the balance at the end of each day.
  if ($('#line')) {
    const T = JSON.parse($('#words').textContent), NS = 'http://www.w3.org/2000/svg';
    const FLOOR = -1000, ev = { 11: 1200, 13: -4800, 14: -4573.86, 22: 14800 - 1131.9, 27: -1350 }, stops = [0, 11, 13, 14, 21, 22];
    const past = [1490, 1310, 16110, 15730, 14900, 14620, 11240, 10980, 9640, 9510, 9350], base = [9240];
    for (let d = 1; d <= 30; d++) base.push((d === 1 ? 9213.34 : base[d - 1] - (d <= 12 ? 13.33 : 12.91)) + (ev[d] || 0));
    const days = x => base.map((b, d) => d >= 14 ? b - x : b);
    const date = (d, o = { day: 'numeric', month: 'long' }) => new Date(2026, 10, 18 + d).toLocaleDateString({ ru: 'ru-RU', en: 'en-US', he: 'he-IL' }[L], o);
    const money = v => { const r = Math.round(v), s = Math.abs(r).toLocaleString('en-US'); return (r < 0 ? '−' : '') + (rtl ? s + ' ₪' : '₪' + s); };
    const iso = s => `\u2066${s}\u2069`;
    const curve = p => p.slice(1).reduce((s, [c, d], i) => { const [a, b] = p[i], m = (a + c) / 2; return s + `C${m} ${b} ${m} ${d} ${c} ${d}`; }, `M${p[0]}`);
    const el = (svg, n, a, t) => { const x = document.createElementNS(NS, n); for (const k in a) x.setAttribute(k, a[k]); if (t != null) x.textContent = t; svg.append(x); return x; };
    const scale = (box, from) => { const W = box.clientWidth, H = box.clientHeight; return { W, H, x: d => { const v = (d - from) / (30 - from) * W; return rtl ? W - v : v; }, y: v => H - 26 - (v + 2700) / 19900 * (H - 44) }; };
    const lineBox = $('#line'), dayBox = $('#days'), dial = $('#spend'), answer = $('#answer');
    let shown = 0, raf = 0;
    const hero = x => {
      const svg = $('.live', lineBox), s = scale(lineBox, -10), b = days(x), small = s.W < 700, w = small ? 4 : 6;
      svg.replaceChildren(); svg.setAttribute('viewBox', `0 0 ${s.W} ${s.H}`);
      const P = past.map((v, i) => [s.x(i - 10), s.y(v)]), F = b.map((v, i) => [s.x(i), s.y(v)]), fy = s.y(FLOOR);
      const draw = (p, color, more = {}) => el(svg, 'path', { d: curve(p), fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...more });
      const g = el(svg, 'linearGradient', { id: 'under', x1: 0, y1: 0, x2: 0, y2: 1 });
      el(g, 'stop', { offset: 0, 'stop-color': '#F2C766', 'stop-opacity': .26 }); el(g, 'stop', { offset: 1, 'stop-color': '#F2C766', 'stop-opacity': 0 });
      el(svg, 'path', { d: curve(F) + `L${s.x(30)} ${fy}L${s.x(0)} ${fy}Z`, fill: 'url(#under)' });
      el(svg, 'line', { x1: 0, x2: s.W, y1: fy, y2: fy, stroke: '#FF9A8E', 'stroke-width': 1.5, 'stroke-dasharray': '3 7', 'stroke-linecap': 'round' });
      el(svg, 'text', { x: s.x(-9.3), y: fy + 21, 'text-anchor': 'start', style: 'fill:#FFC9C2' }, T.floor);
      if (x > 0) draw(base.map((v, i) => [s.x(i), s.y(v)]), '#F2C766', { 'stroke-opacity': .35, 'stroke-width': 2, 'stroke-dasharray': '2 6' });
      draw(P, '#fff'); draw(F, '#F2C766');
      if (b[21] < FLOOR) draw(F.slice(14, 22), '#FF8577');
      const dot = (d, v, c) => el(svg, 'circle', { cx: s.x(d), cy: s.y(v), r: small ? 7 : 10, fill: c, stroke: '#062A33', 'stroke-width': 4 });
      const two = (d, y, a, c) => { el(svg, 'text', { x: s.x(d), y, 'text-anchor': 'middle' }, a); el(svg, 'text', { x: s.x(d), y: y + 21, 'text-anchor': 'middle', class: 'large' }, iso(money(c))); };
      dot(0, b[0], '#fff'); two(0, s.y(b[0]) - 41, T.today, b[0]);
      const short = d => date(d, { day: 'numeric', month: 'short' });
      el(svg, 'text', { x: s.x(small ? 30 : 23.3) + (small ? (rtl ? 12 : -12) : 0), y: s.y(base[24]) - 20, 'text-anchor': small ? 'end' : 'start' }, T.pay + ', ' + short(22));
      dot(21, b[21], b[21] < FLOOR ? '#FF8577' : '#F2C766'); two(small ? 18 : 17.8, s.y(b[21]) - 43, short(21), b[21]);
    };
    const tell = x => {
      const b = days(x), bad = b.findIndex(v => v < FLOOR), minus = b.findIndex(v => v < 0), k = bad >= 0 ? 'bad' : minus >= 0 ? 'minus' : 'ok', d = k === 'bad' ? bad : k === 'minus' ? minus : 21;
      const text = T[k].replace('{d}', date(d)).replace('{a}', iso(money(b[21])));
      if (answer.textContent !== text) answer.firstElementChild.textContent = text;
      answer.classList.toggle('bad', k === 'bad'); $('#sum').textContent = money(x); dial.style.setProperty('--p', x / 30 + '%'); dial.setAttribute('aria-valuetext', money(x));
    };
    dial.addEventListener('input', () => {
      const to = +dial.value, from = shown, t0 = performance.now(); tell(to); cancelAnimationFrame(raf);
      const go = () => { const k = move ? Math.min(1, (performance.now() - t0) / 260) : 1; shown = from + (to - from) * (1 - (1 - k) ** 3); hero(shown); if (k < 1) raf = requestAnimationFrame(go); };
      go();
    });

    // The month rests at each event and travels between them; without motion it is drawn once, whole.
    const month = $('#month'), steps = $$('.step', month); let last = '';
    const play = force => {
      const m = month.getBoundingClientRect(), p = move ? Math.min(1, Math.max(0, -m.top / (m.height - innerHeight))) : 1;
      const q = p * stops.length * .999, i = Math.min(Math.floor(q), stops.length - 1), f = Math.min(1, Math.max(0, (q - i - .45) / .55));
      const d = i === stops.length - 1 ? 22 : stops[i] + (stops[i + 1] - stops[i]) * (f * f * (3 - 2 * f)), key = d.toFixed(2);
      if (key === last && !force) return; last = key;
      const svg = $('.live', dayBox), s = scale(dayBox, -1), a = Math.floor(d), v = base[a] + ((base[a + 1] ?? base[a]) - base[a]) * (d - a), near = Math.round(d);
      if (move) {
        $('#figure').innerHTML = money(v).replace('₪', '<small>₪</small>');
        $('#day').textContent = near === 0 ? T.today + ', ' + date(0) : date(near, { weekday: 'long', day: 'numeric', month: 'long' });
        const on = stops.slice(1).reduce((r, x, n) => d >= x - .35 ? n : r, -1); steps.forEach((x, n) => x.classList.toggle('on', n === on));
      }
      svg.replaceChildren(); svg.setAttribute('viewBox', `0 0 ${s.W} ${s.H}`);
      const path = curve(base.map((v, i) => [s.x(i), s.y(v)])), stroke = (color, more) => el(svg, 'path', { d: path, fill: 'none', style: `stroke:var(${color})`, 'stroke-linecap': 'round', ...more });
      el(svg, 'line', { x1: 0, x2: s.W, y1: s.y(FLOOR), y2: s.y(FLOOR), style: 'stroke:var(--warn)', 'stroke-width': 1.5, 'stroke-dasharray': '3 7', 'stroke-linecap': 'round' });
      el(svg, 'text', { x: s.x(-.4), y: s.y(FLOOR) + 21, 'text-anchor': 'start' }, T.floor);
      stroke('--line', { 'stroke-width': 5 });
      const cut = el(svg, 'clipPath', { id: 'done' }), to = move ? s.x(d) : s.x(30); el(cut, 'rect', { x: rtl ? to : -20, y: -40, width: rtl ? s.W - to + 20 : to + 20, height: s.H + 80 });
      stroke('--fore', { 'stroke-width': 6, 'clip-path': 'url(#done)' });
      stops.slice(1).forEach(n => el(svg, 'circle', { cx: s.x(n), cy: s.y(base[n]), r: 5, style: `fill:var(--bg);stroke:var(${n <= d ? '--fore' : '--line'})`, 'stroke-width': 3 }));
      if (!move) return;
      const t = d - a, y0 = s.y(base[a]), y1 = s.y(base[a + 1] ?? base[a]); let u = t;  // the point rides the drawn curve
      for (let k = 0; k < 6; k++) u -= (1.5 * u * (1 - u) ** 2 + 1.5 * u * u * (1 - u) + u ** 3 - t) / Math.max(.2, 1.5 * (1 - u) ** 2 + 1.5 * u * u);
      u = Math.min(1, Math.max(0, u));
      el(svg, 'circle', { cx: s.x(d), cy: y0 + (y1 - y0) * (3 * u * u - 2 * u ** 3), r: 12, style: 'fill:var(--fore);stroke:var(--bg)', 'stroke-width': 5 });
    };
    let asked = 0;
    if (move) addEventListener('scroll', () => { asked ||= requestAnimationFrame(() => { asked = 0; play(); }); }, { passive: true });
    const size = new ResizeObserver(() => { hero(shown); play(true); }); size.observe(lineBox); size.observe(dayBox);
    dial.value = 0; tell(0);
  }

  // The guide: the chapters, then one at a time; which device; a search down to the point.
  const chaps = $$('.chap');
  if (chaps.length) {
    const all = ['iphone', 'ipad', 'mac', 'watch'], ua = navigator.userAgent, later = 'onbeforematch' in root;
    const fits = (x, d = root.dataset.dev) => { for (let y = x.closest('[data-devs]'); y; y = y.parentElement.closest('[data-devs]')) if (!y.dataset.devs.split(' ').includes(d)) return false; return true; };
    const tidy = s => s.replace(/\s+/g, ' ').trim(), title = c => $('h2', c).textContent, toc = $$('.toc a'), boxes = $$('.gd input[type=search]');
    let now = null;
    const open = c => {
      now = c; root.classList.toggle('open', !!c);
      chaps.forEach(x => { x.classList.toggle('on', x === c); if (later) x === c ? x.removeAttribute('hidden') : x.setAttribute('hidden', 'until-found'); });
      toc.forEach(a => c && a.hash.slice(1) === c.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      if (!c) return;
      const i = chaps.indexOf(c);
      [['.back', chaps[i - 1]], ['.next', chaps[i + 1]]].forEach(([s, x]) => { const a = $('.turn ' + s); a.hidden = !x; if (x) { a.href = '#' + x.id; a.textContent = title(x); } });
    };
    const set = (d, save) => { root.dataset.dev = d; $$('.devs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.dev === d)); if (save) keep('dev', d); };
    const clear = () => { root.classList.remove('seek'); found.hidden = true; boxes.forEach(b => b.value = ''); };
    const go = () => {
      const name = decodeURIComponent(location.hash.slice(1)); clear();
      if (name === 'more') { open(now); return $('#more').scrollIntoView({ behavior: 'instant' }); }  // the other apps, under whatever chapter is open
      if (all.includes(name)) set(name);
      const x = /^[a-z0-9-]+$/.test(name) && document.getElementById(name), c = x && x.closest('.chap');
      if (!c) { open(null); return scrollTo({ top: 0, behavior: 'instant' }); }
      if (!fits(x)) set(all.find(d => fits(x, d)) || 'iphone');
      open(c);
      x === c ? scrollTo({ top: 0, behavior: 'instant' }) : x.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    const points = [];
    chaps.forEach(c => $$('.words :is(li, p), h3', c).forEach(x => {
      const part = x.closest('section'), h = x.matches('h3') ? x : $('h4', x), at = x.id || part?.querySelector('h3').id || c.id;
      const full = tidy(x.textContent), head = h ? tidy(h.textContent) : '', where = title(c) + (part && !x.matches('h3') ? ' › ' + $('h3', part).textContent : '');
      points.push({ x, at, head, where, body: h ? tidy(full.slice(head.length)) : full, low: (full + ' ' + where).toLocaleLowerCase(L) });
    }));
    const found = $('.found'), list = $('ol', found), none = $('.none', found); let at = -1;
    const lit = (s, words) => {
      const f = document.createDocumentFragment(), low = s.toLocaleLowerCase(L); let i = 0;
      while (i < s.length) {
        let best = -1, len = 0;
        for (const w of words) { const k = low.indexOf(w, i); if (k >= 0 && (best < 0 || k < best || (k === best && w.length > len))) { best = k; len = w.length; } }
        if (best < 0) break;
        const m = document.createElement('mark'); m.textContent = s.slice(best, best + len); f.append(s.slice(i, best), m); i = best + len;
      }
      f.append(s.slice(i)); return f;
    };
    const seek = text => {
      // The ending of a longer word is left open: «обычные траты» also finds «обычными тратами».
      const whole = text.toLocaleLowerCase(L).split(/\s+/).filter(Boolean), words = whole.map(w => w.length > 5 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w); at = -1;
      boxes.forEach(b => { if (b.value !== text) b.value = text; });
      root.classList.toggle('seek', words.length > 0); found.hidden = !words.length;
      if (!words.length) return;
      const seen = new Set(), rate = p => { const h = p.head.toLocaleLowerCase(L); return (fits(p.x) ? 0 : 10) + (whole.every(w => p.low.includes(w)) ? 0 : 4) + (words.every(w => h.includes(w)) ? 1 : words.some(w => h.includes(w)) ? 2 : 3); };
      const hits = points.filter(p => words.every(w => p.low.includes(w))).map(p => [rate(p), p]).sort((a, b) => a[0] - b[0]).filter(([, p]) => { const k = p.head + p.body; return !seen.has(k) && seen.add(k); }).slice(0, 40);
      list.replaceChildren(...hits.map(([r, p]) => {
        const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('small'); a.href = '#' + p.at;
        s.textContent = p.where + (r >= 10 ? ' · ' + all.filter(d => fits(p.x, d)).map(d => $(`.devs [data-dev=${d}]`).textContent).join(', ') : ''); a.append(s);
        if (p.head) { const b = document.createElement('b'); b.append(lit(p.head, words)); a.append(b); }
        const low = p.body.toLocaleLowerCase(L), k = Math.min(...words.map(w => low.indexOf(w)).filter(n => n >= 0), Infinity), from = k > 90 && k < Infinity ? p.body.lastIndexOf(' ', k - 50) + 1 : 0, cut = p.body.slice(from, from + 190);
        if (cut) { const t = document.createElement('p'); t.append(from ? '… ' : '', lit(cut, words), from + 190 < p.body.length ? '…' : ''); a.append(t); }
        a.onclick = () => { if (a.hash === location.hash) go(); };
        li.append(a); return li;
      }));
      none.hidden = hits.length > 0;
    };
    boxes.forEach(b => {
      b.addEventListener('input', () => { seek(b.value); });
      b.addEventListener('keydown', e => {
        const as = $$('a', list); if (e.isComposing) return;
        if (e.key === 'Escape') return clear();
        if (e.key === 'Enter') return found.hidden || (as[Math.max(at, 0)]?.click(), b.blur());
        const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d || !as.length) return;
        e.preventDefault(); as[at]?.classList.remove('at'); at = (at + d + as.length) % as.length; as[at].classList.add('at'); as[at].scrollIntoView({ block: 'nearest' });
      });
    });
    addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input, dialog')) { e.preventDefault(); boxes.find(b => b.offsetParent)?.focus(); } });
    chaps.forEach(c => c.addEventListener('beforematch', () => {
      const to = document.getElementById(location.hash.slice(1));
      if (to && c.contains(to)) return;  // a link, not the browser's own search: `go` opens it
      clear(); open(c); try { history.replaceState(null, '', '#' + c.id); } catch {}
    }));
    document.addEventListener('click', e => { const d = e.target.closest('.devs [data-dev]'); if (d) { const text = boxes[0].value; set(d.dataset.dev, true); if (text) seek(text); } });
    const h = location.hash.slice(1), s = keep('dev');
    set(all.includes(h) ? h : all.includes(s) ? s : /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ipad' : /Macintosh/.test(ua) ? 'mac' : 'iphone');
    if (later) root.classList.add('later');
    go(); addEventListener('hashchange', go); addEventListener('load', () => location.hash && go());
    $('.up').addEventListener('click', e => { e.preventDefault(); if (location.hash) location.hash = ''; else go(); });
    const big = $('dialog.big'); big.onclick = () => big.close();
    $$('.shot img').forEach(i => i.onclick = () => { const x = i.cloneNode(); x.loading = 'eager'; big.replaceChildren(x); big.showModal(); });
  }

  // Covers stay clean until a film is asked for; one film at a time.
  $$('.film video').forEach(v => {
    v.controls = false;
    const b = document.createElement('button'); b.className = 'play'; b.type = 'button'; b.setAttribute('aria-label', $('figcaption span', v.closest('.film')).textContent);
    b.onclick = () => { b.remove(); v.controls = true; v.focus(); v.play(); }; v.parentElement.append(b);
  });
  document.addEventListener('play', e => $$('video').forEach(v => v !== e.target && v.pause()), true);

  // The report: GitHub's form filled in; nothing is sent from here. The fields' names are problem.yml's, as in the app.
  const f = $('#report');
  if (f) {
    f.onsubmit = e => {
      e.preventDefault(); const w = f.what.value.trim();
      const q = new URLSearchParams({ template: 'problem.yml', title: 'Problem: ' + w.split('\n')[0].slice(0, 80), what: w, steps: f.steps.value.trim(), report: f.report.value.trim().slice(0, 5000) });
      open(f.action + '?' + q, '_blank', 'noopener');
    };
    const c = $('.thin', f), word = c.textContent;
    c.onclick = async () => {
      const s = [f.what, f.steps, f.report].map(x => x.value.trim()).filter(Boolean).join('\n\n');
      try { await navigator.clipboard.writeText(s); c.textContent = c.dataset.done; setTimeout(() => c.textContent = word, 1600); } catch { f.report.select(); }
    };
  }

  if (move) {
    const seen = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); seen.unobserve(x.target); } }), { rootMargin: '0px 0px -9% 0px' });
    $$('.home main section:not(.month) :is(h2, .say p, .one-of p, .under, .start li, details, .quiet p, tr, figure, .end p)').forEach(x => {
      if (x.getBoundingClientRect().top < innerHeight) return;
      x.style.setProperty('--d', x.matches('tfoot tr') ? 4 : Math.min(4, [...x.parentElement.children].indexOf(x) % 5)); x.classList.add('rv'); seen.observe(x);
    });
  }
}
