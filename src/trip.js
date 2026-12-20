// "Səyahət qur" (B2C): bir axtarışda aviabilet + otel + avtomobil, bir müraciətlə bron.
//
// GET  /api/trip/plan?destinationId&checkIn&nights&adults&childAges&from=GYD&parts=flight,hotel,car,transfer
// GET  /api/trip/dates?... → eyni paket gediş ±3 gün ("yaxın tarixlərdə daha ucuz")
//   → hər hissə üçün ən ucuzdan sıralanmış variantlar (default seçim = ən ucuz) və cəmi.
//   Avtomobil reysə uyğunlaşdırılır: hava limanında, reys enəndən 1 saat sonra götürülür, qayıdış reysindən
//   2 saat əvvəl qaytarılır. Reys yoxdursa (daxili istiqamət və ya hava limanı yoxdur) — otelə giriş/çıxış saatı.
// POST /api/trip/requests { query, flightId?, hotelId?, carId?, name, phone, note? }
//   → plan SERVERDƏ yenidən hesablanır, seçilmiş id-lər yalnız həmin plandakı variantlardan qəbul edilir,
//   qiymətlər klientdən götürülmür. Müraciət "Sayt müraciətləri" bölməsinə düşür (type = 'trip').
const { search } = require('./search');
const { searchFlights } = require('./flights/search');
const { searchRentals, searchTransfers } = require('./cars/search');
const { destinations } = require('./data/catalog');
const { providers } = require('./providers');
const { getAirport } = require('./flights/airports');
const { pointById, points } = require('./cars/locations');

class TripError extends Error {
  constructor(message) { super(message); this.name = 'TripError'; this.status = 400; }
}
const fail = (m) => { throw new TripError(m); };

// İstiqamət → uçuş üçün hava limanı (yoxdursa: avtomobil/qatarla gedilən daxili istiqamət)
const DEST_AIRPORT = {
  antalya: 'AYT', alanya: 'AYT', kemer: 'AYT', side: 'AYT', istanbul: 'IST', dubai: 'DXB', sharm: 'SSH',
  batumi: 'BUS', tbilisi: 'TBS', maldives: 'MLE', qabala: 'GBB', lankaran: 'LLK',
};
const PARTS = ['flight', 'hotel', 'car', 'transfer', 'insurance'];
const LIMIT = { flight: 6, hotel: 8, car: 6, transfer: 5 };
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const AIRPORT_RE = /^[A-Z]{3}$/;

