(function () {
'use strict';
const { rnd, ease, TAU } = ROOM, { projects, text, jobs, timeline, contact } = SITE;
const $ = (id) => document.getElementById(id), all = (s, el = document) => [...el.querySelectorAll(s)];
const make = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
const calm = matchMedia('(prefers-reduced-motion: reduce)'), touch = matchMedia('(hover: none)').matches;
const FPS = 25, MAX = 4, TURN = 5000; // mỗi ô trên tường chạy 5 giây

/* ---------- Ngôn ngữ ---------- */
let lang = 'vi';
try { if (localStorage.getItem('lang') === 'en') lang = 'en'; } catch (e) {}
const t = (key, v = {}) => text[lang][key].replace(/\{(\w)\}/g, (_, k) => v[k]);
const setText = (el, s) => { if (el.textContent !== s) el.textContent = s; };

function title(el, x) { // tên dự án: phần chung viết nhỏ, phần riêng viết to
  const big = x.big && x.name.endsWith(x.big) ? x.big : x.name, lead = x.name.slice(0, -big.length).trim();
  el.textContent = ''; if (lead) el.append(make('span', 'lead', lead), ' '); el.append(make('span', 'big', big));
}
function speak(next) {
  lang = next;
  try { localStorage.setItem('lang', lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.title = t('title');
  document.querySelector('meta[name=description]').content = t('description');
  all('[data-t]').forEach((n) => setText(n, t(n.dataset.t)));
  all('[data-label]').forEach((n) => n.setAttribute('aria-label', t(n.dataset.label)));
  all('[data-alt]').forEach((n) => { n.alt = t(n.dataset.alt); });
  all('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  tiles.forEach((tile, i) => { title(tile.name, projects[i][lang]); setText(tile.count, countOf(projects[i])); });
  drawJobs();
  if (open !== null) fillInfo();
}

/* ---------- Kích thước: đọc một lần, chỉ đọc lại khi khung đổi ---------- */
const sizes = new WeakMap();
const watcher = new ResizeObserver((list) => { for (const e of list) sizes.set(e.target, { w: e.target.clientWidth, h: e.target.clientHeight }); });
const sizeOf = (el) => { let s = sizes.get(el); if (!s) { s = { w: el.clientWidth, h: el.clientHeight }; sizes.set(el, s); watcher.observe(el); } return s; };
const near = (el, by = 0) => { const r = el.getBoundingClientRect(); return r.bottom > -by && r.top < innerHeight + by; };

/* ---------- Màn hình: phim thật hoặc hình mẫu, dùng chung một cách điều khiển ---------- */
function drawSample(cv, sample, variant, at) {
  const q = Math.min(1.5, devicePixelRatio || 1), s = sizeOf(cv), w = Math.round(s.w * q), h = Math.round(s.h * q);
  if (!w || !h) return false;
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  SAMPLES.draw[sample](cv.getContext('2d'), w, h, at, variant % 4);
  return true;
}
function samplePlayer(sample, variant, at = 0, loops = true) {
  const el = make('canvas', 'film'); let now = at, key = '';
  const end = SAMPLES.loop;
  return {
    el, kind: 'sample', playing: false, time: () => now, length: () => end,
    play() { this.playing = true; }, pause() { this.playing = false; },
    seek(x) { now = Math.max(0, Math.min(end - 0.01, x)); key = ''; },
    tick(dt, rate = 1) {
      if (this.playing) now = loops ? (now + dt * rate + end) % end : now + dt * rate;
      const s = sizeOf(el), k = `${now}|${s.w}x${s.h}`;
      if (k !== key && drawSample(el, sample, variant, now)) key = k;
    },
    stop() { watcher.unobserve(el); },
  };
}
function videoPlayer(src, poster, { muted = false, onFail } = {}) {
  const el = make('video', 'film');
  el.playsInline = true; el.loop = true; el.muted = muted; el.preload = muted ? 'none' : 'auto';
  if (poster) el.poster = poster;
  if (muted) el.setAttribute('muted', '');
  el.addEventListener('error', () => onFail && onFail());
  el.src = src;
  return {
    el, kind: 'video', playing: false, time: () => el.currentTime || 0, length: () => el.duration || 0,
    play() { this.playing = true; const p = el.play(); if (p) p.catch(() => { this.playing = !el.paused; }); },
    pause() { this.playing = false; el.pause(); },
    seek(x) { if (el.duration) el.currentTime = Math.max(0, Math.min(el.duration - 0.05, x)); },
    tick(dt, rate = 1) { // trình duyệt không chạy lùi được nên tự lùi từng chút
      if (!this.playing) return;
      if (rate < 0) { if (!el.paused) el.pause(); if (!el.seeking) this.seek(Math.max(0, el.currentTime + rate * Math.max(dt, 0.08))); }
      else { if (el.playbackRate !== rate) el.playbackRate = rate; if (el.paused && el.readyState > 2) el.play().catch(() => {}); }
    },
    stop() { el.pause(); el.removeAttribute('src'); el.load(); },
  };
}
const listOf = (p) => p.videos.length ? p.videos.slice(0, MAX) : Array.from({ length: p.sampleCount || 1 }, (_, i) => ({ sample: i }));
const countOf = (p) => { const n = listOf(p).length; return n === 1 ? '' : t('count', { n }); }; // một phim thì khỏi ghi
const ratioOf = (p) => p.ratio || (p.wide ? '16 / 9' : '9 / 16');
const num = (r) => { const [a, b] = r.split('/').map(Number); return a / (b || 1); };

/* ---------- Tường video ---------- */
const START = [0.4, 1.2, 2, 1, 1.6, 1.9], wall = $('wall'), tiles = [];
let ticks = 0, active = 0, hovering = false, turn = performance.now(), rowTurn = 0, rowCheck = 0, open = null;

const lastTall = projects.reduce((a, p, i) => p.wide ? a : i, -1), oddTall = projects.filter((p) => !p.wide).length % 2;
projects.forEach((p, i) => {
  const el = make('button', `tile${p.wide ? ' wide' : ''}${i === lastTall && oddTall ? ' last' : ''}`), pic = make('span', 'pic');
  const glow = make('canvas', 'glow'), cue = make('span', 'cue'), name = make('span', 'tile-name'), count = make('span', 'tile-count');
  el.type = 'button'; glow.width = glow.height = 24; glow.setAttribute('aria-hidden', 'true');
  pic.style.aspectRatio = ratioOf(p);
  const fallback = () => samplePlayer(p.sample || 'hall', 0, START[i % START.length], false);
  const tile = { el, pic, glow, cue, name, count };
  tile.player = p.preview ? videoPlayer(p.preview, p.poster || (p.videos[0] || {}).poster, { muted: true, onFail() { const f = fallback(); tile.player.el.replaceWith(f.el); tile.player = f; } }) : fallback();
  tile.player.el.setAttribute('aria-hidden', 'true');
  pic.append(glow, tile.player.el, cue); el.append(pic, name, count);
  el.addEventListener('click', () => show(i));
  const on = () => { if (open === null) { hovering = true; setActive(i); } }, off = () => { hovering = false; turn = performance.now(); };
  if (!touch) { el.addEventListener('mouseenter', on); el.addEventListener('mouseleave', off); }
  el.addEventListener('focus', () => { if (el.matches(':focus-visible')) on(); }); el.addEventListener('blur', off);
  wall.insertBefore(el, wall.querySelector('.contact'));
  tiles.push(tile);
});
function setActive(i) {
  if (i === active && tiles[i].el.classList.contains('on')) return;
  tiles[active].el.classList.remove('on'); tiles[active].player.pause(); tiles[active].cue.classList.remove('on');
  active = i; turn = performance.now(); tiles[i].el.classList.add('on');
  const after = tiles[(i + 1) % tiles.length].player; if (after.kind === 'video' && !calm.matches && near(wall)) after.el.preload = 'auto'; // tải trước ô kế tiếp
}
function centred() { // điện thoại: hàng nào gần giữa màn hình thì hàng đó chạy
  const far = tiles.map((x) => { const r = x.pic.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2); });
  const min = Math.min(...far), row = tiles.map((_, i) => i).filter((i) => far[i] < min + 8), at = row.indexOf(active), now = performance.now();
  if (at < 0) { rowTurn = now; return row[0]; }
  if (now - rowTurn < TURN) return active;
  rowTurn = now; return row[(at + 1) % row.length];
}
const spill = (glow, src) => { try { const c = glow.getContext('2d'); c.drawImage(src, 0, 0, 24, 24); return c; } catch (e) { return null; } };
function runWall(now, dt, still) {
  if (!near(wall)) { if (tiles[active].player.playing) tiles[active].player.pause(); return; }
  if (!still && !hovering && now - (touch ? rowCheck : turn) > (touch ? 250 : TURN)) { rowCheck = now; setActive(touch ? centred() : (active + 1) % tiles.length); }
  tiles.forEach((x, i) => {
    const run = i === active && !still;
    if (run && !x.player.playing) x.player.play();
    x.player.tick(dt);
    if (run && ticks % 6 === 0) { const c = spill(x.glow, x.player.el); if (c) { c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(0, 0, 24, 24); } }
  });
  tiles[active].cue.classList.toggle('on', !still && !touch && !hovering && now - turn > TURN - 550 && now - turn < TURN - 400);
}

/* ---------- Phòng chiếu ---------- */
const cinema = $('cinema'), stage = $('stage'), page = $('page');
let vid = 0, player = null, rate = 1, busy = false;

function fillInfo() {
  const p = projects[open], x = p[lang];
  title($('c-name'), x); setText($('c-role'), x.role); setText($('c-when'), x.when);
  setText($('c-about'), x.about); ['role', 'when', 'about'].forEach((k) => { $(`c-${k}`).hidden = !x[k]; });
  all('.thumb', $('thumbs')).forEach((b, i) => b.setAttribute('aria-label', t('watch', { n: i + 1 })));
  $('toggle').setAttribute('aria-label', player && player.playing ? t('pause') : t('play'));
}
function setPlaying(on) {
  rate = 1; if (!player) return;
  on ? player.play() : player.pause();
  stage.classList.toggle('still', !on);
  $('toggle').setAttribute('aria-label', on ? t('pause') : t('play'));
}
function shape(r) { // màn chiếu đổi dáng theo từng phim, dọc hay ngang đều vừa
  $('show').classList.toggle('w', num(r) > 1); stage.style.aspectRatio = r; stage.style.setProperty('--r', num(r));
}
function load(i, from) {
  const p = projects[open], v = listOf(p)[i], screen = $('screen');
  shape(v.ratio || ratioOf(p));
  vid = i; if (player) player.stop(); player = null; screen.textContent = ''; stage.classList.remove('drive', 'still');
  if (v.drive) {
    const f = make('iframe'); f.src = `https://drive.google.com/file/d/${encodeURIComponent(v.drive)}/preview`; f.allow = 'autoplay; fullscreen'; f.title = p[lang].name;
    screen.append(f); stage.classList.add('drive');
  } else {
    player = v.src ? videoPlayer(v.src, v.poster, { onFail() { screen.textContent = ''; screen.append(make('p', '', t('failed'))); } }) : samplePlayer(p.sample || 'hall', v.sample);
    if (from) { from.className = 'from'; screen.append(from); player.el.removeAttribute('poster'); } // giữ khung hình đang thấy tới khi phim lên
    screen.append(player.el); setPlaying(true);
  }
  all('.thumb', $('thumbs')).forEach((b, k) => b.setAttribute('aria-pressed', k === i));
}
const blankIfBroken = (n) => { n.addEventListener('error', () => n.replaceWith(make('span'))); return n; };
function still(v, p, at) { // khung hình đứng yên cho ô nhỏ
  if (v.poster) { const m = make('img'); m.src = v.poster; m.alt = ''; m.loading = 'lazy'; return blankIfBroken(m); }
  if (v.src) { const m = make('video'); m.src = `${v.src}#t=1`; m.preload = 'metadata'; m.muted = true; m.playsInline = true; return blankIfBroken(m); }
  if (v.drive) { const m = make('img'); m.src = `https://drive.google.com/thumbnail?id=${encodeURIComponent(v.drive)}&sz=w400`; m.alt = ''; m.loading = 'lazy'; m.referrerPolicy = 'no-referrer'; return blankIfBroken(m); }
  const c = make('canvas'); stills.push([c, p.sample || 'hall', v.sample, at]); return c;
}
let stills = [];
function frameOf(tile) {
  const f = tile.player.el; if (tile.player.kind !== 'video' || f.readyState < 2) return null;
  const c = make('canvas'); c.width = f.videoWidth; c.height = f.videoHeight; c.getContext('2d').drawImage(f, 0, 0); return c;
}
function fill(i, from) {
  open = i; stills = [];
  const p = projects[i], list = listOf(p), thumbs = $('thumbs'), shots = $('shots');
  thumbs.className = p.wide ? 'thumbs' : 'thumbs mix';
  thumbs.textContent = ''; shots.textContent = '';
  if (list.length > 1) list.forEach((v, k) => {
    const b = make('button', 'thumb'); b.type = 'button'; b.style.setProperty('--ratio', v.ratio || ratioOf(p)); b.append(still(v, p, 1.3));
    b.addEventListener('click', () => { load(k); fillInfo(); cut(); }); thumbs.append(b);
  });
  if (p.images.length) p.images.forEach((m) => { const g = make('img'); g.src = m.src; g.alt = m[lang] || ''; g.loading = 'lazy'; shots.append(g); });
  else if (!p.videos.length) [0.7, 2.1, 3.2, 4.4].forEach((at, k) => { const c = still({ sample: k % list.length }, p, at); c.setAttribute('role', 'img'); c.setAttribute('aria-label', t('sample')); shots.append(c); });
  load(0, from); fillInfo();
  requestAnimationFrame(() => stills.forEach((s) => { sizes.delete(s[0]); drawSample(...s); }));
}
function cut() { if (!calm.matches) $('cut').animate([{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: 110 }); }

function move(out) { // ô trên tường phóng thành màn chiếu, và ngược lại
  if (calm.matches) return Promise.resolve();
  cinema.scrollTop = 0;
  const a = tiles[open].pic.getBoundingClientRect(), b = stage.getBoundingClientRect();
  const o = { duration: out ? 260 : 340, easing: out ? 'cubic-bezier(.8,0,.8,.2)' : 'cubic-bezier(.2,.8,.2,1)', direction: out ? 'reverse' : 'normal', fill: out ? 'forwards' : 'none' };
  all('.bar', cinema).forEach((n) => n.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], o));
  all('.fade', cinema).forEach((n) => n.animate([{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }], o));
  return stage.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})` }, { transform: 'none' }], o).finished;
}
function show(i, { push = true } = {}) {
  if (busy || open !== null) return;
  setActive(i); tiles[i].player.pause(); hovering = false;
  cinema.hidden = false; document.body.classList.add('busy'); page.inert = true;
  fill(i, frameOf(tiles[i])); lamps(); $('close').focus({ preventScroll: true });
  if (push) history.pushState({ project: true }, '', `#${projects[i].id}`);
  move(false);
}
function hide() {
  if (busy || open === null) return;
  const i = open; busy = true; tiles[i].el.scrollIntoView({ block: 'nearest' });
  const done = () => {
    all('*', cinema).forEach((n) => n.getAnimations().forEach((x) => x.cancel()));
    if (player) player.stop(); player = null; $('screen').textContent = ''; stills = [];
    cinema.hidden = true; document.body.classList.remove('busy'); page.inert = false; open = null; busy = false; turn = performance.now();
    tiles[i].el.focus({ preventScroll: true }); hovering = false;
  };
  move(true).then(done, done);
}
const leave = () => { if (history.state && history.state.project) history.back(); else { history.replaceState(null, '', location.pathname + location.search); hide(); } };
const step = (d) => { cinema.scrollTop = 0; fill((open + d + projects.length) % projects.length); history.replaceState(history.state, '', `#${projects[open].id}`); cut(); };
const fromHash = () => projects.findIndex((p) => `#${p.id}` === location.hash);

$('close').addEventListener('click', leave);
$('prev').addEventListener('click', () => step(-1));
$('next').addEventListener('click', () => step(1));
$('toggle').addEventListener('click', () => player && setPlaying(!player.playing));
$('seek').addEventListener('input', (e) => { if (player) player.seek(e.target.value / 1000 * player.length()); });
addEventListener('popstate', () => { const i = fromHash(); if (i < 0) hide(); else if (open === null) show(i, { push: false }); });
cinema.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (k === 'escape') return leave();
  if (player && k === 'k') return setPlaying(false);
  if (player && (k === 'l' || k === 'j')) {
    const d = k === 'l' ? 1 : -1, next = player.playing && rate * d > 0 ? Math.max(-4, Math.min(4, rate * 2)) : d;
    setPlaying(true); rate = next; return;
  }
  if (e.target.id === 'seek') return;
  if (k === 'arrowright') step(1);
  if (k === 'arrowleft') step(-1);
});

