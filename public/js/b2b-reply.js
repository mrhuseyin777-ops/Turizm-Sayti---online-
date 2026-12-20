// B2B "⚡ Tez cavab": müraciət açılanda həmin otelin bütün operatorlardakı CANLI qiyməti (ucuzdan bahalıya),
// ən ucuz operatorun linki və müştəriyə hazır mesaj (WhatsApp / kopyala) — bir müraciətə ~1 dəqiqə.
// Yuxarıda "N yeni müraciət gözləyir" zolağı: ən köhnə cavabsız müraciəti bir kliklə açır.
// Hadisələr: b2b-leads.js → 'lead:open', 'leads:loaded'. Bütün dinamik mətn esc() ilə (CSP: inline JS yox).
Object.assign(I18N.az, {
  lq_title: '⚡ Tez cavab', lq_loading: 'Operatorların qiyməti yoxlanılır…', lq_best: '🏆 Ən ucuz: {op}', lq_net: 'Net', lq_client: 'Müştəriyə', lq_profit: 'Qazancınız',
  lq_open_op: 'Operatorda aç', lq_all_ops: 'Bütün operatorlar ({n})', lq_hide_ops: 'Gizlət', lq_saving: '{w} ilə müqayisədə {n} ucuz', lq_no_hotel: 'Bu müraciətdə otel yoxdur — şablonla cavab verin.',
  lq_no_offers: 'Bu tarixə operatorlarda yer tapılmadı — alternativ təklif edin.', lq_err: 'Qiymət yoxlanılmadı', lq_markup_off: 'Komissiya qaydası aktiv deyil: müştəri qiyməti = net',
  lq_tpl_price: '💰 Qiymət', lq_tpl_info: '❓ Dəqiqləşdir', lq_tpl_call: '📞 Zəng edəcəm', lq_tpl_confirm: '✅ Təsdiq', lq_tpl_alt: '🔄 Alternativ',
  lq_send_wa: '💬 WhatsApp-da göndər', lq_copy: '📋 Kopyala', lq_copied: 'Mətn kopyalandı', lq_next: 'Növbəti yeni →', lq_auto: 'Göndərəndə status avtomatik «İşdə» olur.',
  lq_op_hint: 'Operator saytında axtarış tarix, gecə və nəfərlə açılır — otel adını orada filtrdə seçin.',
  inbox_new: '🔔 {n} yeni müraciət cavab gözləyir', inbox_oldest: 'ən köhnəsi {m}', inbox_go: '⚡ Cavabla', follow_n: '⏰ {n} müraciət «İşdə» statusunda 24 saatdan çoxdur yenilənməyib', follow_go: 'Xatırlat',
  kpi_today: 'Bu gün: {n} müraciət', kpi_resp: 'Orta reaksiya (7 gün): {t}', kpi_sold: 'Bu ay satış: {n} / {all} ({p}%)', kpi_lost: 'Əsas itki səbəbi: {r} ({n})', kpi_none: '—',
  m_hi: 'Salam, {name}! 👋', m_from: '{agency} — {manager}.', m_dates: '📅 {date}, {nights} gecə · {pax}', m_board: '🍽 {board}', m_room: '🛏 {room}',
  m_price: '💰 Qiymət: {price}', m_total: '💰 Cəmi: {price}', m_valid: 'Qiymət bu gün üçün qüvvədədir, yerlər məhduddur. Bron edək? ✅',
  m_info: 'Müraciətinizi aldıq ✅ Dəqiq qiymət üçün yazın, zəhmət olmasa:\n• uşaqların yaşı (varsa)\n• otaq və qida istəyiniz\n• tarixlər dəyişə bilərmi?',
  m_call: 'Müraciətinizi aldıq ✅ 5 dəqiqə ərzində zəng edəcəm. Danışmaq rahatdır? 📞',
  m_confirm: 'Bronunuz təsdiqləndi ✅\n{hotel}\n📅 {date}, {nights} gecə\nÖdəniş və sənədlər barədə məlumatı indi göndərirəm.',
  m_alt: 'Bu tarixə seçdiyiniz oteldə yer qalmayıb 😔 Sizə oxşar və ya daha sərfəli variantlar göndərim? Büdcənizi də yazsanız, ən yaxşısını seçərəm.',
  m_pax: '{a} böyük', m_pax_c: '{a} böyük, {c} uşaq',
});
Object.assign(I18N.en, {
  lq_title: '⚡ Quick reply', lq_loading: 'Checking operator prices…', lq_best: '🏆 Cheapest: {op}', lq_net: 'Net', lq_client: 'To client', lq_profit: 'Your profit',
  lq_open_op: 'Open at operator', lq_all_ops: 'All operators ({n})', lq_hide_ops: 'Hide', lq_saving: '{n} cheaper than {w}', lq_no_hotel: 'No hotel in this request — reply with a template.',
  lq_no_offers: 'No availability at operators for this date — offer an alternative.', lq_err: 'Prices could not be checked', lq_markup_off: 'No commission rule active: client price = net',
  lq_tpl_price: '💰 Price', lq_tpl_info: '❓ Clarify', lq_tpl_call: "📞 I'll call", lq_tpl_confirm: '✅ Confirm', lq_tpl_alt: '🔄 Alternative',
  lq_send_wa: '💬 Send via WhatsApp', lq_copy: '📋 Copy', lq_copied: 'Text copied', lq_next: 'Next new →', lq_auto: 'Status changes to “In progress” automatically when sent.',
  lq_op_hint: "The operator's search opens with dates, nights and guests — pick the hotel in its filter.",
  inbox_new: '🔔 {n} new request(s) waiting for a reply', inbox_oldest: 'oldest {m}', inbox_go: '⚡ Reply', follow_n: '⏰ {n} lead(s) «In progress» not updated for over 24 h', follow_go: 'Follow up',
  kpi_today: 'Today: {n} leads', kpi_resp: 'Avg. response (7 days): {t}', kpi_sold: 'Sold this month: {n} / {all} ({p}%)', kpi_lost: 'Top loss reason: {r} ({n})', kpi_none: '—',
  m_hi: 'Hello, {name}! 👋', m_from: '{agency} — {manager}.', m_dates: '📅 {date}, {nights} nights · {pax}', m_board: '🍽 {board}', m_room: '🛏 {room}',
  m_price: '💰 Price: {price}', m_total: '💰 Total: {price}', m_valid: 'The price is valid today, availability is limited. Shall we book? ✅',
  m_info: 'We received your request ✅ For an exact price, please tell us:\n• children ages (if any)\n• room and meal preferences\n• are the dates flexible?',
  m_call: "We received your request ✅ I'll call you within 5 minutes. Is it a good time? 📞",
  m_confirm: 'Your booking is confirmed ✅\n{hotel}\n📅 {date}, {nights} nights\nI am sending payment and document details now.',
  m_alt: 'Unfortunately the chosen hotel is sold out for these dates 😔 Shall I send similar or better-value options? Tell me your budget and I will pick the best.',
  m_pax: '{a} adults', m_pax_c: '{a} adults, {c} children',
});
Object.assign(I18N.ru, {
  lq_title: '⚡ Быстрый ответ', lq_loading: 'Проверяем цены операторов…', lq_best: '🏆 Дешевле всего: {op}', lq_net: 'Нетто', lq_client: 'Клиенту', lq_profit: 'Ваша прибыль',
  lq_open_op: 'Открыть у оператора', lq_all_ops: 'Все операторы ({n})', lq_hide_ops: 'Скрыть', lq_saving: 'на {n} дешевле, чем {w}', lq_no_hotel: 'В заявке нет отеля — ответьте шаблоном.',
  lq_no_offers: 'На эту дату мест у операторов нет — предложите альтернативу.', lq_err: 'Не удалось проверить цены', lq_markup_off: 'Правила комиссии не активны: цена клиенту = нетто',
  lq_tpl_price: '💰 Цена', lq_tpl_info: '❓ Уточнить', lq_tpl_call: '📞 Позвоню', lq_tpl_confirm: '✅ Подтверждение', lq_tpl_alt: '🔄 Альтернатива',
  lq_send_wa: '💬 Отправить в WhatsApp', lq_copy: '📋 Копировать', lq_copied: 'Текст скопирован', lq_next: 'Следующая новая →', lq_auto: 'При отправке статус автоматически станет «В работе».',
  lq_op_hint: 'Поиск оператора открывается с датами, ночами и туристами — выберите отель в фильтре.',
  inbox_new: '🔔 Новых заявок без ответа: {n}', inbox_oldest: 'самая старая {m}', inbox_go: '⚡ Ответить', follow_n: '⏰ {n} заявок «В работе» без обновления более 24 ч', follow_go: 'Напомнить',
  kpi_today: 'Сегодня: {n} заявок', kpi_resp: 'Средняя реакция (7 дн.): {t}', kpi_sold: 'Продажи за месяц: {n} / {all} ({p}%)', kpi_lost: 'Главная причина отказа: {r} ({n})', kpi_none: '—',
  m_hi: 'Здравствуйте, {name}! 👋', m_from: '{agency} — {manager}.', m_dates: '📅 {date}, ночей: {nights} · {pax}', m_board: '🍽 {board}', m_room: '🛏 {room}',
  m_price: '💰 Цена: {price}', m_total: '💰 Итого: {price}', m_valid: 'Цена действует сегодня, мест мало. Бронируем? ✅',
  m_info: 'Мы получили вашу заявку ✅ Для точной цены напишите, пожалуйста:\n• возраст детей (если есть)\n• пожелания по номеру и питанию\n• можно ли сдвинуть даты?',
  m_call: 'Мы получили вашу заявку ✅ Позвоню в течение 5 минут. Удобно говорить? 📞',
  m_confirm: 'Ваша бронь подтверждена ✅\n{hotel}\n📅 {date}, ночей: {nights}\nСейчас отправлю информацию об оплате и документах.',
  m_alt: 'К сожалению, в выбранном отеле на эти даты мест нет 😔 Прислать похожие или более выгодные варианты? Напишите бюджет — подберу лучшее.',
  m_pax: 'взрослых: {a}', m_pax_c: 'взрослых: {a}, детей: {c}',
});

