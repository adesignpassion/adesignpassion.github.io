(() => {
  'use strict';

  const MONTH_NAMES = [
    '', 'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const MONTH_SHORT = [
    '', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  const WEEKDAY_FULL = [
    'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
  ];
  const WP_GRADIENTS = [
    'linear-gradient(170deg, #0c1a22 0%, #173340 52%, #05090c 100%)',
    'linear-gradient(170deg, #101828 0%, #1d304a 52%, #06090e 100%)',
    'linear-gradient(170deg, #181422 0%, #2b223b 52%, #09060d 100%)',
    'linear-gradient(170deg, #1b1912 0%, #332d1e 52%, #0b0905 100%)',
    'linear-gradient(170deg, #101e1c 0%, #1c3a34 52%, #060c0b 100%)',
    'linear-gradient(170deg, #0b1c24 0%, #143643 52%, #050b0e 100%)',
    'linear-gradient(170deg, #0e1826 0%, #1a2f4b 52%, #050a10 100%)',
    'linear-gradient(170deg, #141d1b 0%, #223632 52%, #070b0a 100%)',
    'linear-gradient(170deg, #1b1618 0%, #342529 52%, #0a0708 100%)',
    'linear-gradient(170deg, #1f160e 0%, #3b2816 52%, #0b0704 100%)',
    'linear-gradient(170deg, #141a24 0%, #233246 52%, #06090d 100%)',
    'linear-gradient(170deg, #0b171e 0%, #15303c 52%, #05090c 100%)'
  ];

  // Safe DOM helper (never uses innerHTML for dynamic data)
  function el(tag, attrs, text) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else node.setAttribute(k, v);
      }
    }
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  // Theme management (honors prefers-color-scheme + saves only theme pref)
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle-btn');
  const themeLbl = document.getElementById('theme-toggle-label');
  function applyTheme(mode) {
    const m = mode === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', m);
    if (themeLbl) themeLbl.textContent = m === 'dark' ? '☀ Light' : '🌙 Dark';
    try { localStorage.setItem('adp_theme', m); } catch (_) {}
  }
  const savedTheme = (() => {
    try { return localStorage.getItem('adp_theme'); } catch (_) { return null; }
  })();
  applyTheme(savedTheme || 'dark');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }
  const dLight = document.getElementById('drawer-light-btn');
  const dDark = document.getElementById('drawer-dark-btn');
  if (dLight) dLight.addEventListener('click', () => { applyTheme('light'); closeDrawer(); });
  if (dDark) dDark.addEventListener('click', () => { applyTheme('dark'); closeDrawer(); });

  // Modern Web Guidance scroll-snap <dialog> drawer with fallbacks
  const drawer = document.getElementById('drawer');
  const openBtn = document.getElementById('drawer-open');
  const closeBtn = document.getElementById('drawer-close');
  const scroller = drawer ? drawer.querySelector('.Drawer-scroller') : null;
  const sheet = drawer ? drawer.querySelector('.Drawer-sheet') : null;

  async function openDrawer() {
    if (!drawer || !scroller) return;
    drawer.showModal();
    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }
  function closeDrawer() {
    if (!drawer || !scroller) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }
  if (drawer && openBtn && closeBtn && scroller && sheet) {
    if (!CSS.supports('animation-timeline: scroll()')) {
      scroller.addEventListener('scroll', () => {
        const ratio = 1 - scroller.scrollLeft / Math.max(1, sheet.offsetWidth);
        drawer.style.setProperty('--drawer-backdrop', String(Math.max(0, Math.min(1, ratio))));
      });
    }
    const threshold = Math.max(0.001, 1 / Math.max(1, window.innerWidth));
    const io = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry) return;
      if (entry.intersectionRatio < threshold && drawer.open) {
        drawer.close();
        openBtn.setAttribute('aria-expanded', 'false');
      } else if (entry.intersectionRatio >= 0.99) {
        openBtn.setAttribute('aria-expanded', 'true');
      }
    }, { root: drawer, threshold: [threshold, 1] });
    io.observe(sheet);

    openBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', (e) => {
      if (!sheet.contains(e.target)) closeDrawer();
    });
    drawer.addEventListener('cancel', (e) => {
      if (e.cancelable) { e.preventDefault(); closeDrawer(); }
    });
    drawer.querySelectorAll('[data-close-drawer]').forEach((node) => {
      node.addEventListener('click', closeDrawer);
    });
  }

  // Date detail modal with closedby="any" + Safari fallback
  const dateDialog = document.getElementById('date-dialog');
  if (dateDialog) {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dateDialog.addEventListener('click', (e) => {
        if (e.target !== dateDialog) return;
        const r = dateDialog.getBoundingClientRect();
        const inside = r.top <= e.clientY && e.clientY <= r.top + r.height &&
                       r.left <= e.clientX && e.clientX <= r.left + r.width;
        if (!inside) dateDialog.close();
      });
    }
    document.getElementById('dlg-close')?.addEventListener('click', () => dateDialog.close());
    document.getElementById('dlg-x')?.addEventListener('click', () => dateDialog.close());
  }

  // PWA Install Prompt
  let deferredPrompt = null;
  const pwaBtn = document.getElementById('pwa-install-btn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (pwaBtn) pwaBtn.hidden = false;
  });
  if (pwaBtn) {
    pwaBtn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      pwaBtn.hidden = true;
    });
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // State & Data Loading
  let payload = null;
  let dayMap = new Map();
  let currentMonth = (new Date().getFullYear() === 2027) ? (new Date().getMonth() + 1) : 1;
  let activeFilter = 'all';
  let wpDate = new Date();
  if (wpDate.getFullYear() < 2026 || (wpDate.getFullYear() === 2026 && wpDate.getMonth() === 11 && wpDate.getDate() < 28)) {
    wpDate = new Date(2027, 0, 1);
  } else if (wpDate.getFullYear() > 2027) {
    wpDate = new Date(2027, 0, 1);
  }

  function isoOf(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function showDateModal(info) {
    if (!dateDialog || !info) return;
    const dt = new Date(2027, info.m - 1, info.day);
    document.getElementById('dlg-sub').textContent =
      `${MONTH_NAMES[info.m].toUpperCase()} 2027 • ${WEEKDAY_FULL[dt.getDay()].toUpperCase()}`;
    document.getElementById('dlg-title').textContent = String(info.day).padStart(2, '0');
    const moon = info.poonam ? ' ○ પૂનમ' : (info.amas ? ' ● અમાસ' : (info.ekadashi ? ' ◆ એકાદશી' : ''));
    document.getElementById('dlg-gu').textContent = `${info.gm_gu} ${info.t_gu}${moon}`;
    document.getElementById('dlg-en').textContent = `${info.gm_en} ${info.t_en} • Vikram Samvat ${info.vs}`;
    document.getElementById('dlg-sr').textContent = `Sunrise (Ahmedabad IST): ${info.sr}`;

    const holBox = document.getElementById('dlg-hols');
    holBox.replaceChildren();
    if (info.hols && info.hols.length) {
      for (const h of info.hols) {
        const card = el('div', { class: `dlg-hol-item ${h.type}` });
        const badge = h.type === 'public' ? 'PUBLIC / NATIONAL HOLIDAY' :
          (h.type === 'gujarat' ? 'GUJARAT FESTIVAL' : 'CALENDAR / OPTIONAL');
        card.appendChild(el('div', { style: 'font-size:0.68rem;font-weight:700;letter-spacing:0.1em;color:var(--gold);' }, badge));
        card.appendChild(el('div', { style: 'font-weight:700;font-size:0.98rem;margin-top:2px;' }, h.name));
        if (h.gu) card.appendChild(el('div', { style: 'font-size:0.86rem;color:var(--ink-muted);' }, h.gu));
        holBox.appendChild(card);
      }
    } else {
      holBox.appendChild(el('div', { style: 'font-size:0.86rem;color:var(--ink-muted);' }, 'Regular calendar day (no major holiday listed).'));
    }
    dateDialog.showModal();
  }

  function renderMonthStrip() {
    const strip = document.getElementById('month-strip');
    if (!strip) return;
    strip.replaceChildren();
    for (let m = 1; m <= 12; m++) {
      const b = el('button', {
        type: 'button',
        class: `m-chip${m === currentMonth ? ' active' : ''}`,
        role: 'tab',
        'aria-selected': m === currentMonth ? 'true' : 'false'
      }, MONTH_SHORT[m]);
      b.addEventListener('click', () => {
        currentMonth = m;
        renderCalendar();
      });
      strip.appendChild(b);
    }
  }

  function renderCalendar() {
    if (!payload) return;
    renderMonthStrip();
    const days = payload.days.filter((x) => x.m === currentMonth);
    const gmNames = [...new Set(days.map((x) => x.gm_gu))];
    const vsYears = [...new Set(days.map((x) => x.vs))];
    const vsStr = vsYears.length === 1 ? `VS ${vsYears[0]}` : `VS ${vsYears[0]} → ${vsYears[1]}`;

    document.getElementById('cal-month-title').textContent = `${MONTH_NAMES[currentMonth].toUpperCase()} 2027`;
    document.getElementById('cal-gu-pill').textContent = `${gmNames.join(' – ')} • ${vsStr}`;

    const grid = document.getElementById('cal-grid');
    grid.replaceChildren();

    const first = new Date(2027, currentMonth - 1, 1);
    const startOffset = first.getDay(); // 0=Sun..6=Sat
    const total = Math.ceil((startOffset + days.length) / 7) * 7;

    for (let i = 0; i < total; i++) {
      const idx = i - startOffset;
      if (idx < 0 || idx >= days.length) {
        grid.appendChild(el('div', { class: 'd-cell out', 'aria-hidden': 'true' }));
        continue;
      }
      const info = days[idx];
      const isSun = (i % 7 === 0);
      let pType = null;
      for (const h of info.hols) {
        if (h.type === 'public') { pType = 'public'; break; }
        if (h.type === 'gujarat') pType = 'gujarat';
        else if (!pType) pType = 'observance';
      }
      const cls = ['d-cell'];
      if (isSun) cls.push('sun');
      if (pType) cls.push(`hol-${pType}`);

      const cell = el('button', { type: 'button', class: cls.join(' '), role: 'gridcell' });
      const top = el('div', { class: 'd-top' });
      top.appendChild(el('span', { class: 'd-num' }, String(info.day)));
      const mark = info.poonam ? '○' : (info.amas ? '●' : (info.ekadashi ? '◆' : ''));
      top.appendChild(el('span', { class: `d-tithi${info.poonam || info.amas ? ' special' : ''}` }, `${mark}${info.t_gu}`));
      cell.appendChild(top);

      if (info.hols.length) {
        cell.appendChild(el('div', { class: `d-hol-pill pill-${pType}` }, info.hols[0].short));
      }
      const bot = el('div', { class: 'd-bot' });
      bot.appendChild(el('span', null, info.day === 1 || info.t_num === 1 ? info.gm_gu : ''));
      bot.appendChild(el('span', null, info.t_en));
      cell.appendChild(bot);

      cell.addEventListener('click', () => showDateModal(info));
      grid.appendChild(cell);
    }
  }

  function renderHolidays() {
    if (!payload) return;
    const grid = document.getElementById('hol-grid');
    grid.replaceChildren();
    const list = payload.holidays.filter((h) => activeFilter === 'all' || h.type === activeFilter);
    for (const h of list) {
      const card = el('button', { type: 'button', class: `hol-card hol-type-${h.type}` });
      const dBox = el('div', { class: 'hol-date-box' });
      dBox.appendChild(el('strong', null, String(h.day).padStart(2, '0')));
      dBox.appendChild(el('span', null, MONTH_SHORT[h.month]));
      card.appendChild(dBox);

      const info = el('div', { class: 'hol-info' });
      info.appendChild(el('strong', null, h.name));
      const sub = `${h.weekday} • ${h.gm_gu} ${h.tithi_gu}${h.gu ? ` • ${h.gu}` : ''}`;
      info.appendChild(el('small', null, sub));
      card.appendChild(info);

      card.addEventListener('click', () => {
        const di = dayMap.get(h.date);
        if (di) showDateModal(di);
      });
      grid.appendChild(card);
    }
  }

  function renderWallpaperPreview() {
    if (!payload) return;
    const iso = isoOf(wpDate);
    const screen = document.getElementById('wp-screen');
    if (screen) screen.style.background = WP_GRADIENTS[wpDate.getMonth()];

    document.getElementById('wp-weekday').textContent = WEEKDAY_FULL[wpDate.getDay()].toUpperCase();
    document.getElementById('wp-day').textContent = String(wpDate.getDate()).padStart(2, '0');
    document.getElementById('wp-month-year').textContent = `${MONTH_NAMES[wpDate.getMonth() + 1].toUpperCase()} ${wpDate.getFullYear()}`;

    const info = dayMap.get(iso) || payload.fallbackDays2026[iso] || payload.days[0];
    if (info) {
      const moon = info.poonam ? ' ○' : (info.amas ? ' ●' : (info.ekadashi ? ' ◆' : ''));
      document.getElementById('wp-tithi-gu').textContent = `${info.gm_gu} ${info.t_gu}${moon}`;
      document.getElementById('wp-tithi-en').textContent = `${info.gm_en} ${info.t_en} • VS ${info.vs}`;
    }

    const upBox = document.getElementById('wp-upcoming-list');
    upBox.replaceChildren();
    let upcoming = payload.holidays.filter((h) => h.date >= iso).slice(0, 4);
    if (!upcoming.length) upcoming = payload.holidays.slice(0, 4);
    for (const h of upcoming) {
      const row = el('div', { class: 'wp-up-row' });
      row.appendChild(el('span', { class: 'wp-up-date' }, `${String(h.day).padStart(2, '0')} ${MONTH_SHORT[h.month]}`));
      row.appendChild(el('span', { style: 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;' }, h.short));
      upBox.appendChild(row);
    }
  }

  document.getElementById('cal-prev')?.addEventListener('click', () => {
    currentMonth = currentMonth > 1 ? currentMonth - 1 : 12;
    renderCalendar();
  });
  document.getElementById('cal-next')?.addEventListener('click', () => {
    currentMonth = currentMonth < 12 ? currentMonth + 1 : 1;
    renderCalendar();
  });
  document.getElementById('wp-prev-day')?.addEventListener('click', () => {
    wpDate = new Date(wpDate.getTime() - 86400000);
    renderWallpaperPreview();
  });
  document.getElementById('wp-next-day')?.addEventListener('click', () => {
    wpDate = new Date(wpDate.getTime() + 86400000);
    renderWallpaperPreview();
  });
  document.getElementById('wp-today')?.addEventListener('click', () => {
    wpDate = new Date();
    renderWallpaperPreview();
  });
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter') || 'all';
      renderHolidays();
    });
  });

  fetch('./assets/calendar_2027.json')
    .then((r) => r.json())
    .then((data) => {
      payload = data;
      dayMap = new Map(data.days.map((d) => [d.d, d]));
      renderCalendar();
      renderHolidays();
      renderWallpaperPreview();
    })
    .catch(() => {
      const g = document.getElementById('cal-grid');
      if (g) g.appendChild(el('div', { style: 'padding:1.5rem;grid-column:1/-1;text-align:center;' }, 'Unable to load 2027 calendar data offline.'));
    });
})();
