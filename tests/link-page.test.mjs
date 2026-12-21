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
