// The settlements page of a link (s/index.html) run in Node over a tiny stand-in DOM (21.12.2026): a closed trip is a
// block of its own — «Поездка: …, 17–19 декабря», its expenses, «Итог поездки: … ₪305.15» with the trip row's amount —
// in each of the page's languages. Run: node tests/link-page.test.mjs [page.html]. The page of before the change must
// fail it (rule 5): node tests/link-page.test.mjs <(git show f52b366:s/index.html) exits 1.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const page = readFileSync(process.argv[2] || new URL('../s/index.html', import.meta.url), 'utf8');
const script = page.slice(page.indexOf('<script>') + 8, page.lastIndexOf('</script>'));

class El {
  constructor(tag) { this.tag = tag; this.children = []; this.className = ''; this.dataset = {}; this._text = ''; this.hidden = false; }
  appendChild(c) { this.children.push(c); return c; }
  set textContent(t) { this._text = String(t); this.children = []; }
  get textContent() { return this._text + this.children.map(c => c.textContent).join(' '); }
  all(pred, out = []) { for (const c of this.children) { if (pred(c)) out.push(c); c.all(pred, out); } return out; }
}

function render(body, language) {
  const ids = Object.fromEntries(['h', 'top', 'rows', 'snap', 'o', 'x'].map(id => [id, new El('div')]));
  const document = { getElementById: id => ids[id], createElement: t => new El(t), documentElement: {}, title: '' };
  const json = Buffer.from(JSON.stringify(body)).toString('base64url');
  const context = {
    document, location: { hash: '#' + json + '.AAAA.AAAA' }, navigator: { language },
    TextDecoder, Uint8Array, Intl, Date, atob, String, JSON, isNaN, crypto: {},
  };
  vm.runInNewContext(script, context);
  return ids.rows;
}

// fictional people: the reader («Ты») owes Wren for a trip to Brightwater
const body = {
  v: 1, i: 'x', k: 'table', a: 30515, c: 'ILS', d: '2026-12-21', f: 'Ты', t: 'Wren', b: -30515,
  rows: [
    { d: '2026-12-21', w: 'Brightwater', f: 'Ты', t: 'Wren', a: 30515, x: false, s: '2026-12-17', u: '2026-12-19',
      e: [
        { d: '2026-12-17', w: 'Charging', a: 3920, p: 'Tamsin', n: 2 },
        { d: '2026-12-18', w: 'Dinner', a: 60000, p: 'Wren', n: 3 },
        { d: '2026-12-19', w: 'Sunglasses', a: 12000, p: 'Wren', n: 1, o: 'Ты' },
      ] },
    { d: '2026-12-20', w: 'Перевод', f: 'Ты', t: 'Wren', a: 5000, x: true },
  ],
};

const cases = {
  ru: { trip: 'Поездка: ⁨Brightwater⁩, 17–19 декабря', total: 'Итог поездки:', half: 'пополам', three: 'поровну на 3' },
  en: { trip: 'Trip: ⁨Brightwater⁩, December 17', total: 'Trip total:', half: 'split in half', three: 'shared by 3' },
  he: { trip: 'נסיעה: ⁨Brightwater⁩', total: 'סיכום הנסיעה:', half: 'חצי-חצי', three: 'מתחלק בין 3' },
};

