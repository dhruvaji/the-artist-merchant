/* The Artist Merchant: prototype storefront. No build step, no dependencies. */

const PIECES = [
  { slug: 'leather-jacket', name: 'Horsehide motorcycle jacket', cat: 'outerwear', era: '1950s', origin: 'United States', price: 1450, lot: 'TAM-0412', fits: 'M', tagged: '40', grade: 'Very good', hero: true,
    note: 'Grain softened and greyed along the seams. Lining replaced in the 1980s; both original zips run clean.',
    material: 'Horsehide, cotton twill lining', measures: { 'Chest, pit to pit': 54, Length: 62, Shoulder: 45, Sleeve: 63 }, pairs: ['selvedge-jeans', 'engineer-boots'] },
  { slug: 'sashiko-jacket', name: 'Sashiko work jacket', cat: 'outerwear', era: '1980s', origin: 'Japan', price: 920, lot: 'TAM-0444', fits: 'M', tagged: 'None', grade: 'Worn in', hero: true,
    note: 'Patched and re-stitched many times over, which is the point of it. Sound throughout.',
    material: 'Indigo-dyed cotton', measures: { 'Chest, pit to pit': 60, Length: 76, 'Sleeve, from neck': 70 }, pairs: ['selvedge-jeans', 'fatigue-shirt'] },
  { slug: 'denim-trucker', name: 'Pleated denim trucker jacket', cat: 'denim', era: '1970s', origin: 'United States', price: 520, lot: 'TAM-0421', fits: 'M', tagged: '40', grade: 'Very good', hero: true,
    note: 'Strong fades at the elbows and along the seams. Collar edge lightly frayed.',
    material: 'Cotton denim', measures: { 'Chest, pit to pit': 52, Length: 60, Shoulder: 44, Sleeve: 62 }, pairs: ['loop-collar-shirt', 'engineer-boots'] },
  { slug: 'mohair-cardigan', name: 'Shaggy mohair cardigan', cat: 'knitwear', era: '1980s', origin: 'Scotland', price: 340, lot: 'TAM-0433', fits: 'M to L', tagged: 'M', grade: 'Excellent', hero: true,
    note: 'No pulls, no thinning. All five buttons are original.',
    material: 'Mohair, wool, nylon', measures: { 'Chest, pit to pit': 57, Length: 66, 'Sleeve, from neck': 78 }, pairs: ['loop-collar-shirt', 'selvedge-jeans'] },
  { slug: 'selvedge-jeans', name: 'Selvedge denim jeans', cat: 'denim', era: '1960s', origin: 'United States', price: 590, lot: 'TAM-0409', fits: 'W32 L32', tagged: 'W33 L34', grade: 'Very good', hero: true,
    note: 'Honeycombs behind the knees, whiskers at the lap. Crotch seam reinforced by our mender.',
    material: 'Cotton selvedge denim', measures: { Waist: 82, Rise: 30, Inseam: 81, 'Leg opening': 20 }, pairs: ['leather-jacket', 'engineer-boots'] },
  { slug: 'chore-coat', name: 'Moleskin chore coat', cat: 'outerwear', era: '1960s', origin: 'France', price: 380, lot: 'TAM-0398', fits: 'L', tagged: '48', grade: 'Very good', hero: true,
    note: 'Sun-faded across the shoulders. One darned repair on the lower left pocket, done long before it reached us.',
    material: 'Cotton moleskin', measures: { 'Chest, pit to pit': 58, Length: 72, Shoulder: 47, Sleeve: 61 }, pairs: ['fatigue-shirt', 'selvedge-jeans'] },
  { slug: 'loop-collar-shirt', name: 'Two-tone gabardine shirt', cat: 'shirts', era: '1950s', origin: 'United States', price: 260, lot: 'TAM-0428', fits: 'M', tagged: 'M', grade: 'Excellent', hero: true,
    note: 'Colours strong, no fade lines. Collar loop and button intact.',
    material: 'Rayon gabardine', measures: { 'Chest, pit to pit': 55, Length: 70, Shoulder: 46, Sleeve: 24 }, pairs: ['selvedge-jeans', 'mohair-cardigan'] },
  { slug: 'flight-jacket', name: 'Nylon flight jacket', cat: 'outerwear', era: '1990s', origin: 'United States', price: 410, lot: 'TAM-0440', fits: 'L', tagged: 'L', grade: 'Very good', hero: true,
    note: 'A few light scuffs on the right sleeve. Knit trim is firm and the zip runs smooth.',
    material: 'Nylon shell, polyester fill', measures: { 'Chest, pit to pit': 62, Length: 64, Shoulder: 50, Sleeve: 64 }, pairs: ['fatigue-shirt', 'engineer-boots'] },
  { slug: 'fatigue-shirt', name: 'Herringbone twill fatigue shirt', cat: 'shirts', era: '1940s', origin: 'United States', price: 290, lot: 'TAM-0377', fits: 'L', tagged: 'None', grade: 'Worn in',
    note: 'Washed soft and unevenly faded. Two buttons replaced with period matches.',
    material: 'Cotton herringbone twill', measures: { 'Chest, pit to pit': 59, Length: 74, Shoulder: 48, Sleeve: 60 }, pairs: ['selvedge-jeans', 'chore-coat'] },
  { slug: 'engineer-boots', name: 'Leather engineer boots', cat: 'footwear', era: '1970s', origin: 'United States', price: 450, lot: 'TAM-0391', fits: 'EU 43', tagged: 'US 10', grade: 'Very good',
    note: 'Resoled this year. Shafts creased, leather cleaned and conditioned.',
    material: 'Leather, rubber sole', measures: { Insole: 28, 'Shaft height': 28, Heel: 4 }, pairs: ['selvedge-jeans', 'leather-jacket'] },
  { slug: 'souvenir-jacket', name: 'Embroidered satin souvenir jacket', cat: 'outerwear', era: '1960s', origin: 'Japan', price: 780, lot: 'TAM-0352', fits: 'M', tagged: 'M', grade: 'Very good', sold: true,
    note: 'Light fraying in the embroidery threads. Satin bright, rib trim firm.',
    material: 'Rayon satin, cotton rib', measures: { 'Chest, pit to pit': 56, Length: 61, 'Sleeve, from neck': 79 }, pairs: ['selvedge-jeans'] },
  { slug: 'suede-western', name: 'Fringed suede western jacket', cat: 'outerwear', era: '1970s', origin: 'United States', price: 680, lot: 'TAM-0365', fits: 'S', tagged: '36', grade: 'Very good', sold: true,
    note: 'Patina darkened at the cuffs and collar. All fringe present.',
    material: 'Suede, acetate lining', measures: { 'Chest, pit to pit': 49, Length: 58, Shoulder: 42, Sleeve: 60 }, pairs: ['selvedge-jeans'] },
];

