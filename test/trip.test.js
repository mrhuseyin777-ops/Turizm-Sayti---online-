const test = require('node:test');
const assert = require('node:assert');
const { future } = require('./_helpers');

test('Səyahət qur: hər hissə ucuzdan bahalıya, avtomobil reysə uyğun, reys olmayan istiqamət', async () => {
  const { plan } = require('../src/trip');
  const p = await plan({ destinationId: 'antalya', checkIn: future(40), nights: '7', adults: '2', childAges: '7' });
  for (const part of ['flight', 'hotel', 'car']) {
    assert.ok(p[part].available, part);
    const prices = p[part].options.map((o) => o.price);
    assert.deepStrictEqual(prices, [...prices].sort((a, b) => a - b), `${part} ucuzdan bahalıya`);
  }
  assert.strictEqual(p.cheapestTotal, p.flight.options[0].price + p.hotel.options[0].price + p.car.options[0].price);
  assert.ok(p.hotel.options.every((o) => o.id.includes(`|${future(40)}|7|`)), 'otel dəqiq tarixlə');
  // avtomobil: reys enəndən sonra götürülür, qayıdış reysindən əvvəl qaytarılır
  const f = p.flight.options[0];
  assert.ok(`${p.car.pickup.date}T${p.car.pickup.time}` > f.outbound.arr);
  assert.ok(`${p.car.dropoff.date}T${p.car.dropoff.time}` < f.inbound.dep);
  // daxili istiqamət (hava limanı yoxdur): reys yoxdur, avtomobil var
  const s = await plan({ destinationId: 'sheki', checkIn: future(20), nights: '2', adults: '2' });
  assert.strictEqual(s.flight.available, false);
  assert.strictEqual(s.flight.reason, 'no_airport');
  // yalnız otel
  const h = await plan({ destinationId: 'antalya', checkIn: future(40), nights: '7', parts: 'hotel' });
  assert.ok(h.hotel && !h.flight && !h.car);
  // yanlış parametrlər
  await assert.rejects(plan({ destinationId: 'yox', checkIn: future(10), nights: '7' }), /İstiqamət/);
  await assert.rejects(plan({ destinationId: 'antalya', checkIn: '2020-01-01', nights: '7' }), /keçmişdə/);
  await assert.rejects(plan({ destinationId: 'antalya', checkIn: future(10), nights: '40' }), /Gecə/);
  await assert.rejects(plan({ destinationId: 'antalya', checkIn: future(10), nights: '7', parts: 'spa' }), /xidmət/);
});

