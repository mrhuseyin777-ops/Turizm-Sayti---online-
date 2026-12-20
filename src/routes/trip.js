// "Səyahət qur" (B2C): aviabilet + otel + avtomobil bir yerdə. Məntiq: src/trip.js
//   GET  /api/trip/plan      → variantlar (ucuzdan bahalıya) + ən ucuz cəmi
//   POST /api/trip/requests  → bir müraciət (qiymətlər serverdə yenidən hesablanır) → statusUrl
const express = require('express');
const { plan, dateOptions, TripError } = require('../trip');
const { destInfo, InfoError } = require('../destInfo');
const { InputError, createTripLead } = require('../leads');
const { rateLimit } = require('../security/rateLimit');
const { honeypot } = require('../security/http');

const router = express.Router();

router.get('/api/trip/plan', rateLimit({ name: 'trip-plan', windowMs: 60 * 1000, max: 30 }), async (req, res, next) => {
  try {
    res.json(await plan(req.query));
  } catch (e) {
    if (e instanceof TripError) return res.status(400).json({ error: e.message });
    next(e);
  }
});

router.get('/api/trip/dates', rateLimit({ name: 'trip-dates', windowMs: 60 * 1000, max: 15 }), async (req, res, next) => {
  try {
    res.json(await dateOptions(req.query));
  } catch (e) {
    if (e instanceof TripError) return res.status(400).json({ error: e.message });
    next(e);
  }
});

// İstiqamət kartı: viza, uçuş/yol müddəti, saat fərqi, valyuta, hava/dəniz (src/destInfo.js)
router.get('/api/destinations/:id/info', rateLimit({ name: 'dest-info', windowMs: 60 * 1000, max: 60 }), (req, res) => {
  try {
    res.set('Cache-Control', 'public, max-age=3600');
    res.json(destInfo(req.params.id, req.query.month));
  } catch (e) {
    if (e instanceof InfoError) return res.status(404).json({ error: e.message });
    throw e;
  }
});

router.post('/api/trip/requests', rateLimit({ name: 'trip-req', windowMs: 10 * 60 * 1000, max: 10, message: 'Çox sayda müraciət. Bir az sonra yenidən cəhd edin.' }), honeypot, async (req, res, next) => {
  try {
    const lead = await createTripLead(req.body);
    res.status(201).json({ ok: true, id: lead.id, total: lead.item.clientPrice, statusUrl: `/r/${lead.statusToken}` });
  } catch (e) {
    if (e instanceof InputError) return res.status(400).json({ error: e.message });
    next(e);
  }
});

module.exports = router;