const isoDay = (d) => d.toISOString().slice(0, 10);
const addDays = (iso, n) => { const d = new Date(`${iso}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return isoDay(d); };
const todayIso = () => isoDay(new Date());

function parseTripQuery(raw = {}) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const dest = destinations.find((d) => d.id === r.destinationId);
  if (!dest) fail('İstiqamət seçilməyib');
  if (!DATE_RE.test(String(r.checkIn || '')) || Number.isNaN(Date.parse(r.checkIn))) fail('Gediş tarixi düzgün deyil');
  if (r.checkIn < todayIso()) fail('Gediş tarixi keçmişdə ola bilməz');
  if (r.checkIn > addDays(todayIso(), 360)) fail('Tarix ən çox 1 il sonrası ola bilər');
  const nights = Number.parseInt(r.nights, 10);
  if (!Number.isInteger(nights) || nights < 1 || nights > 21) fail('Gecə sayı 1–21 olmalıdır');
  const adults = Number.parseInt(r.adults ?? '2', 10);
  if (!Number.isInteger(adults) || adults < 1 || adults > 8) fail('Böyüklər 1–8 nəfər olmalıdır');
  const childAges = typeof r.childAges === 'string' && r.childAges
    ? r.childAges.split(',').slice(0, 4).map((x) => Number.parseInt(x, 10)) : [];
  if (childAges.some((a) => !Number.isInteger(a) || a < 0 || a > 17)) fail('Uşaq yaşı 0–17 olmalıdır');
  const from = String(r.from || 'GYD').toUpperCase();
  if (!AIRPORT_RE.test(from) || !getAirport(from)) fail('Uçuş şəhəri tanınmadı');
  const parts = (typeof r.parts === 'string' ? r.parts.split(',') : ['flight', 'hotel', 'car']).filter((p) => PARTS.includes(p));
  if (!parts.length) fail('Ən azı bir xidmət seçin (bilet, otel və ya avtomobil)');
  return {
    destinationId: dest.id, destination: dest.name, country: dest.country, region: dest.region,
    checkIn: r.checkIn, nights, checkOut: addDays(r.checkIn, nights), adults, childAges, from, parts: [...new Set(parts)],
  };
}

const publicQuery = (q) => ({
  destinationId: q.destinationId, destination: q.destination, checkIn: q.checkIn, checkOut: q.checkOut, nights: q.nights,
  adults: q.adults, childAges: q.childAges.join(','), from: q.from, parts: q.parts.join(','),
});

// "2027-01-28T21:30" + dəqiqə → { date, time } (yerli saat, 30 dəqiqəyə yuvarlaqlaşdırılır)
function shiftLocal(local, minutes) {
  const t = Date.parse(`${local}:00Z`) + minutes * 60000;
  const d = new Date(Math.ceil(t / 1800000) * 1800000);
  return { date: isoDay(d), time: d.toISOString().slice(11, 16) };
}

const leg = (l) => (l ? {
  from: l.from, to: l.to, dep: l.dep, arr: l.arr, stops: l.stops, durationMin: l.durationMin,
  carriers: [...new Set((l.segments || []).map((s) => s.carrierName))],
  flightNos: (l.segments || []).map((s) => s.flightNo),
  selfTransfer: !!l.selfTransfer,
} : null);

async function flightPart(q) {
  const to = DEST_AIRPORT[q.destinationId];
  if (!to) return { available: false, reason: 'no_airport' };
  if (to === q.from) return { available: false, reason: 'same_city' };
  const children = q.childAges.filter((a) => a >= 2).length;
  const infants = q.childAges.filter((a) => a < 2).length;
  const r = await searchFlights({
    from: q.from, to, depart: q.checkIn, return: q.checkOut, trip: 'round', adults: String(q.adults),
    children: String(children), infants: String(infants), calendar: '0',
  });
  if (r.regulated) return { available: false, reason: 'regulated' };
  const options = (r.groups || [])
    .filter((g) => g.best && Number.isFinite(g.best.price))
    .sort((a, b) => a.best.price - b.best.price)
    .slice(0, LIMIT.flight)
    .map((g) => ({
      id: g.id, price: Math.round(g.best.price), currency: g.best.currency || 'AZN', source: g.best.sourceName,
      baggageKg: g.best.fare ? g.best.fare.checked || 0 : 0, refund: g.best.fare ? g.best.fare.refund : null,
      outbound: leg(g.outbound), inbound: leg(g.inbound),
    }));
  return { available: options.length > 0, reason: options.length ? null : 'no_results', to, options };
}

async function hotelPart(q) {
  const r = await search({
    type: 'hotel', destinationId: q.destinationId, checkIn: q.checkIn, checkInTo: q.checkIn, nights: String(q.nights), adults: String(q.adults),
    childAges: q.childAges.join(','), sort: 'price',
  });
  const options = (r.groups || [])
    .filter((g) => g.best && Number.isFinite(g.best.price) && g.best.checkIn === q.checkIn)
    .sort((a, b) => a.best.price - b.best.price)
    .slice(0, LIMIT.hotel)
    .map((g) => {
      const o = g.best;
      const prov = providers.find((p) => p.id === o.providerId);
      return {
        id: o.id, hotelId: g.itemId, name: g.name, stars: g.stars, rating: g.rating, district: g.district, tags: (g.tags || []).slice(0, 3),
        board: o.board, room: o.room, price: Math.round(o.price), currency: o.currency || 'AZN', operator: prov ? prov.name : '',
        operators: g.offerCount, freeCancelUntil: o.freeCancelUntil || null,
      };
    });
  return { available: options.length > 0, reason: options.length ? null : 'no_results', options };
}

async function carPart(q, flight) {
  const f = flight && flight.available ? flight.options[0] : null;
  let pickup;
  let dropoff;
  if (f && f.outbound && f.inbound) {
    pickup = shiftLocal(f.outbound.arr, 60);
    dropoff = shiftLocal(f.inbound.dep, -120);
  } else {
    pickup = { date: q.checkIn, time: '14:00' };
    dropoff = { date: q.checkOut, time: '11:00' };
  }
  if (`${dropoff.date}T${dropoff.time}` <= `${pickup.date}T${pickup.time}`) dropoff = { date: addDays(pickup.date, 1), time: pickup.time };
  const seats = q.adults + q.childAges.length;
  let r;
  try {
    r = await searchRentals({
      loc: q.destinationId, from: pickup.date, to: dropoff.date, fromTime: pickup.time, toTime: dropoff.time,
      minSeats: String(Math.min(seats, 9)), childSeats: String(Math.min(q.childAges.filter((a) => a < 12).length, 3)),
    });
  } catch {
    return { available: false, reason: 'no_location', pickup, dropoff };
  }
  const rows = [];
  for (const g of r.groups || []) {
    const o = (g.offers || []).filter((x) => x.price && Number.isFinite(x.price.total)).sort((a, b) => a.price.total - b.price.total)[0];
    if (!o) continue;
    rows.push({
      id: o.id, model: g.example || g.name, category: g.categoryLabel, icon: g.icon, seats: g.seats, bags: g.bags,
      transmission: g.transmission, company: o.companyName, price: Math.round(o.price.total), daily: o.price.daily,
      currency: o.currency || 'AZN', days: o.days, freeCancel: !!o.freeCancel, deposit: o.deposit, unlimitedKm: !!o.unlimitedKm,
    });
  }
  rows.sort((a, b) => a.price - b.price);
  const options = rows.slice(0, LIMIT.car);
  const point = r.query && r.query.pickup ? r.query.pickup.name : null;
  return { available: options.length > 0, reason: options.length ? null : 'no_results', pickup: { ...pickup, place: point }, dropoff: { ...dropoff, place: point }, options };
}

// Transfer: hava limanı → otel (gəliş) və otel → hava limanı (qayıdış), eyni sinif. Reys varsa onun saatlarına
// uyğun (enəndən 30 dəq sonra; uçuşdan 3 saat əvvəl), yoxdursa otelə giriş/çıxış saatı.
async function transferPart(q, flight) {
  const f = flight && flight.available ? flight.options[0] : null;
  const there = f ? shiftLocal(f.outbound.arr, 30) : { date: q.checkIn, time: '14:00' };
  const back = f ? shiftLocal(f.inbound.dep, -180) : { date: q.checkOut, time: '10:00' };
  const pax = Math.min(16, q.adults + q.childAges.length);
  // Başlanğıc: istiqamətin hava limanı (reysin endiyi); hava limanı yoxdursa (daxili) — uçuş şəhəri (Bakı və s.)
  const code = DEST_AIRPORT[q.destinationId];
  const fromCity = { GYD: 'baku-city', GNJ: 'naftalan-city' }[q.from];
  const serving = (points.find((p) => p.type === 'airport' && (p.serves || []).includes(q.destinationId)) || {}).id;
  const apt = code && pointById[`${code.toLowerCase()}-apt`] ? `${code.toLowerCase()}-apt` : serving;
  // Daxili istiqamət və reys yoxdur → uçuş şəhərindən maşınla (məs. Bakı → Şəki / Qəbələ)
  const start = q.region === 'domestic' && !f ? fromCity : apt;
  const end = pointById[`${q.destinationId}-city`] ? `${q.destinationId}-city` : null;
  if (!start || !end) return { available: false, reason: 'no_location' };
  let a;
  let b;
  try {
    [a, b] = await Promise.all([
      searchTransfers({ from: start, to: end, date: there.date, time: there.time, pax: String(pax) }),
      searchTransfers({ from: end, to: start, date: back.date, time: back.time, pax: String(pax) }),
    ]);
  } catch {
    return { available: false, reason: 'no_location' };
  }
  const backBy = new Map((b.groups || []).map((g) => [g.classId, g]));
  const options = [];
  for (const g of a.groups || []) {
    const r = backBy.get(g.classId);
    if (!g.best || !r || !r.best) continue;
    options.push({
      id: g.classId, label: g.label, example: g.example, capacity: g.capacity, bags: g.bags, vip: !!g.vip, recommended: !!g.recommended,
      company: g.best.companyName, companyBack: r.best.companyName, meetGreet: !!g.best.meetGreet, freeCancelHours: g.best.freeCancelHours,
      priceThere: g.best.price, priceBack: r.best.price, price: g.best.price + r.best.price, currency: 'AZN',
    });
  }
  options.sort((x, y) => x.price - y.price);
  return {
    available: options.length > 0, reason: options.length ? null : 'no_results',
    from: a.query.from ? a.query.from.name : null, to: a.query.to ? a.query.to.name : null, km: a.km, durationMin: a.durationMin,
    there, back, options: options.slice(0, LIMIT.transfer),
  };
}

// Səyahət sığortası (Jolly / Etstur / Coral-dakı kimi ödəniş addımında əlavə). DEMO tariflər:
// nəfər × gün (gecə + 1); 18 yaşadək uşaq 50%. Daxili istiqamətdə təklif olunmur.
const INSURANCE = [
  { id: 'ins-basic', tier: 'basic', medical: 30000, rate: 1.2, baggage: 0, delay: false, cancel: 0 },
  { id: 'ins-standard', tier: 'standard', medical: 50000, rate: 2, baggage: 500, delay: true, cancel: 0, recommended: true },
  { id: 'ins-plus', tier: 'plus', medical: 100000, rate: 3.4, baggage: 1000, delay: true, cancel: 3000 },
];
function insurancePart(q) {
  const dest = destinations.find((d) => d.id === q.destinationId);
  if (dest && dest.region === 'domestic') return { available: false, reason: 'domestic', options: [] };
  const days = q.nights + 1;
  const persons = q.adults + q.childAges.length * 0.5;
  const options = INSURANCE.map((o) => ({
    id: o.id, tier: o.tier, medical: o.medical, medicalCurrency: 'EUR', baggage: o.baggage, delay: o.delay, cancel: o.cancel,
    recommended: !!o.recommended, company: 'Partnyor sığorta (DEMO)', days,
    price: Math.ceil(o.rate * days * persons), currency: 'AZN',
  }));
  return { available: true, reason: null, days, options };
}

async function plan(raw) {
  const q = parseTripQuery(raw);
  const want = (p) => q.parts.includes(p);
  // Hissələrdən birinin xətası (məs. reys parametrləri uyğun deyil) bütün planı dayandırmır
  const safe = (fn) => fn().catch((e) => {
    if (e && ['ValidationError', 'QueryError'].includes(e.name)) return { available: false, reason: 'invalid', message: String(e.message).slice(0, 200) };
    throw e;
  });
  const [flight, hotel] = await Promise.all([
    want('flight') ? safe(() => flightPart(q)) : null,
    want('hotel') ? safe(() => hotelPart(q)) : null,
  ]);
  // Avtomobil və transfer yalnız alınan reysin saatlarına uyğunlaşır (reys alınmırsa — otel saatları)
  const [car, transfer] = await Promise.all([
    want('car') ? safe(() => carPart(q, flight)) : null,
    want('transfer') ? safe(() => transferPart(q, flight)) : null,
  ]);
  const out = { query: publicQuery(q), demo: true };
  if (want('flight')) out.flight = flight;
  if (want('hotel')) out.hotel = hotel;
  if (want('car')) out.car = car;
  if (want('transfer')) out.transfer = transfer;
  if (want('insurance')) out.insurance = insurancePart(q);
  const first = (p) => (p && p.available ? p.options[0].price : 0);
  out.cheapestTotal = first(out.flight) + first(out.hotel) + first(out.car) + first(out.transfer) + first(out.insurance);
  out.currency = 'AZN';
  // Xəbərdarlıqlar: reys gecə enirsə (otelə giriş növbəti gün) və s.
  out.notes = [];
  if (out.flight && out.flight.available) {
    const arr = out.flight.options[0].outbound.arr.slice(0, 10);
    if (arr > q.checkIn) out.notes.push('late_arrival');
  }
  if (out.flight && !out.flight.available) out.notes.push(`flight_${out.flight.reason}`);
  return out;
}

// Müraciət üçün: plan yenidən hesablanır, id-lər yalnız plandakı variantlardan
async function resolveSelection(body) {
  const b = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  const p = await plan(b.query);
  const pick = (part, id) => {
    if (id === undefined || id === null || id === '') return null;
    if (!p[part] || !p[part].available) fail('Seçilmiş xidmət artıq mövcud deyil, səhifəni yeniləyin');
    const o = p[part].options.find((x) => x.id === id);
    if (!o) fail('Seçilmiş variant artıq mövcud deyil, səhifəni yeniləyin');
    return o;
  };
  const flight = pick('flight', b.flightId);
  const hotel = pick('hotel', b.hotelId);
  const car = pick('car', b.carId);
  const transfer = pick('transfer', b.transferId);
  const insurance = pick('insurance', b.insuranceId);
  if (!flight && !hotel && !car && !transfer && !insurance) fail('Ən azı bir xidmət seçin');
  const q = p.query;
  const parts = [];
  if (flight) {
    parts.push({
      kind: 'flight', price: flight.price,
      label: `${flight.outbound.from} → ${flight.outbound.to} ${flight.outbound.dep.replace('T', ' ')} · ${flight.inbound.from} → ${flight.inbound.to} ${flight.inbound.dep.replace('T', ' ')}`,
      detail: `${flight.outbound.carriers.join(', ')} · ${flight.outbound.flightNos.join('/')} · baqaj ${flight.baggageKg} kq · ${flight.source}`,
    });
  }
  if (hotel) {
    parts.push({
      kind: 'hotel', price: hotel.price, hotelId: hotel.hotelId, offerId: hotel.id,
      label: `${hotel.name}${hotel.stars ? ` ${hotel.stars}★` : ''}`, detail: `${hotel.room || ''} · ${hotel.board || ''} · ${hotel.operator}`,
    });
  }
  if (car) {
    const cp = p.car;
    parts.push({
      kind: 'car', price: car.price,
      label: `${car.model} (${car.category})`, detail: `${car.company} · ${cp.pickup.date} ${cp.pickup.time} → ${cp.dropoff.date} ${cp.dropoff.time} · ${cp.pickup.place || ''}`,
    });
  }
  if (transfer) {
    const tp = p.transfer;
    parts.push({
      kind: 'transfer', price: transfer.price,
      label: `${transfer.label} (${transfer.capacity} yer) · ${tp.from || ''} ⇄ ${tp.to || ''}`,
      detail: `${transfer.company} · gəliş ${tp.there.date} ${tp.there.time} (${transfer.priceThere} ₼) · qayıdış ${tp.back.date} ${tp.back.time} (${transfer.priceBack} ₼)`,
    });
  }
  if (insurance) {
    const TIER = { basic: 'Əsas', standard: 'Standart', plus: 'Plus (ləğv daxil)' };
    parts.push({
      kind: 'insurance', price: insurance.price,
      label: `Səyahət sığortası — ${TIER[insurance.tier]}`,
      detail: `tibbi ${insurance.medical.toLocaleString('en').replace(/,/g, ' ')} € · ${insurance.days} gün${insurance.baggage ? ` · baqaj ${insurance.baggage} €` : ''}${insurance.cancel ? ` · səfərin ləğvi ${insurance.cancel} ₼-dək` : ''} · ${insurance.company}`,
    });
  }
  const total = parts.reduce((s, x) => s + x.price, 0);
  const pax = `${q.adults}+${q.childAges ? q.childAges.split(',').filter(Boolean).length : 0}`;
  const item = {
    kind: 'trip', name: hotel ? hotel.name : `${q.destination} səyahəti`, destination: q.destination, checkIn: q.checkIn, nights: q.nights,
    board: hotel ? hotel.board : '', clientPrice: total, currency: 'AZN', providerName: hotel ? hotel.operator : '', parts, pax, from: q.from,
    hotelId: hotel ? hotel.hotelId : null,
  };
  const icons = { flight: '✈️', hotel: '🏨', car: '🚗', transfer: '🚐', insurance: '🛡' };
  const context = `${parts.map((x) => icons[x.kind]).join('')} ${q.destination} · ${q.checkIn} · ${q.nights} gecə · ${pax}`.slice(0, 300);
  return { item, context, total };
}

// "Yaxın tarixlərdə daha ucuz": eyni paket gediş ±3 gün üçün (keçmiş günlər atılır). Yalnız bütün seçilmiş
// hissələr mövcud olan tarixlər; cəm hər hissənin ən ucuz variantıdır.
async function dateOptions(raw) {
  const q = parseTripQuery(raw);
  const days = [];
  for (let d = -3; d <= 3; d++) {
    const ci = addDays(q.checkIn, d);
    if (ci < todayIso()) continue;
    days.push(ci);
  }
  const res = await Promise.all(days.map(async (ci) => {
    try {
      const p = await plan({ ...raw, checkIn: ci });
      const ok = q.parts.every((part) => p[part] && p[part].available);
      return ok ? { checkIn: ci, total: p.cheapestTotal } : { checkIn: ci, total: null };
    } catch { return { checkIn: ci, total: null }; }
  }));
  const priced = res.filter((x) => x.total != null);
  const min = priced.length ? Math.min(...priced.map((x) => x.total)) : null;
  return { checkIn: q.checkIn, days: res.map((x) => ({ ...x, cheapest: x.total != null && x.total === min })) };
}

module.exports = { plan, dateOptions, parseTripQuery, resolveSelection, TripError, DEST_AIRPORT };
