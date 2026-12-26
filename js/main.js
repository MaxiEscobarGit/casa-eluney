// Casa Eluney — interacciones. El contenido ya viene en el HTML (lo genera scripts/build.mjs).

const HOUSE = HOUSES[document.body.dataset.house] || null;

// Enlaces viejos con hash (#pequena, #gran) → páginas nuevas.
const legacyHouse = HOUSES[window.location.hash.slice(1)];
if (legacyHouse) window.location.replace(legacyHouse.path);

document.querySelectorAll('.nav-house').forEach((a) => a.classList.toggle('active', !!HOUSE && a.dataset.house === HOUSE.id));

// Carruseles en bucle: se duplica el contenido (oculto para lectores de pantalla) para que no corte.
function loopClone(track) {
  if (!track || track.dataset.cloned) return;
  track.dataset.cloned = '1';
  [...track.children].forEach((node) => {
    const copy = node.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('img').forEach((img) => { img.alt = ''; });
    track.appendChild(copy);
  });
}
document.querySelectorAll('.reviews-track').forEach(loopClone);

const navToggle = document.getElementById('nav-toggle');
const navMobile = document.getElementById('nav-mobile');

navToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = navMobile.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
  document.getElementById('site-header').classList.toggle('menu-open', open);
});

function closeMobileNav() {
  navMobile.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  document.getElementById('site-header').classList.remove('menu-open');
}
document.addEventListener('click', (e) => {
  if (!navMobile.contains(e.target)) closeMobileNav();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileNav();
});

// Visor de fotos: <dialog> nativo + scroll-snap, así el swipe usa el momentum del sistema.
const lightbox = document.getElementById('lightbox');
const lbTrack = lightbox.querySelector('.lb-track');
const lbCount = lightbox.querySelector('.lb-count');

function openLightbox(photos, index, name) {
  lbTrack.innerHTML = photos.map((src, n) => `<div class="lb-slide"><img src="${src}" alt="${(ALT[src.split('/').pop().replace(/\.\w+$/, '')] || `Foto ${n + 1} de ${name}`).replace(/"/g, '&quot;')}" loading="${Math.abs(n - index) < 2 ? 'eager' : 'lazy'}"></div>`).join('');
  lightbox.showModal();
  document.body.classList.add('no-scroll');
  lbTrack.scrollLeft = index * lbTrack.clientWidth;
  updateCount();
}
function updateCount() {
  const total = lbTrack.children.length;
  const n = Math.round(lbTrack.scrollLeft / lbTrack.clientWidth) + 1;
  lbCount.textContent = `${Math.min(n, total)} / ${total}`;
}
lbTrack.addEventListener('scroll', updateCount, { passive: true });
lightbox.addEventListener('close', () => document.body.classList.remove('no-scroll'));
lightbox.querySelector('.lb-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (e) => { if (e.target.classList.contains('lb-slide')) lightbox.close(); });
lightbox.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    lbTrack.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * lbTrack.clientWidth, behavior: 'smooth' });
  }
});
document.addEventListener('click', (e) => {
  const item = e.target.closest('[data-photo]');
  if (item && HOUSE) openLightbox(HOUSE.photos, Number(item.dataset.photo), HOUSE.name);
});

// Reseñas: avanza solo (derecha a izquierda) sobre un scroll nativo, así también se puede deslizar con el dedo.
// Se pausa mientras se toca o se pasa el mouse, y retoma unos segundos después. La lista está duplicada:
// al llegar a la mitad se vuelve atrás exactamente esa distancia, sin salto visible.
const REVIEWS_SPEED = 40; // px por segundo
const RESUME_AFTER = 400; // ms después de soltar (o de que termine el momentum del swipe)
function setupReviewsCarousel(wrap) {
  if (wrap.dataset.ready) return;
  wrap.dataset.ready = '1';
  wrap._pos = wrap.scrollLeft;
  wrap._pausedUntil = 0;
  const hold = () => { wrap._pausedUntil = Infinity; };
  const release = () => { wrap._pausedUntil = performance.now() + RESUME_AFTER; };
  // Se frena solo mientras el dedo (o el clic) está apretado; pasar el mouse por arriba no lo frena.
  // No usar mouseenter: en touch el navegador lo simula sin mouseleave y quedaba pausado para siempre.
  wrap.addEventListener('touchstart', hold, { passive: true });
  wrap.addEventListener('touchend', release, { passive: true });
  wrap.addEventListener('touchcancel', release, { passive: true });
  wrap.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') hold(); });
  window.addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse' && wrap._pausedUntil === Infinity) release(); });
}
// Sólo se anima mientras el carrusel está en pantalla: ahorra batería en el celular.
const reviewsOnScreen = new Set();
const reviewsIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) reviewsOnScreen.add(e.target); else reviewsOnScreen.delete(e.target);
}));
document.querySelectorAll('.reviews-wrap').forEach((w) => reviewsIO.observe(w));
let lastFrame = performance.now();
function tickReviews(now) {
  const dt = Math.min(now - lastFrame, 100) / 1000;
  lastFrame = now;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  reviewsOnScreen.forEach((wrap) => {
    setupReviewsCarousel(wrap);
    // Si el usuario lo movió (dedo, trackpad, momentum), seguimos desde donde lo dejó.
    if (Math.abs(wrap.scrollLeft - wrap._pos) > 2) { wrap._pos = wrap.scrollLeft; wrap._pausedUntil = Math.max(wrap._pausedUntil, now + RESUME_AFTER); }
    if (reduce || now < wrap._pausedUntil) return;
    if (!wrap._half) {
      const cards = wrap.querySelectorAll('.review-card');
      wrap._half = cards[cards.length / 2].offsetLeft - cards[0].offsetLeft;
    }
    const half = wrap._half;
    wrap._pos += REVIEWS_SPEED * dt;
    if (wrap._pos >= half) wrap._pos -= half;
    wrap.scrollLeft = wrap._pos;
  });
  requestAnimationFrame(tickReviews);
window.addEventListener('resize', () => document.querySelectorAll('.reviews-wrap').forEach((w) => { w._half = 0; }));
}
requestAnimationFrame(tickReviews);


