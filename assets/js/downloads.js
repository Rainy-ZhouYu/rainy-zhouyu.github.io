// Keep the dated figure and totals usable even when Model Pulse is unavailable.
(() => {
  const dateLabel = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
  const number = value => value.toLocaleString('en-US');
  const validCount = value => Number.isSafeInteger(value) && value >= 0;

  async function refresh(row) {
    const id = row.dataset.hubId;
    const timer = new AbortController();
    const timeout = setTimeout(() => timer.abort(), 10000);
    try {
      const response = await fetch('https://modelpulse.ifsp.dev/api/dataset/' + id, {
        credentials: 'omit', referrerPolicy: 'no-referrer', signal: timer.signal
      });
      if (!response.ok) return;
      const { dataset, series } = await response.json();
      const time = row.querySelector('time');
      if (dataset?.id !== id || !Array.isArray(series?.day) || series.day.length < 2 ||
          series.day.at(-1) < time.dateTime) return;
      const points = series.day.map((day, i) => ({
        date: Date.parse(day + 'T00:00:00Z'), dl_all: series.dl_all[i], dl30: series.dl30[i]
      }));
      if (!points.every((p, i) => Number.isFinite(p.date) && validCount(p.dl_all) && validCount(p.dl30)
          && (!i || p.date > points[i - 1].date))) return;
      const last = points.at(-1);
      chart(row, points);
      row.querySelector('[data-total]').textContent = number(last.dl_all);
      row.querySelector('[data-recent]').textContent = number(last.dl30);
      time.dateTime = series.day.at(-1);
      time.textContent = dateLabel.format(last.date);
    } catch {
      // Network failure or a changed response format leaves the original snapshot in place.
    } finally {
      clearTimeout(timeout);
    }
  }

  function chart(row, points) {
    const panel = row.querySelector('.download-panel');
    const svg = panel.querySelector('svg');
    const end = new Date(points.at(-1).date);
    let range = 12, metric = 'dl_all', visible, x, y, cursor, selection;

    function add(tag, attrs, label, parent = svg) {
      const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
      if (label != null) node.textContent = label;
      parent.append(node);
      return node;
    }

    function pointAt(i) {
      if (!visible || i === selection) return;
      selection = i;
      const p = visible[i], cx = x(p.date), cy = y(p[metric]);
      const detail = dateLabel.format(p.date) + ' · ' + number(p[metric]);
      const text = i === visible.length - 1 ? number(p[metric]) : detail;
      const width = text.length * 7 + 15;
      const left = Math.min(svg.clientWidth - width - 2, cx > width + 42 ? cx - width - 8 : cx + 8);
      const top = Math.max(1, cy - 29);
      svg.setAttribute('aria-valuenow', i);
      svg.setAttribute('aria-valuetext', detail + ' downloads');
      cursor.replaceChildren();
      if (i !== visible.length - 1) {
        add('line', { x1: cx, x2: cx, y1: 12, y2: svg.clientHeight - 24, stroke: '#555b68', 'stroke-dasharray': '3 3' }, null, cursor);
      }
      add('circle', { cx, cy, r: 5, fill: '#386ff5', stroke: '#1c1c20', 'stroke-width': 2 }, null, cursor);
      const box = add('g', { transform: 'translate(' + left + ' ' + top + ')' }, null, cursor);
      add('rect', { width, height: 21, rx: 6, fill: '#fcfaf5', stroke: '#1c1c20' }, null, box);
      add('text', { x: width / 2, y: 14, 'text-anchor': 'middle', 'font-weight': 700, fill: '#17171b' }, text, box);
    }

    function draw() {
      const w = svg.clientWidth, h = svg.clientHeight;
      if (!w || !h) return;
      const left = 39, right = w - 10, bottom = h - 24;
      // Calendar months match the one-year view. Never fill missing observations with zeroes.
      const start = range ? Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + 1 - range, 1) : points[0].date;
      visible = points.filter(p => p.date >= start);
      if (!visible.length) return;
      const span = Math.max(1, end.getTime() - start);
      x = date => left + (date - start) / span * (right - left);
      const peak = Math.max(1, ...visible.map(p => p[metric]));
      const unit = 10 ** Math.floor(Math.log10(peak / 4));
      const tick = Math.max(1, Math.round(peak / 4 / unit) * unit);
      y = value => bottom - value / peak * (bottom - 29);
      svg.replaceChildren();
      svg.setAttribute('aria-label', (metric === 'dl_all' ? 'Cumulative' : 'Rolling 30-day') + ' downloads, ' +
        (range ? range + ' months' : 'full history'));
      svg.setAttribute('aria-valuemax', visible.length - 1);
      for (let v = 0; v <= peak; v += tick) {
        add('line', { x1: left, x2: right, y1: y(v), y2: y(v), stroke: v ? '#ddd9cf' : '#1c1c20', 'stroke-dasharray': v ? '2 3' : 'none' });
        add('text', { x: left - 6, y: y(v) + 4, 'text-anchor': 'end' }, v >= 1000 ? +(v / 1000).toFixed(1) + 'k' : v);
      }
      const first = new Date(start);
      const months = (end.getUTCFullYear() - first.getUTCFullYear()) * 12 + end.getUTCMonth() - first.getUTCMonth() + 1;
      const step = Math.max(1, Math.ceil(months / Math.max(2, Math.floor((right - left) / 34))));
      let lastX = -Infinity;
      for (let month = 0; ; month += step) {
        const t = Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + month, 1);
        if (t > end) break;
        const pos = Math.max(left, x(t));
        if (pos - lastX < 30 || pos > w - 12) continue;
        const tickDate = new Date(t);
        const label = months > 24 ? tickDate.getUTCFullYear() : monthLabel.format(t);
        add('text', { x: pos, y: h - 6, 'text-anchor': 'middle' }, label);
        lastX = pos;
      }
      const curve = visible.map(p => x(p.date).toFixed(2) + ',' + y(p[metric]).toFixed(2)).join(' ');
      add('polygon', { points: x(visible[0].date) + ',' + bottom + ' ' + curve + ' ' + right + ',' + bottom, fill: '#386ff5', opacity: .13 });
      add('polyline', { points: curve, fill: 'none', stroke: '#1b1b20', 'stroke-width': 4.2 });
      add('polyline', { points: curve, fill: 'none', stroke: '#386ff5', 'stroke-width': 2.3 });
      cursor = add('g', {});
      selection = -1;
      pointAt(visible.length - 1);
    }

    panel.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
      if (button.dataset.metric) metric = button.dataset.metric;
      else range = Number(button.dataset.range);
      for (const choice of button.parentElement.children) choice.setAttribute('aria-pressed', choice === button);
      draw();
    }));
    svg.addEventListener('pointermove', event => {
      const pos = event.clientX - svg.getBoundingClientRect().left;
      const nearest = visible.reduce((i, p, j) => Math.abs(x(p.date) - pos) < Math.abs(x(visible[i].date) - pos) ? j : i, 0);
      pointAt(nearest);
    });
    const reset = () => pointAt(visible.length - 1);
    svg.addEventListener('pointerleave', reset);
    svg.addEventListener('blur', reset);
    svg.addEventListener('keydown', event => {
      const next = { ArrowLeft: selection - 1, ArrowRight: selection + 1, Home: 0, End: visible.length - 1 }[event.key];
      if (next == null) return;
      event.preventDefault();
      pointAt(Math.max(0, Math.min(next, visible.length - 1)));
    });
    const resize = new ResizeObserver(draw);
    panel.hidden = false;
    row.querySelector('.download-snapshot').hidden = true;
    draw();
    resize.observe(svg);
  }

  for (const row of document.querySelectorAll('.dataset-paper')) {
    if (!('IntersectionObserver' in window)) { refresh(row); continue; }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      refresh(row);
    }, { rootMargin: '700px' });
    observer.observe(row);
  }
})();
