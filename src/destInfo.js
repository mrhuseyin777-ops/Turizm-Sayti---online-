// İstiqamət haqqında qısa məlumat (Etstur / Tourvisor / Otpusk-dakı "viza · uçuş · saat · valyuta · hava" kartı).
// Azərbaycan vətəndaşı (ümumvətəndaş pasportu) üçündür. Viza qaydaları dəyişə bilər — hər kartda "yoxlanılıb" tarixi və
// rəsmi mənbəni yoxlamaq xəbərdarlığı göstərilir. Temperatur: ayın orta maksimumu (təxmini, °C).
const { destinations } = require('./data/catalog');

const CHECKED = '2026-12';

// viza: kind = free | arrival | check (mənbələr ziddiyyətlidir — menecer dəqiqləşdirir) | none (daxili); days = müddət
// Yoxlama (2026-12): Türkiyə 90 gün vizasız + Azərbaycandan birbaşa səfərdə biometrik ŞV (DMX, 01.04.2021 protokolu);
// Gürcüstan 1 il vizasız; Maldiv gəlişdə pulsuz 30 gün + IMUGA 96 saat (ABŞ DD). BƏƏ və Misir (Sinay möhürü) üzrə
// mənbələr bir-birinə ziddir — kartda qəti cavab yox, "dəqiqləşdirin" göstərilir.
const COUNTRY = {
  'Türkiyə': {
    visa: { kind: 'free', days: 90, note: 'visa_tr' }, tz: -1, currency: 'TRY', plug: 'C/F · 230V', lang: 'tr',
  },
  'BƏƏ': {
    visa: { kind: 'check', note: 'visa_ae' }, tz: 0, currency: 'AED', plug: 'G · 230V', lang: 'ar',
  },
  'Misir': {
    visa: { kind: 'arrival', note: 'visa_eg' }, tz: -2, tzSummer: -1, currency: 'EGP', plug: 'C/F · 220V', lang: 'ar',
  },
  'Gürcüstan': {
    visa: { kind: 'free', days: 365, note: 'visa_ge' }, tz: 0, currency: 'GEL', plug: 'C/F · 220V', lang: 'ka',
  },
  'Maldiv': {
    visa: { kind: 'arrival', days: 30, note: 'visa_mv' }, tz: 1, currency: 'USD', plug: 'D/G · 230V', lang: 'dv',
  },
  'Azərbaycan': { visa: { kind: 'none' }, tz: 0, currency: 'AZN', plug: 'C/F · 220V', lang: 'az' },
};

// Bakıdan təxmini birbaşa uçuş (dəq.) və ya avtomobillə yol (dəq.); temperatur 12 ay üzrə
const PLACE = {
  antalya: { fly: 190, temp: [15, 16, 18, 21, 25, 30, 34, 34, 31, 26, 21, 17], sea: [17, 17, 17, 18, 21, 24, 27, 28, 27, 24, 21, 18] },
  alanya: { fly: 200, temp: [16, 16, 18, 21, 25, 29, 32, 33, 31, 27, 22, 18], sea: [18, 17, 17, 19, 21, 25, 28, 29, 28, 25, 22, 19] },
  kemer: { fly: 195, temp: [14, 15, 17, 20, 24, 29, 33, 33, 30, 25, 20, 16], sea: [17, 17, 17, 18, 21, 24, 27, 28, 27, 24, 21, 18] },
  side: { fly: 195, temp: [15, 16, 18, 21, 25, 30, 33, 34, 31, 26, 21, 17], sea: [17, 17, 17, 18, 21, 24, 27, 28, 27, 24, 21, 18] },
  bodrum: { fly: 220, temp: [15, 15, 17, 21, 25, 30, 33, 33, 30, 25, 20, 16], sea: [16, 16, 16, 17, 19, 22, 24, 25, 24, 22, 19, 17] },
  istanbul: { fly: 200, temp: [9, 9, 12, 16, 21, 26, 28, 29, 25, 20, 15, 11] },
  dubai: { fly: 180, temp: [24, 25, 28, 33, 38, 40, 41, 41, 39, 35, 30, 26], sea: [22, 21, 23, 25, 28, 31, 32, 33, 32, 30, 27, 24] },
  sharm: { fly: 270, temp: [22, 23, 26, 30, 34, 37, 38, 38, 36, 32, 27, 23], sea: [22, 21, 22, 23, 25, 27, 28, 28, 28, 27, 25, 23] },
  batumi: { fly: 120, temp: [10, 11, 13, 17, 21, 25, 28, 28, 25, 21, 16, 12], sea: [11, 10, 10, 12, 16, 22, 25, 26, 24, 20, 16, 13] },
  tbilisi: { fly: 70, temp: [6, 8, 13, 18, 24, 28, 31, 31, 26, 20, 13, 8] },
  maldives: { fly: 330, temp: [30, 30, 31, 32, 31, 31, 30, 30, 30, 30, 30, 30], sea: [28, 28, 29, 30, 30, 29, 29, 28, 28, 28, 28, 28] },
  qabala: { drive: 210, temp: [5, 6, 11, 17, 22, 27, 30, 29, 25, 18, 12, 7] },
  shahdag: { drive: 180, ski: [1, 2, 3, 12], temp: [-2, -1, 3, 9, 14, 18, 21, 21, 17, 11, 5, 0] },
  sheki: { drive: 270, temp: [5, 6, 11, 17, 22, 27, 30, 29, 25, 18, 12, 7] },
  lankaran: { drive: 240, temp: [8, 9, 12, 17, 23, 28, 31, 30, 26, 20, 15, 10], sea: [8, 7, 8, 11, 17, 23, 26, 27, 24, 19, 14, 10] },
  baku: { drive: 0, temp: [7, 7, 10, 16, 22, 27, 31, 30, 26, 20, 14, 9], sea: [7, 6, 7, 10, 16, 22, 25, 26, 23, 18, 13, 9] },
  naftalan: { drive: 270, temp: [6, 8, 13, 19, 25, 30, 33, 32, 27, 20, 13, 8] },
};

class InfoError extends Error {}

function destInfo(id, monthRaw) {
  const d = destinations.find((x) => x.id === String(id || ''));
  if (!d) throw new InfoError('İstiqamət tapılmadı');
  const c = COUNTRY[d.country];
  const p = PLACE[d.id];
  if (!c || !p) throw new InfoError('İstiqamət tapılmadı');
  let month = Number.parseInt(monthRaw, 10);
  if (!(month >= 1 && month <= 12)) month = new Date().getMonth() + 1;
  // Misir: aprel sonu – oktyabr sonu yay vaxtı (UTC+3)
  const tz = c.tzSummer != null && month >= 5 && month <= 10 ? c.tzSummer : c.tz;
  return {
    id: d.id, name: d.name, country: d.country, domestic: d.region === 'domestic', month,
    visa: c.visa, tz, currency: c.currency, plug: c.plug,
    flyMin: p.fly || null, driveMin: p.drive != null ? p.drive : null,
    temp: p.temp[month - 1], sea: p.sea ? p.sea[month - 1] : null,
    // ən rahat aylar — çimərlik: dəniz ≥ 24° və hava ≤ 36° (Dubayın 41°-li yayı daxil deyil); digərləri: 18–28° hava
    bestMonths: p.temp.map((x, i) => {
      const ok = p.sea ? p.sea[i] >= 24 && x <= 36 : x >= 18 && x <= 28;
      return ok ? i + 1 : 0;
    }).filter(Boolean).concat(p.ski || []).sort((a, b) => a - b),
    checked: CHECKED,
  };
}

module.exports = { destInfo, InfoError, PLACE, COUNTRY };