const CATS = [
  ['all', 'All pieces'], ['outerwear', 'Outerwear'], ['denim', 'Denim'], ['shirts', 'Shirts'],
  ['knitwear', 'Knitwear'], ['footwear', 'Footwear'], ['sold', 'Sold archive'],
];

const $ = (s, r = document) => r.querySelector(s);
const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bySlug = s => PIECES.find(p => p.slug === s);
const money = n => '€' + n.toLocaleString('en-GB');
const src = p => `assets/${p.slug}.webp`;
const href = p => `product.html?p=${p.slug}`;

function inCat(cat) {
  if (cat === 'sold') return PIECES.filter(p => p.sold);
  const list = cat === 'all' ? PIECES : PIECES.filter(p => p.cat === cat);
  return [...list].sort((a, b) => !!a.sold - !!b.sold); // sold pieces go to the end
}

/* ---------- bag (one of each, so it is a set of slugs) ---------- */
const bag = {
  get() {
    try { return (JSON.parse(localStorage.getItem('tam-bag')) || []).filter(s => bySlug(s) && !bySlug(s).sold); }
    catch { return []; }
  },
  set(list) { localStorage.setItem('tam-bag', JSON.stringify(list)); renderBag(); },
  add(slug) { const l = this.get(); if (!l.includes(slug) && bySlug(slug) && !bySlug(slug).sold) this.set([...l, slug]); },
  remove(slug) { this.set(this.get().filter(s => s !== slug)); },
  total() { return this.get().reduce((sum, s) => sum + bySlug(s).price, 0); },
};