(() => {
  const $ = (s) => document.querySelector(s);
  const BOARD = {
    az: { RO: 'yalnız otaq', BB: 'səhər yeməyi', HB: 'yarım pansion', FB: 'tam pansion', AI: 'hər şey daxil', UAI: 'ultra hər şey daxil' },
    en: { RO: 'room only', BB: 'breakfast', HB: 'half board', FB: 'full board', AI: 'all inclusive', UAI: 'ultra all inclusive' },
    ru: { RO: 'без питания', BB: 'завтрак', HB: 'полупансион', FB: 'полный пансион', AI: 'всё включено', UAI: 'ультра всё включено' },
  };
  const board = (b) => (BOARD[LANG] || BOARD.az)[b] || b || '';
  const ICON = { flight: '✈️', hotel: '🏨', car: '🚗', transfer: '🚐', insurance: '🛡' };
  let cur = null; // { lead, me, quote, tpl, showAll }

  const firstName = (n) => String(n || '').trim().split(/\s+/)[0] || '';
  const paxText = (lead, q) => {
    const it = lead.item || {};
    const m = /^(\d)\+(\d)$/.exec(String(it.pax || ''));
    const a = m ? Number(m[1]) : (q && q.adults) || 2;
    const c = m ? Number(m[2]) : 0;
    return c ? t('m_pax_c', { a, c }) : t('m_pax', { a });
  };

  // Mesaj: seçilmiş şablon + müraciət + canlı qiymət
  function message() {
    const { lead, me, quote: q, tpl } = cur;
    const it = lead.item || {};
    const best = q && q.available && q.ops.length ? q.ops[0] : null;
    const hotelName = q && q.hotel ? `${q.hotel.name}${q.hotel.stars ? ` ${'★'.repeat(q.hotel.stars)}` : ''}${q.hotel.destination ? `, ${q.hotel.destination}` : ''}` : [it.name, it.destination].filter(Boolean).join(', ');
    const checkIn = (q && q.checkIn) || it.checkIn;
    const nights = (q && q.nights) || it.nights;
    const head = [t('m_hi', { name: firstName(lead.name) }), t('m_from', { agency: me.agency.name, manager: me.user.displayName || me.user.username })];
    if (tpl === 'info') return [...head, '', t('m_info')].join('\n');
    if (tpl === 'call') return [...head, '', t('m_call')].join('\n');
    if (tpl === 'alt') return [...head, '', t('m_alt')].join('\n');
    if (tpl === 'confirm') return [...head, '', t('m_confirm', { hotel: hotelName, date: checkIn ? fmtDate(checkIn) : '', nights: nights || '' })].join('\n');
    // price
    const lines = [...head, ''];
    if (Array.isArray(it.parts) && it.parts.length) {
      let total = 0;
      for (const p of it.parts) {
        const price = p.kind === 'hotel' && best ? best.clientPrice : p.price;
        total += price;
        lines.push(`${ICON[p.kind] || ''} ${p.kind === 'hotel' && q && q.hotel ? hotelName : p.label} — ${money(price, 'AZN')}`);
      }
      lines.push(t('m_dates', { date: checkIn ? fmtDate(checkIn) : '', nights: nights || '', pax: paxText(lead, q) }));
      if (best && best.board) lines.push(t('m_board', { board: board(best.board) }));
      lines.push('', t('m_total', { price: money(total, 'AZN') }));
    } else {
      if (hotelName) lines.push(`🏨 ${hotelName}`);
      if (checkIn) lines.push(t('m_dates', { date: fmtDate(checkIn), nights: nights || '', pax: paxText(lead, q) }));
      if (best && best.room) lines.push(t('m_room', { room: best.room }));
      if ((best && best.board) || it.board) lines.push(t('m_board', { board: board((best && best.board) || it.board) }));
      const price = best ? best.clientPrice : it.clientPrice;
      if (price != null) lines.push('', t('m_price', { price: money(price, it.currency || 'AZN') }));
    }
    lines.push(t('m_valid'));
    return lines.join('\n');
  }

  function quoteHtml() {
    const q = cur.quote;
    if (q === null) return `<p class="muted small">${esc(t('lq_loading'))}</p>`;
    if (q.error) return `<p class="muted small">${esc(t('lq_err'))}: ${esc(q.error)}</p>`;
    if (!q.hotelId) return `<p class="muted small">${esc(t('lq_no_hotel'))}</p>`;
    if (!q.available) return `<p class="muted small">${esc(t('lq_no_offers'))}</p>`;
    const best = q.ops[0];
    const worst = q.ops[q.ops.length - 1];
    const link = (o, label) => (o.url ? `<a class="btn sm primary" href="${esc(safeUrl(o.url))}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>` : '');
    const rows = q.ops.map((o, i) => `<li><span>${i + 1}. ${esc(o.providerName)} <small class="muted">${esc(o.room)} · ${esc(o.board)}</small></span>
      <span><b>${esc(money(o.price, 'AZN'))}</b>${i ? ` <small class="lq-diff">+${esc(money(o.price - best.price, 'AZN'))}</small>` : ''} ${o.url ? `<a href="${esc(safeUrl(o.url))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t('lq_open_op'))}">↗</a>` : ''}</span></li>`).join('');
    return `<div class="lq-best">
        <div><b>${esc(t('lq_best', { op: best.providerName }))}</b>
          ${q.ops.length > 1 ? `<small class="lq-save">${esc(t('lq_saving', { n: money(worst.price - best.price, 'AZN'), w: worst.providerName }))}</small>` : ''}
          <div class="lq-nums"><span>${esc(t('lq_net'))} <b>${esc(money(best.price, 'AZN'))}</b></span><span>${esc(t('lq_client'))} <b>${esc(money(best.clientPrice, 'AZN'))}</b></span><span class="lq-profit">${esc(t('lq_profit'))} <b>${esc(money(best.clientPrice - best.price, 'AZN'))}</b></span></div>
          ${q.pricingActive ? '' : `<small class="muted">${esc(t('lq_markup_off'))}</small>`}
        </div>
        ${link(best, t('lq_open_op'))}
      </div>
      <small class="muted">${esc(t('lq_op_hint'))}</small>
      ${q.ops.length > 1 ? `<button type="button" class="link-btn" id="lqAll">${esc(cur.showAll ? t('lq_hide_ops') : t('lq_all_ops', { n: q.ops.length }))}</button>
        ${cur.showAll ? `<ol class="lq-ops">${rows}</ol>` : ''}` : ''}`;
  }

  function render() {
    const box = $('#leadQuick');
    if (!box || !cur) return;
    const { lead } = cur;
    const n = B2BLeads.normPhone(lead.phone);
    const tpls = ['price', 'info', 'call', 'confirm', 'alt'];
    const next = B2BLeads.nextNew(lead.id);
    const prevText = $('#lqText') && $('#lqText').dataset.dirty ? $('#lqText').value : null;
    const text = prevText !== null ? prevText : message();
    box.innerHTML = `<div class="lq-head"><b>${esc(t('lq_title'))}</b>${next ? `<button type="button" class="btn secondary sm" id="lqNext">${esc(t('lq_next'))}</button>` : ''}</div>
      <div class="lq-quote">${quoteHtml()}</div>
      <div class="lq-tpls" role="group">${tpls.map((k) => `<button type="button" class="lq-tpl${cur.tpl === k ? ' on' : ''}" data-tpl="${k}">${esc(t('lq_tpl_' + k))}</button>`).join('')}</div>
      <textarea id="lqText" rows="9" aria-label="${esc(t('lq_title'))}">${esc(text)}</textarea>
      <div class="lq-actions">
        ${n ? `<a class="btn sm lq-wa" id="lqWa" href="https://wa.me/${esc(n.wa)}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener noreferrer">${esc(t('lq_send_wa'))}</a>` : ''}
        <button type="button" class="btn secondary sm" id="lqCopy">${esc(t('lq_copy'))}</button>
      </div>
      <small class="muted">${esc(t('lq_auto'))}</small>`;
    if (prevText !== null) $('#lqText').dataset.dirty = '1';
  }

  document.addEventListener('lead:open', async (e) => {
    const { lead, me } = e.detail;
    cur = { lead, me, quote: null, tpl: 'price', showAll: false };
    render();
    try {
      const q = await B2BLeads.req('GET', B2BLeads.quoteUrl(lead.id));
      if (cur && cur.lead.id === lead.id) { cur.quote = q; if (!q.available && q.hotelId) cur.tpl = 'alt'; else if (!q.hotelId && !(lead.item && lead.item.clientPrice != null)) cur.tpl = lead.type === 'callback' ? 'call' : 'info'; render(); }
    } catch (err) {
      if (cur && cur.lead.id === lead.id) { cur.quote = { error: err.message }; if (!(lead.item && lead.item.clientPrice != null)) cur.tpl = lead.type === 'callback' ? 'call' : 'info'; render(); }
    }
  });

  document.addEventListener('click', (e) => {
    if (!cur || !e.target.closest('#leadQuick')) return;
    const tpl = e.target.closest('[data-tpl]');
    if (tpl) { cur.tpl = tpl.dataset.tpl; const ta = $('#lqText'); if (ta) delete ta.dataset.dirty; render(); return; }
    if (e.target.closest('#lqAll')) { cur.showAll = !cur.showAll; render(); return; }
    if (e.target.closest('#lqWa')) { B2BLeads.markInProgress(cur.lead.id); return; }
    if (e.target.closest('#lqCopy')) {
      const v = $('#lqText').value;
      (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => toast(t('lq_copied')), () => { $('#lqText').select(); document.execCommand('copy'); toast(t('lq_copied')); });
      B2BLeads.markInProgress(cur.lead.id);
      return;
    }
    if (e.target.closest('#lqNext')) {
      const n = B2BLeads.nextNew(cur.lead.id);
      if (n) B2BLeads.open(n.id);
    }
  });
  // Mətn əl ilə dəyişdiriləndə WhatsApp linki yenilənir (mətn saxlanılır)
  document.addEventListener('input', (e) => {
    if (e.target.id !== 'lqText') return;
    e.target.dataset.dirty = '1';
    const a = $('#lqWa');
    if (a) a.href = a.href.replace(/\?text=.*$/, `?text=${encodeURIComponent(e.target.value)}`);
  });
  document.addEventListener('langchange', () => { if (cur && $('#leadQuick')) render(); });

  // ---------------------------------------------------------------- "N yeni müraciət gözləyir" zolağı
  document.addEventListener('leads:loaded', (e) => {
    const bar = $('#inboxBar');
    if (!bar) return;
    const { leads, counts } = e.detail;
    const n = counts.new || 0;
    bar.hidden = !n;
    if (!n) return;
    const oldest = B2BLeads.nextNew(null);
    const m = oldest ? Math.max(0, Math.floor((Date.now() - Date.parse(oldest.createdAt)) / 60000)) : 0;
    const age = m < 60 ? t('crm_wait_m', { n: m }) : m < 1440 ? t('crm_wait_h', { n: Math.floor(m / 60) }) : t('crm_wait_d', { n: Math.floor(m / 1440) });
    bar.className = `inbox-bar${m >= 15 ? ' late' : m >= 5 ? ' warn' : ''}`;
    bar.innerHTML = `<span><b>${esc(t('inbox_new', { n }))}</b>${oldest ? ` · ${esc(t('inbox_oldest', { m: age }))}` : ''}</span>
      ${oldest ? `<button type="button" class="btn sm" data-inbox-open="${esc(oldest.id)}">${esc(t('inbox_go'))}</button>` : ''}`;
    void leads;
  });

  // ---------------------------------------------------------------- KPI + "24 saatdır yenilənməyib" xatırlatması
  const ageText = (m) => (m < 60 ? t('crm_wait_m', { n: m }) : m < 1440 ? t('crm_wait_h', { n: Math.floor(m / 60) }) : t('crm_wait_d', { n: Math.floor(m / 1440) }));
  // bu ay ən çox rast gəlinən "niyə satılmadı" səbəbi
  function topLost(list) {
    const c = {};
    for (const l of list) if (l.status === 'cancelled' && l.lostReason) c[l.lostReason] = (c[l.lostReason] || 0) + 1;
    const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0];
    return top ? `📉 ${esc(t('kpi_lost', { r: t('lost_' + top[0]), n: top[1] }))}` : '';
  }
  document.addEventListener('leads:loaded', (e) => {
    const { leads } = e.detail;
    const now = Date.now();
    const day0 = new Date(); day0.setHours(0, 0, 0, 0);
    const month0 = new Date(day0); month0.setDate(1);
    const ts = (x) => (x ? Date.parse(x) : NaN);
    const today = leads.filter((l) => ts(l.createdAt) >= day0.getTime()).length;
    // reaksiya: müraciətin gəlişi → ilk status dəyişikliyi (statusChangedAt) — son 7 gün
    const resp = leads.filter((l) => l.status !== 'new' && ts(l.createdAt) >= now - 7 * 864e5 && ts(l.statusChangedAt) >= ts(l.createdAt))
      .map((l) => (ts(l.statusChangedAt) - ts(l.createdAt)) / 60000);
    const avg = resp.length ? Math.round(resp.reduce((a, b) => a + b, 0) / resp.length) : null;
    const monthLeads = leads.filter((l) => ts(l.createdAt) >= month0.getTime());
    const sold = monthLeads.filter((l) => l.status === 'sold').length;
    const kpi = $('#leadKpi');
    if (kpi) {
      kpi.hidden = !leads.length;
      kpi.innerHTML = [
        `📥 ${esc(t('kpi_today', { n: today }))}`,
        `⏱ ${esc(t('kpi_resp', { t: avg == null ? t('kpi_none') : ageText(avg) }))}`,
        `✅ ${esc(t('kpi_sold', { n: sold, all: monthLeads.length, p: monthLeads.length ? Math.round((sold / monthLeads.length) * 100) : 0 }))}`,
        topLost(monthLeads),
      ].filter(Boolean).map((x) => `<span>${x}</span>`).join('');
    }
    const stale = leads.filter((l) => l.status === 'in_progress' && now - ts(l.updatedAt || l.statusChangedAt || l.createdAt) > 864e5)
      .sort((a, b) => ts(a.updatedAt) - ts(b.updatedAt));
    const fb = $('#followBar');
    if (fb) {
      fb.hidden = !stale.length;
      if (stale.length) {
        fb.innerHTML = `<span><b>${esc(t('follow_n', { n: stale.length }))}</b></span>
          <button type="button" class="btn sm" data-inbox-open="${esc(stale[0].id)}">${esc(t('follow_go'))}</button>`;
      }
    }
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-inbox-open]');
    if (b) B2BLeads.open(Number(b.dataset.inboxOpen));
  });
})();
