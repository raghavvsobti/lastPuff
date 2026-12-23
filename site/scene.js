/* The paper theatre behind the hero and the seven days (Three.js).
   Sheets of cut paper stand one behind the other. Seven sheets of haze hang in front.
   progress() says which day the visitor has scrolled to, 0 to 7. Each day lifts one sheet and raises the sun. */
import * as T from './vendor/three.min.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;

const NIGHT = { sky: '#1f3344', bands: ['#294255', '#324e62', '#3c5a6e'], hill: ['#35536a', '#2d485e'], sea: ['#456a80', '#375a71', '#2b4a61', '#213d53', '#183146', '#0f2536'], sun: '#e09a5c', halo: '#93816f', haze: '#7d97a5', boat: '#e6edee' };
const DAY = { sky: '#a5d8dd', bands: ['#c9e6df', '#f8dcae', '#f6c288'], hill: ['#8fc4c4', '#6fafb5'], sea: ['#7cc3c6', '#52a7b2', '#348a9c', '#236f87', '#185670', '#103f58'], sun: '#f28f38', halo: '#f9c47c', haze: '#dfeaea', boat: '#fffaf0' };

/** Paper grain: a small tile, used as a faint colour map and as a bump map. */
function grain() {
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n;
  const x = c.getContext('2d'), d = x.createImageData(n, n);
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < d.data.length; i += 4) { const v = 236 + rnd() * 19; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  x.putImageData(d, 0, 0);
  for (let i = 0; i < 160; i++) { // fibres
    x.strokeStyle = rnd() > 0.5 ? 'rgba(255,255,255,.55)' : 'rgba(150,140,130,.28)'; x.lineWidth = 0.8; x.beginPath();
    let px = rnd() * n, py = rnd() * n, a = rnd() * 6.3; x.moveTo(px, py);
    for (let k = 0; k < 4; k++) { a += rnd() - 0.5; px += Math.cos(a) * 5; py += Math.sin(a) * 5; x.lineTo(px, py); } x.stroke();
  }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(0.55, 0.55); return t;
}

