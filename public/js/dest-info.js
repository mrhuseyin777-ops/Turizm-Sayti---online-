// İstiqamət kartı: viza (Azərbaycan pasportu), uçuş / yol müddəti, saat fərqi, valyuta, hava və dəniz, ən yaxşı aylar.
// API: GET /api/destinations/:id/info?month=. İstifadə: DestInfo.load(el, destinationId, 'YYYY-MM-DD').
// Bütün dinamik mətn esc() ilə (CSP: inline JS yox). Viza məlumatı dəyişə bilər — kartda xəbərdarlıq var.
Object.assign(I18N.az, {
  di_title: '{name} haqqında', di_visa: 'Viza', di_fly: 'Uçuş', di_drive: 'Yol', di_tz: 'Saat', di_cur: 'Valyuta', di_weather: 'Hava', di_sea: 'dəniz',
  di_visa_free: 'Vizasız · {d} günə qədər', di_visa_arrival: 'Gəlişdə viza', di_visa_arrival_d: 'Gəlişdə pulsuz · {d} gün', di_visa_evisa: 'Əvvəlcədən viza (e-viza)', di_visa_none: 'Lazım deyil (ölkə daxili)',
  visa_tr: 'Pasportun gəlişdən sonra ən az 150 gün etibarlı olması tələb olunur.',
  visa_ae: 'Vizanı adətən aviaşirkət, otel və ya turoperator rəsmiləşdirir — menecerimiz kömək edər.',
  visa_eg: 'Şarm-əl-Şeyx: Sinay bölgəsində 15 günədək qalış üçün möhür kifayət edə bilər; Qahirə/Luksor səfəri üçün viza lazımdır.',
  visa_ge: 'Pasport kifayətdir.',
  visa_mv: 'Uçuşdan 96 saat əvvəl onlayn IMUGA formu doldurulmalıdır; geri bilet və otel bronu yoxlanılır.',
  di_tz_same: 'Bakı ilə eyni', di_tz_diff: 'Bakıdan {n} saat', di_h: '~{h} s {m} dəq', di_h0: '~{h} saat', di_city: 'şəhərdə',
  di_best: 'Ən yaxşı aylar: {m}', di_note: 'Məlumat {d} tarixində yoxlanılıb, dəyişə bilər. Səfərdən əvvəl viza qaydalarını rəsmi mənbədən (konsulluq) yoxlayın.',
  di_months: 'Yan,Fev,Mar,Apr,May,İyn,İyl,Avq,Sen,Okt,Noy,Dek',
});
Object.assign(I18N.en, {
  di_title: 'About {name}', di_visa: 'Visa', di_fly: 'Flight', di_drive: 'Drive', di_tz: 'Time', di_cur: 'Currency', di_weather: 'Weather', di_sea: 'sea',
  di_visa_free: 'Visa-free · up to {d} days', di_visa_arrival: 'Visa on arrival', di_visa_arrival_d: 'Free on arrival · {d} days', di_visa_evisa: 'Visa in advance (e-visa)', di_visa_none: 'Not needed (domestic)',
  visa_tr: 'Passport must be valid for at least 150 days after arrival.',
  visa_ae: 'The visa is usually arranged by the airline, hotel or tour operator — our manager will help.',
  visa_eg: 'Sharm el-Sheikh: a free Sinai stamp may suffice for stays up to 15 days; a visa is needed for trips to Cairo/Luxor.',
  visa_ge: 'A passport is enough.',
  visa_mv: 'Fill in the online IMUGA form within 96 hours before the flight; return ticket and hotel booking are checked.',
  di_tz_same: 'Same as Baku', di_tz_diff: '{n} h from Baku', di_h: '~{h} h {m} min', di_h0: '~{h} h', di_city: 'in town',
  di_best: 'Best months: {m}', di_note: 'Checked in {d}; rules may change. Verify visa requirements with an official source (consulate) before travelling.',
  di_months: 'Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec',
});
Object.assign(I18N.ru, {
  di_title: 'О направлении: {name}', di_visa: 'Виза', di_fly: 'Перелёт', di_drive: 'Дорога', di_tz: 'Время', di_cur: 'Валюта', di_weather: 'Погода', di_sea: 'море',
  di_visa_free: 'Без визы · до {d} дней', di_visa_arrival: 'Виза по прилёте', di_visa_arrival_d: 'Бесплатно по прилёте · {d} дней', di_visa_evisa: 'Виза заранее (e-visa)', di_visa_none: 'Не нужна (внутри страны)',
  visa_tr: 'Паспорт должен быть действителен не менее 150 дней после въезда.',
  visa_ae: 'Визу обычно оформляет авиакомпания, отель или туроператор — менеджер поможет.',
  visa_eg: 'Шарм-эль-Шейх: для отдыха до 15 дней на Синае может хватить бесплатного штампа; для поездки в Каир/Луксор нужна виза.',
  visa_ge: 'Достаточно паспорта.',
  visa_mv: 'За 96 часов до вылета нужно заполнить онлайн-форму IMUGA; проверяют обратный билет и бронь отеля.',
  di_tz_same: 'Как в Баку', di_tz_diff: '{n} ч от Баку', di_h: '~{h} ч {m} мин', di_h0: '~{h} ч', di_city: 'в городе',
  di_best: 'Лучшие месяцы: {m}', di_note: 'Проверено: {d}; правила могут меняться. Перед поездкой уточните визовые требования в официальном источнике (консульство).',
  di_months: 'Янв,Фев,Мар,Апр,Май,Июн,Июл,Авг,Сен,Окт,Ноя,Дек',
});

