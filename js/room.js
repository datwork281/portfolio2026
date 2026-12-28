// Căn phòng: mỗi điểm ảnh được dò vào một hành lang tám cạnh rồi tính ánh sáng.
// Chạy trong worker để trang không bị khựng; cũng chạy được ở luồng chính.
(function (root) {
'use strict';
const TAU = Math.PI * 2;
const rnd = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
const NOISE = (() => {
  const N = 256, a = new Float32Array(N * N);
  let amp = 1, tot = 0;
  for (let o = 4; o <= 128; o *= 2) {
    const g = new Float32Array(o * o); for (let i = 0; i < g.length; i++) g[i] = rnd(i * 1.37 + o * 91.7);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const fx = x / N * o, fy = y / N * o, ix = fx | 0, iy = fy | 0, u = ease(fx - ix), v = ease(fy - iy), jx = (ix + 1) % o, jy = (iy + 1) % o;
      a[y * N + x] += amp * ((g[iy * o + ix] * (1 - u) + g[iy * o + jx] * u) * (1 - v) + (g[jy * o + ix] * (1 - u) + g[jy * o + jx] * u) * v);
    }
    tot += amp; amp *= 0.6;
  }
  for (let i = 0; i < a.length; i++) a[i] = a[i] / tot * 2 - 1;
  return a;
})();
const tex = (x, y) => NOISE[((Math.floor(y) & 255) << 8) | (Math.floor(x) & 255)];
const cellRnd = (a, b, c) => rnd(a * 12.9 + b * 78.2 + c * 37.7);
function roomShape(w, h, dark) {
  const phone = w <= 760, side = dark ? (phone ? 8 : w * 0.045) : phone ? 10 : w * 0.055, cut = dark ? 0.5 : phone ? 30 : 70;
  const top = dark ? -60 : phone ? 56 : 64, low = dark ? h + 60 : h - 350, vx = w / 2, vy = dark ? h / 2 : phone ? 330 : 420, L = side, R = w - side;
  const P = [[L, low - cut], [L, top + cut], [L + cut, top], [R - cut, top], [R, top + cut], [R, low - cut], [R - cut, low], [L + cut, low]];
  const E = P.map((p, i) => {
    const q = P[(i + 1) % 8], len = Math.hypot(q[0] - p[0], q[1] - p[1]), tx = (q[0] - p[0]) / len, ty = (q[1] - p[1]) / len, nx = ty, ny = -tx;
    const wall = i === 0 || i === 4, n = Math.max(1, Math.round(len / (phone ? 74 : wall ? 150 : 172))) | (wall || i === 2 || i === 6 ? 1 : 0);
    return { px: p[0] - vx, py: p[1] - vy, tx, ty, nx, ny, len, n, cw: len / n, c: nx * (p[0] - vx) + ny * (p[1] - vy), uv: -((p[0] - vx) * tx + (p[1] - vy) * ty) };
  });
  return { w, h, dark, phone, side, cut, top, low, vx, vy, P, E, base: dark ? null : [0.985, 1.0, 1.02, 1.0, 0.985, 0.965, 0.955, 0.965], deep: phone ? 90 : 150, fit: {} };
}
const RGB = [0, 0, 0];
function shade(S, dx, dy) {
  const E = S.E; let z = 9, e = 0;
  for (let i = 0; i < 8; i++) { const nd = E[i].nx * dx + E[i].ny * dy; if (nd > 0) { const t = E[i].c / nd; if (t < z) { z = t; e = i; } } }
  const f = E[e];
  if (z >= 1) { // end wall
    let near = 1e9, all = 0; for (let i = 0; i < 8; i++) { const q = E[i].c - E[i].nx * dx - E[i].ny * dy; if (q < near) near = q; if (q < 200) all += Math.exp(-q / (S.phone ? 18 : 38)); }
    if (S.dark) { RGB[0] = RGB[1] = RGB[2] = 0; return; }
    const rib = S.phone ? 6 : 12, pl = tex(dx * 0.35 + 40, dy * 0.35 + 90) * 0.007 + tex(dx * 1.9, dy * 1.9) * 0.006;
    let v = 0.978 + pl - 0.045 * Math.min(1.5, all);
    if (near < 1.3) v = 0.50; else if (near < rib) v = 1.0 - 0.05 * near / rib; else if (near < rib + 1.3) v = 0.66; else v *= 1 - 0.10 * Math.exp(-(near - rib) / 9);
    RGB[0] = v; RGB[1] = v * 0.984; RGB[2] = v * 0.978; return;
  }
  const u = f.uv + dx * z * f.tx + dy * z * f.ty, dep = (1 - z) * 10, ci = dep | 0, D = S.deep, cw = f.cw, ck = Math.min(f.n - 1, Math.max(0, (u / cw) | 0));
  const su = u - (ck + 0.5) * cw, ss = (dep - ci - 0.5) * D, hu = cw / 2, hs = D / 2, far = dep * D, k = 1 / z;
  const on = (ck + ci) % 2 === 0, r0 = cellRnd(ck, ci, e), wu = dep * 60 + e * 57;
  const mu = hu - cw * 0.13, ms = hs - D * 0.19, rr = Math.min(9, cw * 0.06), qx = Math.abs(su) - mu + rr, qy = Math.abs(ss) - ms + rr;
  const dr = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rr;
  if (S.dark) {
    const slim = Math.hypot(Math.max(Math.abs(su) - cw * 0.2, 0), Math.max(Math.abs(ss) - D * 0.3, 0));
    const g = on ? Math.exp(-slim / 26) : 0, grain = 1 + 0.35 * tex(u * 0.8, far * 0.8 + wu), seam = Math.min(hu - Math.abs(su), hs - Math.abs(ss));
    let v = 0.03 * grain * (seam < 2 ? 0.3 : 1), fall = Math.max(0.35, 1 - (k - 1) * 0.35);
    if (on && slim <= 0) { const core = 0.72 + 0.28 * Math.min(1, Math.min(cw * 0.2 - Math.abs(su), D * 0.3 - Math.abs(ss)) / 12); RGB[0] = 0.70 * core * fall; RGB[1] = 0.045 * core * fall; RGB[2] = 0.05 * core * fall; return; }
    RGB[0] = (v + 0.23 * g * grain) * fall; RGB[1] = (v * 0.8 + 0.012 * g) * fall; RGB[2] = (v * 0.8 + 0.014 * g) * fall; return;
  }
  // bright moulded plastic: high-key light, hairline joints, flat black glass, small hardware
  const g = S.phone ? 0.62 : 1, cu = Math.min(u, f.len - u), rib = hs - Math.abs(ss), rw = 12 * g;
  let lit = S.base[e] * (0.90 + 0.10 * Math.exp(-(k - 1) * 1.6)) * (1 - 0.10 * Math.exp(-cu / 16)) * (1 - 0.10 * Math.exp(-far / 16));
  const tu = u * 0.5 + e * 91, tv = far * 0.5 + 33;
  let col = 1 + 0.012 * tex(tu * 0.45, tv * 0.45) + 0.008 * tex(tu * 3.1, tv * 3.1), red = 0;
  if (cu < 1.3) col *= 0.62;
  if (rib < rw) { col *= 1.025 - 0.05 * (rib / rw) ** 2; if (rib > rw - 1.2) col *= 0.60; } // raised rib between sections
  else {
    if (rib < rw + 9) col *= 1 - 0.12 * Math.exp(-(rib - rw) / 3.5);
    const bu = hu - cw * 0.17, bs = hs - rw - 7 * g, a = Math.abs(su) - bu, b = Math.abs(ss) - bs, d = Math.max(a, b);
    if (on) {
      if (d < 0) {
        const m = 0.0065, du = (u - f.uv) * m, ds = -z * m * 10 * D, x2 = su + du, y2 = ss + ds;
        if (Math.abs(x2) > bu || Math.abs(y2) > bs) col = 0.56 + 0.10 * Math.min(1, -d / 8); // thin lip of the recess
        else { const sh = Math.max(0, 1 - Math.abs(x2 / bu * 0.7 + y2 / bs * 0.6 - 0.35) * 2.2); col = 0.030 + 0.030 * sh * sh + 0.006 * tex(x2 * 1.3, y2 * 1.3); }
      } else if (d < 1.4) col *= 0.52; else if (d < 3.6 * g) col *= 0.99; else if (d < 4.8 * g) col *= 0.70; else col *= 1 - 0.07 * Math.exp(-(d - 4.8 * g) / 5);
    } else {
      const seam = Math.abs(su + ss * (r0 - 0.5) * 0.9 - bu * (r0 - 0.4)); if (seam < 0.8) col *= 0.93; // faint moulding line
      const id = e * 4096 + ci * 128 + ck; let fit = S.fit[id];
      if (!fit) { fit = S.fit[id] = []; for (let i = 0; i < 5; i++) { fit[i] = cellRnd(ck + 11, ci * 5 + i * 9, e + 4); fit[i + 5] = cellRnd(ck * 7 + i, ci * 3 + 5, e + 1); fit[i + 10] = cellRnd(ck * 3 + i * 17, ci, e + 8); } }
      for (let i = 0; i < 5; i++) { // each panel carries its own few fittings
        const Y = (ss - ((i + 0.3 + fit[i] * 0.4) / 2.5 - 1) * bs * 0.92) / g; if (Y > 13 || Y < -13) continue;
        const X = (su - (fit[i + 5] * 2 - 1) * bu * 0.82) / g, ax = Math.abs(X), ay = Math.abs(Y), h3 = fit[i + 10];
        if (ax > 13) continue;
        if (h3 < 0.28) { const q = Math.max(ax - 7, ay - 8); if (Math.abs(q) < 1.15) col *= 0.52; else if (q < 0 && Math.abs(Y + 2) < 0.7 && ax < 4) col *= 0.70; } // outlined hatch
        else if (h3 < 0.52) { if (ax < 7 && ay < 6) col *= ((X + 7) % 3.4) < 1.7 ? 0.34 : 0.66; else if (ax < 8 && ay < 7) col *= 0.80; } // louvre
        else if (h3 < 0.72) { const q = Math.hypot(Math.max(ay - 6, 0), ax); if (q < 2.3) col *= 0.20; else if (q < 3.4) col *= 0.72; } // slot
        else if (h3 < 0.90) { const q = Math.hypot(X, Y); if (q < 2) col *= 0.24; else if (q < 3) col *= 0.80; } // peg
        else if (ax < 5 && ay < 2.2) red = 1; // red label
      }
    }
  }
  if (e === 6) lit *= 1 + 0.05 * Math.exp(-far / 160);
  const v = Math.min(1, col * lit);
  RGB[0] = v * (1 - red) + red * 0.77; RGB[1] = v * 0.982 * (1 - red) + red * 0.09; RGB[2] = v * 0.978 * (1 - red) + red * 0.11;
}
function paintRoom(S, y0, y1, data, q = 1, pad = 0) {
  const { w, h, vx, vy, low, dark } = S, W = Math.round((w + pad * 2) * q), step = 0.25 / q, from = low - 40, E = S.E;
  const stop = [[0, 0], [0.12, 0.05], [0.3, 0.3], [0.5, 0.66], [0.7, 0.9], [0.88, 0.985], [1, 1]], plain = dark ? -4 : -Math.max(S.cut + 14, S.phone ? 90 : 190);
  let up = new Float32Array(W).fill(-1), row = new Float32Array(W), keep = 1, keepUp = 1;
  const put = (o, r, g, b, i, j) => { const d = (((i * 73 + j * 151) % 29) / 29 - 0.5) * 1.4; data[o] = r * 255 + d; data[o + 1] = g * 255 + d; data[o + 2] = b * 255 + d; data[o + 3] = 255; };
  const inWall = (dx, dy) => { for (let i = 0; i < 8; i++) if (E[i].nx * dx + E[i].ny * dy >= E[i].c) return false; return true; };
  const smooth = (i, j, kp) => { // four samples, only where an edge runs through
    const dx = (i + 0.5) / q - pad - vx, dy = (j + 0.5) / q - pad - vy; let r = 0, g = 0, b = 0;
    for (let n = 0; n < 4; n++) { shade(S, dx + (n & 1 ? step : -step), dy + (n & 2 ? step : -step)); r += RGB[0]; g += RGB[1]; b += RGB[2]; }
    const k = (inWall(dx, dy) ? 1 : kp) / 4; put(((j - y0) * W + i) * 4, r * k, g * k, b * k, i, j);
  };
  for (let j = y0; j < y1; j++) {
    const y = (j + 0.5) / q - pad, dy = y - vy; let o = (j - y0) * W * 4;
    keepUp = keep; keep = 1;
    if (!dark && y > from) { const p = (y - from) / (h - from); let i = 1; while (i < 6 && stop[i][0] < p) i++; const a = stop[i - 1], b = stop[i]; keep = 1 - (a[1] + (b[1] - a[1]) * Math.min(1, (p - a[0]) / (b[0] - a[0]))); }
    for (let i = 0; i < W; i++, o += 4) {
      const x = (i + 0.5) / q - pad, dx = x - vx, m = Math.max(Math.abs(dx) - (w / 2 - S.side), S.top - y, y - low);
      if (m < plain) { // open wall: a single lookup
        row[i] = -1; if (dark) { data[o + 3] = 255; continue; }
        const v = 0.978 + NOISE[(((dy * 0.35 + 90) & 255) << 8) | ((dx * 0.35 + 40) & 255)] * 0.007; put(o, v, v * 0.984, v * 0.978, i, j); continue;
      }
      if (keep < 0.003 && m > 0) { row[i] = -1; data[o + 3] = 255; continue; } // already night
      shade(S, dx, dy); const l = RGB[1] + RGB[0] * 0.5, k = m > 0 || !inWall(dx, dy) ? keep : 1;
      put(o, RGB[0] * k, RGB[1] * k, RGB[2] * k, i, j); row[i] = l;
      const a = i && row[i - 1] >= 0 && Math.abs(row[i - 1] - l) > 0.035, b = up[i] >= 0 && Math.abs(up[i] - l) > 0.035;
      if (a || b) { smooth(i, j, keep); if (a) smooth(i - 1, j, keep); if (b && j > y0) smooth(i, j - 1, keepUp); }
    }
    const t = up; up = row; row = t;
  }
}

root.ROOM = { rnd, ease, TAU, shape: roomShape, paint: paintRoom };
if (typeof document === 'undefined') {
  root.onmessage = ({ data: { id, w, h, q } }) => {
    const S = roomShape(w, h, false), W = Math.round(w * q), H = Math.round(h * q), step = 48;
    for (let y = 0; y < H; y += step) {
      const n = Math.min(step, H - y), px = new Uint8ClampedArray(W * n * 4);
      paintRoom(S, y, y + n, px, q);
      root.postMessage({ id, y, n, W, H, px }, [px.buffer]);
    }
  };
}
})(typeof self !== 'undefined' ? self : this);
