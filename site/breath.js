/* The breathing exercise (Skia, through CanvasKit). Paper petals open as you breathe in and close as you breathe out.
   Skia loads only when the visitor gets near this part, because its engine is a 7 MB file. */
const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

const GRAIN = `
uniform float2 c; uniform float r; uniform float4 col; uniform float s;
float h(float2 p){ return fract(sin(dot(p, float2(12.9898, 78.233))) * 43758.5453); }
half4 main(float2 p){
  float g = h(floor(p / 1.6) + s) - 0.5, soft = h(floor(p / 5.0) + s) - 0.5;
  float lit = dot(float2(-0.5, -0.86), (p - c) / r);
  return half4(half3(col.rgb + g * 0.045 + soft * 0.02 + lit * 0.055), 1);
}`;

let engine;
const loadEngine = () => (engine ??= new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = 'vendor/canvaskit.js'; s.onerror = no;
  s.onload = () => window.CanvasKitInit({ locateFile: (f) => `vendor/${f}` }).then(ok, no); document.head.append(s);
}));

export async function petals(canvas, { onState }) {
  // 4-7-8, or 4-6 with no hold. Four rounds.
  let run = null, skip = false, full = 0.2;
  const phases = () => (skip ? [['Breathe in', 4], ['Breathe out', 6]] : [['Breathe in', 4], ['Hold', 7], ['Breathe out', 8]]);
  let sent = '';
  const tell = (o) => { const k = JSON.stringify(o); if (k !== sent) { sent = k; onState(o); } };

  function step(now) {
    if (!run) { full += (0.34 + 0.07 * Math.sin(now / 1900) - full) * 0.04; return null; }
    let t = (now - run) / 1000; const ph = phases(), len = ph.reduce((a, b) => a + b[1], 0), round = Math.floor(t / len);
    if (round >= 4) { run = null; tell({ done: true }); return null; }
    t -= round * len; let i = 0; while (t >= ph[i][1]) t -= ph[i++][1];
    const [name, sec] = ph[i], f = t / sec;
    full = name === 'Breathe in' ? 0.12 + 0.88 * ease(f) : name === 'Hold' ? 1 : 1 - 0.88 * ease(f);
    tell({ name, count: Math.floor(t) + 1, round: round + 1 }); return f;
  }

  const begin = (noHold) => { skip = noHold; run = performance.now(); }, end = () => { run = null; sent = ''; };

  let CK; try { CK = await loadEngine(); } catch (e) {
    console.warn('No petals here:', e?.message ?? e); setInterval(() => step(performance.now()), 200);
    return { show() {}, hide() {}, begin, end };
  }
  const effect = CK.RuntimeEffect.Make(GRAIN);
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const LAYERS = [['#fdf6e6', 14], ['#f7c98c', 13], ['#f0a052', 12], ['#5fb0b8', 11], ['#2b7f94', 10], ['#164f68', 9]].map(([h, n]) => ({ c: rgb(h), n }));
  const shadow = new CK.Paint(), body = new CK.Paint(), rim = new CK.Paint(), ring = new CK.Paint();
  for (const p of [shadow, body, rim, ring]) p.setAntiAlias(true);
  shadow.setColor(CK.Color4f(0.02, 0.08, 0.13, 0.42)); rim.setStyle(CK.PaintStyle.Stroke); rim.setColor(CK.Color4f(1, 1, 1, 0.34));
  ring.setStyle(CK.PaintStyle.Stroke); ring.setStrokeCap(CK.StrokeCap.Round);

  let surface, W = 0, H = 0, dpr = 1, soft = false; // soft: no graphics chip, so Skia draws on the processor at a lower size
  function size() {
    dpr = soft ? 1 : Math.min(devicePixelRatio || 1, 2); const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (surface && w === W && h === H) return; W = canvas.width = w; H = canvas.height = h; surface?.delete();
    surface = null; if (!soft) try { surface = CK.MakeWebGLCanvasSurface(canvas); } catch { /* CanvasKit throws a bare number here */ }
    if (!surface) { soft = true; surface = CK.MakeSWCanvasSurface(canvas); }
    shadow.setMaskFilter(CK.MaskFilter.MakeBlur(CK.BlurStyle.Normal, 9 * dpr, true)); rim.setStrokeWidth(1.4 * dpr); ring.setStrokeWidth(4 * dpr);
  }
  /** A round of paper with a scalloped edge. */
  function rosette(cx, cy, r, n, turn, depth) {
    const pts = [], N = 220;
    for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2, u = Math.abs(Math.sin((a * n) / 2)), q = r * (1 - depth + depth * u ** 0.75); pts.push(cx + Math.cos(a + turn) * q, cy + Math.sin(a + turn) * q); }
    const b = new CK.PathBuilder(); b.addPolygon(pts, true); return b.detachAndDelete();
  }

  /** The count comes first: it keeps going even if the picture fails. */
  function draw(now) { const f = step(now); try { paint(f, now); } catch (e) { console.warn('No petals here:', e?.message ?? e); on = false; ticking = setInterval(() => step(performance.now()), 200); } }
  function paint(f, now) {
    size(); const c = surface.getCanvas(); c.clear(CK.TRANSPARENT);
    const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.45, t = now / 1000;
    LAYERS.forEach((L, k) => {
      const open = 0.36 - k * 0.028 + full * (0.62 - k * 0.075), r = R * open, turn = t * (k % 2 ? 0.05 : -0.04) + k * 0.5 + full * (k % 2 ? 0.5 : -0.4);
      const p = rosette(cx, cy, r, L.n, turn, 0.13);
      c.save(); c.translate(3 * dpr, 7 * dpr); c.drawPath(p, shadow); c.restore();
      const sh = effect.makeShader([cx, cy, r, ...L.c, 1, k * 17]); body.setShader(sh); c.drawPath(p, body); c.drawPath(p, rim); sh.delete(); p.delete();
    });
    if (f !== null) {
      const box = CK.LTRBRect(cx - R * 1.04, cy - R * 1.04, cx + R * 1.04, cy + R * 1.04);
      ring.setColor(CK.Color4f(1, 1, 1, 0.16)); c.drawArc(box, 0, 360, false, ring);
      ring.setColor(CK.Color4f(0.96, 0.66, 0.36, 1)); c.drawArc(box, -90, 360 * f, false, ring);
    }
    surface.flush();
  }

  let on = false, id = 0, ticking = 0; const loop = (n) => { draw(n); if (on) id = requestAnimationFrame(loop); };
  return {
    show() { if (!on && !ticking) { on = true; id = requestAnimationFrame(loop); } }, hide() { on = false; cancelAnimationFrame(id); },
    begin, end,
  };
}
