const test = require('node:test');
const assert = require('node:assert');

test('Sayt müraciətləri: yalnız sayt admini görür və yeniləyir; agentlik müraciətləri qarışmır', async (t) => {
  const { startServer, createAccount, login, client, future } = require('./_helpers');
  const app = require('../server');
  const { setSiteAgency } = require('../src/auth');
  const srv = await startServer(app);
  t.after(() => srv.close());

  const owner = await createAccount({ agency: 'SiteOwner Agentlik', username: 'siteowner1' });
  await createAccount({ agency: 'SiteOwner Agentlik', username: 'sitemanager1', role: 'manager' });
  await createAccount({ agency: 'Başqa Agentlik', username: 'otheradmin1' });
  setSiteAgency(owner.agency.id);

  const offerId = `funsun:antalya-h1|${future(40)}|7|BB`;
  const post = (body) => fetch(`${srv.base}/api/leads`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  assert.strictEqual((await post({ type: 'offer', name: 'Əli Məmmədov', phone: '+994501234567', offerId })).status, 201);
  assert.strictEqual((await post({ type: 'callback', name: 'Leyla', phone: '+994551112233', context: 'Antalya · 16.12 · 2+1' })).status, 201);

  const ownerS = await login(srv.base, 'siteowner1', 'Test-Parol-Uzun-2026');
  assert.strictEqual(ownerS.body.siteAdmin, true);
  const c = client(srv.base, ownerS);

  // Agentlik görünüşündə sayt müraciətləri YOXDUR
  const ag = await (await c.get('/api/b2b/leads')).json();
  assert.ok(ag.leads.every((l) => l.source !== 'site' && l.source !== 'callback'));

  const r = await c.get('/api/b2b/leads?scope=site');
  assert.strictEqual(r.status, 200);
  const d = await r.json();
  assert.strictEqual(d.scope, 'site');
  const offer = d.leads.find((l) => l.type === 'offer');
  const cb = d.leads.find((l) => l.type === 'callback');
  assert.ok(offer && cb);
  assert.strictEqual(offer.source, 'site');
  assert.ok(offer.item && offer.item.name && offer.item.checkIn);
  assert.strictEqual(cb.source, 'callback');
  assert.strictEqual(cb.item.name, 'Antalya · 16.12 · 2+1');
  assert.ok(d.counts.new >= 2);
  assert.ok(d.leads.every((l) => !('statusTokenHash' in l)));

  // Status yeniləmə (CSRF ilə)
  const patch = (sess, id, body, qs = '?scope=site') => fetch(`${srv.base}/api/b2b/leads/${id}${qs}`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json', Cookie: sess.cookie, 'X-CSRF-Token': sess.csrf }, body: JSON.stringify(body),
  });
  const p = await patch(ownerS, offer.id, { status: 'in_progress', note: 'Zəng edildi' });
  assert.strictEqual(p.status, 200);
  const pl = (await p.json()).lead;
  assert.strictEqual(pl.status, 'in_progress');
  assert.strictEqual(pl.managerNote, 'Zəng edildi');
  // scope olmadan (agentlik yolu) sayt müraciəti tapılmır
  assert.strictEqual((await patch(ownerS, offer.id, { status: 'sold' }, '')).status, 404);
  // yanlış sahə → 400
  assert.strictEqual((await patch(ownerS, offer.id, { agencyId: 'x' })).status, 400);
  // "Niyə satılmadı?": yalnız ləğvdə saxlanılır, yanlış səbəb 400, başqa statusa keçəndə silinir
  assert.strictEqual((await patch(ownerS, offer.id, { status: 'cancelled', lostReason: 'hack' })).status, 400);
  const lc = (await (await patch(ownerS, offer.id, { status: 'cancelled', lostReason: 'price' })).json()).lead;
  assert.strictEqual(lc.lostReason, 'price');
  assert.strictEqual((await (await patch(ownerS, offer.id, { note: 'yenə' })).json()).lead.lostReason, 'price');
  assert.strictEqual((await (await patch(ownerS, offer.id, { status: 'in_progress', lostReason: 'dates' })).json()).lead.lostReason, null);

  // Eyni agentliyin MENECERİ və başqa agentliyin admini → 403
  for (const u of ['sitemanager1', 'otheradmin1']) {
    const s = await login(srv.base, u, 'Test-Parol-Uzun-2026');
    assert.strictEqual(s.body.siteAdmin, false);
    assert.strictEqual((await client(srv.base, s).get('/api/b2b/leads?scope=site')).status, 403);
    assert.strictEqual((await patch(s, offer.id, { status: 'sold' })).status, 403);
  }
  // Girişsiz → 401
  assert.strictEqual((await fetch(`${srv.base}/api/b2b/leads?scope=site`)).status, 401);
});
