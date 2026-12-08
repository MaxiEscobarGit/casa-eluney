// Casa Eluney — datos y contenido (separado de la lógica de render)

const WHATSAPP_NUMBER = '5492944581980';
const PET_FRIENDLY = false;

const IG_URL = 'https://www.instagram.com/alquiler.bariloche.eluney?igsh=MTYwdDgweTUzbW9sdg==';
const MAP_SRC = 'https://maps.google.com/maps?q=Tronador+2084,+Barrio+La+Cumbre,+San+Carlos+de+Bariloche&output=embed';

const SHARED = ['/images/shared-01.webp', '/images/shared-07.webp', '/images/shared-02.webp', '/images/shared-08.webp', '/images/shared-03.webp'];

const HOUSES = {
  pequena: {
    id: 'pequena',
    path: '/pequena-eluney/',
    name: 'Pequeña Eluney',
    seoTitle: 'Pequeña Eluney · Casa para 2-3 personas en Bariloche | Casa Eluney',
    seoDescription: 'Casa para 2 o 3 personas con dormitorio, baño completo y cocina equipada en Barrio La Cumbre, a 5 minutos del Centro Cívico de Bariloche. WiFi y TV.',
    ogImage: '/images/og-pequena.jpg',
    maxGuests: 3, bedrooms: 1, bathrooms: 1,
    eyebrow: 'CASA PRINCIPAL · 2-3 PAX',
    tagline: 'La casa principal del complejo, ideal para una estadía íntima',
    accent: '#3d6474',
    description: 'La casa principal del complejo Eluney, pensada para dos o tres personas. Tiene un dormitorio con cama matrimonial y cama de una plaza (ambas con sommier y sábanas incluidas), un baño completo y una cocina-comedor totalmente equipada con microondas. Wifi y TV en un barrio tranquilo y familiar, a menos de 5 minutos del Centro Cívico y muy cerca de los accesos a las principales rutas de excursión.',
    stats: [{ value: '1', label: 'Dormitorio' }, { value: '1', label: 'Baño' }, { value: '2-3', label: 'Huéspedes' }],
    baseAmenities: ['WiFi', 'TV', 'Cocina equipada', 'Microondas', 'Sábanas incluidas', 'Baño privado'],
    heroImage: '/images/pequena-cover.webp',
    photos: [
      '/images/pequena-01.webp', '/images/pequena-02.webp', '/images/pequena-03.webp', '/images/pequena-04.webp', '/images/pequena-05.webp',
      '/images/pequena-06.webp', '/images/pequena-07.webp', '/images/pequena-08.webp', '/images/pequena-09.webp', '/images/pequena-10.webp',
      ...SHARED,
    ],
  },
  gran: {
    id: 'gran',
    path: '/gran-eluney/',
    name: 'Gran Eluney',
    seoTitle: 'Gran Eluney · Casa para hasta 5 personas en Bariloche | Casa Eluney',
    seoDescription: 'Casa para hasta 5 personas con 2 dormitorios, living, comedor y cocina integrados, patio y quincho con parrilla, a 5 minutos del Centro Cívico de Bariloche.',
    ogImage: '/images/og-gran.jpg',
    maxGuests: 5, bedrooms: 2, bathrooms: 1,
    eyebrow: 'PLANTA BAJA · HASTA 5 PAX',
    tagline: 'Ambientes amplios, con living, comedor y cocina integrados',
    accent: '#9a4a26',
    description: 'Gran Eluney ocupa la planta baja de la casa y tiene ambientes amplios: dos dormitorios y un baño. La cocina, el comedor y el living están conectados, muy cómodos por el tamaño, y la casa está totalmente equipada con todo lo necesario para la estadía. También se puede solicitar el uso del quincho con parrilla. Cuenta con un patio amplio y un sector techado para estacionar, compartido con otro alojamiento.',
    stats: [{ value: '2', label: 'Dormitorios' }, { value: '1', label: 'Baño' }, { value: '5', label: 'Huéspedes' }],
    baseAmenities: ['WiFi', 'Calefacción central', 'Cocina, comedor y living integrados', 'Cocina totalmente equipada', 'Sábanas incluidas', 'Quincho con parrilla (a solicitar)', 'Patio amplio', 'Estacionamiento techado (compartido)'],
    heroImage: '/images/gran-hero.webp',
    photos: [
      '/images/gran-cover.webp', '/images/gran-hero.webp', '/images/gran-01.webp', '/images/gran-02.webp', '/images/gran-03.webp',
      '/images/gran-04.webp', '/images/gran-05.webp', '/images/gran-06.webp', '/images/gran-07.webp', '/images/gran-09.webp',
      '/images/gran-10.webp', '/images/gran-11.webp',
      ...SHARED,
    ],
  },
};