/* ---------- shared chrome: header, menu, bag, footer ---------- */
const ICON = {
  // The T's bar runs into the A's peak, and the same line zigzags on through A and M. Same drawing as assets/tam-mark.svg, in currentColor.
  mark: '<svg class="mark" viewBox="0 0 174 100" aria-hidden="true"><clipPath id="mark-clip"><rect width="174" height="100"/></clipPath><g clip-path="url(#mark-clip)" fill="none" stroke="currentColor"><path d="M1 6.5H68.3L87 100 107 0 127 58 147 0 171 120M23 0V120M67 0 43 120" stroke-width="13" stroke-miterlimit="12"/><path d="M53 68H81" stroke-width="7"/></g></svg>',
  menu: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 8h18M3 16h18" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>',
  theme: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8.25" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M12 3.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor"/></svg>',
};

// The woven label in the footer. Complete as drawn; initLabel() hides the stitching and sews it back in.
// one path per stroke, in the order they are sewn: the long line (T's bar, on into A and M), the T's stem, the A's left leg, its crossbar
const ZIG = 'M1 6.5H68.3L87 100 107 0 127 58 147 0 171 120', STEM = 'M23 13V100', LEG = 'M67 0 43 120', ABAR = 'M59 68H75', BORDER = 'M38 24H362V226H38Z';
const LABEL = `<svg class="label" id="label" viewBox="0 0 400 250" role="img" aria-label="Woven label reading The Artist Merchant">
  <defs>
    <pattern id="label-weave" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="weave" y2="4"/></pattern>
    <pattern id="label-satin-h" width="6" height="2.2" patternUnits="userSpaceOnUse"><rect class="t-fill" width="6" height="2.2"/><line class="t-shade" y1="2" x2="6" y2="2"/></pattern>
    <pattern id="label-satin-v" width="2.2" height="6" patternUnits="userSpaceOnUse"><rect class="t-fill" width="2.2" height="6"/><line class="t-shade" x1="2" x2="2" y2="6"/></pattern>
    <clipPath id="label-flat"><rect width="174" height="100"/></clipPath>
    <clipPath id="label-text-clip"><rect id="label-text-rect" y="170" width="400" height="50"/></clipPath>
    <mask id="label-mask-border" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="250">
      <path id="label-m-border" d="${BORDER}" fill="none" stroke="#fff" stroke-width="8" pathLength="1" stroke-dasharray="1 2"/></mask>
    <mask id="label-mask-logo" maskUnits="userSpaceOnUse" x="-10" y="-10" width="194" height="140">
      <path id="label-m-zig" d="${ZIG}" fill="none" stroke="#fff" stroke-width="13" stroke-miterlimit="12" pathLength="1" stroke-dasharray="1 2"/>
      <path id="label-m-stem" d="${STEM}" fill="none" stroke="#fff" stroke-width="13" pathLength="1" stroke-dasharray="1 2"/>
      <path id="label-m-leg" d="${LEG}" fill="none" stroke="#fff" stroke-width="13" pathLength="1" stroke-dasharray="1 2"/>
      <path id="label-m-abar" d="${ABAR}" fill="none" stroke="#fff" stroke-width="7" pathLength="1" stroke-dasharray="1 2"/></mask>
  </defs>
  <rect class="cloth" x="10" y="10" width="380" height="230" rx="3"/>
  <rect x="10" y="10" width="380" height="230" rx="3" fill="url(#label-weave)"/>
  <rect class="fold" x="10" y="10" width="16" height="230"/><rect class="fold" x="374" y="10" width="16" height="230"/>
  <g mask="url(#label-mask-border)"><path id="label-border" class="t-line" d="${BORDER}" fill="none" stroke-width="2.2" stroke-dasharray="7 4.5" stroke-linecap="round"/></g>
  <g transform="translate(104.5 50) scale(1.1)"><g clip-path="url(#label-flat)"><g mask="url(#label-mask-logo)">
    <path id="label-zig" d="${ZIG}" fill="none" stroke="url(#label-satin-h)" stroke-width="13" stroke-miterlimit="12"/>
    <path id="label-stem" d="${STEM}" fill="none" stroke="url(#label-satin-h)" stroke-width="13"/>
    <path id="label-leg" d="${LEG}" fill="none" stroke="url(#label-satin-h)" stroke-width="13"/>
    <path id="label-abar" d="${ABAR}" fill="none" stroke="url(#label-satin-v)" stroke-width="7"/>
  </g></g></g>
  <text id="label-text" x="200" y="204" text-anchor="middle" fill="url(#label-satin-v)" clip-path="url(#label-text-clip)">The Artist Merchant</text>
  <path id="label-thread" class="t-line" fill="none" stroke-width="1.1"/>
  <g id="label-needle"><line y2="-60" stroke="#8d9299" stroke-width="2.6" stroke-linecap="round"/><line x1="-.5" y1="-3" x2="-.5" y2="-58" stroke="#eceef0" stroke-width=".8"/><ellipse cy="-54" rx=".7" ry="2.6" fill="#2c2f33"/></g>
</svg>`;

