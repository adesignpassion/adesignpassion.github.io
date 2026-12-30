(() => {
  'use strict';
  const MONTHS = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const MSHORT = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const WDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const now = new Date();
  const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  document.getElementById('w-day').textContent = String(now.getDate()).padStart(2, '0');
  document.getElementById('w-mon').textContent = `${MONTHS[now.getMonth() + 1].toUpperCase()} ${now.getFullYear()}`;
  document.getElementById('w-wd').textContent = WDAYS[now.getDay()];

  fetch('./assets/calendar_2027.json')
    .then((r) => r.json())
    .then((data) => {
      const info = data.days.find((d) => d.d === iso) || data.fallbackDays2026[iso] || data.days[0];
      if (info) {
        document.getElementById('w-vs').textContent = `VS ${info.vs}`;
        const mark = info.poonam ? ' ○' : (info.amas ? ' ●' : (info.ekadashi ? ' ◆' : ''));
        document.getElementById('w-tithi').textContent = `${info.gm_gu} ${info.t_gu}${mark}`;
      }
      const box = document.getElementById('w-hols');
      box.replaceChildren();
      let list = data.holidays.filter((h) => h.date >= iso).slice(0, 4);
      if (!list.length) list = data.holidays.slice(0, 4);
      for (const h of list) {
        const row = document.createElement('div');
        row.className = 'row';
        const dEl = document.createElement('span');
        dEl.textContent = `${String(h.day).padStart(2, '0')} ${MSHORT[h.month]}`;
        const nEl = document.createElement('span');
        nEl.textContent = h.short;
        nEl.style.textAlign = 'right';
        row.appendChild(dEl);
        row.appendChild(nEl);
        box.appendChild(row);
      }
    })
    .catch(() => {});
})();
