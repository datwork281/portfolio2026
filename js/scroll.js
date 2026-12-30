'use strict';
const S = window.SITE, $ = (id) => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)');
let lang = 'vi';
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

/* Dự án */
const svg = (d, fill) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${d}</svg>`;
const I = {
  play: svg('<path d="M7 4l13 8-13 8z"/>', true), off: svg('<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>'),
  on: svg('<path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 010 6M19.500 6.500a8 8 0 010 11"/>'), full: svg('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'), prev: svg('<path d="M15 5l-7 7 7 7"/>'), next: svg('<path d="M9 5l7 7-7 7"/>'), close: svg('<path d="M5 5l14 14M19 5L5 19"/>'),
};
const L = (vi, en) => (lang === 'vi' ? vi : en);
const contacts = [...$('dock').children];
const full = new Set();
let staged = false;
function dockState() { $('dock').classList.toggle('off', full.size > 0 || staged); }
/* Cột bên phải kiểu Reels: ba nút liên hệ thay cho thích, bình luận, chia sẻ */
function sideBar(sound) {
  const side = make('div', 'side');
  contacts.forEach((c, n) => {
    const a = c.cloneNode(true), i = make('i'); i.append(a.firstElementChild); a.append(i, make('span', '', ['', 'Mail', 'LinkedIn'][n])); if (!n) a.lastChild.dataset.call = '1'; side.append(a);
  });
  if (sound) { const i = make('i'), t = make('span'); sound.type = 'button'; sound.append(i, t); side.append(sound); }
  return side;
}
function soundIcon(btn, muted) {
  btn.firstChild.innerHTML = muted ? I.off : I.on;
  btn.lastChild.textContent = L('Tiếng', 'Sound');
  btn.setAttribute('aria-label', muted ? L('Bật tiếng', 'Sound on') : L('Tắt tiếng', 'Sound off'));
}
/* Vòng xoáy: các thẻ xoay vòng quanh một nguồn sáng, mỗi dự án hai thẻ. Một lần cuộn bằng một dự án. */
const COLORS = { official: '#D71C23', 'vuong-binh': '#FFB81C', hiwon: '#2E9BFF', 'pop-up-store': '#E9D9C3', invita: '#FF6A1A', billboard: '#9B5CFF' };
const films = S.projects.map((p) => ({ p })), N = films.length, COPIES = 2 * N;
// Tên chỉ xuống dòng ngay trước chữ "x": "Dr.PONG & Beautilab" luôn nằm trọn trên một hàng
// Tên dạng "A x B" chỉ xuống dòng ở chữ x, tên thường thì xuống dòng tự nhiên
const nameOf = (p) => { const parts = p[lang].name.split(' x '); return parts.length < 2 ? parts[0] : parts.map((part) => part.replace(/ /g, '\u00a0')).join(' x\u00a0'); };
function describe(p, about, role) {
  about.textContent = p[lang].about; role.replaceChildren();
  if (p[lang].role) role.append(make('b', '', S.text[lang].role + ': '), p[lang].role);
}
const stage = make('div', 'stage'), glow = make('div', 'glow'), foot = make('div', 'foot');
const num = make('div', 'num'), title = make('h2'), note = make('p'), duty = make('p', 'duty'), dots = make('div', 'dots');
const front = make('video');
Object.assign(front, { muted: true, loop: true, playsInline: true, preload: 'none' });
front.onerror = () => front.remove();
const cards = Array.from({ length: COPIES }, (_, j) => {
  const p = films[j % N].p, el = make('button', 'card'), img = make('img'), tag = make('span');
  el.type = 'button'; el.style.setProperty('--c', COLORS[p.id] || '#F8F5F4');
  // thẻ lặp lại thì lấy ảnh của video khác
  img.draggable = false; img.src = p.videos[j < N ? 0 : 1 % p.videos.length].poster; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.fetchPriority = 'low'; el.append(img, tag);
  const card = { el, tag, p, j, k: j };
  el.onclick = () => {
    const i = card.k % N;
    if (Math.abs(card.k - cur) < .35) openViewer('project', i, el.getBoundingClientRect()); else go(i);
  };
  return card;
});
const marks = films.map((_, i) => { const b = make('button'); b.type = 'button'; b.onclick = () => go(i); return b; });
const back1 = make('button', 'step-btn'), next1 = make('button', 'step-btn'), watch = make('button', 'watch'), watchText = make('span');
back1.type = next1.type = watch.type = 'button'; back1.innerHTML = I.prev; next1.innerHTML = I.next;
watch.innerHTML = I.play; watch.append(watchText);
back1.onclick = () => go(named - 1); next1.onclick = () => go(named + 1);
watch.onclick = () => { const c = cards.find((x) => x.k === named); openViewer('project', named, c && c.el.getBoundingClientRect()); };
dots.append(back1, ...marks, next1);
foot.append(num, title, note, duty, watch, dots);
const sky = make('div', 'sky'), space = make('picture'), wide = make('source'), far = make('img'), canvas = make('canvas');
wide.media = '(min-width: 900px), (orientation: landscape) and (max-height: 500px)'; wide.srcset = 'img/bg/sky-d.webp'; far.loading = 'lazy'; far.fetchPriority = 'low'; far.alt = ''; far.src = 'img/bg/sky-p.webp';
space.append(wide, far); sky.append(space, canvas);
const chapter = make('div', 'chapter'), chapterNo = make('span'), chapterName = make('b'); chapter.setAttribute('aria-hidden', 'true'); chapter.append(chapterNo, chapterName);
stage.append(sky, glow, ...cards.map((c) => c.el), foot, sideBar(), chapter);
/* Title card: mỗi lần sang dự án khác, tên hiện to chừng một giây như thẻ chia chương */
function announce(i) {
  if (still.matches || pop.open) return;
  const p = films[i].p;
  chapter.style.setProperty('--c', COLORS[p.id] || '#F8F5F4');
  chapterNo.textContent = L('Chương', 'Chapter') + ' ' + (i + 1); chapterName.textContent = p[lang].big || p[lang].name;
  chapter.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  chapter.animate([{ opacity: 0, visibility: 'visible' }, { opacity: 1, offset: .14 }, { opacity: 1, offset: .72 }, { opacity: 0, visibility: 'visible' }], { duration: 1150, easing: 'ease-out' });
  chapterName.animate([{ scale: 1.08 }, { scale: 1 }], { duration: 1150, easing: 'cubic-bezier(.2,.7,.2,1)' });
}
$('projects').append(stage, ...films.map(() => make('div', 'step')));
/* Khung hình đứng yên khi cuộn, nên chỉ cần đặt lại vị trí cuộn rồi để các thẻ tự bay tới */
const go = (i) => {
  i = Math.max(0, Math.min(N - 1, i)); drag = null;
  scrollTo({ top: Math.round($('projects').offsetTop + i * stage.offsetHeight), behavior: 'instant' });
};
let sun = [0, 0];
let cur = 0, drawn = -1, named = -1, size = [0, 0], loop = 0, before = 0, drag = null;
const target = () => (drag !== null ? drag : Math.max(0, Math.min(N - 1, -$('projects').getBoundingClientRect().top / (stage.offsetHeight || 1))));

/* Kéo để xoay vòng thẻ: chuột kéo ngang hay dọc đều được, ngón tay vuốt ngang (vuốt dọc là cuộn trang) */
let grip = null, moved = false;
stage.addEventListener('pointerdown', (e) => {
  moved = false;
  if (e.button || e.target.closest('.side, .foot button')) return;
  grip = { id: e.pointerId, x: e.clientX, y: e.clientY, from: cur, at: cur, t: e.timeStamp, v: 0, mouse: e.pointerType === 'mouse' };
});
addEventListener('pointermove', (e) => {
  if (!grip || e.pointerId !== grip.id) return;
  if (grip.mouse && !(e.buttons & 1)) return drop();
  const dx = e.clientX - grip.x, dy = grip.mouse ? e.clientY - grip.y : 0;
  if (!moved) { if (Math.hypot(dx, dy) < 6) return; moved = true; stage.classList.add('drag'); }
  const span = grip.mouse ? Math.min(360, stage.clientWidth * .24) : stage.clientWidth * .55;
  let to = grip.from - (dx + dy) / span;
  if (to < 0) to *= .25; else if (to > N - 1) to = N - 1 + (to - N + 1) * .25; // hết vòng thì ghì lại
  const dt = Math.max(1, e.timeStamp - grip.t);
  grip.v = grip.v * .6 + (to - grip.at) / dt * .4; grip.at = to; grip.t = e.timeStamp;
  drag = to;
});
function drop(e) {
  if (!grip || (e && e.pointerId !== grip.id)) return;
  const g = grip; grip = null; stage.classList.remove('drag');
  if (!moved) return;
  const still100 = e && e.timeStamp - g.t > 100; // dừng tay rồi mới thả thì không có đà
  let to = Math.round(g.at + (still100 ? 0 : g.v * 160));
  const start = Math.round(g.from), pull = g.at - g.from;
  if (to === start && Math.abs(pull) > .2) to = start + Math.sign(pull); // kéo một đoạn ngắn cũng đủ qua thẻ
  go(to);
}
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
stage.addEventListener('dragstart', (e) => e.preventDefault());
stage.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
addEventListener('keydown', (e) => { if (staged && !pop.open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) go(named + (e.key === 'ArrowRight' ? 1 : -1)); });

function label(i) {
  named = i;
  const p = films[i].p;
  foot.style.setProperty('--c', COLORS[p.id] || '#F8F5F4');
  num.replaceChildren(`${String(i + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`, make('span', '', S.text[lang].count.replace('{n}', p.videos.length).replace(/^1 videos$/, '1 video')), make('span', 'tap', S.text[lang].tap));
  title.textContent = nameOf(p); describe(p, note, duty);
  watchText.textContent = L('Xem dự án', 'View project'); back1.disabled = i === 0; next1.disabled = i === N - 1;
  back1.setAttribute('aria-label', S.text[lang].prev); next1.setAttribute('aria-label', S.text[lang].next);
  marks.forEach((d, n) => { d.setAttribute('aria-current', n === i); d.setAttribute('aria-label', films[n].p[lang].name); });
}
function paint() {
  const W = stage.clientWidth, H = stage.clientHeight, tall = H > W && W < 900; // màn đứng từ 900px vẫn dùng bố cục máy tính
  const resized = size[0] !== W || size[1] !== H;
  size = [W, H];
  const gx = W * (tall ? .66 : .69), gy = H * (tall ? (H < 720 ? .35 : .37) : .5), R = W * (tall ? .26 : .2);
  stage.style.setProperty('--gx', gx + 'px'); stage.style.setProperty('--gy', gy + 'px');
  sun = [gx, gy];
  const first = Math.floor(cur) - 1, mid = tall ? .5 : .62;
  cards.forEach((c) => {
    c.k = first + ((c.j - first) % COPIES + COPIES) % COPIES;
    const z = c.k - cur;
    const w = c.p.wide ? (tall ? W * .84 : W * .52) : Math.min(W * (tall ? .6 : .28), H * (tall ? (H < 720 ? .47 : .54) : .8) * 9 / 16);
    const hgt = c.p.wide ? w * 1080 / 2818 + 6 : w * 16 / 9;
    const a = (180 - 62 * z) * Math.PI / 180;
    let x, y, s, o;
    if (z >= 0) {
      const r = R * (1 + (tall ? 1.15 : .12) * Math.min(z, 1)) / (1 + .22 * Math.max(0, z - 1));
      x = gx + Math.cos(a) * r; y = gy + Math.sin(a) * r * (tall ? 1.4 : 1.05);
      s = 1 / (1 + (tall ? .75 : .95) * z); o = Math.max(0, Math.min(1, 1 - (z - 1) * .14));
      if (c.p.wide) x += (W * mid - x) * Math.max(0, 1 - z); // phim ngang đứng giữa để không bị cắt
    } else { // thẻ vừa qua bay ra khỏi khung hình
      x = (c.p.wide ? W * mid : gx - R) + z * W * .9; y = gy + z * H * .28;
      s = 1 - z * 1.4; o = Math.max(0, 1 + z * 1.1);
    }
    const near = Math.min(1, Math.abs(z));
    if (resized) { c.el.style.width = w + 'px'; c.el.style.height = hgt + 'px'; }
    c.el.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px, ${(y - hgt / 2).toFixed(1)}px, 0) scale(${s.toFixed(3)}) perspective(900px) rotateY(${(Math.cos(a) * -22 * near - 6).toFixed(1)}deg) rotate(${(Math.sin(a) * 12 * near - 2).toFixed(1)}deg)`;
    c.el.style.opacity = o.toFixed(2); c.el.style.zIndex = 100 - Math.round(z * 8);
    c.el.style.visibility = o > .02 ? '' : 'hidden';
    c.el.tabIndex = Math.abs(z) < .35 ? 0 : -1;
    c.tag.style.display = z > 2 ? 'none' : '';
  });
  const i = Math.round(cur);
  if (i !== named) { const moved1 = named >= 0; label(i); if (moved1 && staged) announce(i); }
  // thẻ bay ngang qua cột chữ trên máy tính nên chữ mờ đi trong lúc xoay
  const clear = tall ? 1 : Math.max(0, 1 - Math.abs(cur - i) * 5);
  [num, title, note, duty].forEach((e) => { e.style.opacity = clear.toFixed(2); });
  drawn = cur;
}
/* Vũ trụ: chỉ có sao, trôi rất chậm */
const pen = canvas.getContext('2d');
const stars = Array.from({ length: 1000 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random(), b: Math.random() ** 3, c: Math.random() }));
let gate = 0, gateAt = -1e9, turn = 0, drawnSky = false;
function warp(dt, speed, now) {
  if (speed > .5 && !still.matches) gateAt = now - Math.min(160, now - gateAt < 1500 ? now - gateAt : 0); // đang chuyển dự án thì giữ sáng
  const t = (now - gateAt) / 1000;
  gate = Math.max(0, Math.min(1, t / .14, 1 - (t - .55) / .85)); // bừng lên, giữ nửa giây, rồi tắt dần
  if (gl) stargate(gate, now / 1000);
  turn ^= 1;
  const [W, H] = size, r = Math.min(devicePixelRatio || 1, 1.5), bw = Math.round(W * r), bh = Math.round(H * r);
  const fresh = canvas.width !== bw || canvas.height !== bh;
  if (fresh) { canvas.width = bw; canvas.height = bh; }
  if (!fresh && !gate && (turn || (still.matches && drawnSky))) return; // đứng yên thì vẽ một nửa số khung hình
  drawnSky = true;
  const step = dt * (gate ? 1 : 2), [gx, gy] = sun, F = Math.max(W, H) * .3, run = (still.matches ? 0 : .008) + gate * .8;
  pen.setTransform(r, 0, 0, r, 0, 0); pen.clearRect(0, 0, W, H);
  for (const s of stars) {
    s.z -= step * run; if (s.z < .05) { s.z += .95; s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; }
    const k = F / s.z, x = gx + s.x * k, y = gy + s.y * k;
    if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
    const near = 1 - s.z, d = .9 + near * .7 + s.b * 1.5;
    pen.globalAlpha = Math.min(1, (.3 + near * .5) * (.45 + s.b)) * Math.min(1, near * 8);
    pen.fillStyle = pen.strokeStyle = s.c < .12 ? '#FFE3C2' : s.c > .8 ? '#CFE0FF' : '#FFFFFF';
    if (gate > .04) { const q = F / (s.z + gate * .12); pen.lineWidth = d; pen.beginPath(); pen.moveTo(gx + s.x * q, gy + s.y * q); pen.lineTo(x, y); pen.stroke(); }
    else if (d < 1.9) pen.fillRect(x, y, d, d);
    else { pen.beginPath(); pen.arc(x, y, d / 2, 0, 7); pen.fill(); }
  }
  pen.globalAlpha = 1;
}