function initLabel() {
  const svg = $('#label'), needle = $('#label-needle'), thread = $('#label-thread'), textRect = $('#label-text-rect');
  const at = (id, p, o = { x: 0, y: 0, s: 1 }) => {
    const path = $(id), pt = path.getPointAtLength(p * path.getTotalLength());
    return [o.x + pt.x * o.s, o.y + pt.y * o.s];
  };
  const LOGO = { x: 104.5, y: 50, s: 1.1 };
  const sew = (id, p) => { $(id).style.strokeDashoffset = p ? 1 - p : 1.5; };   // 1.5 parks the gap clear of the path start
  let tb = { x: 0, y: 170, width: 400, height: 50 }, frame = 0;
  // [starts ms, ends ms, draw(progress 0..1) -> where the needle is]
  const steps = [
    [0, 1300, p => { sew('#label-m-border', p); return at('#label-border', p); }],
    [1500, 3850, p => { sew('#label-m-zig', p); return at('#label-zig', p, LOGO); }],
    [3950, 4350, p => { sew('#label-m-stem', p); return at('#label-stem', p, LOGO); }],
    [4450, 4900, p => { sew('#label-m-leg', p); return at('#label-leg', p, LOGO); }],
    [5000, 5250, p => { sew('#label-m-abar', p); return at('#label-abar', p, LOGO); }],
    [5350, 6100, p => { textRect.setAttribute('x', tb.x - 1); textRect.setAttribute('width', (tb.width + 2) * p); return [tb.x + tb.width * p, 205]; }],
  ];
  const END = 6300;

  function draw(ms) {
    let pt = [38, 24];
    for (const [a, b, step] of steps) {
      const where = step(Math.min(1, Math.max(0, (ms - a) / (b - a))));
      if (ms >= a) pt = where;
    }
    const [x, y] = pt, bob = Math.abs(Math.sin(ms / 45)) * 7, len = 54 + bob;
    const ex = x + Math.sin(0.38) * len, ey = y - Math.cos(0.38) * len;     // needle leans 22deg; this is its eye
    needle.setAttribute('transform', `translate(${x} ${y}) rotate(22) translate(0 ${-bob})`);
    thread.setAttribute('d', `M${ex} ${ey}Q${ex + 24} ${ey + 34} ${x} ${y}`);
    svg.classList.toggle('is-idle', ms >= END);
  }

  function play() {
    cancelAnimationFrame(frame);
    tb = $('#label-text').getBBox();
    const t0 = performance.now();
    const tick = now => { draw(now - t0); if (now - t0 < END) frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
  }

  svg.classList.add('is-idle');
  if (reduceMotion) { $('#label-replay').hidden = true; return; }   // label stays as drawn: finished
  draw(0); svg.classList.add('is-idle');                             // unpick it until it scrolls into view
  $('#label-replay').onclick = play;
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); play(); } }, { threshold: 0.6 });
  seen.observe(svg);
}