const two = (n) => String(Math.floor(n)).padStart(2, '0');
function runCinema(dt) {
  if (!player) return;
  player.tick(dt, rate);
  const at = player.time(), len = player.length(), k = len ? at / len : 0, left = len - at, on = player.playing;
  $('progress').style.transform = `scaleX(${k})`;
  if (document.activeElement !== $('seek') || on) $('seek').value = k * 1000;
  const clock = (s) => `${Math.floor(s / 60)}:${two(s % 60)}`;
  setText($('time'), on ? `${clock(at)} / ${clock(len)}${rate === 1 ? '' : `   ${rate}×`}` : `${two(at / 3600)}:${two(at / 60 % 60)}:${two(at % 60)}:${two((at % 1) * FPS)}`);
  $('stage-cue').classList.toggle('on', !calm.matches && on && len > 2 && ((left > 0.76 && left < 0.9) || (left > 0.11 && left < 0.25)));
  if (ticks % 4 === 0 && (player.kind === 'sample' || player.el.readyState > 1)) spill($('stage-glow'), player.el);
}
let lampArt = null;
function lampRoom() {
  const w = innerWidth, h = innerHeight;
  if (!lampArt || lampArt.width !== w || lampArt.height !== h) {
    lampArt = make('canvas'); lampArt.width = w; lampArt.height = h;
    const c = lampArt.getContext('2d'), im = c.createImageData(w, h);
    ROOM.paint(ROOM.shape(w, h, true), 0, h, im.data); c.putImageData(im, 0, 0);
  }
  return lampArt;
}
function lamps() { const a = lampRoom(), c = $('lamps'); if (c.width !== a.width || c.height !== a.height) { c.width = a.width; c.height = a.height; } c.getContext('2d').drawImage(a, 0, 0); }

