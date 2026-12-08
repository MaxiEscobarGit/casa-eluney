// Casa Eluney — generación de HTML (sin DOM). Lo usa scripts/build.mjs para escribir las páginas estáticas.
// Necesita las constantes de js/data.js cargadas en el mismo contexto.

const SITE = 'https://casaeluney.ar';
const abs = (path) => SITE + path;
const altFor = (src, fallback) => ALT[src.split('/').pop().replace(/\.\w+$/, '')] || fallback;
const houseWa = (house) => waHref(`Hola! Quiero consultar disponibilidad de ${house.name} en Bariloche.`);

// Miniatura (600px) generada en images/sm/ para grillas y carruseles; la original queda para el visor.
const thumb = (src) => src.replace('images/', 'images/sm/').replace(/\.jpe?g$/, '.webp');

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const pad = (n) => String(n).padStart(2, '0');

// Foto de paisaje a pantalla completa: el celular baja la versión de 900px.
const bgImg = (name, fallback = '') => `<img src="${BRC(name)}" srcset="${BRC_SRCSET(name)}" sizes="100vw" alt="${altFor(name, fallback)}" loading="lazy" decoding="async">`;

// Encabezado de sección: número + etiqueta a la izquierda, título grande a la derecha.
function secHead(n, label, title, extra = '') {
  return `
      <div class="sec-head rv">
        <span class="label">${pad(n)} — ${label}</span>
        <div><h2 class="display">${title}</h2>${extra}</div>
      </div>`;
}

// Promedio de las reseñas (los puntajes vienen como texto con coma decimal).
function reviewsAverage() {
  const nums = REVIEWS.map((r) => parseFloat(String(r.score).replace(',', '.')));
  return (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1).replace('.', ',');
}

// Reseñas: puntaje promedio + carrusel (main.js duplica las tarjetas para el bucle).
function reviewsHTML(n) {
  if (!REVIEWS.length) return '';
  const card = (r) => `
          <figure class="review-card">
            <div class="review-top"><span class="review-score" aria-label="Puntuación ${esc(r.score)} de 10">${esc(r.score)}</span>${r.title ? `<strong class="review-title">${esc(r.title)}</strong>` : ''}</div>
            <blockquote>“${esc(r.text)}”</blockquote>
            <figcaption>${r.name ? `${esc(r.name)}${r.country ? ` · ${esc(r.country)}` : ''}` : 'Huésped en Booking.com'}</figcaption>
          </figure>`;
  return `
    <section class="reviews">
      <div class="wrap">${secHead(n, 'Huéspedes', 'Lo que dicen quienes ya vinieron.')}
        <div class="reviews-summary rv">
          <span class="score-big">${reviewsAverage()}</span>
          <span class="muted">Promedio de ${REVIEWS.length} reseñas reales<br>de Booking.com</span>
          <a class="link-arrow" href="${BOOKING_URL}" target="_blank" rel="noopener">Ver todas en Booking <span class="arrow">→</span></a>
        </div>
      </div>
      <div class="reviews-wrap">
        <div class="reviews-track">${REVIEWS.map(card).join('')}
        </div>
      </div>
    </section>`;
}

// Franja a pantalla completa con foto de fondo en parallax.
function bandHTML(img, title, text = '') {
  return `
    <section class="band" aria-label="${esc(title.replace(/<[^>]+>/g, ''))}">
      <div class="band-bg" data-parallax="0.25">${bgImg(img)}</div>
      <div class="wrap band-inner rv">
        <p class="display band-title">${title}</p>
        ${text ? `<p class="band-text">${text}</p>` : ''}
      </div>
    </section>`;
}

// Grilla editorial de fotos. Con clickable, cada foto abre el visor (data-photo).
function photoGridHTML(photos, name, clickable) {
  return photos.map((src, n) => {
    const cls = 'grid-photo rv-img';
    const img = `<img loading="lazy" decoding="async" src="${thumb(src)}" srcset="${thumb(src)} 600w, ${src} 1600w" sizes="(min-width:900px) 33vw, 50vw" alt="${altFor(src, `Foto ${n + 1} de ${name}`)}">`;
    return clickable
      ? `
        <button type="button" class="${cls}" data-photo="${n}" aria-label="Ampliar foto ${n + 1} de ${name}">${img}</button>`
      : `
        <figure class="${cls}">${img}</figure>`;
  }).join('');
}

function gardenHTML() {
  return photoGridHTML(GARDEN, 'Casa Eluney', false);
}

