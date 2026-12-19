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
