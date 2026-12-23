/* The page's own script: scroll to day, craving lies, films, looks, sums. The 3D is in scene.js, the breathing in breath.js. */

// When the app is public, put its link here (Play Store or a GitHub release). Every "Get" button turns into a download.
const APP_LINK = '';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

if (APP_LINK) {
  for (const a of [$('[data-get]'), $('#get-btn')]) { a.href = APP_LINK; a.textContent = 'Download for Android'; }
  $('#get-say').textContent = 'Download LastPuff for Android. The iPhone app comes next.';
}

// ---- the theatre
const days = $$('.day'), box = $('#days'), lies = $('#lies'), dots = $('#dots'), top = $('#top');
days.forEach((_, i) => dots.append(make('a', { href: `#day-${i}`, textContent: i, ariaLabel: `Day ${i}` })));
/** 0 at Day 0's card, 7 at Day 7's card, and every value between. */
const progress = () => { const r = box.getBoundingClientRect(); return Math.min(7, Math.max(0, ((innerHeight / 2 - r.top) / r.height) * 8 - 0.5)); };

let stage;
function onScroll() {
  const p = progress(), gone = lies.getBoundingClientRect().top < -60, r = box.getBoundingClientRect();
  top.classList.toggle('on', p > 3.4);
  dots.classList.toggle('on', r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.6);
  [...dots.children].forEach((a, i) => (Math.round(p) === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  if (stage) { if (gone || document.hidden) stage.stop(); else if (still) stage.draw(); else stage.start(); }
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); document.addEventListener('visibilitychange', onScroll);
import('./scene.js').then(({ theatre }) => { stage = theatre($('#stage'), { progress, reduced: still, onFirst: () => $('#stage').classList.add('on') }); onScroll(); }).catch((e) => console.warn('No 3D here:', e.message));
onScroll();

// ---- craving lies (words from the approved app copy, screen 2.2a)
[
  ["You need it to calm down.", "Half true. It calms you for a few minutes. But much of the tension comes from the last one wearing off. On average, people who stop smoking feel less anxious and less stressed a few weeks later.", 'Cochrane 2021'],
  ["You deserve it. It's been a hard day.", 'A reward leaves you better off. This one costs your money and keeps you hooked. Rest, food or a call to a friend is the real reward.', 'CDC'],
  ['This feeling will never go away.', 'Cravings get weaker and come less often. On average, withdrawal lasts 3 to 4 weeks. Some people still get a craving now and then for months. It is normal, and each one passes.', 'NHS'],
  ["Vaping doesn't count.", 'A vape is far less harmful than a cigarette. But it still gives you nicotine, and nicotine keeps you hooked. Your goal is to say "I don\'t smoke or vape."', 'NHS'],
  ["The damage is done. It's too late.", 'It is not too late. People who stop smoking before 40 avoid about 90% of the extra risk of dying early from smoking. Stopping later still adds years to your life.', 'Jha 2013, CDC'],
  ["You always fail. You'll fail again.", 'In the US, nearly 2 in 3 adults who ever smoked have stopped. An earlier try is not proof you fail. This time you have a plan and tools.', 'CDC'],
].forEach(([lie, truth, src], i) => {
  const say = `“${lie}”`, open = i === 0;
  const b = make('button', { type: 'button', className: 'lie', ariaExpanded: String(open), id: `lie-${i}` }, make('span', { className: 'half l', textContent: say }), make('span', { className: 'half r', textContent: say, ariaHidden: 'true' }));
  const t = make('div', { className: `truth${open ? ' on' : ''}`, id: `truth-${i}`, inert: !open }, make('div', {}, make('p', { textContent: truth }), make('p', { className: 'src', textContent: `Source: ${src}` })));
  b.setAttribute('aria-controls', t.id);
  b.onclick = () => { const o = b.ariaExpanded !== 'true'; b.ariaExpanded = String(o); t.classList.toggle('on', o); t.inert = !o; };
  $('#lielist').append(b, t);
});

// ---- breathing
{
  const go = $('#b-go'), skip = $('#b-skip'), say = $('#b-say'), bloom = $('#bloom'); let tool, running = false;
  const rest = (words) => { running = false; go.textContent = 'Start breathing'; skip.disabled = false; say.textContent = words; };
  const onState = (o) => {
    if (!running) return;
    if (o.done) return rest('Notice how you feel now.');
    say.replaceChildren(make('span', { textContent: o.name }), make('b', { textContent: o.count, ariaHidden: 'true' }), make('span', { textContent: `Round ${o.round} of 4`, ariaHidden: 'true' }));
  };
  let loading; const load = () => (loading ??= import('./breath.js').then((m) => m.petals($('#petals'), { onState })).then((t) => { tool = t; bloom.classList.add('on'); if (seen) t.show(); return t; }));
  let seen = false;
  new IntersectionObserver(([e]) => { if (e.isIntersecting) load().catch(() => {}); }, { rootMargin: '900px' }).observe(bloom);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (tool) seen || running ? tool.show() : tool.hide(); }).observe(bloom);
  go.onclick = async () => {
    if (running) { tool.end(); return rest(''); }
    go.textContent = 'Getting ready…';
    try { await load(); } catch { return rest('This browser does not draw it. Breathe in for 4, hold for 7, out for 8.'); }
    running = true; skip.disabled = true; go.textContent = 'Stop'; tool.begin(skip.checked); tool.show();
  };
}