// Actividades: tarjetas a pantalla completa que se apilan al scrollear.
function activitiesHTML() {
  return ACTIVITIES.map((a, n) => `
        <article class="stack-card"${a.pos ? ` style="--pos:${a.pos}"` : ''}>
          <div class="stack-inner">
            ${bgImg(a.img, a.name)}
            <div class="stack-text">
              <span class="label">${pad(n + 1)} / ${pad(ACTIVITIES.length)}</span>
              <h3 class="display">${a.name}</h3>
              <p>${a.text}</p>
            </div>
          </div>
        </article>`).join('');
}

function houseHTML(house) {
  const amenities = (PET_FRIENDLY ? [...house.baseAmenities, 'Apto para mascotas'] : house.baseAmenities)
    .map((a, n) => `
          <li><small>${pad(n + 1)}</small><span>${a}</span></li>`).join('');

  const stats = house.stats.map((s) => `
            <div><b>${s.value}</b><span>${s.label}</span></div>`).join('');

  const rules = HOUSE_RULES.map((rule, n) => `
          <li><small>${pad(n + 1)}</small><span>${rule}</span></li>`).join('');

  return `
    <section class="hero hero-house" style="--accent:${house.accent}">
      <div class="hero-bg" data-hero><img src="${house.heroImage}" srcset="${thumb(house.heroImage)} 600w, ${house.heroImage} 1600w" sizes="100vw" alt="${altFor(house.heroImage, `Foto principal de ${house.name}`)}" fetchpriority="high"></div>
      <div class="wrap hero-content" data-hero-content>
        <a class="back" href="/">← Casa Eluney</a>
        <span class="label">${house.eyebrow}</span>
        <h1 class="display">${house.name}</h1>
        <div class="hero-foot">
          <p>${house.tagline}.</p>
          <div class="facts">${stats}
          </div>
        </div>
      </div>
    </section>

    <section class="intro" style="--accent:${house.accent}">
      <div class="wrap">${secHead(1, 'La casa', 'Sobre esta casa')}
        <div class="split">
          <p class="lead rv">${house.description}</p>
          <div class="rv">
            <a href="${houseWa(house)}" class="btn wa-link" target="_blank" rel="noopener" style="background:${house.accent}">Consultar disponibilidad <span class="arrow">→</span></a>
          </div>
        </div>
      </div>
    </section>

    <section class="surface">
      <div class="wrap">${secHead(2, 'Comodidades', 'Todo lo que vas a encontrar.')}
        <ul class="num-list cols rv">${amenities}
        </ul>
      </div>
    </section>

    <section>
      <div class="wrap">${secHead(3, 'Fotos', 'Recorrela antes de llegar.', '<p class="sec-sub">Tocá una foto para verla en grande.</p>')}
        <div class="photo-grid">${photoGridHTML(house.photos, house.name, true)}
        </div>
      </div>
    </section>

    ${bandHTML('lago-espejo', 'A cinco minutos del centro,<br><em>a un paso de todo.</em>')}

    <section id="ubicacion" class="scroll-target">
      <div class="wrap">${secHead(4, 'Ubicación', 'Tronador 2084,<br>Barrio La Cumbre.')}
        <div class="split">
          <p class="lead rv">${house.name} está en un barrio tranquilo, a menos de 5 minutos del Centro Cívico de Bariloche y con salida directa a los accesos de ruta que llevan a las excursiones.</p>
          <div class="map rv"><iframe title="Mapa de la ubicación de ${house.name} en Bariloche" loading="lazy" src="${MAP_SRC}"></iframe></div>
        </div>
      </div>
    </section>

    ${reviewsHTML(5)}

    <section class="surface">
      <div class="wrap">${secHead(6, 'Reglas', 'Para que todos descansen bien.')}
        <ul class="num-list rv">${rules}
        </ul>
      </div>
    </section>

    ${otherHouseHTML(house)}

    ${ctaHTML(`¿Reservamos<br><em>${house.name}?</em>`, 'Contanos las fechas y cuántos son: te respondemos por WhatsApp.', houseWa(house))}`;
}

function otherHouseHTML(house) {
  const other = Object.values(HOUSES).find((h) => h.id !== house.id);
  return `
    <section>
      <div class="wrap">
        <a href="${other.path}" class="other-house rv">
          <div class="other-ph rv-img"><img src="${thumb(other.heroImage)}" srcset="${thumb(other.heroImage)} 600w, ${other.heroImage} 1600w" sizes="(min-width:900px) 40vw, 100vw" alt="${altFor(other.heroImage, other.name)}" loading="lazy" decoding="async"></div>
          <div>
            <span class="label">Conocé también</span>
            <h2 class="display">${other.name} <span class="arrow">→</span></h2>
            <p class="muted">${other.tagline}.</p>
          </div>
        </a>
      </div>
    </section>`;
}

