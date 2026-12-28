(() => {
  const section = document.querySelector('.visitor-section');
  if (!section) return;
  const total = section.querySelector('.visitor-total');
  const status = section.querySelector('.visitor-status');
  const list = section.querySelector('.visitor-countries');
  const formatter = new Intl.NumberFormat('en');
  const names = typeof Intl.DisplayNames === 'function'
    ? new Intl.DisplayNames(['en'], {type: 'region'}) : null;

  // The globe records the pageview. Only read aggregate counts here.
  async function update() {
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 10000);
    try {
      const url = 'https://feed-pulse.com/api/widget/flags/' + section.dataset.site + '?include_bots=0';
      const response = await fetch(url, {
        credentials: 'omit', referrerPolicy: 'no-referrer', signal: abort.signal
      });
      if (!response.ok) throw new Error('No visitor totals');
      const data = await response.json();
      if (!Number.isSafeInteger(data.all_time) || !Array.isArray(data.countries)) {
        throw new Error('Invalid visitor totals');
      }
      const rows = data.countries.filter(row => Number.isSafeInteger(row.count) && row.count > 0)
        .sort((a, b) => b.count - a.count).slice(0, 5);
      const count = document.createElement('strong');
      count.textContent = formatter.format(data.all_time);
      total.replaceChildren(count, data.all_time === 1 ? ' visit in total' : ' visits in total');
      list.replaceChildren(...rows.map(row => {
        const item = document.createElement('li');
        const name = document.createElement('span');
        const code = String(row.country_code || '').toUpperCase();
        name.textContent = /^[A-Z]{2}$/.test(code) && code !== 'XX'
          ? (names ? names.of(code) : code) : 'Unknown location';
        const value = document.createElement('span');
        value.textContent = formatter.format(row.count);
        item.style.setProperty('--share', 100 * row.count / rows[0].count + '%');
        item.append(name, value);
        return item;
      }));
      status.textContent = rows.length ? '' : 'No locations to show yet.';
    } catch {
      if (!list.children.length) status.textContent = 'Visit counts are temporarily unavailable.';
    } finally {
      clearTimeout(timeout);
    }
  }

  // Give the globe time to register this visit before reading the totals.
  setTimeout(update, 1800);
  setInterval(() => { if (!document.hidden) update(); }, 60000);
})();