function mountChrome() {
  document.body.insertAdjacentHTML('afterbegin', `
    <a class="skip" href="#main">Skip to content</a>
    <header class="site-header">
      <button class="icon-btn" id="menu-open" aria-label="Open menu">${ICON.menu}</button>
      <a class="wordmark" href="index.html" aria-label="The Artist Merchant, home">${ICON.mark}<span>The Artist Merchant</span></a>
      <div class="header-tools">
        <button class="icon-btn" id="theme-toggle"></button>
        <button class="bag-btn" id="bag-open">Bag <span id="bag-count"></span></button>
      </div>
    </header>
    <dialog class="drawer" id="menu" aria-label="Menu">
      <button class="icon-btn drawer-close" data-close aria-label="Close menu">${ICON.close}</button>
      <nav><ul class="menu-list">
        ${CATS.map(([k, label]) => `<li><a href="index.html?c=${k}#rail">${label}</a></li>`).join('')}
      </ul></nav>
      <ul class="menu-minor">
        <li><a href="index.html#grading">How we grade</a></li>
        <li><a href="index.html#list">Thursday list</a></li>
      </ul>
    </dialog>
    <dialog class="drawer drawer-right" id="bag" aria-label="Your bag">
      <div class="drawer-head"><h2>Your bag</h2>
        <button class="icon-btn" data-close aria-label="Close bag">${ICON.close}</button></div>
      <div id="bag-body"></div>
    </dialog>`);

  document.body.insertAdjacentHTML('beforeend', `
    <footer class="site-footer">
      <div class="label-wrap">${LABEL}
        <button class="text-btn" id="label-replay">Stitch it again</button></div>
      <ul class="footer-links">
        ${['Shipping', 'Returns', 'Terms', 'Privacy', 'Imprint', 'Contact'].map(l => `<li><a href="#">${l}</a></li>`).join('')}
      </ul>
      <p class="footer-note">© 2026 The Artist Merchant. Prototype: prices and pieces are placeholders.</p>
    </footer>`);

  for (const d of document.querySelectorAll('dialog')) {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  }
  $('#menu-open').onclick = () => $('#menu').showModal();
  $('#bag-open').onclick = () => $('#bag').showModal();

  $('#bag-body').addEventListener('click', e => {
    const rm = e.target.closest('[data-remove]');
    if (rm) bag.remove(rm.dataset.remove);
    if (e.target.closest('#checkout')) $('#checkout-note').hidden = false;
  });

  const toggle = $('#theme-toggle');
  const paintToggle = () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    toggle.innerHTML = ICON.theme;
    toggle.setAttribute('aria-label', `Switch to ${next} theme`);
  };
  const setTheme = t => { root.dataset.theme = t; localStorage.setItem('tam-theme', t); paintToggle(); };
  paintToggle();
  toggle.onclick = () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    if (!document.startViewTransition || reduceMotion) return setTheme(next);
    const r = toggle.getBoundingClientRect();
    root.style.setProperty('--tx', r.left + r.width / 2 + 'px');
    root.style.setProperty('--ty', r.top + r.height / 2 + 'px');
    root.classList.add('theming'); // new theme wipes out from the toggle
    document.startViewTransition(() => setTheme(next)).finished.catch(() => {}).finally(() => root.classList.remove('theming'));
  };

  renderBag();
}

function renderBag() {
  const list = bag.get().map(bySlug);
  $('#bag-count').textContent = list.length ? `(${list.length})` : '';
  $('#bag-body').innerHTML = list.length ? `
    <ul class="bag-lines">
      ${list.map(p => `<li>
        <a href="${href(p)}"><img src="${src(p)}" alt="" width="72" height="90"></a>
        <div><a href="${href(p)}">${p.name}</a><span class="meta">${p.era}, fits ${p.fits}</span>
          <button class="text-btn" data-remove="${p.slug}">Remove<span class="vh"> ${p.name}</span></button></div>
        <span>${money(p.price)}</span></li>`).join('')}
    </ul>
    <div class="bag-foot">
      <p class="bag-total"><span>Subtotal</span><span>${money(bag.total())}</span></p>
      <p class="meta">Shipping is worked out at checkout. Each piece is held for you for 20 minutes once you start.</p>
      <button class="btn" id="checkout">Go to checkout</button>
      <p class="meta" id="checkout-note" role="status" hidden>Checkout isn't connected in this prototype.</p>
    </div>` : `
    <p class="bag-empty">Your bag is empty. There is one of everything on the rail, so if a piece is right, take it.</p>
    <a class="btn" href="index.html#rail">See the rail</a>`;
  document.dispatchEvent(new Event('bag-change'));
}

