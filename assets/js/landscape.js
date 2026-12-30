// An illustrative surface, sampled in depth order. It uses no network or GPU libraries.
(() => {
  const figure = document.querySelector('.landscape');
  const canvas = figure.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = figure.querySelector('.motion');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 760px)');
  const cols = 168, rows = 112;
  const w = 1000, h = 710;
  let width = 0, height = 0, running = !reduce.matches, visible = true;
  let phase = 0, raf, lastTime = 0;
  let pointerX = 0, pointerY = 0, tilt = 0, lift = 0;
  let light, mesh, glow;
  let seed = 214;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const dust = Array.from({length: 580}, () => [random() * w, random() * h, random() ** 3, random() * 6.28]);
  const crosshairs = [[145, 292], [344, 115], [720, 160], [829, 483], [387, 573], [617, 386]];
  const points = new Float32Array(2 * (cols + 1) * (rows + 1));
  const pins = [[53, 62], [90, 34], [110, 79], [128, 47], [76, 86]];
  const gaussian = (x, y) => Math.exp(-x * x - y * y);

  function surface(t) {
    const a = Math.sin(t * .72), b = Math.cos(t * .52);
    const p = .54 + a * .027 + tilt * .027;
    let i = 0;
    for (let j = 0; j <= rows; j++) {
      const v = j / rows;
      const skew = (v - .52) * (.18 + tilt * .06);
      for (let k = 0; k <= cols; k++) {
        const u = k / cols;
        const x = (u - .5) * (1.12 + v * .29) + .5 + skew;
        const peak = .39 * gaussian((u - p + (v - .33) * .25) * 8.4, (v - .33) * 4.3);
        const near = .235 * gaussian((u - .33 - .02 * b - .36 * (v - .61)) * 9.3, (v - .61 - .04 * a) * 4.7);
        const right = .215 * gaussian((u - .79 - .47 * (v - .52)) * 8.5, (v - .52 + .04 * b) * 5.7);
        const front = .175 * gaussian((u - .6 - .024 * a + .28 * (v - .79)) * 10.3, (v - .79) * 6);
        const ripple = .04 * Math.sin(16 * u - 7 * v + t) * Math.cos(6 * v + .7 * t);
        const y = .415 + .415 * v + (x - .5) * .08 + ripple
          - (peak + near + right + front) * (1 + lift * .07 + .035 * Math.sin(t));
        points[i++] = x * w;
        points[i++] = y * h;
      }
    }
  }

  function palette() {
    light = document.documentElement.dataset.theme === 'light';
    mesh = ctx.createLinearGradient(300, 185, 782, 495);
    const colors = light ? ['#117c98', '#00897c', '#0875bd', '#4c4dc3']
                         : ['#20b6e5', '#51ffe0', '#349cff', '#9275ff'];
    [0, .33, .69, 1].forEach((stop, i) => mesh.addColorStop(stop, colors[i]));
    glow = ctx.createRadialGradient(540, 260, 5, 540, 260, 335);
    glow.addColorStop(0, light ? '#41d7bd33' : '#1aeed220');
    glow.addColorStop(1, '#1aeed200');
  }

  function sky(t) {
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = light ? '#47889b' : '#8addff';
    for (const [x, y, r, offset] of dust) {
      ctx.globalAlpha = (.26 + r * .74) * (.7 + .3 * Math.cos(t * 1.5 + offset));
      ctx.fillRect(x + 4 * Math.sin(t + offset), y + 6 * Math.cos(t * .7 + offset), .8 + r * 2, .8 + r * 2);
    }
    ctx.globalAlpha = .5;
    ctx.strokeStyle = light ? '#297486' : '#76dded';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    for (const [x, y] of crosshairs) {
      ctx.moveTo(x - 5, y); ctx.lineTo(x + 5, y);
      ctx.moveTo(x, y - 5); ctx.lineTo(x, y + 5);
    }
    ctx.stroke();
  }

  function grid() {
    const stride = (cols + 1) * 2;
    ctx.strokeStyle = mesh;
    ctx.lineWidth = 1;
    ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
    for (let row = 0; row <= rows; row++) {
      ctx.globalAlpha = (.06 + .58 * Math.sin(Math.PI * row / rows)) * (row % 5 ? .78 : 1);
      const start = row * stride;
      ctx.beginPath();
      for (let i = start; i < start + stride; i += 2) ctx.lineTo(points[i], points[i + 1]);
      ctx.stroke();
    }
    ctx.globalAlpha = light ? .2 : .26;
    ctx.lineWidth = .75;
    ctx.beginPath();
    for (let col = 0; col <= cols; col++) {
      ctx.moveTo(points[col * 2], points[col * 2 + 1]);
      for (let i = col * 2 + stride; i < points.length; i += stride) ctx.lineTo(points[i], points[i + 1]);
    }
    ctx.stroke();
    ctx.globalAlpha = .95;
    ctx.fillStyle = mesh;
    ctx.beginPath();
    for (let j = 0; j <= rows; j += 2) {
      for (let i = j * stride; i < (j + 1) * stride; i += 4) {
        const r = j % 6 ? 1.65 : 2.3;
        ctx.rect(points[i] - r / 2, points[i + 1] - r / 2, r, r);
      }
    }
    ctx.fill();
    // Dissolve the near edge of the wireframe before painting the markers.
    ctx.globalCompositeOperation = 'destination-in';
    ctx.globalAlpha = 1;
    const fade = ctx.createLinearGradient(0, 0, 0, h);
    fade.addColorStop(.63, '#000');
    fade.addColorStop(.86, '#0000');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
  }

  function markers(t) {
    pins.forEach(([u, v], n) => {
      const i = 2 * (v * (cols + 1) + u);
      const x = points[i], y = points[i + 1];
      const ink = light ? '#05757d' : n < 2 ? '#86ffed' : '#9bcfff';
      ctx.globalAlpha = .66;
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = ink;
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.moveTo(x, y - (n === 1 ? 60 : 82 + 16 * n));
      ctx.lineTo(x, y - 9);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      const pulse = 1 + .12 * Math.sin(2 * t + n);
      const halo = ctx.createRadialGradient(x, y, 1, x, y, 35 * pulse);
      halo.addColorStop(0, ink + 'd0');
      halo.addColorStop(.22, ink + '60');
      halo.addColorStop(1, ink + '00');
      ctx.fillStyle = halo;
      ctx.fillRect(x - 40, y - 40, 80, 80);
      ctx.fillStyle = light ? ink : '#fff';
      ctx.shadowColor = ink;
      ctx.shadowBlur = 13;
      ctx.beginPath(); ctx.arc(x, y, 4 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = .48;
      ctx.beginPath(); ctx.arc(x, y, 9 * pulse, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    surface(phase);
    sky(phase);
    grid();
    markers(phase);
  }
  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    palette();
    draw();
  }
  function animate(now) {
    if (!lastTime || now - lastTime >= 1000 / (mobile.matches ? 20 : 30) - 1) {
      phase += lastTime ? Math.min(80, now - lastTime) * .00063 : 0;
      lastTime = now;
      tilt += (pointerX - tilt) * .075;
      lift += (pointerY - lift) * .075;
      draw();
    }
    raf = requestAnimationFrame(animate);
  }
  function update() {
    cancelAnimationFrame(raf);
    motion.setAttribute('aria-label', running ? 'Pause animation' : 'Play animation');
    figure.classList.toggle('paused', !running);
    lastTime = 0;
    if (running && visible && !document.hidden) raf = requestAnimationFrame(animate);
  }
  motion.addEventListener('click', () => { running = !running; update(); });
  reduce.addEventListener('change', () => { running = !reduce.matches; update(); });
  canvas.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    pointerX = event.offsetX / width * 2 - 1;
    pointerY = 1 - event.offsetY / height * 2;
  });
  canvas.addEventListener('pointerleave', () => { pointerX = pointerY = 0; });
  document.addEventListener('visibilitychange', update);
  document.addEventListener('themechange', () => { palette(); draw(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }).observe(figure);
  }
  figure.hidden = false;
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(figure);
  else window.addEventListener('resize', resize);
  update();
})();
