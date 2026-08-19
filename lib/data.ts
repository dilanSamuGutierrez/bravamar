// Bravamar — datos del prototipo. Todo ficticio pero verosímil.
// Barranco, Lima. Cebichería & barra nikkei.

export const BRAND = {
  name: "Bravamar",
  tagline: "cebichería & barra nikkei",
  city: "Barranco, Lima",
  address: "Bajada de Baños 342, Barranco",
  phone: "+51 1 247 8890",
  whatsapp: "51987654321",
  ig: "@bravamar.bcn"
};

export const NAV = [
  { id: "hero", label: "La barra" },
  { id: "guestbook", label: "El libro" },
  { id: "tension", label: "Dos formas" },
  { id: "origen", label: "Del mar" },
  { id: "carta", label: "La carta" },
  { id: "reserva", label: "Tu sitio" },
  { id: "voces", label: "Voces" },
  { id: "pizarra", label: "Hoy" },
  { id: "faq", label: "Dudas" },
  { id: "cierre", label: "Venir" }
];

// URL builder de Unsplash con fallback controlado en el componente <Foto/>.
const U = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  heroPlato: {
    src: U("1600891964599-f61ba0e24092", 900),
    alt: "BRIEF: cenital cuadrado de un tiradito nikkei sobre plato de piedra oscura, láminas de pescado con leche de tigre amarilla, brotes y cancha, luz lateral dura de mediodía limeño, tonos ají y crema."
  },
  heroBarra: {
    src: U("1414235077428-338989a2e8c0", 900),
    alt: "BRIEF: foto vertical de la barra de una cebichería con cocineros emplatando, plano medio, luz cálida de tarde, fondo desenfocado con azulejos, ambiente vivo y cercano."
  },
  heroMar: {
    src: U("1439405326854-014607f694d7", 900),
    alt: "BRIEF: cenital del Pacífico rompiendo contra los acantilados de Barranco, espuma blanca sobre agua verde-petróleo, textura de olas, atmósfera fría marina."
  },
  guestbook: {
    src: U("1517248135467-4c7edcad34c4", 1200),
    alt: "BRIEF: mesa larga de madera vista en picado con manos compartiendo platos, sobremesa limeña, luz de ventana, ambiente de familia y bulla."
  },
  tensionA: {
    src: U("1550547660-d9450f859349", 900),
    alt: "BRIEF: foto a sangre de una carta plastificada genérica de cadena, fotos brillantes de comida recalentada, luz plana de fluorescente, tono frío y anodino."
  },
  tensionB: {
    src: U("1476224203421-9ac39bcb3327", 900),
    alt: "BRIEF: foto a sangre de un plato de pescado recién marcado, vapor real, ingredientes frescos alrededor, luz cálida de ventana, tono apetitoso y honesto."
  },
  origen1: {
    src: U("1505118380757-91f5f5632de0", 1600),
    alt: "BRIEF: horizontal a sangre del muelle al amanecer, barcas de pesca artesanal sobre el Pacífico, bruma dorada, siluetas de pescadores."
  },
  origen2: {
    src: U("1534177616072-ef7dc120449d", 1400),
    alt: "BRIEF: detalle del mercado de Villa María, cajas de hielo con pescado plateado, manos escogiendo, luz de nave de mercado, color acero y sal."
  },
  origen3: {
    src: U("1559339352-11d035aa65de", 1400),
    alt: "BRIEF: cocinero cortando pescado en la barra con cuchillo largo, plano cerrado de manos, concentración, luz cálida dirigida, tabla de madera."
  },
  origen4: {
    src: U("1600891964599-f61ba0e24092", 1400),
    alt: "BRIEF: cenital del plato terminado emplatado, leche de tigre, brotes y cancha, la misma luz que el mar del inicio, cierre del viaje del mercado al plato."
  },
  voces: {
    src: U("1414235077428-338989a2e8c0", 1600),
    alt: "BRIEF: horizontal a sangre del comedor lleno a media tarde, gente riendo en la barra, movimiento de servicio, luz cálida ambiental, sensación de sala viva."
  },
  cierre: {
    src: U("1493770348161-369560ae357d", 1600),
    alt: "BRIEF: cenital de una mesa puesta completa vista desde arriba, platos redondos, cubiertos en ángulo, servilleta de lino, copa de pisco, luz de ventana; composición orgánica de sobremesa."
  }
};

// Platos de la carta giratoria
export type Plato = {
  n: string;
  nombre: string;
  familia: "mar" | "barra" | "brasa" | "dulce";
  desc: string;
  precio: string;
  src: string;
  alt: string;
};

