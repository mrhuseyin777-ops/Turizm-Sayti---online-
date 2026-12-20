// "Səyahət qur" (B2C): bilet + otel + avtomobil bir axtarışda, bir müraciətdə. API: /api/trip/plan, /api/trip/requests.
// Bütün dinamik mətn esc() ilə yazılır (CSP: inline JS yox). Qiymət serverdə yenidən hesablanır.
Object.assign(I18N.az, {
  trip_hero_title: 'Bütün səyahət — bir yerdə',
  trip_hero_sub: 'Aviabilet, otel və avtomobil — bir axtarış, bir müraciət. Ən ucuz variantları özümüz birləşdiririk.',
  trip_step1: 'Hara və nə vaxt', trip_step2: 'Ən ucuz paket hazırdır — istəsən dəyiş', trip_step3: 'Bir düymə ilə bron',
  trip_p_flight: 'Aviabilet', trip_p_hotel: 'Otel', trip_p_car: 'Avtomobil icarəsi', trip_p_transfer: 'Transfer', trip_p_insurance: 'Sığorta', trip_sec_insurance: 'Səyahət sığortası', trip_ins_basic: 'Əsas', trip_ins_standard: 'Standart', trip_ins_plus: 'Plus — səfərin ləğvi daxil', trip_ins_med: 'Tibbi xərclər {n} €-dək · {d} gün', trip_ins_bag: 'baqaj {n} €', trip_ins_delay: 'reys gecikməsi', trip_ins_cancel: 'səfərin ləğvi {n}-dək (xəstəlik, viza imtinası)', trip_ins_note: 'DEMO: tariflər nümunədir. Polis menecer təsdiqindən sonra e-poçt/WhatsApp ilə göndərilir; dəqiq şərtlər polisdə göstərilir.', trip_n_domestic: 'Ölkə daxili səyahət üçün sığorta tələb olunmur.',
  trip_sec_transfer: 'Transfer (hava limanı ⇄ otel)', trip_tr_meta: '{cap} nəfər · {bags} çamadan · {company}', trip_tr_way: '📍 {from} ⇄ {to} · ~{km} km', trip_tr_when: 'Gəliş {a} ({pa}) · qayıdış {b} ({pb})', trip_tr_meet: 'adla qarşılama', trip_tr_cancel: 'pulsuz ləğv {h} saat əvvəlinə qədər', trip_tr_sync: 'Transfer reysinizə uyğunlaşdırılıb.', trip_recommended: 'Tövsiyə',
  trip_dates_t: '📅 Yaxın tarixlərdə eyni paket:', trip_dates_cheaper: '{n} ucuz', trip_inst: '💳 Taksitlə: ayda ~{m} ({n} ay, faizsiz)', trip_fc: '✓ Otel: pulsuz ləğv {d}-dək', trip_n_no_location: 'Bu istiqamət üçün transfer tapılmadı.',
  trip_from: 'Haradan', trip_to: 'Hara', trip_to_ph: 'Ölkə, şəhər və ya otel', trip_date: 'Gediş', trip_nights: 'Gecə', trip_adults: 'Böyüklər', trip_children: 'Uşaqlar',
  trip_go: 'Səyahəti qur', trip_loading: 'Bütün şirkətlər yoxlanılır…', trip_err_dest: 'İstiqaməti siyahıdan seçin', trip_err_parts: 'Ən azı bir xidmət seçin',
  trip_intro1: 'Bilet, otel və avtomobili ayrı-ayrı saytlarda axtarmağa ehtiyac yoxdur — hamısı bir səhifədə.',
  trip_intro2: 'Hər hissədə ən ucuz variant avtomatik seçilir. İstəsəniz bir kliklə dəyişin.',
  trip_intro3: 'Bir müraciət göndərin — menecerimiz bütün bronları sizin üçün təsdiqləyir.',
  trip_demo: 'DEMO: qiymətlər nümunədir. Real inteqrasiyadan sonra aviaşirkət, operator və icarə şirkətlərinin canlı qiymətləri göstəriləcək.',
  trip_sec_flight: 'Aviabilet', trip_sec_hotel: 'Otel', trip_sec_car: 'Avtomobil',
  trip_cheapest: 'Ən ucuz', trip_selected: 'Seçildi', trip_choose: 'Seç', trip_more: 'Digər variantlar ({n})', trip_less: 'Gizlət', trip_skip: 'Lazım deyil', trip_add: 'Əlavə et',
  trip_skipped: 'Bu xidmət paketə daxil deyil.',
  trip_direct: 'birbaşa', trip_stops: '{n} keçid', trip_bag: 'baqaj {n} kq', trip_nobag: 'yalnız əl yükü', trip_self: 'öz transferi',
  trip_there: 'Gediş', trip_back: 'Qayıdış', trip_dur: '{h} s {m} dəq',
  trip_hotel_meta: '{room} · {board}', trip_ops: '{n} təklif müqayisə edildi', trip_free_cancel: 'Pulsuz ləğv {d}-dək',
  trip_car_meta: '{seats} yer · {tr} · {company}', trip_car_days: '{n} gün · {d} ₼/gün', trip_unlim: 'limitsiz km', trip_car_free: 'pulsuz ləğv',
  trip_car_when: '📍 {place}: {from} → {to}', trip_car_sync: 'Avtomobil reysinizə uyğunlaşdırılıb: enəndən sonra götürülür, uçuşdan əvvəl qaytarılır.',
  tr_automatic: 'avtomat', tr_manual: 'mexaniki',
  trip_n_late: '🌙 Reys gecə enir — otelə giriş saatını menecerimiz otellə razılaşdıracaq.',
  trip_n_no_airport: '🚗 Bu istiqamətə reys yoxdur — avtomobil və ya transferlə gedilir.',
  trip_n_same_city: 'ℹ️ Uçuş şəhəri ilə istiqamət eynidir — aviabilet lazım deyil.',
  trip_n_regulated: 'ℹ️ Bu marşrutda aviabilet qiyməti yalnız menecer vasitəsilə təsdiqlənir.',
  trip_n_none: 'Uyğun variant tapılmadı. Tarixi və ya parametrləri dəyişin.',
  trip_sum_title: 'Səyahətiniz', trip_sum_total: 'Cəmi', trip_sum_pp: 'nəfərə ~{p}', trip_book: 'Bron et', trip_sum_empty: 'Xidmət seçilməyib',
  trip_sum_safe: '✓ İndi ödəniş yoxdur — menecer qiyməti təsdiqləyəndən sonra', trip_share: '🔗 Linki paylaş', trip_copied: 'Link kopyalandı',
  trip_book_title: 'Səyahəti bron et', trip_book_hint: 'Menecerimiz 15 dəqiqə ərzində (iş saatlarında) WhatsApp və ya zənglə əlaqə saxlayacaq.',
  trip_ok_title: 'Müraciət qəbul edildi! 🎉', trip_ok_text: 'Səyahət paketiniz menecerə göndərildi. Statusu bu linkdən izləyə bilərsiniz:', trip_ok_link: 'Müraciətin statusu',
  trip_pax: '{a} böyük', trip_pax_c: '{a} böyük, {c} uşaq',
});
Object.assign(I18N.en, {
  trip_hero_title: 'Your whole trip — in one place',
  trip_hero_sub: 'Flights, hotel and car — one search, one request. We combine the cheapest options for you.',
  trip_step1: 'Where and when', trip_step2: 'Cheapest package is ready — change anything', trip_step3: 'Book with one button',
  trip_p_flight: 'Flights', trip_p_hotel: 'Hotel', trip_p_car: 'Car rental', trip_p_transfer: 'Transfer', trip_p_insurance: 'Insurance', trip_sec_insurance: 'Travel insurance', trip_ins_basic: 'Basic', trip_ins_standard: 'Standard', trip_ins_plus: 'Plus — trip cancellation included', trip_ins_med: 'Medical up to €{n} · {d} days', trip_ins_bag: 'baggage €{n}', trip_ins_delay: 'flight delay', trip_ins_cancel: 'trip cancellation up to {n} (illness, visa refusal)', trip_ins_note: 'DEMO: sample rates. The policy is sent by e-mail/WhatsApp after manager confirmation; exact terms are stated in the policy.', trip_n_domestic: 'No insurance needed for domestic trips.',
  trip_sec_transfer: 'Transfer (airport ⇄ hotel)', trip_tr_meta: '{cap} people · {bags} suitcases · {company}', trip_tr_way: '📍 {from} ⇄ {to} · ~{km} km', trip_tr_when: 'Arrival {a} ({pa}) · return {b} ({pb})', trip_tr_meet: 'meet & greet', trip_tr_cancel: 'free cancellation up to {h} h before', trip_tr_sync: 'The transfer is matched to your flight.', trip_recommended: 'Recommended',
  trip_dates_t: '📅 Same package on nearby dates:', trip_dates_cheaper: '{n} cheaper', trip_inst: '💳 In installments: ~{m}/month ({n} months, 0%)', trip_fc: '✓ Hotel: free cancellation until {d}', trip_n_no_location: 'No transfer found for this destination.',
  trip_from: 'From', trip_to: 'To', trip_to_ph: 'Country, city or hotel', trip_date: 'Departure', trip_nights: 'Nights', trip_adults: 'Adults', trip_children: 'Children',
  trip_go: 'Build my trip', trip_loading: 'Checking all companies…', trip_err_dest: 'Choose a destination from the list', trip_err_parts: 'Choose at least one service',
  trip_intro1: 'No need to search flights, hotels and cars on different sites — everything is on one page.',
  trip_intro2: 'The cheapest option is picked for each part automatically. Change it with one click.',
  trip_intro3: 'Send one request — our manager confirms all bookings for you.',
  trip_demo: 'DEMO: prices are samples. Live prices from airlines, operators and rental companies will appear after integration.',
  trip_sec_flight: 'Flights', trip_sec_hotel: 'Hotel', trip_sec_car: 'Car',
  trip_cheapest: 'Cheapest', trip_selected: 'Selected', trip_choose: 'Choose', trip_more: 'Other options ({n})', trip_less: 'Hide', trip_skip: 'Not needed', trip_add: 'Add',
  trip_skipped: 'This service is not included.',
  trip_direct: 'direct', trip_stops: '{n} stop(s)', trip_bag: 'bag {n} kg', trip_nobag: 'hand luggage only', trip_self: 'self-transfer',
  trip_there: 'Outbound', trip_back: 'Return', trip_dur: '{h}h {m}m',
  trip_hotel_meta: '{room} · {board}', trip_ops: '{n} offers compared', trip_free_cancel: 'Free cancellation until {d}',
  trip_car_meta: '{seats} seats · {tr} · {company}', trip_car_days: '{n} days · {d} ₼/day', trip_unlim: 'unlimited km', trip_car_free: 'free cancellation',
  trip_car_when: '📍 {place}: {from} → {to}', trip_car_sync: 'The car is matched to your flight: picked up after landing, returned before departure.',
  tr_automatic: 'automatic', tr_manual: 'manual',
  trip_n_late: '🌙 The flight lands at night — our manager will arrange the hotel check-in time.',
  trip_n_no_airport: '🚗 No flights to this destination — travel by car or transfer.',
  trip_n_same_city: 'ℹ️ Departure city equals the destination — no flight needed.',
  trip_n_regulated: 'ℹ️ Flight prices on this route are confirmed by a manager only.',
  trip_n_none: 'No matching options. Change the date or parameters.',
  trip_sum_title: 'Your trip', trip_sum_total: 'Total', trip_sum_pp: '~{p} per person', trip_book: 'Book', trip_sum_empty: 'No services selected',
  trip_sum_safe: '✓ No payment now — only after the manager confirms the price', trip_share: '🔗 Share link', trip_copied: 'Link copied',
  trip_book_title: 'Book your trip', trip_book_hint: 'Our manager will contact you via WhatsApp or phone within 15 minutes (working hours).',
  trip_ok_title: 'Request received! 🎉', trip_ok_text: 'Your trip package was sent to a manager. Track the status here:', trip_ok_link: 'Request status',
  trip_pax: '{a} adults', trip_pax_c: '{a} adults, {c} children',
});
Object.assign(I18N.ru, {
  trip_hero_title: 'Всё путешествие — в одном месте',
  trip_hero_sub: 'Авиабилеты, отель и авто — один поиск, одна заявка. Мы сами соберём самые дешёвые варианты.',
  trip_step1: 'Куда и когда', trip_step2: 'Самый дешёвый пакет готов — меняйте что угодно', trip_step3: 'Бронь одной кнопкой',
  trip_p_flight: 'Авиабилеты', trip_p_hotel: 'Отель', trip_p_car: 'Прокат авто', trip_p_transfer: 'Трансфер', trip_p_insurance: 'Страховка', trip_sec_insurance: 'Туристическая страховка', trip_ins_basic: 'Базовая', trip_ins_standard: 'Стандарт', trip_ins_plus: 'Плюс — с отменой поездки', trip_ins_med: 'Медрасходы до {n} € · {d} дн.', trip_ins_bag: 'багаж {n} €', trip_ins_delay: 'задержка рейса', trip_ins_cancel: 'отмена поездки до {n} (болезнь, отказ в визе)', trip_ins_note: 'DEMO: тарифы примерные. Полис отправляется по e-mail/WhatsApp после подтверждения менеджера; точные условия указаны в полисе.', trip_n_domestic: 'Для поездок внутри страны страховка не нужна.',
  trip_sec_transfer: 'Трансфер (аэропорт ⇄ отель)', trip_tr_meta: '{cap} чел. · {bags} чемодана · {company}', trip_tr_way: '📍 {from} ⇄ {to} · ~{km} км', trip_tr_when: 'Прилёт {a} ({pa}) · обратно {b} ({pb})', trip_tr_meet: 'встреча с табличкой', trip_tr_cancel: 'бесплатная отмена за {h} ч', trip_tr_sync: 'Трансфер подобран под рейс.', trip_recommended: 'Рекомендуем',
  trip_dates_t: '📅 Тот же пакет в соседние даты:', trip_dates_cheaper: 'на {n} дешевле', trip_inst: '💳 В рассрочку: ~{m}/мес ({n} мес., 0%)', trip_fc: '✓ Отель: бесплатная отмена до {d}', trip_n_no_location: 'Трансфер для этого направления не найден.',
  trip_from: 'Откуда', trip_to: 'Куда', trip_to_ph: 'Страна, город или отель', trip_date: 'Вылет', trip_nights: 'Ночей', trip_adults: 'Взрослые', trip_children: 'Дети',
  trip_go: 'Собрать поездку', trip_loading: 'Проверяем все компании…', trip_err_dest: 'Выберите направление из списка', trip_err_parts: 'Выберите хотя бы одну услугу',
  trip_intro1: 'Не нужно искать билеты, отели и авто на разных сайтах — всё на одной странице.',
  trip_intro2: 'Для каждой части автоматически выбирается самый дешёвый вариант. Меняйте одним кликом.',
  trip_intro3: 'Отправьте одну заявку — менеджер подтвердит все брони за вас.',
  trip_demo: 'DEMO: цены примерные. Живые цены авиакомпаний, операторов и прокатов появятся после интеграции.',
  trip_sec_flight: 'Авиабилеты', trip_sec_hotel: 'Отель', trip_sec_car: 'Авто',
  trip_cheapest: 'Самый дешёвый', trip_selected: 'Выбрано', trip_choose: 'Выбрать', trip_more: 'Другие варианты ({n})', trip_less: 'Скрыть', trip_skip: 'Не нужно', trip_add: 'Добавить',
  trip_skipped: 'Услуга не включена.',
  trip_direct: 'прямой', trip_stops: 'пересадок: {n}', trip_bag: 'багаж {n} кг', trip_nobag: 'только ручная кладь', trip_self: 'самостоятельная пересадка',
  trip_there: 'Туда', trip_back: 'Обратно', trip_dur: '{h} ч {m} мин',
  trip_hotel_meta: '{room} · {board}', trip_ops: 'сравнено предложений: {n}', trip_free_cancel: 'Бесплатная отмена до {d}',
  trip_car_meta: '{seats} мест · {tr} · {company}', trip_car_days: '{n} дн. · {d} ₼/день', trip_unlim: 'без лимита км', trip_car_free: 'бесплатная отмена',
  trip_car_when: '📍 {place}: {from} → {to}', trip_car_sync: 'Авто подобрано под рейс: получение после посадки, возврат до вылета.',
  tr_automatic: 'автомат', tr_manual: 'механика',
  trip_n_late: '🌙 Рейс прилетает ночью — менеджер согласует время заселения с отелем.',
  trip_n_no_airport: '🚗 Рейсов в это направление нет — на авто или трансфере.',
  trip_n_same_city: 'ℹ️ Город вылета совпадает с направлением — билет не нужен.',
  trip_n_regulated: 'ℹ️ Цены на билеты по этому маршруту подтверждает только менеджер.',
  trip_n_none: 'Подходящих вариантов нет. Измените дату или параметры.',
  trip_sum_title: 'Ваша поездка', trip_sum_total: 'Итого', trip_sum_pp: '~{p} на человека', trip_book: 'Забронировать', trip_sum_empty: 'Услуги не выбраны',
  trip_sum_safe: '✓ Сейчас платить не нужно — только после подтверждения цены', trip_share: '🔗 Поделиться', trip_copied: 'Ссылка скопирована',
  trip_book_title: 'Бронирование поездки', trip_book_hint: 'Менеджер свяжется в WhatsApp или по телефону в течение 15 минут (в рабочее время).',
  trip_ok_title: 'Заявка принята! 🎉', trip_ok_text: 'Пакет отправлен менеджеру. Статус можно отслеживать по ссылке:', trip_ok_link: 'Статус заявки',
  trip_pax: 'взрослых: {a}', trip_pax_c: 'взрослых: {a}, детей: {c}',
});