test('Səyahət müraciəti: qiymət serverdə hesablanır, yalnız plandakı variantlar, sayt müraciətlərində görünür', async (t) => {
  const { startServer, createAccount, login, client } = require('./_helpers');
  const app = require('../server');
  const { setSiteAgency } = require('../src/auth');
  const srv = await startServer(app);
  t.after(() => srv.close());
  const query = { destinationId: 'antalya', checkIn: future(45), nights: '7', adults: '2', childAges: '', from: 'GYD', parts: 'flight,hotel,car' };
  const p = await (await fetch(`${srv.base}/api/trip/plan?${new URLSearchParams(query)}`)).json();
  const post = (body) => fetch(`${srv.base}/api/trip/requests`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const base = { query, name: 'Səyahətçi Test', phone: '+994501112233' };

  const hotel = p.hotel.options[1];
  const r = await post({ ...base, flightId: p.flight.options[0].id, hotelId: hotel.id, carId: p.car.options[0].id, total: 1, price: 1 });
  assert.strictEqual(r.status, 201);
  const d = await r.json();
  assert.strictEqual(d.total, p.flight.options[0].price + hotel.price + p.car.options[0].price, 'klientin qiyməti nəzərə alınmır');
  assert.match(d.statusUrl, /^\/r\/[A-Za-z0-9_-]+$/);

  // plandan kənar id → 400; heç nə seçilməyib → 400; telefon yoxdur → 400
  assert.strictEqual((await post({ ...base, hotelId: 'funsun:antalya-h1|2020-01-01|7|BB|X' })).status, 400);
  assert.strictEqual((await post({ ...base })).status, 400);
  assert.strictEqual((await post({ ...base, phone: '', hotelId: hotel.id })).status, 400);

  // status səhifəsi: cəmi qiymət, otel adı
  const st = await (await fetch(`${srv.base}/api${d.statusUrl}`)).json();
  assert.strictEqual(st.item.price, d.total);
  assert.strictEqual(st.item.name, hotel.name);
  assert.strictEqual(st.customer.phone.endsWith('33'), true);

  // sayt admini "Səyahət" müraciətini tərkibi ilə görür
  const owner = await createAccount({ agency: 'Trip Owner', username: 'tripowner1' });
  setSiteAgency(owner.agency.id);
  const s = await login(srv.base, 'tripowner1', 'Test-Parol-Uzun-2026');
  const leads = (await (await client(srv.base, s).get('/api/b2b/leads?scope=site')).json()).leads;
  const l = leads.find((x) => x.id === d.id);
  assert.ok(l);
  assert.strictEqual(l.type, 'trip');
  assert.strictEqual(l.source, 'trip');
  assert.strictEqual(l.item.clientPrice, d.total);
  assert.deepStrictEqual(l.item.parts.map((x) => x.kind), ['flight', 'hotel', 'car']);
});

test('Transfer: reysə uyğun saatlar, cəm qiymətə daxil, daxili istiqamətdə Bakıdan', async () => {
  const { plan, resolveSelection } = require('../src/trip');
  const q = { destinationId: 'kemer', checkIn: future(40), nights: '7', adults: '2', parts: 'flight,hotel,transfer' };
  const p = await plan(q);
  assert.ok(p.transfer.available);
  const prices = p.transfer.options.map((o) => o.price);
  assert.deepStrictEqual(prices, [...prices].sort((a, b) => a - b));
  for (const o of p.transfer.options) assert.strictEqual(o.price, o.priceThere + o.priceBack);
  const f = p.flight.options[0];
  assert.ok(`${p.transfer.there.date}T${p.transfer.there.time}` > f.outbound.arr, 'transfer reys enəndən sonra');
  assert.ok(`${p.transfer.back.date}T${p.transfer.back.time}` < f.inbound.dep, 'qayıdış transferi reysdən əvvəl');
  assert.strictEqual(p.cheapestTotal, f.price + p.hotel.options[0].price + p.transfer.options[0].price);
  assert.ok(!p.car, 'avtomobil istənməyib');
  const sel = await resolveSelection({ query: q, flightId: f.id, hotelId: p.hotel.options[0].id, transferId: p.transfer.options[0].id });
  assert.ok(sel.item.parts.some((x) => x.kind === 'transfer'));
  assert.strictEqual(sel.item.clientPrice, p.cheapestTotal);
  // daxili istiqamət: reys yoxdur → transfer Bakıdan
  const d = await plan({ destinationId: 'qabala', checkIn: future(20), nights: '2', adults: '2', parts: 'hotel,transfer' });
  assert.ok(d.transfer.available);
  assert.match(d.transfer.from, /Bakı/);
});

test('Yaxın tarixlər: ±3 gün, keçmiş günlər yox, ən ucuz işarələnir', async (t) => {
  const { dateOptions } = require('../src/trip');
  const r = await dateOptions({ destinationId: 'antalya', checkIn: future(40), nights: '7', adults: '2' });
  assert.strictEqual(r.checkIn, future(40));
  assert.strictEqual(r.days.length, 7);
  const priced = r.days.filter((d) => d.total != null);
  assert.strictEqual(r.days.filter((d) => d.cheapest).length, 1);
  assert.strictEqual(r.days.find((d) => d.cheapest).total, Math.min(...priced.map((d) => d.total)));
  const near = await dateOptions({ destinationId: 'antalya', checkIn: future(1), nights: '3', adults: '2', parts: 'hotel' });
  assert.ok(near.days.every((d) => d.checkIn >= future(0)), 'keçmiş tarix yoxdur');
  // HTTP: yanlış sorğu → 400
  const { startServer } = require('./_helpers');
  const srv = await startServer(require('../server'));
  t.after(() => srv.close());
  assert.strictEqual((await fetch(`${srv.base}/api/trip/dates?destinationId=yox&checkIn=${future(10)}&nights=7`)).status, 400);
  const ok = await fetch(`${srv.base}/api/trip/dates?destinationId=antalya&checkIn=${future(30)}&nights=7&adults=2&parts=hotel`);
  assert.strictEqual(ok.status, 200);
});

test('Sığorta: 3 paket, nəfər × gün, uşaq 50%, daxili istiqamətdə yox; istiqamət kartı', async (t) => {
  const { plan, resolveSelection } = require('../src/trip');
  const q = { destinationId: 'antalya', checkIn: future(40), nights: '7', adults: '2', childAges: '5', parts: 'hotel,insurance' };
  const p = await plan(q);
  assert.ok(p.insurance.available);
  assert.deepStrictEqual(p.insurance.options.map((o) => o.tier), ['basic', 'standard', 'plus']);
  assert.strictEqual(p.insurance.days, 8);
  assert.strictEqual(p.insurance.options[0].price, Math.ceil(1.2 * 8 * 2.5));
  assert.strictEqual(p.cheapestTotal, p.hotel.options[0].price + p.insurance.options[0].price);
  const sel = await resolveSelection({ query: q, hotelId: p.hotel.options[0].id, insuranceId: 'ins-plus' });
  assert.strictEqual(sel.item.clientPrice, p.hotel.options[0].price + p.insurance.options[2].price);
  await assert.rejects(resolveSelection({ query: q, hotelId: p.hotel.options[0].id, insuranceId: 'ins-gold' }), /artıq mövcud deyil/);
  const d = await plan({ destinationId: 'qabala', checkIn: future(20), nights: '2', parts: 'hotel,insurance' });
  assert.strictEqual(d.insurance.available, false);
  assert.strictEqual(d.insurance.reason, 'domestic');

  const { destInfo } = require('../src/destInfo');
  const { destinations } = require('../src/data/catalog');
  for (const x of destinations) assert.ok(destInfo(x.id, 7).temp != null, x.id); // hər istiqamət üçün məlumat var
  const tr = destInfo('antalya', '7');
  assert.strictEqual(tr.visa.kind, 'free');
  assert.strictEqual(tr.tz, -1);
  assert.strictEqual(tr.month, 7);
  assert.ok(tr.bestMonths.includes(8) && !tr.bestMonths.includes(1));
  assert.strictEqual(destInfo('sharm', 7).tz, -1);
  assert.strictEqual(destInfo('sharm', 1).tz, -2);
  assert.strictEqual(destInfo('qabala', 1).visa.kind, 'none');
  const { startServer } = require('./_helpers');
  const srv = await startServer(require('../server'));
  t.after(() => srv.close());
  const r = await fetch(`${srv.base}/api/destinations/dubai/info?month=13`);
  assert.strictEqual(r.status, 200);
  assert.strictEqual((await r.json()).currency, 'AED');
  assert.strictEqual((await fetch(`${srv.base}/api/destinations/..%2Fetc/info`)).status, 404);
  assert.strictEqual((await fetch(`${srv.base}/api/destinations/yox/info`)).status, 404);
});