window.DestInfo = (function () {
  const cache = new Map();
  let seq = 0;
  const dur = (min) => (min % 60 ? t('di_h', { h: Math.floor(min / 60), m: min % 60 }) : t('di_h0', { h: min / 60 }));
  // ardıcıl ayları "May–Okt" kimi qruplaşdırır
  function monthsText(list) {
    const names = t('di_months').split(',');
    const out = [];
    let i = 0;
    while (i < list.length) {
      let j = i;
      while (j + 1 < list.length && list[j + 1] === list[j] + 1) j++;
      out.push(i === j ? names[list[i] - 1] : `${names[list[i] - 1]}–${names[list[j] - 1]}`);
      i = j + 1;
    }
    return out.join(', ');
  }
  function visaText(v) {
    if (v.kind === 'free') return t('di_visa_free', { d: v.days });
    if (v.kind === 'arrival') return v.days ? t('di_visa_arrival_d', { d: v.days }) : t('di_visa_arrival');
    if (v.kind === 'evisa') return t('di_visa_evisa');
    return t('di_visa_none');
  }
  function html(d) {
    const cell = (icon, k, v, cls = '') => `<div class="di-cell${cls}"><span aria-hidden="true">${icon}</span><div><small>${esc(t(k))}</small><b>${esc(v)}</b></div></div>`;
    const cells = [
      cell('🛂', 'di_visa', visaText(d.visa), d.visa.kind === 'evisa' ? ' warn' : d.visa.kind === 'free' || d.visa.kind === 'none' ? ' ok' : ''),
      d.flyMin ? cell('✈️', 'di_fly', dur(d.flyMin)) : d.driveMin ? cell('🚗', 'di_drive', dur(d.driveMin)) : '',
      d.domestic ? '' : cell('🕐', 'di_tz', d.tz ? t('di_tz_diff', { n: d.tz > 0 ? `+${d.tz}` : String(d.tz) }) : t('di_tz_same')),
      d.domestic ? '' : cell('💱', 'di_cur', d.currency),
      cell('☀️', 'di_weather', `${d.temp > 0 ? '+' : ''}${d.temp}°${d.sea != null ? ` · ${t('di_sea')} +${d.sea}°` : ''} (${t('di_months').split(',')[d.month - 1]})`),
    ].join('');
    const visaNote = d.visa.note ? `<p class="di-visa-note">🛂 ${esc(t(d.visa.note))}</p>` : '';
    return `<div class="dest-info"><h3>📍 ${esc(t('di_title', { name: d.name }))}</h3><div class="di-grid">${cells}</div>
      ${visaNote}${d.bestMonths.length && d.bestMonths.length < 12 ? `<p class="small muted">🌤 ${esc(t('di_best', { m: monthsText(d.bestMonths) }))}</p>` : ''}
      ${d.domestic ? '' : `<p class="small muted di-note">${esc(t('di_note', { d: d.checked }))}</p>`}</div>`;
  }
  async function load(el, id, date) {
    if (!el) return;
    const my = ++seq;
    if (!id) { el.hidden = true; el.innerHTML = ''; return; }
    const month = date && /^\d{4}-\d{2}/.test(date) ? Number(date.slice(5, 7)) : '';
    const key = `${id}|${month}`;
    try {
      let d = cache.get(key);
      if (!d) { d = await api(`/api/destinations/${encodeURIComponent(id)}/info`, month ? { month } : {}); cache.set(key, d); }
      if (my !== seq) return;
      el.innerHTML = html(d);
      el.dataset.key = key;
      el.hidden = false;
    } catch {
      if (my === seq) { el.hidden = true; el.innerHTML = ''; }
    }
  }
  // dil dəyişəndə yenidən çək (keş var — şəbəkə sorğusu olmur)
  document.addEventListener('langchange', () => {
    document.querySelectorAll('[data-dest-info]').forEach((el) => {
      if (el.dataset.key && !el.hidden) { const [id, m] = el.dataset.key.split('|'); load(el, id, m ? `2000-${String(m).padStart(2, '0')}` : ''); }
    });
  });
  return { load, html };
})();