/* ---------- Căn phòng trắng ---------- */
const room = $('room');
let roomArt = null, roomJob = 0, worker = null, roomTimer = 0;
try { worker = new Worker(document.querySelector('script[src*="room.js"]').src); worker.onerror = () => { worker = null; buildRoom(); }; } catch (e) { worker = null; }

function buildRoom() {
  const w = room.clientWidth, h = room.clientHeight, id = ++roomJob, q = Math.min(devicePixelRatio || 1, w <= 760 ? 2 : 1.5);
  const cv = make('canvas'), c = cv.getContext('2d'), first = !roomArt, S = ROOM.shape(w, h, false);
  cv.width = Math.round(w * q); cv.height = Math.round(h * q); cv.setAttribute('aria-hidden', 'true');
  let shown = false;
  const reveal = () => { if (shown) return; shown = true; const old = roomArt; roomArt = cv; room.prepend(cv); cv.getBoundingClientRect(); cv.classList.add('on'); if (old) setTimeout(() => old.remove(), 600); };
  const rows = (y, n, px) => {
    c.putImageData(new ImageData(px, cv.width, n), 0, y);
    if (first && y + n > Math.min(innerHeight + scrollY, h) * q) reveal(); // hiện màn đầu trước
    if (y + n < cv.height) return;
    stars(c, S, q); reveal(); (window.requestIdleCallback || setTimeout)(lampRoom);
  };
  if (worker) {
    worker.onmessage = ({ data: d }) => { if (d.id === roomJob && d.id === id) rows(d.y, d.n, d.px); };
    worker.postMessage({ id, w, h, q });
  } else {
    let y = 0;
    (function slice() { // không có worker (mở thẳng từ ổ đĩa): vẽ từng dải
      if (id !== roomJob) return;
      const end = performance.now() + 14;
      while (y < cv.height && performance.now() < end) { const n = Math.min(12, cv.height - y), px = new Uint8ClampedArray(cv.width * n * 4); ROOM.paint(S, y, y + n, px, q); rows(y, n, px); y += n; }
      if (y < cv.height) requestAnimationFrame(slice);
    })();
  }
}
function stars(c, S, q) {
  c.save(); c.scale(q, q); c.beginPath(); c.rect(0, S.low - 40, S.w, S.h); S.P.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); c.clip('evenodd'); c.fillStyle = '#FFF';
  for (let i = 0; i < S.w / 7; i++) { const p = rnd(i + 900); c.globalAlpha = p * (0.15 + 0.65 * rnd(i + 40) ** 2); const z = rnd(i + 77) > 0.9 ? 2 : 1; c.fillRect(S.w * rnd(i + 500), S.low + 60 + (S.h - S.low - 60) * p, z, z); }
  c.restore();
}
let roomSize = '';
const fontsIn = document.fonts ? Promise.race([document.fonts.ready, new Promise((ok) => setTimeout(ok, 400))]) : Promise.resolve();
fontsIn.then(() => new ResizeObserver(() => {
  const k = `${room.clientWidth}x${room.clientHeight}`; if (k === roomSize) return;
  const first = !roomSize; roomSize = k; clearTimeout(roomTimer);
  roomTimer = setTimeout(buildRoom, first ? 0 : 180);
}).observe(room)); // chờ font xong để chỉ phải vẽ một lần