/* ---------- piece card ---------- */
function card(p, feature = false) {
  return `<a class="card${feature ? ' card-feature' : ''}${p.sold ? ' is-sold' : ''}" href="${href(p)}">
    <span class="card-img"><img src="${src(p)}" alt="" loading="lazy" width="720" height="900" style="view-transition-name:p-${p.slug}"></span>
    <span class="card-row"><span class="card-name">${p.name}</span>
      <span class="card-price">${p.sold ? '<span class="dot"></span>Sold' : money(p.price)}</span></span>
    <span class="meta">${p.era}, fits ${p.fits}</span>
  </a>`;
}

// Garment leans toward the pointer. Fine pointers only.
function tilt(area, target, max = 10) {
  if (reduceMotion || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  area.addEventListener('pointermove', e => {
    const r = area.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    target.style.transform = `rotateY(${x * max}deg) rotateX(${-y * max * 0.7}deg) translateZ(20px)`;
  });
  area.addEventListener('pointerleave', () => { target.style.transform = ''; });
}

/* ---------- home: the orbit ---------- */
function initOrbit() {
  const stage = $('#stage');
  const list = PIECES.filter(p => p.hero);
  const n = list.length, step = (Math.PI * 2) / n, TAU = Math.PI * 2;
  stage.insertAdjacentHTML('beforeend', list.map((p, i) =>
    `<a class="orbit-piece" href="${href(p)}" draggable="false" style="--i:${i}" aria-label="${p.name}, ${p.era}, ${money(p.price)}">
      <img src="${src(p)}" alt="" draggable="false" fetchpriority="high" width="720" height="900"></a>`).join(''));
  const els = [...stage.querySelectorAll('.orbit-piece')];
  const cap = $('#orbit-cap');

  let spin = 0, vel = 0, target = null, drag = null, moved = 0, paused = false, running = false, front = -1, last = 0;
  const nearest = (a, ref) => a + Math.round((ref - a) / TAU) * TAU;
  const goTo = i => { target = nearest(-i * step, spin); vel = 0; };

  function layout(now) {
    const w = stage.clientWidth, h = stage.clientHeight;
    const R = Math.min(w * 0.4, 620), lift = h * 0.12, D = 2.4;
    let best = -2, bi = 0;
    els.forEach((el, i) => {
      const a = spin + i * step, x = Math.sin(a), z = Math.cos(a); // z = 1 is nearest the viewer
      const s = (D - 1) / (D - z);
      const bob = reduceMotion ? 0 : Math.sin(now / 1500 + i * 1.7) * 5;
      el.style.transform = `translate3d(${x * R * s}px, ${z * lift + bob}px, 0) scale(${s})`;
      el.style.zIndex = Math.round(z * 100) + (z > 0 ? 300 : 100); // headline sits at 200
      el.style.opacity = 0.3 + 0.7 * ((z + 1) / 2) ** 1.5;
      if (z > best) { best = z; bi = i; }
    });
    if (bi !== front) {
      front = bi;
      const p = list[bi];
      cap.innerHTML = `<span class="meta">Lot ${p.lot}</span>
        <a href="${href(p)}">${p.name}</a>
        <span class="meta">${p.era}, ${p.origin}. Fits ${p.fits}. ${money(p.price)}</span>`;
    }
  }

  function frame(now) {
    const dt = Math.min(50, now - last || 16); last = now;
    if (!drag) {
      if (target !== null) {
        spin += (target - spin) * Math.min(1, dt * 0.008);
        if (Math.abs(target - spin) < 0.002) { spin = target; target = null; }
      } else {
        spin += vel; vel *= 0.94;
        if (!reduceMotion && !paused) spin += dt * (TAU / 48000); // one turn every 48s
      }
    }
    layout(now);
    if (running) requestAnimationFrame(frame);
  }

  new IntersectionObserver(([e]) => {
    const was = running; running = e.isIntersecting;
    if (running && !was) requestAnimationFrame(frame);
  }).observe(stage);

  stage.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, spin, id: e.pointerId }; moved = 0; target = null; vel = 0;
  });
  stage.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, prev = spin;
    if (Math.abs(dx) > 6 && !moved) { moved = 1; stage.setPointerCapture(drag.id); stage.classList.add('is-dragging'); }
    if (moved) { spin = drag.spin + dx * 0.006; vel = spin - prev; }
  });
  const release = () => { drag = null; stage.classList.remove('is-dragging'); };
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);
  stage.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = 0; } }, true);
  stage.addEventListener('pointerenter', () => { paused = true; });
  stage.addEventListener('pointerleave', () => { paused = false; });
  stage.addEventListener('focusin', e => {
    const i = els.indexOf(e.target.closest('.orbit-piece'));
    if (i > -1) { paused = true; goTo(i); }
  });
  stage.addEventListener('focusout', () => { paused = false; });

  $('#orbit-prev').onclick = () => goTo((front - 1 + n) % n);
  $('#orbit-next').onclick = () => goTo((front + 1) % n);
}