// Reseñas reales de Booking.com, copiadas textuales. Se muestran en la home y en las dos casas.
// Formato: { title, score, text } y opcionalmente name / country. Sin reseñas, la sección no se muestra.
const BOOKING_URL = 'https://www.booking.com/hotel/ar/eluney-casa-en-bariloche.es.html#tab-reviews';
const REVIEWS = [
  { title: "EXCELENTE CASA", score: "10", text: "La casa es muy cómoda, sus camas, tiene de todo para cocinar, muy limpia, pero por sobre todo la atención de su anfitriona es espectacular... SUPER RECOMENDABLE" },
  { title: "Un lugar amplio, cómodo y limpio!", score: "10", text: "Muy cómodo y bien calefaccionado!, además de estar todo muy limpio, tiene buen espacio y es muy linda la casa. En la noche es muy tranquilo para descansar. Además Andrea es muy agradable y dispuesta a ayudar, esperamos volver a Bariloche y a este lugar!" },
  { title: "Excepcional", score: "10", text: "La verdad todo excelente cómodo y muy buena atención de Andrea la dueña y su madre unas genias" },
  { title: "Excelente estadía!", score: "10", text: "Súper cómoda, muy amplia todo lo que necesitas lo tienen a disposición, la dueña una maravilla de persona!!! Súper recomendable!!!" },
  { title: "Excepcional", score: "10", text: "Las instalaciones y la amabilidad del personal es realmente increíble. Siempre atentos y serviciales. Recomiendo totalmente." },
  { title: "Excepcional", score: "10", text: "Super cómodo, muy limpio! Andrea la dueña una genia total!!" },
  { title: "Hermosa y amplia Casa", score: "9,0", text: "La casa es muy amplia y con muchas comodidades. Estuvimos 5 días alojados ahí super comodos. Andrea es una genia total, y su familia tambien gente muy amable, con gran respecto y predisposicion. Super recomendable." },
  { title: "Excepcional", score: "10", text: "Todo en si muy lindo. Nos sentimos como en casa. La verdad que sin dudas lo volveriamos a alquilar." },
  { title: "Excepcional", score: "10", text: "Excelente ubicación, cómodo y agradable. La atención encantadora" },
  { title: "Muy bien", score: "8,0", text: "Muy buena ubicación, la casa súper amplia y cómoda, y las anfitrionas Andrea, Herna y obvio eluney super amables!" },
];