// Cierre con foto de fondo y botones de contacto.
function ctaHTML(title, text, wa) {
  return `
    <section id="contacto" class="cta">
      <div class="band-bg" data-parallax="0.2">${bgImg('atardecer-lago')}</div>
      <div class="wrap cta-inner rv">
        <span class="label">Reservas</span>
        <h2 class="display">${title}</h2>
        <p>${text}</p>
        <div class="cta-row">
          <a href="${wa}" class="btn btn-light wa-link" target="_blank" rel="noopener">Escribir por WhatsApp <span class="arrow">→</span></a>
          <a href="${IG_URL}" class="btn btn-ghost ig-link" target="_blank" rel="noopener">Instagram</a>
        </div>
      </div>
    </section>`;
}

// ── SEO: <head> por página ──
const HOME_SEO = {
  path: '/',
  title: 'Casa Eluney · Alquiler temporario en Bariloche',
  description: 'Pequeña Eluney y Gran Eluney: dos casas equipadas para 3 y hasta 5 personas en Barrio La Cumbre, a menos de 5 minutos del Centro Cívico de Bariloche.',
  ogImage: '/images/hero-desktop.jpeg',
};

const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Tronador 2084',
  addressLocality: 'San Carlos de Bariloche',
  addressRegion: 'Río Negro',
  postalCode: '8400',
  addressCountry: 'AR',
};

function lodgingSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    '@id': abs('/#lodging'),
    name: 'Casa Eluney',
    description: 'Dos casas de alquiler temporario en Barrio La Cumbre, Bariloche: Pequeña Eluney (hasta 3 personas) y Gran Eluney (hasta 5 personas), totalmente equipadas y a 5 minutos del Centro Cívico.',
    url: abs('/'),
    image: [abs('/images/hero-desktop.jpeg'), abs(HOUSES.pequena.ogImage), abs(HOUSES.gran.ogImage)],
    telephone: '+' + WHATSAPP_NUMBER,
    address: ADDRESS,
    checkinTime: '15:00',
    checkoutTime: '10:00',
    petsAllowed: PET_FRIENDLY,
    smokingAllowed: false,
    sameAs: [IG_URL.split('?')[0], BOOKING_URL.split('#')[0]],
    containsPlace: Object.values(HOUSES).map((h) => ({ '@id': abs(h.path + '#house') })),
  };
}

function houseSchema(house) {
  return [{
    '@context': 'https://schema.org',
    '@type': 'House',
    '@id': abs(house.path + '#house'),
    name: house.name,
    description: house.description,
    url: abs(house.path),
    image: [abs(house.ogImage), ...house.photos.slice(0, 6).map(abs)],
    numberOfRooms: house.bedrooms,
    numberOfBedrooms: house.bedrooms,
    numberOfBathroomsTotal: house.bathrooms,
    occupancy: { '@type': 'QuantitativeValue', maxValue: house.maxGuests, unitText: 'personas' },
    amenityFeature: house.baseAmenities.map((a) => ({ '@type': 'LocationFeatureSpecification', name: a, value: true })),
    petsAllowed: PET_FRIENDLY,
    address: ADDRESS,
    containedInPlace: { '@id': abs('/#lodging') },
  }, {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Casa Eluney', item: abs('/') },
      { '@type': 'ListItem', position: 2, name: house.name, item: abs(house.path) },
    ],
  }];
}

function headHTML(house) {
  const seo = house
    ? { path: house.path, title: house.seoTitle, description: house.seoDescription, ogImage: house.ogImage }
    : HOME_SEO;
  const schema = house ? [lodgingSchema(), ...houseSchema(house)] : [lodgingSchema()];
  const preload = house
    ? `<link rel="preload" as="image" href="${house.heroImage}" imagesrcset="${thumb(house.heroImage)} 600w, ${house.heroImage} 1600w" imagesizes="100vw" fetchpriority="high">`
    : `<link rel="preload" as="image" href="${BRC('panoramica')}" imagesrcset="${BRC_SRCSET('panoramica')}" imagesizes="100vw" fetchpriority="high">`;
  return `<title>${esc(seo.title)}</title>
<meta name="description" content="${esc(seo.description)}">
<link rel="canonical" href="${abs(seo.path)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${abs(seo.path)}">
<meta property="og:title" content="${esc(seo.title)}">
<meta property="og:description" content="${esc(seo.description)}">
<meta property="og:image" content="${abs(seo.ogImage)}">
<meta property="og:locale" content="es_AR">
<meta property="og:site_name" content="Casa Eluney">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(seo.title)}">
<meta name="twitter:description" content="${esc(seo.description)}">
<meta name="twitter:image" content="${abs(seo.ogImage)}">
${preload}
${schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}`;
}