/* ---------- Số 2026 đổi kiểu chữ, ảnh thở như phim ---------- */
const year = $('year'), portrait = $('portrait'), outlines = [];
let face = 0, faceAt = 0, yearKey = '', breathAt = 0, exposure = 0;
function drawYear(now, still) {
  if (still) face = 0; else if (now - faceAt > 340) { faceAt = now; face = (face + 1) % YEARS.length; }
  const q = Math.min(2, devicePixelRatio || 1), s = sizeOf(year), w = Math.round(s.w * q), h = Math.round(s.h * q), key = `${w}x${h}:${face}`;
  if (!w || !h || key === yearKey) return;
  yearKey = key; if (year.width !== w || year.height !== h) { year.width = w; year.height = h; }
  const [iw, ih, d] = YEARS[face], k = Math.min(w / iw, h / ih) * 0.985, c = year.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); c.setTransform(k, 0, 0, k, 0, (h - ih * k) / 2); c.fillStyle = '#C4161C'; c.fill(outlines[face] || (outlines[face] = new Path2D(d)));
}
function breathe(now, still) {
  if (still) { portrait.style.filter = portrait.style.transform = ''; return; }
  if (now - breathAt < 41) return; breathAt = now;
  const s = now / 1000, slow = (k, o) => Math.sin(s * k + o) * 0.6 + Math.sin(s * k * 1.73 + o * 2.1) * 0.4, jit = () => Math.random() - 0.5;
  exposure = exposure * 0.62 + (slow(2.3, 0) * 0.026 + jit() * 0.05) * 0.38;
  portrait.style.filter = `brightness(${(1 + exposure * 1.5).toFixed(4)}) contrast(${(1 + slow(1.7, 2) * 0.022).toFixed(4)}) saturate(${(1 + slow(1.1, 4) * 0.05).toFixed(4)}) hue-rotate(${(slow(0.9, 1) * 1.6).toFixed(2)}deg)`;
  portrait.style.transform = `translate(${(slow(3.1, 1) * 0.12 + jit() * 0.06).toFixed(3)}%, ${(slow(2.6, 3) * 0.2 + jit() * 0.08).toFixed(3)}%) scale(1.02)`;
  $('photo-grain').style.backgroundPosition = `${Math.random() * 160 | 0}px ${Math.random() * 160 | 0}px`;
}
(function grain() {
  const n = make('canvas'), c = n.getContext('2d'); n.width = n.height = 160;
  const im = c.createImageData(160, 160);
  for (let i = 0; i < im.data.length; i += 4) { im.data[i] = im.data[i + 1] = im.data[i + 2] = Math.random() * 255; im.data[i + 3] = 255; }
  c.putImageData(im, 0, 0);
  const url = `url(${n.toDataURL()})`; $('grain').style.backgroundImage = url; $('photo-grain').style.backgroundImage = url;
})();