/* ---------- home: the rail (grid + filters) ---------- */
function initRail() {
  const grid = $('#rail-grid'), filters = $('#rail-filters'), count = $('#rail-count');
  let cat = new URLSearchParams(location.search).get('c');
  if (!CATS.some(([k]) => k === cat)) cat = 'all';

  filters.innerHTML = CATS.map(([k, label]) => `<button class="chip" data-cat="${k}">${label}</button>`).join('');

  function paint() {
    const list = inCat(cat);
    for (const b of filters.children) b.setAttribute('aria-pressed', b.dataset.cat === cat);
    grid.innerHTML = list.map((p, i) => card(p, cat === 'all' && i === 0)).join('');
    const open = list.filter(p => !p.sold).length;
    count.textContent = cat === 'sold' ? `${list.length} pieces sold` : `${open} available${list.length - open ? `, ${list.length - open} sold` : ''}`;
    for (const c of grid.children) tilt(c, $('img', c));
  }

  filters.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b || b.dataset.cat === cat) return;
    cat = b.dataset.cat;
    history.replaceState(null, '', cat === 'all' ? location.pathname : `?c=${cat}`);
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(paint); else paint();
  });
  paint();
}

function initList() {
  const form = $('#list-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.outerHTML = '<p class="list-done" role="status">You\'re on the list. The next first look lands Thursday at 17:00 CET.</p>';
  });
}

// Plays only while on screen; the button is the pause control motion-sensitive visitors need.
function initFilm() {
  const v = $('#film'), b = $('#film-toggle');
  let userPaused = reduceMotion;
  const label = () => { b.textContent = v.paused ? 'Play film' : 'Pause film'; };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !userPaused) v.play().catch(() => {}); else v.pause();
  }, { threshold: 0.25 }).observe(v);
  b.onclick = () => { userPaused = !v.paused; userPaused ? v.pause() : v.play(); };
  v.addEventListener('play', label); v.addEventListener('pause', label); label();
}