export const PLATOS: Plato[] = [
  {
    n: "01",
    nombre: "Tiradito de la casa",
    familia: "mar",
    desc: "Corvina en láminas finas, leche de tigre de rocoto y una gota de nikkei (nori quemado, sésamo).",
    precio: "S/ 47",
    src: U("1600891964599-f61ba0e24092", 800),
    alt: "BRIEF: cenital de tiradito, láminas de corvina, leche de tigre naranja, nori, luz dura, plato de piedra."
  },
  {
    n: "02",
    nombre: "Ceviche mixto Villa María",
    familia: "mar",
    desc: "Pesca del día, pulpo, conchas de abanico, camote glaseado y cancha serrana. Pica lo justo.",
    precio: "S/ 53",
    src: U("1476224203421-9ac39bcb3327", 800),
    alt: "BRIEF: cenital de ceviche mixto en bol hondo, cebolla morada, cancha, camote, luz cálida."
  },
  {
    n: "03",
    nombre: "Nigiri de pesca ahumada",
    familia: "barra",
    desc: "Cuatro piezas. Bonito curado, toque de leña de algarrobo, ají amarillo emulsionado.",
    precio: "S/ 39",
    src: U("1467003909585-2f8a72700288", 800),
    alt: "BRIEF: cuatro nigiris en fila sobre pizarra, pescado brillante, sésamo, luz lateral, fondo oscuro."
  },
  {
    n: "04",
    nombre: "Causa acevichada",
    familia: "barra",
    desc: "Papa amarilla batida, palta, langostinos y su propia leche de tigre por encima.",
    precio: "S/ 41",
    src: U("1512621776951-a57141f2eefd", 800),
    alt: "BRIEF: cenital de causa en molde bajo, amarillo intenso, langostinos, brotes, luz suave."
  },
  {
    n: "05",
    nombre: "Pulpo a la brasa",
    familia: "brasa",
    desc: "Al carbón de algarrobo, chimichurri de huacatay, puré de aceituna botija.",
    precio: "S/ 58",
    src: U("1544025162-d76694265947", 800),
    alt: "BRIEF: pulpo marcado a la brasa sobre plato, marcas de parrilla, salsa verde, humo, luz cálida."
  },
  {
    n: "06",
    nombre: "Arroz con mariscos",
    familia: "brasa",
    desc: "Arroz meloso, sofrito de ají panca, mariscos del día y un golpe de sillao.",
    precio: "S/ 49",
    src: U("1540189549336-e6e99c3679fe", 800),
    alt: "BRIEF: cazuela de arroz con mariscos, color ladrillo, conchas, perejil, luz de mesa."
  },
  {
    n: "07",
    nombre: "Pisco sour de la barra",
    familia: "dulce",
    desc: "Quebranta, limón de Chulucanas, clara batida a mano y amargo de la casa. Amargo de verdad.",
    precio: "S/ 28",
    src: U("1424847651672-bf20a4b0982b", 800),
    alt: "BRIEF: pisco sour en copa, espuma blanca con gotas de amargo, contraluz de barra, tono ámbar y oscuro."
  },
  {
    n: "08",
    nombre: "Suspiro de lúcuma",
    familia: "dulce",
    desc: "Manjar de lúcuma, merengue al oporto, sal de mar en escamas. Se comparte o no, tú decides.",
    precio: "S/ 24",
    src: U("1493770348161-369560ae357d", 800),
    alt: "BRIEF: cenital de suspiro en copa baja, crema anaranjada, merengue, escamas de sal, luz suave."
  }
];

// Reseñas para el libro (guestbook)
export const FIRMAS = [
  {
    quien: "Marisol, de Miraflores",
    fecha: "12 abr",
    texto: "Vine por el ceviche y me quedé por la barra. El tiradito me hizo cerrar los ojos, cosa que no hago desde que mi abuela cocinaba."
  },
  {
    quien: "Kenji T., Lima",
    fecha: "3 may",
    texto: "Nikkei sin pose. El nigiri de bonito ahumado tiene la leña justa. Volví tres viernes seguidos y no me arrepiento de ninguno."
  },
  {
    quien: "Familia Cárdenas",
    fecha: "27 may",
    texto: "Reservamos para seis y acabamos siendo nueve. No pusieron mala cara, pusieron dos sillas más y otra fuente de causa."
  },
  {
    quien: "Andrea, food blogger",
    fecha: "9 jun",
    texto: "El pisco sour amarga de verdad, como debe ser. Aquí no diluyen nada para agradar. Gracias por respetar el paladar."
  }
];

