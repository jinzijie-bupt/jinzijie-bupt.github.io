(() => {
  const section = document.querySelector('.visitor-section');
  if (!section) return;
  const canvas = section.querySelector('canvas');
  const total = section.querySelector('.visitor-total');
  const status = section.querySelector('.visitor-status');
  const select = section.querySelector('select');
  const site = encodeURIComponent(section.dataset.site);
  const formatter = new Intl.NumberFormat('en');
  const names = typeof Intl.DisplayNames === 'function'
    ? new Intl.DisplayNames(['en'], {type: 'region'}) : null;
  let locations = [];
  let map;
  let longitude = 100, latitude = 25;

  // Orthographic globe. Each pin represents a country or region, never an individual IP.
  const rad = Math.PI / 180;
  function draw() {
    if (!map) return;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(3, 0, 0, 3, 156, 156);
    ctx.clearRect(-52, -52, 104, 104);
    const cos = Math.cos(latitude * rad), sin = Math.sin(latitude * rad);
    function dot(x, y, radius, color) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
    }
    function project(lon, lat, pin) {
      const angle = (lon - longitude) * rad;
      const z = Math.cos(lat * rad) * Math.cos(angle);
      const y = Math.sin(lat * rad);
      if (z * cos + y * sin <= 0) return;
      const px = 47 * Math.cos(lat * rad) * Math.sin(angle);
      const py = 47 * (z * sin - y * cos);
      if (!pin) return dot(px, py, 1, '#4880b5');
      dot(px, py, 4, '#fff');
      dot(px, py, 3, '#e85b27');
    }
    const ocean = ctx.createRadialGradient(-16, -20, 4, 0, 0, 49);
    ocean.addColorStop(0, '#f5fbff');
    ocean.addColorStop(1, '#cde3f8');
    dot(0, 0, 49, ocean);
    for (const row of map.rows) {
      for (let i = 1; i < row.length; i++) project(row[i], row[0], false);
    }
    for (const code of locations) {
      if (map.labels[code]) project(...map.labels[code], true);
    }
  }

  function center() {
    const point = map?.labels[select.value];
    if (point) [longitude, latitude] = point;
    draw();
  }
  select.addEventListener('change', center);
  let drag;
  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    canvas.setPointerCapture(event.pointerId);
    drag = {x: event.clientX, y: event.clientY, longitude, latitude};
  });
  canvas.addEventListener('pointermove', event => {
    if (!drag || !canvas.hasPointerCapture(event.pointerId)) return;
    longitude = drag.longitude + (drag.x - event.clientX) * 1.6;
    latitude = Math.max(-90, Math.min(90, drag.latitude + (event.clientY - drag.y) * 1.6));
    draw();
  });
  canvas.addEventListener('pointerup', event => {
    if (drag && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 4) center();
  });
  canvas.addEventListener('lostpointercapture', () => { drag = null; });
  fetch(canvas.dataset.map).then(r => r.json()).then(data => {
    map = data;
    center();
  }).catch(() => { canvas.hidden = true; });

  // Keep the same FeedPulse site and count the page once, independently of map interaction.
  const api = 'https://feed-pulse.com/api/';
  const options = {credentials: 'omit', referrerPolicy: 'no-referrer'};
  async function recordVisit() {
    try {
      if (localStorage.getItem('_fp_ignore_' + site) === '1') return;
    } catch { /* Storage may be disabled. */ }
    await fetch(api + 'track/' + site, {
      ...options, method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        host: location.host, landing_page: location.pathname, title: document.title.slice(0, 160),
        referrer: 'direct', session_id: Math.random().toString(36).slice(2, 14)
      }), keepalive: true
    });
  }

  async function update() {
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 10000);
    try {
      const response = await fetch(api + 'widget/flags/' + site + '?include_bots=0',
        {...options, signal: abort.signal});
      if (!response.ok) throw new Error('No visitor totals');
      const data = await response.json();
      if (!Number.isSafeInteger(data.all_time) || !Array.isArray(data.countries)) {
        throw new Error('Invalid visitor totals');
      }
      const rows = data.countries.filter(row => Number.isSafeInteger(row.count) && row.count > 0)
        .sort((a, b) => b.count - a.count);
      const count = document.createElement('strong');
      count.textContent = formatter.format(data.all_time);
      total.replaceChildren(count, data.all_time === 1 ? ' visit · All time' : ' visits · All time');
      const previous = select.value;
      const items = rows.map(row => {
        const code = String(row.country_code || 'XX').toUpperCase();
        const name = /^[A-Z]{2}$/.test(code) && code !== 'XX'
          ? (names ? names.of(code) : code) : 'Unknown location';
        return new Option(name + ' · ' + formatter.format(row.count), code);
      });
      locations = items.map(item => item.value);
      select.replaceChildren(...items);
      select.hidden = !items.length;
      status.textContent = items.length ? '' : 'No locations yet.';
      if (locations.includes(previous)) {
        select.value = previous;
        draw();
      } else center();
    } catch {
      if (!select.length) status.textContent = 'Counts unavailable.';
    } finally {
      clearTimeout(timeout);
    }
  }
  // A blocked tracking request must not prevent loading historical totals.
  Promise.race([recordVisit().catch(() => {}), new Promise(resolve => setTimeout(resolve, 2500))])
    .then(update);
  setInterval(() => { if (!document.hidden) update(); }, 60000);
})();