// ───────── Efectos al scrollear ─────────
// Un solo loop de requestAnimationFrame que se activa con el scroll; todo con transform/opacity.
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.getElementById('site-header');
const hero = document.querySelector('.hero');

// Apariciones (.rv: sube y aparece; .rv-img: la foto se destapa de abajo hacia arriba).
const revealIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
}), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.rv, .rv-img').forEach((el) => (REDUCE ? el.classList.add('in') : revealIO.observe(el)));

// Manifiesto: separa el texto en palabras para encenderlas de a una.
const words = document.querySelector('[data-words]');
if (words) {
  words.innerHTML = words.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');
}
const wordEls = words ? [...words.querySelectorAll('.w')] : [];

// En el celular el scroll lo mueve el sistema en otro hilo: cualquier efecto hecho con JS llega tarde
// y se ve trabado. Ahí sólo quedan los efectos que hace el propio navegador (CSS ligado al scroll, ver
// style.css) y las apariciones; el resto se apaga.
const TOUCH = matchMedia('(hover: none), (pointer: coarse), (max-width: 820px)').matches;
// Si el navegador anima el hero y los fondos por su cuenta (animation-timeline), JS no los toca.
const CSS_SCROLL = CSS.supports('animation-timeline: view()');
const parallaxEls = TOUCH ? [] : [...document.querySelectorAll('[data-parallax]')]
  .filter((el) => !(CSS_SCROLL && el.classList.contains('band-bg')));
const visible = new Set();
const visibleIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  const el = e.target._fx;
  if (e.isIntersecting) visible.add(el); else visible.delete(el);
}), { rootMargin: '25% 0px' });
parallaxEls.forEach((el) => { el.parentElement._fx = el; visibleIO.observe(el.parentElement); });
const JS_HERO = !TOUCH && !CSS_SCROLL;
const heroBg = JS_HERO ? document.querySelector('[data-hero]') : null;
const heroContent = document.querySelector('[data-hero-content]');
const drift = TOUCH ? null : document.querySelector('[data-drift]');
const stackCards = TOUCH ? [] : [...document.querySelectorAll('.stack-card')];

// En el celular la barra del navegador cambia innerHeight al scrollear; se actualiza sólo si cambia el ancho.
let stableVh = window.innerHeight;
let lastW = window.innerWidth;
window.addEventListener('resize', () => {
  if (window.innerWidth !== lastW) { lastW = window.innerWidth; stableVh = window.innerHeight; }
});
let ticking = false;

function frame() {
  ticking = false;
  const y = window.scrollY;
  const vh = stableVh;

  // Header fijo: transparente sobre el hero y sólido después.
  const heroEnd = hero ? hero.offsetHeight - 80 : 0;
  header.classList.toggle('solid', y > heroEnd);

  if (REDUCE) return;

  // Hero: la foto se acerca y baja más lento; el texto se va desvaneciendo.
  if (heroBg && y < vh * 1.2) {
    const p = Math.min(y / vh, 1);
    heroBg.style.transform = `translate3d(0,${y * 0.35}px,0) scale(${1 + p * 0.12})`;
    heroContent.style.transform = `translate3d(0,${y * 0.15}px,0)`;
    heroContent.style.opacity = String(Math.max(1 - p * 1.3, 0));
  }

  // Parallax: cada elemento se mueve según su distancia al centro de la pantalla.
  for (const el of visible) {
    const r = el.parentElement.getBoundingClientRect();
    const offset = (r.top + r.height / 2 - vh / 2) * Number(el.dataset.parallax);
    el.style.transform = `translate3d(0,${offset.toFixed(1)}px,0)`;
  }

  // Manifiesto: las palabras se encienden a medida que el párrafo sube.
  if (wordEls.length) {
    const r = words.getBoundingClientRect();
    if (r.bottom > -vh && r.top < vh * 2) {
    const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1);
    const lit = Math.round(p * wordEls.length);
    if (lit !== words._lit) { words._lit = lit; wordEls.forEach((w, n) => w.classList.toggle('on', n < lit)); }
    }
  }

  // "Eluney" gigante que se desliza de costado.
  if (drift) {
    const r = drift.parentElement.getBoundingClientRect();
    if (r.bottom > 0 && r.top < vh) drift.style.transform = `translate3d(${(r.top - vh) * 0.35}px,0,0)`;
  }

  // Actividades: cuando una tarjeta tapa a la anterior, la de atrás se achica y oscurece.
  if (stackCards.length) {
    const sr = stackCards[0].parentElement.getBoundingClientRect();
    if (sr.bottom > 0 && sr.top < vh) {
      stackCards.forEach((card, n) => {
        const next = stackCards[n + 1];
        if (!next) return;
        const p = Math.min(Math.max(1 - next.getBoundingClientRect().top / vh, 0), 1);
        if (p === card._p) return;
        card._p = p;
        const inner = card.firstElementChild;
        inner.style.transform = `scale(${(1 - p * 0.08).toFixed(4)})`;
        inner.style.setProperty('--dim', (p * 0.55).toFixed(3));
      });
    }
  }
}

function requestFrame() {
  if (!ticking) { ticking = true; requestAnimationFrame(frame); }
}
window.addEventListener('scroll', requestFrame, { passive: true });
window.addEventListener('resize', requestFrame);
frame();