// ---- films
[['trap', 'The trap', 'Day 1. Nobody sets out to get hooked.'], ['body', 'Your lungs heal', 'Day 3. What gets better, and when.'], ['wave', 'Ride it', 'Day 6. A craving is a wave.']].forEach(([id, name, line]) => {
  const v = make('video', { src: `film/${id}.mp4`, poster: `film/${id}.webp`, preload: 'none', playsInline: true, id: `film-${id}` });
  const icon = make('span'); const PLAY = '<svg width="22" height="24" viewBox="0 0 22 24"><path d="M2 1l19 11L2 23z" fill="#10293a"/></svg>', PAUSE = '<svg width="20" height="22" viewBox="0 0 20 22"><path d="M2 1h6v20H2zM12 1h6v20h-6z" fill="#10293a"/></svg>'; icon.innerHTML = PLAY;
  const b = make('button', { type: 'button', ariaLabel: `Play ${name}` }, icon);
  b.onclick = () => { if (v.paused) { $$('.film video').forEach((o) => o !== v && o.pause()); v.play().catch(() => {}); } else v.pause(); };
  v.onplay = () => { b.classList.add('on'); icon.innerHTML = PAUSE; b.ariaLabel = `Pause ${name}`; }; v.onpause = () => { b.classList.remove('on'); icon.innerHTML = PLAY; b.ariaLabel = `Play ${name}`; }; v.onended = () => { v.load(); };
  $('#reel').append(make('figure', { className: 'film' }, make('div', { className: 'pic' }, v, b), make('figcaption', {}, name, make('span', { textContent: line }))));
});

// ---- six looks: the section wears the one you pick
{
  const LOOKS = { Harbour: ['#0b4f4a', '#fffaf0', '#0b4f4a'], Sienna: ['#c9764a', '#24150c', '#4e5a24'], Nocturne: ['#141a38', '#e3e8ff', '#bac6ff'], Pulse: ['#17191a', '#f3f7e4', '#c8ff1f'], Bloom: ['#f7bccb', '#3a1656', '#4b1d6e'], Grove: ['#bfe3cc', '#0c2b62', '#1546c0'] };
  const app = $('#app'), img = $('#look');
  Object.entries(LOOKS).forEach(([name, [bg, ink, dot]], i) => {
    const id = name.toLowerCase(), r = make('input', { type: 'radio', name: 'look', id: `look-${id}`, checked: !i }), d = make('i'); d.style.background = dot;
    r.onchange = () => { app.style.setProperty('--b', bg); app.style.setProperty('--t', ink); img.src = `img/${id}.webp`; img.alt = `LastPuff Home screen on day 24 without smoking or vaping, in the ${name} look`; };
    const l = make('label', {}, r, d, name); l.htmlFor = r.id; $('#looks').append(l);
  });
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); Object.keys(LOOKS).forEach((n) => { new Image().src = `img/${n.toLowerCase()}.webp`; }); } }, { rootMargin: '600px' }).observe(app);
  [['sos', 'SOS script', 'A craving hits. Tap, and a calm voice talks you through it in about 90 seconds. You record it in your own voice if you like.'], ['breathing', '4-7-8 breathing', 'The exercise you tried above, one tap away.'], ['progress', 'Your progress', 'Days free, money saved, and the ones you did not smoke.'], ['timeline', 'Your body is healing', 'From 20 minutes to 15 years, with the source on every card.']]
    .forEach(([f, h, p]) => $('#kit').append(make('div', {}, make('div', { className: 'shot' }, make('img', { src: `img/${f}.webp`, width: 645, height: 1350, loading: 'lazy', alt: `${h} screen in the app` })), make('h3', { textContent: h }), make('p', { textContent: p }))));
}

// ---- money
{
  const day = $('#m-day'), pack = $('#m-pack'), cur = $('#m-cur');
  const show = (n) => new Intl.NumberFormat('en', { style: 'currency', currency: cur.value, currencyDisplay: 'code', maximumFractionDigits: 0 }).format(n).replace(/\u00a0/g, ' ');
  const sum = () => {
    const y = (Math.min(100, Math.max(0, +day.value || 0)) / 20) * Math.min(1e6, Math.max(0, +pack.value || 0)) * 365;
    $('#m-year').textContent = show(y); $('#m-more').textContent = `About ${show(y / 12)} a month, or ${show(y * 10)} in 10 years.`;
  };
  $('#sum').onsubmit = (e) => e.preventDefault(); $('#sum').oninput = sum; sum();
}

// ---- the shore at the end: paper waves on a plain canvas
{
  const c = $('#shore'), x = c.getContext('2d'); let on = false;
  const LAYERS = [['#f9c47c', 0.02, 150, 26, 7], ['#7cc3c6', 0.24, 120, 20, -12], ['#348a9c', 0.44, 150, 24, 16], ['#1b5f7a', 0.63, 180, 28, -20], ['#103f58', 0.82, 210, 26, 24]];
  const draw = (ms) => {
    const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight, t = still ? 0 : ms / 1000;
    if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
    for (const [col, at, len, amp, v] of LAYERS) {
      x.beginPath(); x.moveTo(-20, h + 40);
      for (let i = -20; i <= w + 20; i += 6) { const u = ((((i + t * v) / len) % 1) + 1) % 1; x.lineTo(i, 26 + (h - 26) * at + amp * Math.abs(2 * u - 1) ** 1.8 + Math.sin(t * 0.8 + len) * 3); }
      x.lineTo(w + 20, h + 40); x.closePath(); x.shadowColor = 'rgba(8,30,46,.35)'; x.shadowBlur = 14 * d; x.shadowOffsetY = -3 * d; x.fillStyle = col; x.fill();
    }
    x.shadowColor = 'transparent'; if (on && !still) requestAnimationFrame(draw);
  };
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(draw); }).observe(c);
}