// Texto alternativo de cada foto (accesibilidad y búsqueda de imágenes).
const ALT = {
  'pequena-cover': 'Frente de Pequeña Eluney con jardín y estacionamiento',
  'pequena-01': 'Frente de Pequeña Eluney con jardín y estacionamiento',
  'pequena-02': 'Cocina de Pequeña Eluney con anafe y bacha',
  'pequena-03': 'Comedor de Pequeña Eluney con mesa, heladera y TV',
  'pequena-04': 'Dormitorio de Pequeña Eluney con cama matrimonial',
  'pequena-05': 'Cocina equipada de Pequeña Eluney con horno',
  'pequena-06': 'Baño de Pequeña Eluney',
  'pequena-07': 'Cama de una plaza en Pequeña Eluney',
  'pequena-08': 'Baño completo de Pequeña Eluney con ducha',
  'pequena-09': 'Mesa de comedor de Pequeña Eluney',
  'pequena-10': 'Baño completo de Pequeña Eluney con ducha',
  'gran-cover': 'Frente de Gran Eluney con patio de entrada',
  'gran-hero': 'Casa Eluney con jardín y rosas',
  'gran-01': 'Cocina de Gran Eluney con heladera y horno',
  'gran-02': 'Cocina amplia de Gran Eluney con desayunador',
  'gran-03': 'Comedor de Gran Eluney',
  'gran-04': 'Dormitorio de Gran Eluney con dos camas',
  'gran-05': 'Dormitorio de Gran Eluney con camas y placard',
  'gran-06': 'Baño de Gran Eluney con bañera',
  'gran-07': 'Living de Gran Eluney con sillones y TV',
  'gran-09': 'Dormitorio matrimonial de Gran Eluney',
  'gran-10': 'Dormitorio matrimonial de Gran Eluney con mesas de luz',
  'gran-11': 'Dormitorio matrimonial de Gran Eluney con placard',
  'shared-01': 'Lirios en el jardín de Casa Eluney',
  'shared-02': 'Cantero con flores en el patio de Casa Eluney',
  'shared-03': 'Plantas y árboles del jardín de Casa Eluney',
  'shared-04': 'Casa Eluney con jardín y rosas',
  'shared-05': 'Macetas con flores en el jardín de Casa Eluney',
  'shared-06': 'Cantero con flores junto a la casa',
  'shared-07': 'Patio con sillones en el jardín de Casa Eluney',
  'shared-08': 'Jardín con sillones exteriores en Casa Eluney',
  'shared-09': 'Frente de Pequeña Eluney con jardín y estacionamiento',
  'shared-10': 'Flores junto al cerco del jardín de Casa Eluney',
  'shared-11': 'Maceta con flores en el jardín de Casa Eluney',
  'snow': 'Eluney, la perra de la casa, en la nieve',
  'panoramica': 'Lagos, bosques y cerros nevados cerca de Bariloche',
  'lavandas': 'Lavandas en flor frente a un lago en Bariloche',
  'lago-espejo': 'Cerro nevado reflejado en un lago rodeado de bosque',
  'cerro-nevado': 'Montaña nevada reflejada en un lago en invierno',
  'atardecer-lago': 'Lagos y cordillera nevada al atardecer',
  'cerro-campanario': 'Vista de los lagos desde la cumbre del Cerro Campanario',
  'llao-llao': 'Hotel Llao Llao con el Cerro López de fondo',
};

const HOUSE_RULES = [
  'Check-in desde las 15:00 · Check-out hasta las 10:00',
  'No se permite fumar en el interior',
  'Respetar el descanso del barrio a partir de las 22:00',
  'Capacidad máxima según la casa reservada',
  PET_FRIENDLY ? 'Se aceptan mascotas, previa consulta' : 'No se aceptan mascotas',
];

// Fotos del jardín y la casa en distintas estaciones (home, sección "El lugar").
const GARDEN = ['/images/shared-04.webp', '/images/snow.jpeg', '/images/shared-07.webp', '/images/shared-01.webp', '/images/shared-08.webp', '/images/shared-02.webp', '/images/shared-05.webp', '/images/shared-03.webp'];

// Paisajes de Bariloche usados como fondo. Cada uno tiene versión grande (1920px) y para celular (-m, 900px).
const BRC = (name) => `/images/bariloche/${name}.webp`;
const BRC_SRCSET = (name) => `/images/bariloche/${name}-m.webp 900w, /images/bariloche/${name}.webp 1920w`;

// Actividades cercanas (home, tarjetas que se apilan al scrollear).
const ACTIVITIES = [
  { name: 'Circuito Chico', img: 'llao-llao', text: 'Bosques, miradores y el Hotel Llao Llao: el paseo más clásico de Bariloche.' },
  { name: 'Cerro Campanario', img: 'cerro-campanario', pos: '50% 72%', text: 'La aerosilla sube en minutos a una de las vistas más lindas de los lagos.' },
  { name: 'Lagos y playas', img: 'lago-espejo', text: 'Kayak, playas de piedra y lagos espejados a pocos kilómetros de la casa.' },
  { name: 'Temporada de nieve', img: 'cerro-nevado', text: 'En invierno, el Cerro Catedral, el centro de esquí más grande de Sudamérica, queda a minutos.' },
];

const waHref = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const HOME_WA = waHref('Hola! Quiero consultar por las casas en Bariloche.');