/* Stargate: hai bức tường ánh sáng kiểu quét khe của 2001 lao về phía người xem mỗi khi chuyển dự án.
   Vẽ bằng card đồ họa ở nửa độ phân giải và chỉ trong lúc chuyển, nên máy yếu vẫn chạy được. */
const door = make('canvas'), gl = door.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
sky.append(door);
let uni = null, shown = true;
if (gl) {
  const add = (type, src) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh); };
  const prog = gl.createProgram();
  add(gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }');
  add(gl.FRAGMENT_SHADER, `precision highp float;
    uniform vec2 res, sun; uniform float t, g; uniform vec3 own;
    float h(vec2 p) { p = fract(p * vec2(.1031, .1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
    float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
      return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
    // một bức tường: s là độ dốc của tia, d là khoảng cách vào sâu
    float wall(float s, float d, float seed) {
      float run = d * .55 + t * 2.6;
      float wide = n(vec2(s * 5. + seed, run * .5)), mid = n(vec2(s * 17. + seed * 3., run)), fine = n(vec2(s * 58. + seed * 7., run * 1.7));
      float k = smoothstep(.34, .8, wide) * .55 + smoothstep(.5, .85, mid) * .9 + smoothstep(.62, .95, fine) * .8;
      return k * (.72 + .28 * smoothstep(-.2, .5, sin(d * 9. + t * 26.)));
    }
    void main() {
      vec2 p = (gl_FragCoord.xy - sun) / min(res.x, res.y); float r = length(p) + 1e-4;
      float ax = abs(p.x) + 1e-3, ay = abs(p.y) + 1e-3;
      float side = wall(p.y / ax, .3 / ax, p.x > 0. ? 11. : 47.) * smoothstep(1.5, .75, ay / ax);
      float lid = wall(p.x / ay, .3 / ay, p.y > 0. ? 83. : 131.) * smoothstep(.62, .2, ax / ay);
      float hue = n(vec2(p.y / ax * 3., t * .7));
      vec3 left = mix(vec3(.02, .75, .42), vec3(.05, .62, .95), hue), right = mix(vec3(.95, .06, .05), vec3(1., .45, .06), hue);
      vec3 c = side * mix(p.x > 0. ? right : left, own, .22) * 1.25;
      c += lid * mix(vec3(1., .86, .5), vec3(.86, .5, 1.), n(vec2(p.x / ay * 4., t))) * .95;
      c *= smoothstep(.0, .5, r) * .9 + .35;
      c += vec3(1., .97, .92) * (exp(-r * 9.) * 1.5 + exp(-r * 2.8) * .22);
      c = (1. - exp(-c * 1.7)) * g;
      gl_FragColor = vec4(c, max(max(c.r, c.g), max(c.b, g * .75)));
    }`);
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at0 = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(at0); gl.vertexAttribPointer(at0, 2, gl.FLOAT, false, 0, 0);
  uni = Object.fromEntries(['res', 'sun', 't', 'g', 'own'].map((k) => [k, gl.getUniformLocation(prog, k)]));
}
function stargate(g, t) {
  if (!g) { if (shown) { door.style.visibility = 'hidden'; shown = false; } return; }
  if (!shown) { door.style.visibility = ''; shown = true; }
  const [W, H] = size, k = Math.min(1, 1100 / Math.max(W, H)), w = Math.round(W * k), hh = Math.round(H * k);
  if (door.width !== w || door.height !== hh) { door.width = w; door.height = hh; gl.viewport(0, 0, w, hh); }
  const c = COLORS[films[Math.max(0, named)].p.id] || '#FFFFFF';
  gl.uniform2f(uni.res, w, hh); gl.uniform2f(uni.sun, sun[0] * k, hh - sun[1] * k); gl.uniform1f(uni.t, t % 100); gl.uniform1f(uni.g, g);
  gl.uniform3f(uni.own, ...[1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
/* Chỉ thẻ đang đứng trước mới chạy phim, nhờ vậy lúc bay rất nhẹ */
function playFront() {
  const i = Math.round(cur), card = cards.find((c) => c.k === i);
  if (!card || Math.abs(cur - i) > .04 || pop.open) { if (!front.paused) front.pause(); return; }
  if (front.parentElement !== card.el) { front.src = card.p.preview; card.el.insertBefore(front, card.tag); }
  if (front.paused) front.play().catch(() => {});
}
function fly(now) {
  loop = requestAnimationFrame(fly);
  const dt = Math.min(.05, (now - before) / 1000); before = now;
  const t = target(), was = cur;
  cur = still.matches || Math.abs(t - cur) < .002 ? t : cur + (t - cur) * (1 - Math.exp(-dt * 6));
  if (cur !== drawn || size[0] !== stage.clientWidth || size[1] !== stage.clientHeight) paint();
  warp(dt, still.matches ? 0 : Math.abs(cur - was) / Math.max(dt, .004), now);
  playFront();
}
new IntersectionObserver(([e]) => {
  cancelAnimationFrame(loop); loop = 0;
  staged = e.intersectionRatio > .09; // mục này cao sáu màn hình
  if (e.isIntersecting) { before = performance.now(); loop = requestAnimationFrame(fly); } else front.pause();
  dockState();
}, { threshold: [0, .09], rootMargin: '-1px' }).observe($('projects'));

/* Hai mũi tên ở góc: qua hẳn trang kế. Cả vòng dự án tính là một trang. */
const up = $('up'), down = $('down'), pages = ['title', 'projects', 'end'];
up.innerHTML = svg('<path d="M5 15l7-7 7 7"/>'); down.innerHTML = svg('<path d="M5 9l7 7 7-7"/>');
const pageNow = () => { const y = scrollY + innerHeight / 2; let i = 0; pages.forEach((id, n) => { if (y >= $(id).offsetTop) i = n; }); return i; };
function leap(d) {
  const to = $(pages[Math.max(0, Math.min(pages.length - 1, pageNow() + d))]).offsetTop, far1 = Math.abs(to - scrollY) > innerHeight * 1.5;
  scrollTo({ top: to, behavior: far1 || still.matches ? 'instant' : 'smooth' });
  if (far1 && !still.matches) document.querySelector('main').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
}
up.onclick = () => leap(-1); down.onclick = () => leap(1);
function arrows() { const i = pageNow(); up.hidden = i === 0; down.hidden = i === pages.length - 1; }
addEventListener('scroll', arrows, { passive: true }); addEventListener('resize', arrows);

/* Trang cuối chờ đến khi được kéo tới mới diễn, một lần */
if (!still.matches) {
  $('end').classList.add('wait');
  const seen = new IntersectionObserver(([e]) => { if (e.intersectionRatio >= .4) { $('end').classList.remove('wait'); seen.disconnect(); rollCredits(); } }, { threshold: [0, .4] });
  seen.observe($('end'));
}

/* End credits: chữ chạy một lần khi tới trang cuối rồi dừng ở lời cảm ơn. Nội dung lấy từ content.js nên thêm dự án là tự có. */
const credits = make('div', 'credits'), crawl = make('div'), skip = make('button', 'skip');
skip.type = 'button'; credits.append(crawl); credits.hidden = skip.hidden = true; $('end').append(credits, skip);
function creditWords() {
  const t = S.text[lang], line = (cls, ...kids) => { const d = make('div', cls); d.append(...kids); return d; };
  crawl.replaceChildren(
    line('head', make('span', '', 'Previously in 2026'), make('b', '', t.name)),
    line('', make('p', '', t.job1 + ', ' + t.at1), make('p', '', t.job2 + ', ' + t.at2)),
    ...films.map(({ p }) => line('', make('b', '', p[lang].name), make('span', '', p[lang].role))),
    line('', make('span', '', t.made), make('span', '', t.colors)),
  );
  skip.textContent = L('Bỏ qua', 'Skip');
}
let rolling = null;
function rollCredits() {
  const end = $('end'), reach = end.querySelector('.reach');
  credits.style.bottom = end.clientHeight - reach.offsetTop + 8 + 'px'; // liên hệ đứng yên bên dưới chữ chạy
  credits.hidden = skip.hidden = false; end.classList.add('rolling');
  const from = credits.clientHeight, to = -crawl.offsetHeight;
  rolling = crawl.animate([{ translate: `0 ${from * .75}px` }, { translate: `0 ${to}px` }], { duration: (from * .75 - to) / 90 * 1000, easing: 'linear', fill: 'forwards' });
  rolling.onfinish = endCredits;
}
function endCredits() { if (!rolling) return; rolling.cancel(); rolling = null; credits.hidden = skip.hidden = true; $('end').classList.remove('rolling'); }
skip.onclick = endCredits;
addEventListener('resize', () => { if (rolling && Math.abs(credits.clientWidth - innerWidth) > 2) endCredits(); });

/* Hai ngôn ngữ: mỗi bản thuần một thứ tiếng */
function words() {
  const t = S.text[lang];
  document.documentElement.lang = lang; document.title = t.title; document.querySelector('meta[name=description]').content = t.description;
  document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = t[e.dataset.t]; });
  document.querySelectorAll('[data-alt]').forEach((e) => { e.alt = t[e.dataset.alt]; });
  document.querySelectorAll('.swap').forEach((b) => b.setAttribute('aria-label', L('Chuyển sang tiếng Anh', 'Switch to Vietnamese')));
  cards.forEach((c) => { c.tag.textContent = c.p[lang].big || c.p[lang].name; c.el.setAttribute('aria-label', c.p[lang].name); });
  drawn = -1; named = -1; if (stage.offsetHeight) paint();
  document.querySelectorAll('[data-call]').forEach((e) => { e.textContent = L('Gọi', 'Call'); });
  viewerWords(); creditWords();
  up.setAttribute('aria-label', L('Trang trước', 'Previous page')); down.setAttribute('aria-label', L('Trang sau', 'Next page'));
}
document.querySelectorAll('.swap').forEach((b) => { b.onclick = () => { lang = lang === 'vi' ? 'en' : 'vi'; words(); }; });

/* Trình xem: "quick" chiếu 3 giây đầu của từng dự án, "project" chiếu trọn các phim của một dự án */
const pop = $('pop'), qv = $('q-video'), SHOT = 3, qsound = make('button');
$('q-side').replaceWith(Object.assign(sideBar(qsound), { id: 'q-side' }));
let mode = 'quick', at = 0, take = 0, ticks = [], spent = 0, stamp = 0, run = 0, held = false, done = false;
const list = () => (mode === 'quick' ? films.map((f) => f.p) : films[at].p.videos);
const pos = () => (mode === 'quick' ? at : take);
function viewerWords() {
  if (!qsound.firstChild) return;
  const p = films[at].p;
  $('q-title').textContent = nameOf(p); bigName(p[lang].big || p[lang].name); describe(p, $('q-sub'), $('q-role')); $('q-avatar').src = p.videos[0].poster;
  soundIcon(qsound, qv.muted); $('q-close').innerHTML = I.close; $('q-play').innerHTML = I.play;
  $('q-close').setAttribute('aria-label', S.text[lang].close);
  $('q-play').setAttribute('aria-label', S.text[lang].play + ' / ' + S.text[lang].pause);
  $('q-seek').setAttribute('aria-label', S.text[lang].seek);
  $('q-prev').setAttribute('aria-label', S.text[lang].prev); $('q-next').setAttribute('aria-label', S.text[lang].next);
  $('q-open').textContent = mode === 'project' ? L('Dự án tiếp theo', 'Next project') : done ? L('Xem lại', 'Replay') : L('Xem dự án', 'View project');
}
let capFor = null;
/* Tên lớn sau màn: từng chữ trồi lên khi sang dự án khác */
function bigName(text) {
  const e = $('q-big');
  if (e.dataset.text !== text) {
    e.dataset.text = text;
    e.replaceChildren(...[...text].map((ch, n) => { const i = make('i', '', ch === ' ' ? '\u00a0' : ch); i.style.setProperty('--n', n); return i; }));
  }
  fitBig();
}
/* Sang phim khác: giữ lại khung hình cũ cho trượt ra, phim mới trượt vào theo cùng chiều */
function slide(dir, change) {
  if (still.matches || !pop.open || qv.readyState < 2) return change();
  const old = make('canvas', 'ghost'), box = qv.getBoundingClientRect(), base = qv.parentElement.getBoundingClientRect();
  old.width = qv.videoWidth; old.height = qv.videoHeight; old.getContext('2d').drawImage(qv, 0, 0);
  Object.assign(old.style, { left: box.left - base.left + 'px', top: box.top - base.top + 'px', width: box.width + 'px', height: box.height + 'px', clipPath: qv.style.clipPath });
  if (matchMedia('(max-width: 899px) and (orientation: portrait)').matches && !pop.classList.contains('wide')) old.style.borderRadius = '0';
  qv.parentElement.querySelectorAll('.ghost').forEach((g) => g.remove());
  change();
  qv.after(old);
  const t = { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' };
  old.animate([{ translate: '0 0', opacity: 1 }, { translate: -dir * 35 + '% 0', opacity: 0 }], t).onfinish = () => old.remove();
  qv.animate([{ translate: dir * 35 + '% 0', opacity: 0 }, { translate: '0 0', opacity: 1 }], t);
}
/* Tên lớn: chỉnh cỡ chữ cho vừa khít bề ngang */
function fitBig() {
  const e = $('q-big');
  e.style.fontSize = '100px';
  if (!e.offsetWidth) return; // điện thoại không dùng
  const r = document.createRange(); r.selectNodeContents(e);
  e.style.fontSize = Math.min(100 * innerWidth * .92 / r.getBoundingClientRect().width, innerHeight * .34) + 'px';
}
addEventListener('resize', () => { if (pop.open) fitBig(); });
let dozing = 0;
function wake() { pop.classList.remove('idle'); clearTimeout(dozing); dozing = setTimeout(() => { if (!qv.paused) pop.classList.add('idle'); }, 2800); }
['pointermove', 'pointerdown', 'keydown'].forEach((t) => pop.addEventListener(t, wake));
function play() {
  const n = pos(), p = films[at].p, v = p.videos[mode === 'quick' ? 0 : take];
  spent = 0; done = false; pop.classList.toggle('wide', !!p.wide); // đoán trước, ảnh bìa và phim tải xong sẽ chỉnh đúng
  if (capFor !== p) { capFor = p; pop.classList.remove('more'); } // sang dự án khác thì mô tả gọn lại
  qv.loop = false; qv.poster = v.poster || p.videos[0].poster; qv.src = mode === 'quick' ? p.preview : v.src; still2.src = qv.poster;
  // viền đen nằm sẵn trong vài phim billboard: cắt khi chiếu, không sửa tệp [trên, phải, dưới, trái]
  const cut = mode === 'quick' ? (p.videos[0].crop) : v.crop;
  qv.style.clipPath = cut ? `inset(${cut.map((n) => n + '%').join(' ')} round 10px)` : ''; qv.play().catch(() => {});
  ticks.forEach((t, i) => { t.style.transform = `scaleX(${i < n ? 1 : 0})`; });
  [...$('q-takes').children].forEach((b, i) => b.setAttribute('aria-current', i === take));
  viewerWords();
}
function show(n) {
  if (mode === 'project' && (n < 0 || n >= list().length)) return slide(n < 0 ? -1 : 1, () => setMode('project', (at + (n < 0 ? N - 1 : 1)) % N)); // hết phim thì sang dự án kế
  n = Math.max(0, Math.min(list().length - 1, n));
  if (n === pos()) return play();
  slide(n > pos() ? 1 : -1, () => { if (mode === 'quick') at = n; else take = n; play(); });
}
function setMode(m, n) {
  mode = m; at = n; take = 0; pop.classList.toggle('full', m === 'project'); $('ticks').textContent = '';
  ticks = list().map((_, i) => {
    const b = make('button'), span = make('span'), bar = make('i'); b.type = 'button'; b.setAttribute('aria-label', String(i + 1));
    span.append(bar); b.append(span); b.onclick = () => show(i); $('ticks').append(b); return bar;
  });
  const vs = films[at].p.videos;
  $('q-takes').style.setProperty('--n', vs.length);
  $('q-takes').replaceChildren(...(m === 'project' && vs.length > 1 ? vs : []).map((v, i) => {
    const b = make('button'), im = make('img'); b.type = 'button'; im.src = v.poster; im.alt = '';
    b.setAttribute('aria-label', S.text[lang].watch.replace('{n}', i + 1)); b.onclick = () => show(i); b.append(im); return b;
  }));
  play();
}
/* Nền của trình xem: vẽ khung hình đang chiếu thật nhỏ rồi làm nhoè, màu nền đổi theo phim */
const glow2 = $('q-glow').getContext('2d'), still2 = new Image();
/* Khung trình xem theo đúng tỉ lệ phim đang chiếu, nên phim ngang hay dọc nằm ở dự án nào cũng không bị cắt */
function shape(w, h) {
  if (!w || !h) return;
  const wide = w > h * 1.1;
  if (wide) pop.style.setProperty('--ar', (w / h).toFixed(4));
  if (wide !== pop.classList.contains('wide')) { pop.classList.toggle('wide', wide); fitBig(); }
}
qv.addEventListener('loadedmetadata', () => shape(qv.videoWidth, qv.videoHeight));
let glowAt = 0;
function ambient(src, w, h, mix) {
  if (!w || !h) return;
  const cw = glow2.canvas.width, ch = glow2.canvas.height, k = Math.max(cw / w, ch / h);
  glow2.globalAlpha = mix; glow2.drawImage(src, (cw - w * k) / 2, (ch - h * k) / 2, w * k, h * k);
}
still2.onload = () => { shape(still2.naturalWidth, still2.naturalHeight); ambient(still2, still2.naturalWidth, still2.naturalHeight, .5); }; // đổi màu từ từ
const code = make('div', 'timecode'); code.setAttribute('aria-hidden', 'true'); $('q-col').append(code);
// giờ:phút:giây:khung hình, tính theo 25 khung/giây
const tc = (s) => { const f = Math.floor((s || 0) * 25); return [f / 90000, f / 1500 % 60, f / 25 % 60, f % 25].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':'); };
function frame(now) {
  run = requestAnimationFrame(frame);
  if (now - glowAt > 120 && qv.readyState > 1 && !qv.paused) { glowAt = now; ambient(qv, qv.videoWidth, qv.videoHeight, still.matches ? .08 : .3); }
  const dt = Math.min(.1, (now - stamp) / 1000); stamp = now;
  if (mode === 'project') { const text = tc(qv.currentTime) + ' / ' + tc(qv.duration); if (code.textContent !== text) code.textContent = text; }
  if (held || done) return;
  if (mode === 'project') { const r = qv.currentTime / qv.duration || 0; const now1 = $('q-takes').children[take]; if (now1) now1.style.setProperty('--p', r.toFixed(3)); if (!seeking) { qseek.value = r * 1000; qseek.style.setProperty('--p', r * 100 + '%'); } ticks[take].style.transform = `scaleX(${qv.currentTime / qv.duration || 0})`; return; }
  if (qv.paused && qv.currentTime > 0) return; // người xem đang tạm dừng
  spent += qv.paused || qv.readyState < 3 ? dt * .35 : dt; // phim không chạy được thì vẫn qua sau vài giây
  ticks[at].style.transform = `scaleX(${Math.min(1, spent / SHOT)})`;
  if (spent < SHOT) return;
  if (at < films.length - 1) show(at + 1); else { done = true; qv.pause(); viewerWords(); }
}
qv.onended = () => { if (mode === 'project') { if (take < list().length - 1) show(take + 1); else qv.play(); } };
qv.onplay = () => $('q-col').classList.remove('paused');
qv.onpause = () => $('q-col').classList.add('paused');
function openViewer(m, n, from) {
  front.pause(); qv.muted = m === 'quick';
  pop.classList.toggle('grow', !!from);
  pop.showModal(); setMode(m, n); fitBig(); wake();
  // mở ra từ đúng chỗ tấm thẻ vừa chạm
  if (from && !still.matches) {
    const r = pop.getBoundingClientRect(), px = (v) => Math.max(0, v).toFixed(0) + 'px';
    pop.animate([{ clipPath: `inset(${px(from.top - r.top)} ${px(r.right - from.right)} ${px(r.bottom - from.bottom)} ${px(from.left - r.left)} round 14px)` }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' });
  } stamp = performance.now(); cancelAnimationFrame(run); run = requestAnimationFrame(frame);
}
[$('q-sub'), $('q-role')].forEach((e) => { e.onclick = () => pop.classList.toggle('more'); }); // chạm mô tả để đọc hết
$('quick').onclick = () => openViewer('quick', 0);
pop.addEventListener('close', () => {
  cancelAnimationFrame(run); qv.pause(); qv.removeAttribute('src'); qv.load();
  if (staged) go(at); // vòng xoáy đứng đúng dự án vừa xem
});
pop.onclick = (e) => { if (e.target === pop || e.target === $('q-col')) pop.close(); };
$('q-close').onclick = () => pop.close();
qsound.onclick = () => { qv.muted = !qv.muted; viewerWords(); };
/* Vuốt ngang trên phim để sang video khác */
let swipe = null;
$('q-play').addEventListener('pointerdown', (e) => { swipe = { x: e.clientX, y: e.clientY, done: false }; });
$('q-play').addEventListener('pointerup', (e) => {
  if (!swipe) return;
  const dx = e.clientX - swipe.x;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - swipe.y) * 1.4) { swipe.done = true; show(pos() + (dx < 0 ? 1 : -1)); }
});
$('q-play').onclick = () => { if (swipe && swipe.done) { swipe = null; return; } if (qv.paused) qv.play().catch(() => {}); else qv.pause(); };
$('q-open').onclick = () => {
  if (mode === 'project') return slide(1, () => setMode('project', (at + 1) % films.length));
  if (done) return show(0);
  qv.muted = false; setMode('project', at);
};
const qseek = $('q-seek'); let seeking = false, wasOn = false;
qseek.oninput = () => {
  if (!seeking) { seeking = true; wasOn = !qv.paused; qv.pause(); }
  if (qv.duration) qv.currentTime = qseek.value / 1000 * qv.duration;
  qseek.style.setProperty('--p', qseek.value / 10 + '%');
};
qseek.onchange = () => { seeking = false; if (wasOn) qv.play().catch(() => {}); };
$('q-prev').innerHTML = I.prev; $('q-next').innerHTML = I.next;
$('q-prev').onclick = () => show(pos() - 1);
$('q-next').onclick = () => show(pos() + 1);
addEventListener('keydown', (e) => { if (pop.open && e.target !== $('q-seek') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) show(pos() + (e.key === 'ArrowRight' ? 1 : -1)); });

words();

/* Số 2026 đổi kiểu chữ liên tục. Chạm hoặc rê chuột vào thì đổi nhanh hơn. */
const year = $('year'), box = year.ownerSVGElement;
let face = 0, faceAt = 0, quickUntil = 0;
function draw() {
  const [w, h, d] = window.YEARS[face];
  box.setAttribute('viewBox', `0 0 ${w} ${h}`); year.setAttribute('d', d);
}
const fonts = make('script'); fonts.src = 'js/years.js'; fonts.onload = draw; document.head.append(fonts);
box.parentElement.addEventListener('pointerdown', () => { quickUntil = performance.now() + 2500; });

/* Hạt phim và hơi thở phim, chạy ở 24 hình/giây và chỉ khi trang tiêu đề đang hiện */
const film = $('film'), grain = $('grain'), breath = $('breath');
(function noise() {
  const c = make('canvas'); c.width = c.height = 160;
  const g = c.getContext('2d'), px = g.createImageData(160, 160);
  for (let i = 0; i < px.data.length; i += 4) { const v = Math.random(); px.data.fill(v > .5 ? 255 : 0, i, i + 3); px.data[i + 3] = Math.abs(v - .5) * 2 * Math.random() * 255; }
  g.putImageData(px, 0, 0); grain.style.backgroundImage = `url(${c.toDataURL()})`;
})();
let visible = true, last = 0;
new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe($('title'));
// Thanh liên hệ nhỏ chỉ hiện khi đã rời trang đầu và chưa tới trang cuối (trang đầu và cuối ghi đầy đủ)
const ends = new IntersectionObserver((list) => {
  list.forEach((e) => full[e.intersectionRatio > .5 ? 'add' : 'delete'](e.target));
  dockState();
}, { threshold: [0, .5] });
ends.observe($('title')); ends.observe($('end'));
requestAnimationFrame(function tick(now) {
  requestAnimationFrame(tick);
  if (!visible || still.matches || now - last < 41) return;
  last = now;
  const t = now / 1000;
  grain.style.transform = `translate3d(${Math.random() * 160 - 80 | 0}px, ${Math.random() * 160 - 80 | 0}px, 0)`;
  // phơi sáng trôi chậm cộng rung rất nhẹ, không chớp
  breath.style.opacity = (.022 + .014 * Math.sin(t * 2.1) + .008 * Math.sin(t * 5.3 + 1) + .006 * Math.random()).toFixed(3);
  film.style.transform = `translate3d(${(.45 * Math.sin(t * 7.3) + .2 * (Math.random() - .5)).toFixed(2)}px, ${(.6 * Math.sin(t * 5.1 + 2) + .25 * (Math.random() - .5)).toFixed(2)}px, 0) scale(${(1.002 + .0022 * Math.sin(t * 1.3)).toFixed(4)})`;
  if (window.YEARS && now - faceAt > (now < quickUntil || box.matches(':hover') ? 250 : 600)) { faceAt = now; face = (face + 1) % window.YEARS.length; draw(); }
});

/* Con lăn chuột: một nấc là qua đúng một mục. Đà trôi của bàn di chuột không làm nhảy thêm. */
const stops = [...document.querySelectorAll('.screen, .step')];
let wheelAt = 0, wheelBig = 0, wheelLock = 0;
addEventListener('wheel', (e) => {
  if (e.ctrlKey || pop.open || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
  e.preventDefault();
  const now = performance.now(), big = Math.abs(e.deltaY) * (e.deltaMode ? 40 : 1);
  const fresh = now - wheelAt > 160 || (big >= 30 && big >= wheelBig);
  wheelAt = now; wheelBig = big;
  if (now < wheelLock || !fresh) return;
  const tops = stops.map((s) => (s.className === 'step' ? $('projects').offsetTop + (stops.indexOf(s) - 1) * stage.offsetHeight : s.offsetTop));
  let i = 0; tops.forEach((t, n) => { if (Math.abs(t - scrollY) < Math.abs(tops[i] - scrollY)) i = n; });
  const to = Math.max(0, Math.min(stops.length - 1, i + Math.sign(e.deltaY)));
  if (to === i) return;
  wheelLock = now + 520;
  if (stops[i].className === 'step' && stops[to].className === 'step') go(to - 1);
  else scrollTo({ top: Math.round(tops[to]), behavior: still.matches ? 'instant' : 'smooth' });
}, { passive: false });