/* ---------- Dòng thời gian ---------- */
function drawJobs() {
  const total = (timeline.to - timeline.from + 1) * 12, months = (s) => { const [y, m] = s.split('-').map(Number); return (y - timeline.from) * 12 + m - 1; };
  const say = (s) => { const [y, m] = s.split('-'); return lang === 'vi' ? `${m}/${y}` : new Date(y, m - 1).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }).replace('Sept', 'Sep'); };
  $('years').textContent = ''; for (let y = timeline.from; y <= timeline.to; y++) $('years').append(make('span', '', y));
  $('jobs').textContent = '';
  jobs.forEach((j) => {
    const li = make('li', j.to ? 'job' : 'job now'), box = make('div'), a = months(j.from), b = j.to ? months(j.to) + 1 : total;
    li.style.setProperty('--a', `${a / total * 100}%`); li.style.setProperty('--w', `${(b - a) / total * 100}%`);
    box.append(make('span', '', j[lang][0]), make('span', '', j[lang][1]), make('span', '', j.to ? t('span', { a: say(j.from), b: say(j.to) }) : t('now', { a: say(j.from) })));
    li.append(box); $('jobs').append(li);
  });
}

/* ---------- Bầu trời và bình minh ---------- */
const sky = $('sky'), dawn = $('dawn'), sun = $('sun'), planet = document.querySelector('#planet img'), flare = document.querySelector('.flare');
let skyKey = '', sunAt = -1;
function drawSky(c, w, h) { // painted once: dust, then stars by brightness and temperature
  c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 46; i++) { // a faint band of dust across the sky
    const t = rnd(i + 5), x = w * (t * 1.2 - 0.1), y = h * (0.62 - 0.5 * t) + (rnd(i + 61) - 0.5) * 260, R = 120 + 260 * rnd(i + 33), warm = rnd(i + 17) > 0.6, g = c.createRadialGradient(x, y, 0, x, y, R);
    g.addColorStop(0, warm ? 'rgba(92,40,24,.10)' : 'rgba(44,52,78,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - R, y - R, R * 2, R * 2);
  }
  const tint = ['255,255,255', '255,226,196', '206,222,255', '255,196,150'], n = Math.min(1500, w * h / 1500);
  for (let i = 0; i < n; i++) {
    const band = rnd(i + 900) < 0.45, t = rnd(i), x = w * t, y = band ? h * (0.62 - 0.5 * t) + (rnd(i + 300) + rnd(i + 700) - 1) * 230 : h * rnd(i + 300), m = rnd(i + 8) ** 9;
    c.fillStyle = `rgba(${tint[rnd(i + 50) * 4 | 0]},${(0.10 + 0.30 * rnd(i + 3) + m * 0.6).toFixed(2)})`;
    const s = 0.8 + m * 1.6; c.beginPath(); c.arc(x, y, s / 1.6, 0, TAU); c.fill();
    if (m > 0.80) { const g = c.createRadialGradient(x, y, 0, x, y, 9); g.addColorStop(0, `rgba(${tint[i % 4]},.32)`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - 9, y - 9, 18, 18); }
  }
  c.globalCompositeOperation = 'source-over';
}
function runSpace(still) {
  if (!near(sky, 500)) return;
  const { w, h } = sizeOf(sky);
  if (w && h && skyKey !== `${w}x${h}`) { skyKey = `${w}x${h}`; sky.width = w; sky.height = h; drawSky(sky.getContext('2d'), w, h); sunAt = -1; }
  const top = dawn.getBoundingClientRect().top, p = still ? 0.85 : ease((innerHeight - top - 330) / Math.max(320, innerHeight * 0.62));
  if (Math.abs(p - sunAt) < 0.0008) return; // chỉ trượt các lớp có sẵn, không vẽ lại
  sunAt = p;
  const limb = 398 + planet.clientWidth / 2.4 * 0.15;
  sun.style.transform = `translateY(${(limb - 242 - 205 * p).toFixed(1)}px) scale(${(0.86 + 0.14 * p).toFixed(3)})`;
  planet.style.opacity = (0.16 + 0.84 * p).toFixed(3);
  flare.style.opacity = ((1 - Math.abs(p - 0.46) / 0.54 * 0.72) * Math.min(1, p * 5)).toFixed(3);
}

/* ---------- Chạy ---------- */
$('linkedin').href = contact.linkedin;
if (contact.email) { const m = $('email'); m.hidden = false; m.href = `mailto:${contact.email}`; m.textContent = contact.email; }
all('[data-lang]').forEach((b) => b.addEventListener('click', () => speak(b.dataset.lang)));
speak(lang); setActive(0);

let last = performance.now();
(function loop(now) {
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)), still = calm.matches; last = now; ticks++;
  if (open === null) { runWall(now, dt, still); if (near($('top'))) { drawYear(now, still); breathe(now, still); } runSpace(still); } else runCinema(dt);
  requestAnimationFrame(loop);
})(last);

if (fromHash() >= 0) { const i = fromHash(); history.replaceState(null, '', location.pathname + location.search); show(i); }
window.addEventListener('pagehide', () => { if (player) player.pause(); });
})();