// Reseñas cortas para subtítulos cinéticos sobre vídeo
export const SUBTITULOS = [
  "“El pescado llega a las 7 y se acaba cuando se acaba.”",
  "“La leche de tigre pica lo justo, ni un grado más.”",
  "“Barra llena un martes. Eso lo dice todo.”",
  "“Te sientan a comer, no a hacerte una foto.”",
  "“Volví por el pulpo. Me quedé por el suspiro.”"
];

export const MEDIOS = ["El Comercio", "Summum", "Somos", "50 Best · Latam", "Lima Gourmet", "Time Out Lima"];

// Turnos para la reserva (plano de sala)
export const TURNOS = [
  { hora: "12:30", zona: "almuerzo", libre: true },
  { hora: "14:00", zona: "almuerzo", libre: false },
  { hora: "15:30", zona: "almuerzo", libre: true },
  { hora: "19:30", zona: "cena", libre: true },
  { hora: "21:00", zona: "cena", libre: false },
  { hora: "22:30", zona: "cena", libre: true }
];

export const ASIENTOS = [
  { id: "barra", nombre: "Barra frente a la cocina", detalle: "8 banquetas · ves cortar el pescado", pref: true },
  { id: "ventana", nombre: "Ventana al Malecón", detalle: "4 mesas · luz de tarde", pref: false },
  { id: "patio", nombre: "Patio de la bajada", detalle: "6 mesas · al aire, con toldo", pref: false }
];

// Pizarra de la pesca de hoy (coste de no actuar)
export const PESCA_HOY = [
  { plato: "Ceviche de la pesca", total: 40, quedan: 11 },
  { plato: "Tiradito de corvina", total: 30, quedan: 6 },
  { plato: "Conchas a la parmesana", total: 24, quedan: 3 },
  { plato: "Pulpo a la brasa", total: 18, quedan: 9 },
  { plato: "Nigiri de bonito", total: 28, quedan: 0 }
];

export const FAQS = [
  {
    q: "¿Hace falta reservar?",
    a: "Para el almuerzo del fin de semana, sí, la barra vuela. Entre semana casi siempre hay sitio si vienes antes de las 13:30. Reservar te asegura banqueta frente a la cocina.",
    src: U("1414235077428-338989a2e8c0", 500),
    alt: "BRIEF: banquetas de barra vacías esperando el servicio, luz de mañana, madera y azulejo."
  },
  {
    q: "¿De dónde sale el pescado?",
    a: "Del mercado de Villa María del Triunfo y de pesca artesanal de Pucusana. Llega cada mañana antes de las 8. Lo que no es del día, no sale a la carta. Así de simple.",
    src: U("1505118380757-91f5f5632de0", 500),
    alt: "BRIEF: cajas de hielo con pescado plateado recién llegado, etiqueta de mercado, luz fría."
  },
  {
    q: "¿Pica mucho?",
    a: "Pica lo justo. Trabajamos con rocoto y ají amarillo bien medidos. Si lo quieres bravo de verdad, se lo dices al de la barra y te lo sube. Si lo quieres suave, también.",
    src: U("1476224203421-9ac39bcb3327", 500),
    alt: "BRIEF: rocoto rojo y ají amarillo partidos sobre tabla, semillas visibles, luz cálida."
  },
  {
    q: "¿Tienen opciones sin pescado?",
    a: "Sí. Causa de verduras, arroz con champiñones a la brasa y postres. No es el fuerte, pero nadie se queda mirando el plato de los demás.",
    src: U("1512621776951-a57141f2eefd", 500),
    alt: "BRIEF: causa vegetal y guarniciones de verdura, amarillo y verde, cenital, luz suave."
  },
  {
    q: "¿Puedo ir solo a la barra?",
    a: "Es el mejor sitio de la casa. Una banqueta, una copa de quebranta y el pescado cortándose delante. Muchos habituales vienen así, sin compañía y sin prisa.",
    src: U("1424847651672-bf20a4b0982b", 500),
    alt: "BRIEF: una sola banqueta ocupada en la barra, copa de pisco, ambiente íntimo, contraluz."
  }
];

export const HORARIO = [
  { dia: "Mar — Jue", franja: "12:30 – 16:00 · 19:30 – 23:00" },
  { dia: "Vie — Sáb", franja: "12:30 – 16:30 · 19:30 – 00:00" },
  { dia: "Domingo", franja: "12:30 – 17:00 · solo almuerzo largo" },
  { dia: "Lunes", franja: "Cerrado — descansa la barra" }
];
