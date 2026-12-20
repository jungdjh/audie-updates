// Audie's real wave for the hero video's Mac screen.
// Bar shape is a straight port of BrandWave.hewn in the Mac app (Views.swift):
// 4:3 bar-to-gap, chamfered ends, alternating ±0.4 lean, uneven cut from |sin(i·2.399)|.
// Flat clay color only: no gradients, gloss or 3D.
//
// Timeline (one loop, ~9 s):
//   0.0–4.2 s  ripples arrive: one voice at a time, the bars follow it in clay orange
//   4.2–5.4 s  the bars fall into rows
//   5.4–8.2 s  stacked lines, one color per speaker (no readable text)
//   8.2–9.0 s  fade, loop
window.AudieWave = function (canvas, opts = {}) {
  const ctx = canvas.getContext('2d');
  const CLAY = '#D97757', FAINT = '#5F5E5A';
  const SPEAKERS = opts.speakers || ['#85B7EB', '#5DCAA5', '#ED93B1', '#EF9F27'];  // app's dark-mode speaker colors
  // who talks when (seconds) in the ripple phase; matches the order ripples reach the Mac in the video
  const TURNS = opts.turns || [[0.2, 1.3, 0], [1.3, 2.3, 1], [2.3, 3.2, 2], [3.2, 4.2, 0]];
  const LOOP = 9.0, FALL = [4.2, 5.4], HOLD = 8.2;
  const ease = t => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  let dpr = 1, W = 0, H = 0, t0 = performance.now(), raf = 0, paused = false, pausedAt = 0;
  // ?t=seconds freezes one frame (review shots); reduced motion shows the finished rows, still
  const fixedT = parseFloat(new URLSearchParams(location.search).get('t'));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const still = !isNaN(fixedT) ? fixedT : (calm ? 6.5 : NaN);
  const hex = c => [1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };

  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  }

  // Exactly BrandWave.hewn from the Mac app (Views.swift): chamfered ends, small lean.
  function hewn(x, midY, w, h, lean) {
    const c = Math.min(w * 0.35, h / 3), top = midY - h / 2, bot = midY + h / 2;
    ctx.beginPath();
    ctx.moveTo(x + c + lean, top);
    ctx.lineTo(x + w - c + lean, top);
    ctx.lineTo(x + w + lean * 0.5, top + c);
    ctx.lineTo(x + w - lean * 0.5, bot - c);
    ctx.lineTo(x + w - c - lean, bot);
    ctx.lineTo(x + c - lean, bot);
    ctx.lineTo(x - lean * 0.5, bot - c);
    ctx.lineTo(x + lean * 0.5, top + c);
    ctx.closePath();
  }

  // a voice-like level for bar i at time t (0..1). Each turn rises from and falls back to
  // silence, so the bars never jump between speakers.
  function level(i, n, t) {
    // newest on the right: bars further left show slightly older sound
    const tt = t - (n - 1 - i) * 0.018;
    const turn = TURNS.find(([a, b]) => tt >= a && tt < b);
    if (!turn) return 0;
    const [a, b] = turn, age = (tt - a) / (b - a);
    const syll = 0.55 + 0.45 * Math.abs(Math.sin(tt * 11.3 + i * 0.7)) * Math.abs(Math.sin(tt * 4.1));
    return syll * Math.pow(Math.sin(age * Math.PI), 0.6);
  }

  function draw(now) {
    raf = 0;
    if (W < 1 || H < 1) return;
    const t = isNaN(still) ? ((now - t0) / 1000) % LOOP : still;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    // the app's proportions (4 pt bars, 3 pt gaps, 0.4 pt lean alternating), scaled to the screen
    const u = W / 150, n = opts.bars || Math.floor((W * 0.8 + 3 * u) / (7 * u)), gap = 3 * u;
    const widths = Array(n).fill(4 * u);
    const leans = widths.map((w, i) => (i % 2 === 0 ? 0.4 : -0.4) * u);
    const total = n * 4 * u + gap * (n - 1);
    const x0 = (W - total) / 2, midY = H / 2, rest = 4 * u;
    const xs = []; { let x = x0; for (const w of widths) { xs.push(x); x += w + gap; } }
    const fall = ease((t - FALL[0]) / (FALL[1] - FALL[0]));
    const fade = t > HOLD ? 1 - ease((t - HOLD) / (LOOP - HOLD)) : Math.min(1, t / 0.2);
    ctx.globalAlpha = fade;

    // rows the bars fall into: 6 stacked lines, colored by who spoke
    const rows = 6, rowGap = H * 0.11, rowH = Math.max(3, H * 0.028), top = midY - (rows - 1) * rowGap / 2;
    const rowSpeaker = [0, 1, 1, 2, 3, 0].map(k => k % SPEAKERS.length);
    const rowLen = [0.92, 0.7, 0.55, 0.85, 0.62, 0.78];

    for (let i = 0; i < n; i++) {
      const lv = level(i, n, Math.min(t, FALL[0]));   // held through the fall, so nothing snaps
      const texture = 0.45 + 0.55 * Math.abs(Math.sin(i * 2.399));
      const live = Math.max(rest, lv * texture * H * 0.62);
      const x = xs[i], barW = widths[i], lean = leans[i];
      // row r takes bars first..first+cnt-1, laid left to right like words on a line
      const r = Math.floor(i * rows / n), first = Math.ceil(r * n / rows), cnt = Math.ceil((r + 1) * n / rows) - first;
      const j = i - first, g = W * 0.012, segW = (total * rowLen[r] - (cnt - 1) * g) / cnt;
      const ty = top + r * rowGap, tx = x0 + j * (segW + g);
      if (fall <= 0) {
        ctx.fillStyle = lv > 0.02 ? CLAY : FAINT;
        hewn(x, midY, barW, live, lean);
        ctx.fill();
      } else {
        // fall: each bar flattens and slides to its place in a row, taking the speaker's color
        const cx = x + (tx - x) * fall, cy = midY + (ty - midY) * fall;
        const h = live + (rowH - live) * fall;
        const w = barW + (segW - barW) * fall;
        ctx.fillStyle = mix(CLAY, SPEAKERS[rowSpeaker[r]], ease((fall - 0.25) / 0.6));
        hewn(cx, cy, Math.max(barW, w), h, lean * (1 - fall));
        ctx.fill();
      }
    }
    // the speaker dot at the start of each row, like the app's name chips
    if (fall > 0.6) {
      ctx.globalAlpha = fade * ease((fall - 0.6) / 0.4);
      for (let r = 0; r < rows; r++) {
        ctx.fillStyle = SPEAKERS[rowSpeaker[r]];
        ctx.beginPath(); ctx.arc(x0 - rowH * 2.4, top + r * rowGap, rowH * 0.9, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    if (!paused && isNaN(still)) raf = requestAnimationFrame(draw);
  }

  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const api = {
    pause() { if (!paused) { paused = true; pausedAt = performance.now(); cancelAnimationFrame(raf); raf = 0; } },
    play()  { if (paused) { t0 += performance.now() - pausedAt; paused = false; kick(); } }
  };
  size(); kick();
  addEventListener('resize', () => { size(); kick(); });
  // stop drawing while off screen or in a background tab
  let seen = true;
  new IntersectionObserver(es => { seen = es[0].isIntersecting; seen && !document.hidden ? api.play() : api.pause(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { seen && !document.hidden ? api.play() : api.pause(); });
  return api;
};
