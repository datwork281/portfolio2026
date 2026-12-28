// Phim và ảnh mẫu, vẽ bằng mã. Dự án nào có phim thật thì không dùng tới.
(function () {
'use strict';
const { rnd, ease, TAU } = ROOM, LOOP = 5;
const SCENES = {
  hall(c, w, h, t, v) {
    const [a, b, end] = [['#D0161C', '#8E0A10', '#F4F2EC'], ['#F4F2EC', '#CFCABE', '#C4161C'], ['#2B2725', '#0F0D0C', '#D0161C'], ['#E8742A', '#A8430F', '#0B0A0A']][v];
    c.fillStyle = a; c.fillRect(0, 0, w, h);
    const f = (t * 1.2) % 2;
    for (let k = 0; k < 16; k++) {
      const z = k - f + 1; if (z <= 0) continue;
      const s = 1 / (1 + (z - 1) * 0.42); if (s > 1.7) continue;
      c.fillStyle = k % 2 ? a : b;
      c.fillRect(w / 2 - w * s / 2, h / 2 - h * s / 2, w * s, h * s);
    }
    c.fillStyle = end; c.fillRect(w * 0.43, h * 0.43, w * 0.14, h * 0.14);
  },
  light(c, w, h, t, v) {
    const pal = [['#FF6A2B', '#E0181F', '#FFF1DC', '#A80D14'], ['#F4F2EC', '#B9B2A8', '#6E675E', '#FFFFFF'], ['#FF8A2B', '#FFC98A', '#C4161C', '#FFF1DC'], ['#E0181F', '#7A0A10', '#FF5A4A', '#F4F2EC']][v];
    c.fillStyle = '#050507'; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 150; i++) {
      const p = (rnd(i) + t * (0.2 + 0.2 * rnd(i + 200))) % 1, q = p * p, side = i % 2 ? 1 : -1;
      const x = w / 2 + side * q * w * 0.62, y = h / 2 + (rnd(i + 400) - 0.5) * h * (0.75 + q);
      c.globalAlpha = 0.15 + p * 0.7; c.fillStyle = pal[i % 4];
      c.fillRect(x, y, side * (4 + q * w * 0.4), 1 + q * h * 0.022);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  },
  cut(c, w, h, t, v) {
    const [a, b, d] = [['#F4F2EC', '#0B0A0A', '#C4161C'], ['#C4161C', '#F4F2EC', '#0B0A0A'], ['#0B0A0A', '#C4161C', '#F4F2EC'], ['#E8742A', '#0B0A0A', '#F4F2EC']][v];
    const p = (t % 2.5) / 2.5, line = ease(p / 0.22), gap = ease((p - 0.26) / 0.3) * (1 - ease((p - 0.82) / 0.18));
    c.fillStyle = d; c.fillRect(0, 0, w, h);
    const half = (sg) => {
      c.save(); c.translate(sg * w * 0.05 * gap, sg * h * 0.13 * gap);
      c.beginPath(); c.moveTo(-w, h * 0.96); c.lineTo(w * 2, h * 0.04);
      c.lineTo(w * 2, sg > 0 ? h * 2 : -h); c.lineTo(-w, sg > 0 ? h * 2 : -h); c.closePath(); c.clip();
      c.fillStyle = a; c.fillRect(-w, -h, w * 3, h * 3);
      c.fillStyle = b; c.fillRect(w * 0.7, -h, w * 0.12, h * 3); c.restore();
    };
    half(-1); half(1);
    if (gap < 0.02) { c.strokeStyle = b; c.lineWidth = Math.max(2, h * 0.006); c.beginPath(); c.moveTo(-w, h * 0.96); c.lineTo(-w + 3 * w * line, h * 0.96 - h * 0.92 * line); c.stroke(); }
  },
  ember(c, w, h, t, v) {
    const [bg, glow, sp] = [['#160303', '255,58,20', '#FFC38A'], ['#0B0A0A', '244,236,220', '#FFFFFF'], ['#1C0204', '208,22,28', '#FFB0A0'], ['#160A02', '240,130,40', '#FFE2B8']][v];
    const m = Math.max(w, h), k = 0.75 + 0.1 * Math.sin(t * 7) + 0.07 * Math.sin(t * 17);
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    const g = c.createRadialGradient(w / 2, h * 1.05, 0, w / 2, h * 1.05, m * 0.8);
    g.addColorStop(0, `rgba(${glow},${k})`); g.addColorStop(1, `rgba(${glow},0)`);
    c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = sp;
    for (let i = 0; i < 80; i++) {
      const p = (rnd(i) + t * (0.09 + 0.16 * rnd(i + 90))) % 1;
      c.globalAlpha = (1 - p) * 0.95; c.beginPath();
      c.arc(w * rnd(i + 50) + Math.sin(t * 1.6 + i) * w * 0.05, h * (1.05 - p * 1.15), m * (0.0018 + 0.004 * rnd(i + 7)), 0, TAU); c.fill();
    }
    c.globalAlpha = 1;
  },
  water(c, w, h, t, v) {
    const [a, b, ring] = [['#FBFAF5', '#CBC5B8', '#0B0A0A'], ['#D0161C', '#7A0A10', '#FFE3DA'], ['#24211F', '#0B0A0A', '#F4F2EC'], ['#F0903F', '#B34A12', '#FFF1DC']][v];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b);
    c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = ring; const m = Math.max(w, h);
    for (let i = 0; i < 9; i++) {
      const u = t * 0.4 + i * 0.37, n = Math.floor(u), p = u - n, x = w * rnd(i + n * 13), y = h * rnd(i + n * 29 + 5);
      for (let r = 0; r < 3; r++) {
        const q = p - r * 0.13; if (q <= 0) continue;
        c.globalAlpha = (1 - p) * 0.9; c.lineWidth = Math.max(1, m * 0.004 * (1 - p));
        c.beginPath(); c.ellipse(x, y, q * m * 0.32, q * m * 0.15, 0, 0, TAU); c.stroke();
      }
    }
    c.globalAlpha = 1;
  },
  dawn(c, w, h, t, v) {
    const [glow, body] = [['255,236,205', '#0B0D12'], ['255,70,60', '#120507'], ['130,190,255', '#060B14'], ['255,190,70', '#120C04']][v];
    const p = 0.5 - 0.5 * Math.cos((t % LOOP) / LOOP * TAU), m = Math.max(w, h);
    c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { c.globalAlpha = 0.2 + 0.6 * rnd(i + 3); c.fillStyle = '#FFF'; const s = 1 + rnd(i + 8) * m * 0.0012; c.fillRect(w * rnd(i), h * rnd(i + 300), s, s); }
    c.globalAlpha = 1;
    const R = m * 0.9, top = h * 0.72, sy = top + h * (0.16 - 0.34 * p);
    const g = c.createRadialGradient(w / 2, sy, 0, w / 2, sy, m * 0.42);
    g.addColorStop(0, `rgba(${glow},1)`); g.addColorStop(0.06, `rgba(${glow},.75)`); g.addColorStop(0.3, `rgba(${glow},.16)`); g.addColorStop(1, `rgba(${glow},0)`);
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#FFF'; c.beginPath(); c.arc(w / 2, sy, Math.min(w, h) * 0.07, 0, TAU); c.fill();
    c.fillStyle = body; c.beginPath(); c.arc(w / 2, top + R, R, 0, TAU); c.fill();
    c.strokeStyle = `rgba(${glow},${0.35 + 0.6 * p})`; c.lineWidth = Math.max(1, h * 0.006); c.stroke();
  }
};
// Room renderer: every pixel is traced into an eight-sided corridor and lit.
window.SAMPLES = { draw: SCENES, loop: LOOP };
})();