/* ---------- product page ---------- */
function initPiece() {
  const el = $('#piece');
  const p = bySlug(new URLSearchParams(location.search).get('p'));
  if (!p) {
    el.innerHTML = `<div class="piece-missing"><h1>That piece isn't on the rail</h1>
      <p>It may have sold, or the link is wrong.</p><a class="btn" href="index.html#rail">See what's on the rail</a></div>`;
    return;
  }
  document.title = `${p.name}, ${p.era} | The Artist Merchant`;
  const catLabel = CATS.find(([k]) => k === p.cat)[1];
  const pairs = p.pairs.map(bySlug).filter(x => x && !x.sold);
  const more = PIECES.filter(x => x.slug !== p.slug && !x.sold && x.cat === p.cat)
    .concat(PIECES.filter(x => x.slug !== p.slug && !x.sold && x.cat !== p.cat)).slice(0, 4);

  el.innerHTML = `
    <div class="piece-top">
    <div class="piece-stage" id="piece-stage">
      <img src="${src(p)}" alt="${p.name}, front view" width="900" height="1125" style="view-transition-name:p-${p.slug}">
    </div>
    <div class="piece-info">
      <p class="meta"><a href="index.html?c=${p.cat}#rail">${catLabel}</a> / Lot ${p.lot}</p>
      <h1>${p.name}</h1>
      <p class="piece-price">${p.sold ? '<span class="dot"></span>Sold' : money(p.price)}</p>

      <dl class="facts">
        <div><dt>Era</dt><dd>${p.era}, ${p.origin}</dd></div>
        <div><dt>Fits</dt><dd>${p.fits} <span class="meta">(${p.tagged === 'None' ? 'no size tag' : 'tagged ' + p.tagged})</span></dd></div>
        <div><dt>Condition</dt><dd>${p.grade}. ${p.note}</dd></div>
        <div><dt>Material</dt><dd>${p.material}</dd></div>
      </dl>

      <div class="buy">
        ${p.sold
          ? '<button class="btn" disabled>Sold</button><p class="meta">This one is in the archive now. There was only one.</p>'
          : '<button class="btn" id="add"></button><p class="meta">Only one exists. Send it back within 14 days if it isn\'t right.</p>'}
      </div>

      <table class="measures">
        <caption>Measured flat, in centimetres</caption>
        <tbody>${Object.entries(p.measures).map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v} cm</td></tr>`).join('')}</tbody>
      </table>

      ${pairs.length ? `<section class="pairs"><h2>Wears well with</h2><ul>
        ${pairs.map(x => `<li>
          <a href="${href(x)}"><img src="${src(x)}" alt="" width="64" height="80" loading="lazy"></a>
          <div><a href="${href(x)}">${x.name}</a><span class="meta">${x.era}, fits ${x.fits}. ${money(x.price)}</span></div>
          <button class="text-btn" data-pair="${x.slug}"></button></li>`).join('')}
      </ul></section>` : ''}

      <details><summary>Shipping</summary><p>Sent tracked from Berlin within two working days. Free in the EU over €300. Outside the EU, customs duties are charged by your country on arrival and are yours to pay.</p></details>
      <details><summary>Returns</summary><p>14 days from delivery, unworn, for a full refund. We send a prepaid label within the EU.</p></details>
      <details><summary>Care</summary><p>Each piece is cleaned before it is listed. A care card comes in the parcel with what this fabric does and doesn't forgive.</p></details>
    </div>
    </div>
    <section class="more"><h2>Also on the rail</h2><div class="grid">${more.map(x => card(x)).join('')}</div></section>`;

  tilt($('#piece-stage'), $('#piece-stage img'), 14);
  for (const c of el.querySelectorAll('.card')) tilt(c, $('img', c));

  const paintButtons = () => {
    const has = bag.get();
    const add = $('#add');
    if (add) add.textContent = has.includes(p.slug) ? 'In your bag. View bag' : `Add to bag, ${money(p.price)}`;
    for (const b of el.querySelectorAll('[data-pair]')) {
      const inBag = has.includes(b.dataset.pair);
      b.textContent = inBag ? 'In your bag' : 'Add';
      b.disabled = inBag;
    }
  };
  paintButtons();
  document.addEventListener('bag-change', paintButtons);
  el.addEventListener('click', e => {
    const pair = e.target.closest('[data-pair]');
    if (pair) return bag.add(pair.dataset.pair);
    if (e.target.closest('#add')) { bag.add(p.slug); $('#bag').showModal(); }
  });
}

/* ---------- self-check: run with ?selftest ---------- */
function selfTest() {
  const before = localStorage.getItem('tam-bag');
  console.assert(new Set(PIECES.map(p => p.slug)).size === PIECES.length, 'slugs unique');
  console.assert(PIECES.every(p => p.pairs.every(bySlug)), 'pairs point at real pieces');
  console.assert(inCat('all').findIndex(p => p.sold) >= inCat('all').filter(p => !p.sold).length, 'sold sorted last');
  bag.set([]); bag.add('leather-jacket'); bag.add('leather-jacket'); bag.add('souvenir-jacket'); bag.add('nope');
  console.assert(bag.get().length === 1 && bag.total() === 1450, 'bag: no duplicates, no sold, no unknown');
  bag.remove('leather-jacket');
  console.assert(bag.get().length === 0, 'bag: remove');
  before === null ? localStorage.removeItem('tam-bag') : localStorage.setItem('tam-bag', before);
  renderBag();
  console.log('selftest done');
}

mountChrome();
initLabel();
if ($('#stage')) { initOrbit(); initRail(); initList(); initFilm(); }
if ($('#piece')) initPiece();
if (location.search.includes('selftest')) selfTest();