export function theatre(canvas, { progress, reduced = false, onFirst }) {
  const small = Math.min(innerWidth, innerHeight) < 700;
  const gl = new T.WebGLRenderer({ canvas, antialias: !small, powerPreference: 'high-performance' });
  gl.toneMapping = T.NoToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap;
  let ratio = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 0.1, 80);
  const map = grain(), bump = grain(); map.colorSpace = T.SRGBColorSpace; bump.colorSpace = T.NoColorSpace;

  const hemi = new T.HemisphereLight('#ffffff', '#8fa3b0', 1.5); scene.add(hemi);
  const lamp = new T.DirectionalLight('#fff3df', 2.1); lamp.position.set(-6, 10, 13); lamp.castShadow = true;
  Object.assign(lamp.shadow.camera, { left: -13, right: 13, top: 10, bottom: -10, near: 1, far: 40 });
  lamp.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); lamp.shadow.bias = -0.0012; lamp.shadow.radius = 5; scene.add(lamp);

  const tinted = []; // [material, night, day]
  const paint = (night, day, extra) => { const m = new T.MeshStandardMaterial({ roughness: 1, map, bumpMap: bump, bumpScale: 0.5, ...extra }); tinted.push([m, new T.Color(night), new T.Color(day)]); return m; };
  const flat = (geo, mat, z, cast = true) => { const m = new T.Mesh(geo, mat); m.position.z = z; m.castShadow = cast; m.receiveShadow = true; scene.add(m); return m; };
  const cut = (pts, depth = 0.05) => { const s = new T.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return new T.ExtrudeGeometry(s, { depth, bevelEnabled: false }); };
  /** A sheet whose top edge follows top(x). */
  const sheet = (top, w = 48, floor = -12, step = 0.1) => { const p = [[-w / 2, floor]]; for (let x = -w / 2; x <= w / 2; x += step) p.push([x, top(x)]); p.push([w / 2, floor]); return cut(p); };
  const scallop = (len, amp) => (x) => { const u = (((x / len) % 1) + 1) % 1; return amp * (1 - Math.abs(2 * u - 1) ** 1.8); };

  // sky, in bands of paper
  flat(sheet(() => 20, 76, -20, 38), paint(NIGHT.sky, DAY.sky), -9, false);
  const bands = [[2.6, 9, 0.7], [0.9, 7.4, 0.6], [-0.5, 6, 0.5]].map(([y, len, amp], i) => { const m = flat(sheet(scallop(len, amp)), paint(NIGHT.bands[i], DAY.bands[i]), -8.4 + i * 0.35); m.position.y = y; return m; });

  // sun: three discs on one stick
  const sun = new T.Group(); scene.add(sun); sun.position.z = -7;
  [[2.5, 'halo', 0], [1.95, 'halo', 0.12], [1.42, 'sun', 0.24]].forEach(([r, k, z]) => { const m = new T.Mesh(new T.CylinderGeometry(r, r, 0.06, 90), paint(NIGHT[k], DAY[k])); m.rotation.x = Math.PI / 2; m.position.z = z; m.castShadow = m.receiveShadow = true; sun.add(m); });

  // hills
  const hill = (x) => 0.9 * Math.exp(-(((x + 6) / 3.2) ** 2)) + 1.35 * Math.exp(-(((x + 10.5) / 3.6) ** 2)) + 0.75 * Math.exp(-(((x - 9.5) / 3) ** 2));
  flat(sheet(hill), paint(NIGHT.hill[0], DAY.hill[0]), -6.1).position.y = -0.55;
  flat(sheet((x) => 0.7 * hill(x * 1.25 + 1.5)), paint(NIGHT.hill[1], DAY.hill[1]), -5.6).position.y = -0.65;

  // the sea: six strips which slide past each other
  const sea = NIGHT.sea.map((c, i) => {
    const len = 1.5 + i * 0.42, m = flat(sheet(scallop(len, 0.15 + i * 0.05)), paint(c, DAY.sea[i]), -4.8 + i * 1.25 + (i > 2 ? 0.5 : 0));
    m.userData = { len, y: -0.78 - i * 0.52, v: (i % 2 ? 1 : -1) * (0.12 + i * 0.05), ph: i * 1.3 }; return m;
  });

  // the craving: one big wave, for Day 6
  const swell = (x) => 2.5 * Math.exp(-((x / 2.5) ** 2)) + 0.1 * Math.sin(x * 3);
  const big = flat(sheet(swell), paint('#4e7c91', '#2f9aa6'), -1.75); const crest = flat(sheet((x) => swell(x) * 0.8 - 0.1), paint('#3f6b81', '#2788a0'), -1.45);

  // the boat: folded from one sheet of white paper
  const boat = new T.Group(); scene.add(boat);
  {
    const tri = (...v) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(v.flatMap((p) => [p[0], p[1]]), 2)); g.computeVertexNormals(); return g; };
    const white = paint(NIGHT.boat, DAY.boat, { side: T.DoubleSide }), shade = paint('#aebcc4', '#f1e4cd', { side: T.DoubleSide });
    const add = (g, m) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; boat.add(o); };
    add(tri([-0.62, 0.1, 0.02], [0, 0.1, 0.16], [0, 1.18, 0]), white); add(tri([0, 0.1, 0.16], [0.62, 0.1, 0.02], [0, 1.18, 0]), shade);
    add(tri([-1.45, 0.52, 0], [-0.82, -0.3, 0.1], [0, 0.06, 0.4], [-0.82, -0.3, 0.1], [0, -0.3, 0.32], [0, 0.06, 0.4]), white);
    add(tri([1.45, 0.52, 0], [0, 0.06, 0.4], [0.82, -0.3, 0.1], [0.82, -0.3, 0.1], [0, 0.06, 0.4], [0, -0.3, 0.32]), shade);
    add(tri([-1.45, 0.52, 0], [0, 0.06, -0.4], [0.0, -0.3, -0.3], [1.45, 0.52, 0], [0, -0.3, -0.3], [0, 0.06, -0.4]), shade);
    const flag = cut([[0, 1.16], [0.5, 1.32], [0, 1.5]], 0.02); add(flag, paint('#c98a57', '#f28f38'));
    const mast = new T.Mesh(new T.CylinderGeometry(0.018, 0.018, 0.5, 6), shade); mast.position.y = 1.3; boat.add(mast);
  }

  // birds on threads, for the clear morning
  const birds = [[-4.6, 3.1, 0.9], [-2.7, 2.3, 0.62], [5.6, 3.3, 0.74]].map(([x, y, s], i) => {
    const g = new T.Group(), wing = cut([[0, 0], [0.42, 0.34], [1.25, 0.22], [0.5, 0.08], [0.1, -0.12]], 0.02), mat = paint('#7f98a5', '#fffaf0');
    const a = new T.Mesh(wing, mat), b = new T.Mesh(wing, mat); b.scale.x = -1; a.castShadow = b.castShadow = true;
    const line = new T.Mesh(new T.CylinderGeometry(0.006, 0.006, 12, 4), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55 })); line.position.y = 6;
    g.add(a, b, line); g.scale.setScalar(s); g.position.set(x, y, -3.2 + i * 0.5); g.userData = { a, b, x, y, ph: i * 2.1 }; scene.add(g); return g;
  });

  // seven sheets of haze (tracing paper), front one first
  const haze = Array.from({ length: 7 }, (_, i) => {
    const mat = new T.MeshBasicMaterial({ transparent: true, opacity: 0.17 + i * 0.008, depthWrite: false, map }); tinted.push([mat, new T.Color(NIGHT.haze).lerp(new T.Color(i % 2 ? '#5b7687' : '#a9bcc3'), 0.45), new T.Color(DAY.haze)]);
    const top = (x) => 4.4 - (6 - i) * 0.2 - i * 0.62 + 0.55 * Math.sin(x * 0.42 + i * 1.9) + 0.24 * Math.sin(x * 1.05 + i);
    const s = new T.Shape(); s.moveTo(-17, -12); for (let x = -17; x <= 17; x += 0.25) s.lineTo(x, top(x)); s.lineTo(17, -12);
    const m = new T.Mesh(new T.ShapeGeometry(s), mat); m.position.z = 5.4 - i * 0.32; m.renderOrder = 20 - i; m.userData = { side: i % 2 ? 1 : -1, ph: i }; scene.add(m); return m;
  });

  // ---- frame
  let W = 0, H = 0, tall = false; const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (w === W && h === H) return; W = w; H = h;
    gl.setPixelRatio(ratio); gl.setSize(w, h, false); cam.aspect = w / h; tall = cam.aspect < 0.95;
    cam.updateProjectionMatrix();
  }
  addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; }, { passive: true });

  let shown = 0, first = true, last = 0, slow = 0;
  function draw(ms) {
    const t = reduced ? 3 : ms / 1000, dt = Math.min(0.05, (ms - last) / 1000 || 0.016); last = ms;
    size();
    const target = progress(); shown = reduced || first ? target : shown + (target - shown) * (1 - Math.exp(-dt * 7));
    const p = shown, k = ease(p / 7);
    for (const [m, a, b] of tinted) m.color.lerpColors(a, b, k);
    hemi.intensity = lerp(1.45, 2.15, k); lamp.intensity = lerp(1.6, 2.2, k); lamp.color.set('#cfe0ee').lerp(new T.Color('#fff0d8'), k);
    mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;

    const bx = tall ? 0.1 : cam.aspect > 1.35 ? 3.3 : 2.5;
    cam.position.set(mouse.x * 1.5, 0.5 - mouse.y * 0.8, tall ? Math.max(19, 12.4 / Math.max(cam.aspect, 0.42)) * 0.86 : 16);
    cam.lookAt(mouse.x * 0.3, tall ? -2.3 : -0.35, 0);

    sun.position.set(tall ? 1.1 : 4.1, lerp(-1.75, 1.75, ease(p / 6.6)), -7);
    bands.forEach((b, i) => { b.position.x = Math.sin(t * 0.05 + i) * 1.2; });
    for (const s of sea) { const u = s.userData, x = t * u.v; s.position.x = x - Math.round(x / u.len) * u.len; s.position.y = u.y + Math.sin(t * 0.7 + u.ph) * 0.05; }

    // the wave rises under the boat on Day 6, peaks, and falls on its own
    const w = clamp((p - 5.35) / 1.25), rise = Math.sin(Math.PI * w), wx = bx + lerp(-5.5, 5.5, w);
    big.position.set(wx, -3.4 + rise * 1.75, -1.75); crest.position.set(wx + 0.5, -3.5 + rise * 1.6, -1.45); big.visible = crest.visible = rise > 0.001;
    const under = big.position.y + swell(bx - wx), rest = -1.42 + Math.sin(t * 0.9) * 0.06, by = Math.max(rest, under - 0.02), slope = under > rest ? (swell(bx + 0.4 - wx) - swell(bx - 0.4 - wx)) / 0.8 : 0;
    boat.position.set(bx, by, -1.1); boat.rotation.z += (Math.atan(slope) * 0.7 + Math.sin(t * 0.8) * 0.045 - boat.rotation.z) * 0.2; boat.rotation.y = Math.sin(t * 0.35) * 0.22 - 0.12; boat.scale.setScalar(tall ? 1.05 : 1.25);

    birds.forEach((b) => { const u = b.userData, q = ease((p - 5.9) / 1.1); b.visible = q > 0; b.position.y = u.y + (1 - q) * 6 + Math.sin(t * 0.8 + u.ph) * 0.12; b.position.x = u.x * (tall ? 0.45 : 1) + Math.sin(t * 0.3 + u.ph) * 0.3; const f = Math.sin(t * 2.2 + u.ph) * 0.35; u.a.rotation.y = -f; u.b.rotation.y = f; });
    haze.forEach((m, i) => { const q = ease((p - (i + 0.35)) / 0.6), u = m.userData; m.visible = q < 1; m.position.y = q * 13 + Math.sin(t * 0.25 + u.ph) * 0.1; m.position.x = Math.sin(t * 0.12 + u.ph * 1.7) * 0.7 + u.side * q * 2.5 + mouse.x * (0.5 + i * 0.12); m.rotation.z = u.side * q * 0.16; });

    gl.render(scene, cam);
    if (first) { first = false; onFirst?.(); }
    // slow phone: draw fewer pixels
    if (dt > 0.034) { if (++slow > 40 && ratio > 1) { ratio = Math.max(1, ratio * 0.75); W = 0; slow = 0; } } else slow = Math.max(0, slow - 1);
  }

  let on = false, id = 0;
  const loop = (ms) => { draw(ms); if (on && !reduced) id = requestAnimationFrame(loop); };
  return {
    start() { if (!on) { on = true; last = performance.now(); id = requestAnimationFrame(loop); } },
    stop() { on = false; cancelAnimationFrame(id); },
    draw: () => draw(performance.now()),
  };
}