(function () {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const PARTS = ['flight', 'hotel', 'car', 'transfer', 'insurance'];
  const SEC = { flight: '#secFlight', hotel: '#secHotel', car: '#secCar', transfer: '#secTransfer', insurance: '#secInsurance' };
  const ICON = { flight: '✈️', hotel: '🏨', car: '🚗', transfer: '🚐', insurance: '🛡' };
  let inst = null;
  api('/api/config').then((c) => { inst = c.installment || null; if (state.data) renderSum(); }).catch(() => {});
  const BOARD = { az: { RO: 'yalnız otaq', BB: 'səhər yeməyi', HB: 'yarım pansion', FB: 'tam pansion', AI: 'hər şey daxil', UAI: 'ultra hər şey daxil' }, en: { RO: 'room only', BB: 'breakfast', HB: 'half board', FB: 'full board', AI: 'all inclusive', UAI: 'ultra all inclusive' }, ru: { RO: 'без питания', BB: 'завтрак', HB: 'полупансион', FB: 'полный пансион', AI: 'всё включено', UAI: 'ультра всё включено' } };
  const boardText = (b) => (BOARD[LANG] || BOARD.az)[b] || b || '';
  const state = { data: null, sel: {}, skip: new Set(), open: new Set(), loading: false };

  // ---------------------------------------------------------------- Forma
  const opt = (from, to, v, label = (i) => i) => Array.from({ length: to - from + 1 }, (_, i) => from + i).map((i) => `<option value="${i}"${i === v ? ' selected' : ''}>${label(i)}</option>`).join('');
  $('#nights').innerHTML = opt(1, 21, 7);
  $('#adults').innerHTML = opt(1, 8, 2);
  $('#children').innerHTML = opt(0, 4, 0);
  $('#checkIn').min = new Date().toISOString().slice(0, 10);
  $('#checkIn').value = defaultDate(30);
  $('#year').textContent = new Date().getFullYear();
  $('#children').addEventListener('change', () => renderChildAges($('#childAges'), $('#children').value, readChildAges($('#childAges'))));
  autocomplete($('#dest'));

  const showErr = (msg) => { const e = $('#formErr'); e.textContent = msg || ''; e.hidden = !msg; };
  const parts = () => $$('input[name=part]:checked').map((x) => x.value);

  function queryFromForm() {
    const dest = $('#dest');
    if (!dest.dataset.id) { showErr(t('trip_err_dest')); dest.focus(); return null; }
    const p = parts();
    if (!p.length) { showErr(t('trip_err_parts')); return null; }
    showErr('');
    return {
      destinationId: dest.dataset.id, destName: dest.value, checkIn: $('#checkIn').value, nights: $('#nights').value, adults: $('#adults').value,
      childAges: readChildAges($('#childAges')).join(','), from: $('#from').value, parts: p.join(','),
    };
  }

  function setUrl(q) {
    const u = new URLSearchParams(Object.entries(q).filter(([, v]) => v !== '' && v != null));
    history.replaceState(null, '', `${location.pathname}?${u}`);
  }

  async function run(q) {
    if (state.loading) return;
    state.loading = true;
    setUrl(q);
    $('#tripEmpty').hidden = true;
    $('#tripOut').hidden = false;
    for (const p of PARTS) $(SEC[p]).hidden = true;
    $('#tripNotes').innerHTML = `<div class="trip-loading"><span class="spin" aria-hidden="true"></span>${esc(t('trip_loading'))}</div>`;
    $('#tripSum').innerHTML = '';
    try {
      const { destName, ...params } = q;
      const data = await api('/api/trip/plan', params);
      state.data = data;
      state.sel = {};
      state.skip = new Set();
      state.open = new Set();
      for (const p of PARTS) if (data[p] && data[p].available) state.sel[p] = data[p].options[0].id;
      render();
      loadDates(params);
      window.DestInfo.load($('#tripInfo'), params.destinationId, params.checkIn);
      if (window.innerWidth < 900) $('#tripOut').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      $('#tripNotes').innerHTML = '';
      showErr(err.message);
    } finally { state.loading = false; }
  }

  // "Yaxın tarixlərdə eyni paket" (±3 gün): ən ucuz gün işarələnir, kliklə həmin tarixə keçir
  async function loadDates(params) {
    const box = $('#tripDates');
    box.hidden = true;
    try {
      const r = await api('/api/trip/dates', params);
      const cur = r.days.find((x) => x.checkIn === r.checkIn);
      const priced = r.days.filter((x) => x.total != null);
      if (priced.length < 2 || !state.data || state.data.query.checkIn !== r.checkIn) return;
      box.innerHTML = `<span class="muted small">${esc(t('trip_dates_t'))}</span><div class="dates-row">${r.days.map((x) => {
        const on = x.checkIn === r.checkIn;
        const diff = cur && cur.total != null && x.total != null ? cur.total - x.total : 0;
        return `<button type="button" class="date-chip${on ? ' on' : ''}${x.cheapest ? ' best' : ''}" data-date="${esc(x.checkIn)}"${x.total == null || on ? ' disabled' : ''}>
          <b>${esc(fmtDate(x.checkIn).slice(0, 5))}</b><span>${x.total == null ? '—' : esc(money(x.total, 'AZN'))}</span>${diff > 0 ? `<small>${esc(t('trip_dates_cheaper', { n: money(diff, 'AZN') }))}</small>` : x.cheapest ? '<small>🏆</small>' : ''}</button>`;
      }).join('')}</div>`;
      box.hidden = false;
    } catch { /* tarix zolağı əlavədir — xəta əsas nəticəyə təsir etmir */ }
  }
  $('#tripDates').addEventListener('click', (e) => {
    const b = e.target.closest('[data-date]');
    if (!b || b.disabled) return;
    $('#checkIn').value = b.dataset.date;
    const q = queryFromForm();
    if (q) run(q);
  });

  $('#tripForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = queryFromForm();
    if (q) run(q);
  });

  // ---------------------------------------------------------------- Nəticə
  const chosen = (p) => {
    const d = state.data && state.data[p];
    if (!d || !d.available || state.skip.has(p)) return null;
    return d.options.find((o) => o.id === state.sel[p]) || null;
  };
  const time = (iso) => String(iso || '').slice(11, 16);
  const dayShort = (iso) => (iso ? fmtDate(String(iso).slice(0, 10)).slice(0, 5) : '');
  const dur = (m) => t('trip_dur', { h: Math.floor(m / 60), m: m % 60 });

  function legHtml(l, label) {
    if (!l) return '';
    const stops = l.stops ? t('trip_stops', { n: l.stops }) : t('trip_direct');
    return `<div class="leg"><span class="leg-l">${esc(label)}</span>
      <span class="leg-t"><b>${esc(time(l.dep))}</b> ${esc(l.from)} <i>${esc(dayShort(l.dep))}</i></span>
      <span class="leg-line"><small>${esc(dur(l.durationMin))} · ${esc(stops)}${l.selfTransfer ? ` · ⚠ ${esc(t('trip_self'))}` : ''}</small></span>
      <span class="leg-t"><b>${esc(time(l.arr))}</b> ${esc(l.to)} <i>${esc(dayShort(l.arr))}</i></span></div>`;
  }

  function optionBody(p, o) {
    if (p === 'flight') {
      return `<div class="opt-main"><div class="opt-title">${esc(o.outbound.carriers.join(', '))}</div>
        ${legHtml(o.outbound, t('trip_there'))}${legHtml(o.inbound, t('trip_back'))}
        <div class="opt-meta">${esc(o.baggageKg ? t('trip_bag', { n: o.baggageKg }) : t('trip_nobag'))} · ${esc(o.source)}</div></div>`;
    }
    if (p === 'hotel') {
      return `<div class="opt-main"><div class="opt-title">${esc(o.name)} <span class="stars">${esc(starStr(o.stars))}</span>${o.rating ? ` <span class="badge rating">${esc(o.rating)}</span>` : ''}</div>
        <div class="opt-meta">${esc(o.district || '')}${o.district ? ' · ' : ''}${esc(t('trip_hotel_meta', { room: o.room || '', board: boardText(o.board) }))}</div>
        <div class="opt-meta">${esc(o.operator)} · ${esc(t('trip_ops', { n: o.operators }))}${o.freeCancelUntil ? ` · ✓ ${esc(t('trip_free_cancel', { d: fmtDate(o.freeCancelUntil) }))}` : ''}</div></div>`;
    }
    if (p === 'insurance') {
      const extras = [o.baggage ? t('trip_ins_bag', { n: o.baggage }) : '', o.delay ? t('trip_ins_delay') : '', o.cancel ? t('trip_ins_cancel', { n: money(o.cancel, 'AZN') }) : ''].filter(Boolean);
      return `<div class="opt-main"><div class="opt-title">🛡 ${esc(t('trip_ins_' + o.tier))}${o.recommended ? ` <span class="badge good">${esc(t('trip_recommended'))}</span>` : ''}</div>
        <div class="opt-meta">${esc(t('trip_ins_med', { n: o.medical.toLocaleString('en').replace(/,/g, ' '), d: o.days }))}</div>
        <div class="opt-meta">${extras.map((x) => `✓ ${esc(x)}`).join(' · ')}${extras.length ? ' · ' : ''}${esc(o.company)}</div></div>`;
    }
    if (p === 'transfer') {
      return `<div class="opt-main"><div class="opt-title">🚐 ${esc(o.label)} <small class="muted">${esc(o.example || '')}</small>${o.recommended ? ` <span class="badge good">${esc(t('trip_recommended'))}</span>` : ''}</div>
        <div class="opt-meta">${esc(t('trip_tr_meta', { cap: o.capacity, bags: o.bags, company: o.company }))}</div>
        <div class="opt-meta">${o.meetGreet ? `✓ ${esc(t('trip_tr_meet'))} · ` : ''}${o.freeCancelHours ? `✓ ${esc(t('trip_tr_cancel', { h: o.freeCancelHours }))}` : ''}</div></div>`;
    }
    return `<div class="opt-main"><div class="opt-title">${esc(o.icon || '🚗')} ${esc(o.model)} <small class="muted">${esc(o.category)}</small></div>
      <div class="opt-meta">${esc(t('trip_car_meta', { seats: o.seats, tr: t('tr_' + o.transmission), company: o.company }))}</div>
      <div class="opt-meta">${esc(t('trip_car_days', { n: o.days, d: o.daily }))}${o.unlimitedKm ? ` · ${esc(t('trip_unlim'))}` : ''}${o.freeCancel ? ` · ✓ ${esc(t('trip_car_free'))}` : ''}</div></div>`;
  }

  function optionHtml(p, o, i, best) {
    const sel = state.sel[p] === o.id;
    const diff = o.price - best;
    return `<div class="opt${sel ? ' sel' : ''}" data-part="${p}" data-id="${esc(o.id)}" role="radio" aria-checked="${sel}" tabindex="0">
      ${optionBody(p, o)}
      <div class="opt-price"><b>${esc(money(o.price, 'AZN'))}</b>
        ${i === 0 ? `<span class="tag-best">🏆 ${esc(t('trip_cheapest'))}</span>` : `<small class="muted">+${esc(money(diff, 'AZN'))}</small>`}
        <span class="opt-btn">${sel ? '✓ ' + esc(t('trip_selected')) : esc(t('trip_choose'))}</span></div></div>`;
  }

  function sectionHtml(p) {
    const d = state.data[p];
    const head = (extra = '') => `<div class="sec-head"><h2>${ICON[p]} ${esc(t('trip_sec_' + p))}</h2>${extra}</div>`;
    if (!d.available) {
      const reason = d.reason && ['no_airport', 'same_city', 'regulated', 'no_location', 'domestic'].includes(d.reason) ? `trip_n_${d.reason}` : 'trip_n_none';
      return head() + `<p class="muted">${esc(t(reason))}</p>`;
    }
    const skipBtn = `<button type="button" class="btn secondary sm" data-skip="${p}">${esc(state.skip.has(p) ? '＋ ' + t('trip_add') : t('trip_skip'))}</button>`;
    if (state.skip.has(p)) return head(skipBtn) + `<p class="muted">${esc(t('trip_skipped'))}</p>`;
    const best = d.options[0].price;
    const open = state.open.has(p);
    const selIdx = Math.max(0, d.options.findIndex((o) => o.id === state.sel[p]));
    const shown = open || p === 'insurance' ? d.options : d.options.filter((_, i) => i === 0 || i === selIdx);
    const rest = d.options.length - shown.length;
    let extra = '';
    if (p === 'car' && d.pickup) {
      const when = (x) => `${fmtDate(x.date).slice(0, 5)} ${x.time}`;
      extra = `<p class="sec-note">${esc(t('trip_car_when', { place: d.pickup.place || '', from: when(d.pickup), to: when(d.dropoff) }))}${state.data.flight && state.data.flight.available ? `<br><small class="muted">${esc(t('trip_car_sync'))}</small>` : ''}</p>`;
    }
    if (p === 'transfer' && d.there) {
      const when = (x) => `${fmtDate(x.date).slice(0, 5)} ${x.time}`;
      const sel = d.options.find((o) => o.id === state.sel.transfer) || d.options[0];
      extra = `<p class="sec-note">${esc(t('trip_tr_way', { from: d.from || '', to: d.to || '', km: d.km || '' }))}<br><small class="muted">${esc(t('trip_tr_when', { a: when(d.there), pa: money(sel.priceThere, 'AZN'), b: when(d.back), pb: money(sel.priceBack, 'AZN') }))}${state.data.flight && state.data.flight.available ? ` · ${esc(t('trip_tr_sync'))}` : ''}</small></p>`;
    }
    if (p === 'insurance') extra = `<p class="sec-note"><small class="muted">${esc(t('trip_ins_note'))}</small></p>`;
    return head(skipBtn) + extra + `<div class="opts" role="radiogroup" aria-label="${esc(t('trip_sec_' + p))}">${shown.map((o) => optionHtml(p, o, d.options.indexOf(o), best)).join('')}</div>`
      + (d.options.length > 1 && p !== 'insurance' ? `<button type="button" class="link-btn" data-more="${p}">${esc(open ? t('trip_less') : t('trip_more', { n: rest }))}</button>` : '');
  }

  function render() {
    const d = state.data;
    const notes = (d.notes || []).map((n) => (n === 'late_arrival' ? 'trip_n_late' : null)).filter(Boolean);
    $('#tripNotes').innerHTML = notes.map((k) => `<div class="trip-note">${esc(t(k))}</div>`).join('');
    for (const p of PARTS) {
      const el = $(SEC[p]);
      el.hidden = !d[p];
      if (d[p]) el.innerHTML = sectionHtml(p);
    }
    renderSum();
  }

  function paxText() {
    const q = state.data.query;
    const c = q.childAges ? q.childAges.split(',').filter(Boolean).length : 0;
    return c ? t('trip_pax_c', { a: q.adults, c }) : t('trip_pax', { a: q.adults });
  }

  function renderSum() {
    const q = state.data.query;
    const lines = PARTS.map((p) => [p, chosen(p)]).filter(([, o]) => o);
    const total = lines.reduce((s, [, o]) => s + o.price, 0);
    const people = q.adults + (q.childAges ? q.childAges.split(',').filter(Boolean).length : 0);
    const label = (p, o) => (p === 'flight' ? `${o.outbound.from} ⇄ ${o.outbound.to}` : p === 'hotel' ? o.name : p === 'transfer' ? `${t('trip_p_transfer')} · ${o.label}` : p === 'insurance' ? `${t('trip_p_insurance')} · ${t('trip_ins_' + o.tier)}` : o.model);
    const h = chosen('hotel');
    const months = inst && Array.isArray(inst.months) && inst.months.length ? Math.max(...inst.months) : null;
    const extras = [
      h && h.freeCancelUntil ? `<p class="small sum-safe">${esc(t('trip_fc', { d: fmtDate(h.freeCancelUntil) }))}</p>` : '',
      months && total > 0 && !(inst.interestPct > 0) ? `<p class="small sum-inst">${esc(t('trip_inst', { m: money(Math.ceil(total / months), 'AZN'), n: months }))}</p>` : '',
    ].join('');
    $('#tripSum').innerHTML = `<div class="sum-card">
      <h3>${esc(t('trip_sum_title'))}</h3>
      <p class="muted small">${esc(q.destination)} · ${esc(fmtDate(q.checkIn))} – ${esc(fmtDate(q.checkOut))} · ${esc(String(q.nights))} ${esc(t('trip_nights').toLowerCase())} · ${esc(paxText())}</p>
      ${lines.length ? `<ul class="sum-lines">${lines.map(([p, o]) => `<li><span>${ICON[p]} ${esc(label(p, o))}</span><b>${esc(money(o.price, 'AZN'))}</b></li>`).join('')}</ul>` : `<p class="muted">${esc(t('trip_sum_empty'))}</p>`}
      <div class="sum-total"><span>${esc(t('trip_sum_total'))}</span><b>${esc(money(total, 'AZN'))}</b></div>
      ${lines.length && people > 1 ? `<p class="muted small sum-pp">${esc(t('trip_sum_pp', { p: money(Math.round(total / people), 'AZN') }))}</p>` : ''}
      <button type="button" class="btn sum-book" id="bookBtn"${lines.length ? '' : ' disabled'}>${esc(t('trip_book'))}</button>
      <p class="small sum-safe">${esc(t('trip_sum_safe'))}</p>${extras}
      <button type="button" class="link-btn" id="shareBtn">${esc(t('trip_share'))}</button>
    </div>
    <div class="sum-bar"><div><small>${esc(t('trip_sum_total'))}</small><b>${esc(money(total, 'AZN'))}</b></div><button type="button" class="btn" data-book${lines.length ? '' : ' disabled'}>${esc(t('trip_book'))}</button></div>`;
  }

  $('#tripOut').addEventListener('click', (e) => {
    const optEl = e.target.closest('.opt');
    if (optEl) { state.sel[optEl.dataset.part] = optEl.dataset.id; render(); return; }
    const more = e.target.closest('[data-more]');
    if (more) { const p = more.dataset.more; state.open.has(p) ? state.open.delete(p) : state.open.add(p); render(); return; }
    const skip = e.target.closest('[data-skip]');
    if (skip) { const p = skip.dataset.skip; state.skip.has(p) ? state.skip.delete(p) : state.skip.add(p); render(); return; }
    if (e.target.closest('#bookBtn, [data-book]')) { openBook(); return; }
    if (e.target.closest('#shareBtn')) {
      navigator.clipboard && navigator.clipboard.writeText(location.href).then(() => toast(t('trip_copied')), () => {});
    }
  });
  $('#tripOut').addEventListener('keydown', (e) => {
    const optEl = e.target.closest('.opt');
    if (optEl && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); state.sel[optEl.dataset.part] = optEl.dataset.id; render(); }
  });

  // ---------------------------------------------------------------- Bron
  function openBook() {
    const lines = PARTS.map((p) => [p, chosen(p)]).filter(([, o]) => o);
    if (!lines.length) return;
    const total = lines.reduce((s, [, o]) => s + o.price, 0);
    $('#modalBody').innerHTML = `<form id="bookForm" novalidate>
      <h3>${esc(t('trip_book_title'))}</h3>
      <p class="muted small">${lines.map(([p]) => ICON[p]).join(' + ')} · ${esc(state.data.query.destination)} · <b>${esc(money(total, 'AZN'))}</b></p>
      <p class="muted small">${esc(t('trip_book_hint'))}</p>
      <input name="name" required minlength="2" maxlength="80" autocomplete="name" placeholder="${esc(t('lead_name'))}" aria-label="${esc(t('lead_name'))}">
      <input name="phone" required maxlength="24" inputmode="tel" autocomplete="tel" placeholder="${esc(t('lead_phone'))}" aria-label="${esc(t('lead_phone'))}">
      <textarea name="note" rows="2" maxlength="500" placeholder="${esc(t('lead_note'))}" aria-label="${esc(t('lead_note'))}"></textarea>${HONEYPOT_HTML}
      <div class="form-err" id="bookErr" hidden></div>
      <div class="modal-actions"><button type="button" class="btn secondary sm" data-close>✕</button><button class="btn sm">${esc(t('trip_book'))}</button></div>
      ${consentHtml()}
    </form>`;
    $('#modal').classList.add('open');
    $('#bookForm [name=name]').focus();
    $('#bookForm').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const f = ev.target;
      const btn = f.querySelector('button:not([data-close])');
      btn.disabled = true;
      $('#bookErr').hidden = true;
      try {
        const q = state.data.query;
        const r = await postJson('/api/trip/requests', {
          query: { destinationId: q.destinationId, checkIn: q.checkIn, nights: String(q.nights), adults: String(q.adults), childAges: q.childAges, from: q.from, parts: q.parts },
          flightId: chosen('flight') ? chosen('flight').id : undefined,
          hotelId: chosen('hotel') ? chosen('hotel').id : undefined,
          carId: chosen('car') ? chosen('car').id : undefined,
          transferId: chosen('transfer') ? chosen('transfer').id : undefined,
          insuranceId: chosen('insurance') ? chosen('insurance').id : undefined,
          name: f.name.value, phone: f.phone.value, note: f.note.value, website: f.website.value,
        });
        $('#modalBody').innerHTML = `<h3>${esc(t('trip_ok_title'))}</h3><p>${esc(t('trip_ok_text'))}</p>
          <p><a class="btn primary sm" href="${esc(safeUrl(r.statusUrl))}">${esc(t('trip_ok_link'))} →</a></p>
          <div class="modal-actions"><button type="button" class="btn secondary sm" data-close>✕</button></div>`;
      } catch (err) {
        $('#bookErr').textContent = err.message;
        $('#bookErr').hidden = false;
        btn.disabled = false;
      }
    });
  }
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal' || e.target.closest('[data-close]')) $('#modal').classList.remove('open'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('#modal').classList.remove('open'); });
  document.addEventListener('langchange', () => { if (state.data) render(); });

  // ---------------------------------------------------------------- URL-dən (paylaşılan link / digər səhifələrdən)
  const u = new URLSearchParams(location.search);
  const did = (u.get('destinationId') || '').replace(/[^a-z0-9-]/g, '').slice(0, 30);
  if (u.get('checkIn') && /^\d{4}-\d{2}-\d{2}$/.test(u.get('checkIn'))) $('#checkIn').value = u.get('checkIn');
  if (/^\d{1,2}$/.test(u.get('nights') || '')) $('#nights').value = u.get('nights');
  if (/^[1-8]$/.test(u.get('adults') || '')) $('#adults').value = u.get('adults');
  if (/^[A-Z]{3}$/.test(u.get('from') || '') && $(`#from option[value="${u.get('from')}"]`)) $('#from').value = u.get('from');
  const ages = (u.get('childAges') || '').split(',').filter((x) => /^\d{1,2}$/.test(x)).slice(0, 4).map(Number);
  if (ages.length) { $('#children').value = String(ages.length); renderChildAges($('#childAges'), ages.length, ages); }
  if (u.get('parts')) { const ps = u.get('parts').split(','); $$('input[name=part]').forEach((x) => { x.checked = ps.includes(x.value); }); }
  if (did) {
    $('#dest').dataset.id = did;
    $('#dest').value = u.get('destName') ? u.get('destName').slice(0, 60) : did;
    const q = queryFromForm();
    if (q) run(q);
  }
})();