let failed = 0;
const check = (ok, what) => { if (!ok) { failed++; console.error('✘ ' + what); } };
for (const [language, want] of Object.entries(cases)) {
  const rows = render(body, language);
  const trip = rows.all(e => e.className === 'trip');
  const parts = rows.all(e => e.className === 'e');
  const total = rows.all(e => e.className === 'tsum');
  check(trip.length === 1, `${language}: one trip heading, found ${trip.length}`);
  check(trip[0]?.textContent.includes(want.trip), `${language}: the heading «${trip[0]?.textContent}» has «${want.trip}»`);
  check(parts.length === 3, `${language}: three expenses in the block, found ${parts.length}`);
  check(parts[0]?.textContent.includes(want.half), `${language}: two sharing reads «${want.half}»: «${parts[0]?.textContent}»`);
  check(parts[1]?.textContent.includes(want.three), `${language}: three sharing reads «${want.three}»`);
  check(total.length === 1 && total[0].textContent.includes(want.total), `${language}: the trip's total row`);
  const amount = new Intl.NumberFormat(language, { style: 'currency', currency: 'ILS' }).format(305.15);
  check(total[0]?.textContent.includes(amount) && total[0]?.textContent.includes('Wren'),
    `${language}: the total carries the trip row's ${amount} and its way: «${total[0]?.textContent}»`);
  // the trip's rows come between its heading and its total; the transfer stays an ordinary row after them
  const order = rows.all(e => e.tag === 'tbody')[0].children.map(e => e.className || 'row');
  check(order.join(',') === 'trip,e,e,e,tsum,x', `${language}: rows in order: ${order}`);
}
// a link of before the days: the heading without them
const old = structuredClone(body); delete old.rows[0].s; delete old.rows[0].u;
const oldHead = render(old, 'en').all(e => e.className === 'trip')[0]?.textContent;
check(oldHead?.startsWith('Trip: \u2068Brightwater\u2069 closed'),
  'a link without days: «Trip: Brightwater» alone');
if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('link page: all passed');

// The table fits a phone (21.12.2026): measured in headless Chrome, the page in frames 360 and 390 px wide, a trip with
// long names among them — no amount past the card's inner edge, the page no wider than its frame. Node cannot lay a page
// out; without Chrome this part says so and is skipped.
import { existsSync, writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(chrome)) {
  console.log('link page: no Chrome, the width is not measured');
} else {
  const long = structuredClone(body);
  long.rows[0].w = 'Brightwater and the long road along the northern coast';
  long.rows[0].e.push({ d: '2026-12-19', w: 'Supercharger at the very long named service station', a: 123456, p: 'Tamsinwhoseveryverylongname', n: 4 });
  const fragment = Buffer.from(JSON.stringify(long)).toString('base64url') + '.AAAA.AAAA';
  const dir = mkdtempSync(join(tmpdir(), 'linkpage-'));
  for (const language of ['ru', 'en', 'he']) {
    writeFileSync(join(dir, `p-${language}.html`), page.replace('location.hash.slice(1)', `'${fragment}'`)
      .replace("(navigator.language||'en')", `'${language}'`));
  }
  const frames = ['ru', 'en', 'he'].flatMap(l => [360, 390].map(w => `<iframe data-l="${l}" data-w="${w}" src="p-${l}.html" style="width:${w}px;height:1400px;border:0"></iframe>`));
  writeFileSync(join(dir, 'm.html'), `<!doctype html><body>${frames.join('')}<pre id="out">wait</pre><script>
setTimeout(()=>{const r=[];for(const f of document.querySelectorAll('iframe')){const d=f.contentDocument,card=d.getElementById('rows'),
 cs=getComputedStyle(card),cr=card.getBoundingClientRect(),left=cr.left+parseFloat(cs.paddingLeft)+parseFloat(cs.borderLeftWidth)-0.5,
 right=cr.right-parseFloat(cs.paddingRight)-parseFloat(cs.borderRightWidth)+0.5,root=d.documentElement;
 if(root.scrollWidth>root.clientWidth)r.push(f.dataset.l+' '+f.dataset.w+': the page '+root.scrollWidth+' px wide');
 for(const c of d.querySelectorAll('#rows td, #rows th')){const b=c.getBoundingClientRect();if(!b.width)continue;
  if(b.right>right||b.left<left)r.push(f.dataset.l+' '+f.dataset.w+': «'+c.textContent.slice(0,24)+'» '+Math.round(b.left)+'–'+Math.round(b.right)+' outside '+Math.round(left)+'–'+Math.round(right))}}
 document.getElementById('out').textContent=r.length?r.join('\\n'):'fits'},2500)</script></body>`);
  const dom = execFileSync(chrome, ['--headless=new', '--allow-file-access-from-files', '--virtual-time-budget=5000', '--dump-dom',
    'file://' + join(dir, 'm.html')], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const out = (dom.match(/<pre id="out">([\s\S]*?)<\/pre>/) || [])[1] || 'nothing measured';
  check(out === 'fits', 'the table fits 360 and 390 px:\n' + out);
  if (failed) { console.error(`${failed} failed`); process.exit(1); }
  console.log('link page: fits 360 and 390 px');
}
