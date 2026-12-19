const test = require('node:test');
const assert = require('node:assert');

test('Tez cavab: müraciətin oteli üzrə operatorlar ucuzdan bahalıya, komissiya, icazələr (IDOR)', async (t) => {
  const { startServer, createAccount, login, client, future } = require('./_helpers');
  const app = require('../server');
  const { setSiteAgency } = require('../src/auth');
  const { createSelection, createLead } = require('../src/leads');
  const srv = await startServer(app);
  t.after(() => srv.close());

  const owner = await createAccount({ agency: 'Quote Owner', username: 'quoteowner1' });
  const other = await createAccount({ agency: 'Quote Other', username: 'quoteother1' });
  setSiteAgency(owner.agency.id);
  const ds = future(40);
  const post = (body) => fetch(`${srv.base}/api/leads`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json());
  const site = await post({ type: 'offer', name: 'Quote Müştəri', phone: '+994501230000', offerId: `funsun:antalya-h2|${ds}|7|BB|StandardLandView` });
  const cb = await post({ type: 'callback', name: 'Zəng', phone: '+994501230001', context: 'Dubay' });

  const o = await login(srv.base, 'quoteowner1', 'Test-Parol-Uzun-2026');
  const c = client(srv.base, o);
  const r = await c.get(`/api/b2b/leads/${site.id}/quote?scope=site`);
  assert.strictEqual(r.status, 200);
  const q = await r.json();
  assert.strictEqual(q.available, true);
  assert.strictEqual(q.hotelId, 'antalya-h2');
  assert.strictEqual(q.checkIn, ds);
  assert.ok(q.ops.length >= 2);
  const prices = q.ops.map((x) => x.price);
  assert.deepStrictEqual(prices, [...prices].sort((a, b) => a - b));
  assert.strictEqual(new Set(q.ops.map((x) => x.providerId)).size, q.ops.length, 'hər operator bir dəfə');
  assert.ok(q.ops.every((x) => x.url === null || /^https:\/\//.test(x.url)));
  assert.strictEqual(q.savings, prices[prices.length - 1] - prices[0]);
  // otelsiz müraciət
  assert.deepStrictEqual(await (await c.get(`/api/b2b/leads/${cb.id}/quote?scope=site`)).json(), { available: false });
  // scope olmadan sayt müraciəti agentlik siyahısında yoxdur → 404; yanlış id → 400
  assert.strictEqual((await c.get(`/api/b2b/leads/${site.id}/quote`)).status, 404);
  assert.strictEqual((await c.get('/api/b2b/leads/abc/quote')).status, 400);

  // başqa agentlik: sayt müraciətinə 403; öz seçim müraciəti — komissiya ilə; A-nın müraciəti B-yə 404
  const { hotelOffers } = require('../src/search');
  const selQuery = { type: 'hotel', destinationId: 'antalya', checkIn: ds, checkInTo: ds, nights: '7', adults: '2' };
  const offerId = (await hotelOffers('antalya-h2', selQuery)).rows[0].id;
  const sel = await createSelection({ markup: 10, query: selQuery, offerIds: [offerId], client: 'X' },
    { account: { agencyId: other.agency.id, agencyName: other.agency.name, managerName: 'M' } });
  const lead = await createLead({ type: 'selection', selectionId: sel.id, itemIndex: 0, name: 'Seçim Müştəri', phone: '+994501230002' });
  const b = await login(srv.base, 'quoteother1', 'Test-Parol-Uzun-2026');
  const cB = client(srv.base, b);
  assert.strictEqual((await cB.get(`/api/b2b/leads/${site.id}/quote?scope=site`)).status, 403);
  const qb = await (await cB.get(`/api/b2b/leads/${lead.id}/quote`)).json();
  assert.strictEqual(qb.available, true);
  assert.strictEqual(qb.hotelId, 'antalya-h2');
  assert.strictEqual((await c.get(`/api/b2b/leads/${lead.id}/quote`)).status, 404, 'IDOR');
  assert.strictEqual((await fetch(`${srv.base}/api/b2b/leads/${lead.id}/quote`)).status, 401);
});
