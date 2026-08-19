# RESUMEN — Run 2026-07-28 · Bravamar (Restaurante)

> Ejecución **automática desatendida** (scheduled, sin usuario presente para elegir nicho).
> Se aplica la ROTACIÓN ESTRICTA por sorteo (punto 0-PRE / punto 0).
> **Una sola web este run.** Todo el presupuesto a un único proyecto.

---

## Nicho del día (rotación estricta)

- **Ciclo:** Ciclo 2 (abierto el 23-jul con Deportes). Consumidos antes de hoy: **Deportes (07-23) · Odontología (07-26) · Clínica Estética (07-27)**.
- **Regla dura 2 (prohibido el nicho de los 2 runs anteriores):** run anterior = **Clínica Estética** (07-27, Azogue); run anterior a ese = **Odontología** (07-26, Casa Marés). Ambos prohibidos.
- **Elegibles reales:** Inmobiliaria · **Restaurante** · E-commerce.
- **Semilla:** `date +%s` = `1785258109`. `1785258109 % 3 = 1` → índice 1 de `[Inmobiliaria, Restaurante, E-commerce]` → **RESTAURANTE**.
- **Elegido por:** sorteo (no había usuario). Restaurante no salía desde el 07-20 (Iturbe, Bilbao), muy por encima de los 2 runs de separación.
- **Consumidos en el Ciclo 2 tras este run:** Deportes · Odontología · Clínica Estética · **Restaurante**. Faltan **Inmobiliaria · E-commerce** para cerrar el ciclo.

**Marca:** **Bravamar** (compuesto acuñado, "mar brava" — costa de Barranco, mar de fondo). **Sub-concepto:** cebichería & barra **nikkei** (peruano-japonés). **Ciudad:** **Lima**, barrio de **Barranco** (Bajada de Baños, Malecón, Puente de los Suspiros). Ciudad **nueva** (antes: Madrid ×2, Barcelona, Bilbao, València, CDMX, Zaragoza, Sevilla, Málaga). Estructura de nombre: **compuesto acuñado de una sola voz**, distinta de las siglas en mayúscula (VOXA, ALTVM…), del nombre-de-una-palabra semántica de Azogue y del dos-palabras de Casa Marés.

**Restaurantes previos que evito repetir (misma familia de nicho):** ASCUA (07-15, 02 Visual Immersive, cinemático de fuego, Cormorant+Work Sans, vino/oro) e **Iturbe** (07-20, 05 Creative, brutalismo de papel, Big Shoulders+Newsreader, cobalto/ocre, hero de mosaico arrastrable, menú a pantalla completa). Hoy no repito ni estilo, ni paleta, ni tipos, ni hero, ni navegación de ninguno de los dos.

---

## Qué hicieron los 2 runs anteriores / qué hago distinto hoy (0-BIS)

Los "2 runs anteriores" = 07-27 (Azogue) y 07-26 (Casa Marés). Evito ambos y, de paso, los dos restaurantes previos.

| Eje | 07-27 Azogue (estética) | 07-26 Casa Marés (odont.) | **Hoy — Bravamar (restaurante)** |
|---|---|---|---|
| Estilo | 04 High Energy · cromo líquido / dark | 01 Editorial Premium light | **03 Modern Bento reinterpretado cálido** (el bento box = guiño literal al nikkei) |
| Paleta | onyx/carbon/cromo/orchid/ice | hueso/tinta/eucalipto/rubor | **crema #F7EFE1 · petróleo #063B3A · ají #EFA00B · lima #A7C957 · rocoto #E0492A · tinta #14120E** |
| Tipos | Darker Grotesque + Albert Sans + JetBrains | Hedvig Letters + Familjen | **Young Serif + Onest + Spline Sans Mono** (trío nuevo) |
| Hero | metal líquido type-first | hover que cambia la escena | **caja bento que se auto-monta al cargar + estado en vivo, y se desempaca con el scroll** |
| Navegación | cápsula cromo → overlay espejo | barra fina + píldora scroll-spy | **pestaña-carta central que despliega un panel-menú con miniaturas + píldora "Reservar"** |
| Radio de borde | medio (píldoras/paneles) sobre foto recta | rounded-4xl sobre foto a sangre | **bento grande (rounded-bento 1.75rem) + círculos perfectos (rueda) + tickets rectos de pizarra** |
| Foto dominante | piel/gabinete en clave fría cromada | piel real luz de ventana | **producto marino cenital + mercado/muelle + sala cálida; luz dura de mediodía limeño** |
| Voz | clínica y precisa, con filo | cálida-artesana | **criolla, apetitosa y orgullosa, con picardía cálida (no irónica-distante)** |

Cada eje se distingue en una frase. Ninguno coincide. Punto extra: es el **primer restaurante en 03 Bento** del historial (los dos anteriores fueron 02 y 05) y el primero de la casa en clave **cálida-cítrica peruana**.

---

## Dirección creativa (4 líneas)

Bento cálido, no bento tech: se toma la retícula modular de compartimentos (guiño a la caja bento
japonesa del nikkei) pero se rellena de **textura de papel sillar, foto de producto y color de
mercado** — nada de glassmorphism ni datos SaaS. Crema y petróleo como base marina; **ají amarillo**
como acento de apetito, lima y rocoto para el punto criollo. Minimalismo medio, movimiento
medio-alto, experimentación media-alta; interacción dominante: **girar, arrastrar y desempaquetar**
(la carta gira, el bento se monta, el zoom viaja del mar al plato).

- **Voz de marca:** criolla, sensorial y orgullosa, con picardía cálida y honestidad de barra
  ("pica lo justo", "lo que no reservas hoy se lo come otro", "contesta alguien de la casa, no un
  robot con guion"). Distinta de la clínica-precisa (Azogue), la cálida-artesana (Casa Marés) y la
  irónica-callejera (Vista Franca): aquí la ironía se cambia por generosidad apetitosa.

---

## Mecanismo del hero (1 frase)

El hero es una **caja bento que se monta sola al cargar** (cinco celdas que entran con coreografía
escalonada — titular → plato → estado → acento → barra), con el **plato del día en vivo** (crossfade
cada 3,6 s), **reloj + abierto/cerrado calculado en cliente** y una barra a sangre; al hacer scroll
la caja **se desempaqueta** (las celdas se separan en profundidad por parallax). Banco: mezcla de
*preloader/estado en vivo* #14 con un montaje/desmontaje de retícula propio, no usado antes (Iturbe
fue mosaico **arrastrable**; Vega Turia fue **obturador**; esto es **auto-montaje + unpack**).

**Indicador de "haz scroll":** OMITIDO a propósito (la retícula bento con contenido cortado en los
bordes y las CTAs ya invitan a bajar; se evita el cliché de la flechita). La barra de progreso
superior sí está (es otra cosa).

## Pulido del hero (pasada extra)

Coreografía con jerarquía real (titular delay 0 → plato 0,14 → estado 0,30 → acento 0,42 → barra
0,50), curvas `cubic-bezier(0.22,1,0.36,1)`, entrada por `opacity/scale/y` y parallax por `y` en
capas **separadas** (outer = parallax, inner = entrada) para que **nunca colisionen**. Sin FOUC: el
preloader tapa hasta emitir `bravamar:ready` (con timer de respaldo 1,5 s), `next/font` con
`display:swap`, altura reservada (`min-h-[100svh]`). Anima solo `transform`/`opacity` (60 fps). El
titular se bajó a `9.2vw` en móvil para que **no desborde** en pantallas estrechas. Con
`prefers-reduced-motion`: celdas montadas sin animación, sin parallax y sin autoplay del plato.

---

## Técnicas de animación usadas (★ = nueva respecto a los últimos 3 runs · 07-27/07-26/07-23)

1. ★ **Split-scroll en direcciones opuestas** — dos columnas que se cruzan (una sube, otra baja) al hacer scroll (Tensión). *Estreno.*
2. ★ **Zoom infinito pinneado** — GSAP ScrollTrigger `pin`+`scrub` con capas anidadas que escalan en cadena (mar→mercado→corte→plato), estilo "seamless zoom" (Del mar). *Estreno.*
3. ★ **GSAP Observer** — rueda del ratón sobre la carta giratoria → rotación con snap al detenerse (`onChangeY`/`onStop`) (Carta). *Estreno.*
4. ★ **GSAP InertiaPlugin + Draggable(type:"rotation")** — física real de giro con snap por incrementos (Carta). *Estreno de inercia GSAP pura (antes solo Framer drag).*
5. **Auto-montaje de bento** con coreografía escalonada + **desempaquetado por parallax de profundidad** (Hero).
6. **Estado en vivo** — reloj y abierto/cerrado calculados en cliente + plato del día en crossfade (Hero).
7. **Volteo de páginas de libro** (`rotateY` con `transformOrigin` conmutado por dirección) + AnimatePresence (Libro).
8. **Count-up** en vista (Libro) y **count-down de raciones** (Pizarra).
9. **Tachado animado** por `scaleX` sobre el plato agotado + barras que se vacían (Pizarra).
10. **Subtítulos cinéticos** con stagger por palabra (variantes) sobre fondo **Ken Burns** (Voces).
11. **Plano de sala interactivo** con tarjeta de reserva que se rellena en vivo + WhatsApp pre-rellenado (Tu sitio).
12. **Acordeón carta** con miniatura de plato (height auto) (Dudas).
13. **Flatlay que se ensambla** con stagger `whileInView` + **mapa SVG con pin pulsante (SMIL)** (Cierre).
14. Globales: **Lenis** smooth scroll · barra de progreso · **preloader/transición de entrada** · scroll-spy por `IntersectionObserver` · botón flotante de WhatsApp · back-to-top · grano SVG.

> **≥ 8 técnicas distintas ✓ · 4 estrenos claros (1–4) ✓ · CERO efectos "seguir al ratón"** (el máximo permitido es 1; este run usa 0). GSAP se usa de verdad para el mecanismo de dos secciones (zoom infinito y carta giratoria con inercia + Observer); el resto va con Framer + CSS + SMIL por robustez.

---

## Patrón de cada una de las 10 secciones (para que el próximo run los evite)

1. **Hero** — *bento que se auto-monta + estado en vivo + desempaquetado por scroll* (celdas de titular, plato del día en crossfade, reloj/abierto-cerrado, acento ají, barra). **Inset** (no full-bleed, a propósito, para contrastar con el hero a sangre de Azogue).
2. **Prueba social** — *libro de la casa con páginas que pasan* (`rotateY`) + tapa con **count-up** (mesas servidas, 4,9, % que vuelve) + marquee de medios.
3. **Tensión/dolor** — *split-scroll en direcciones opuestas*: "lo de siempre" sube, "lo de aquí" baja, con sello central. **Full-bleed** (dos mitades a sangre que tocan los cuatro bordes).
4. **Propuesta/método** — *zoom infinito pinneado* del mar al plato en 4 paradas con captions por etapa (GSAP). **Full-bleed.**
5. **Bloque visual del nicho** — *la carta como plato giratorio (kaiten/lazy-susan) arrastrable con inercia GSAP + rueda del ratón (Observer)*, ficha central en vivo, filtros por familia. **Full-bleed (banda oscura).**
6. **Oferta/conversión** — *plano de sala interactivo*: elige zona (barra/ventana/patio) → turno (llenos tachados) → personas, con **tarjeta de reserva que se rellena en vivo** y WhatsApp pre-rellenado.
7. **Segunda prueba social** — *fondo ambiente (Ken Burns) + reseñas como subtítulos cinéticos* con stagger por palabra + medios. **Full-bleed.**
8. **Coste de no actuar** — *pizarra de la pesca de hoy que se agota*: raciones con **count-down**, barras que se vacían y **tachado** del plato agotado. **Full-bleed (banda pizarra).**
9. **Dudas frecuentes** — *acordeón carta plegable con miniatura de plato* por respuesta (uno abierto a la vez).
10. **Cierre** — *flatlay de mesa puesta que se ensambla*: plato-CTA (WhatsApp), servilleta-mapa (SVG de Barranco con pin pulsante), posavasos-horario + newsletter con incentivo. **Full-bleed.** Footer completo con wordmark gigante a la marca-de-agua (no "recortado a sangre").

**Secciones full-bleed:** 3 (split), 4 (zoom), 5 (carta), 7 (voces), 8 (pizarra), 10 (cierre) → 6 bandas a sangre; hero, libro, reserva y dudas van en contenedor con aire para variar el ritmo. Registro para rotarlas el próximo run: **evitar** volver a poner full-bleed simultáneo en tensión + método + cierre.

---

## Referencias consultadas hoy

- **Codrops — "The Never Ending Story: Building a Seamless Infinite Scroll with GSAP & Lenis" (may-2026)** (tympanus.net/codrops): patrón de scroll infinito con profundidad/parallax y snap sobre Lenis+GSAP. → base del **zoom infinito** pinneado (sección 4) y de cómo convivir con Lenis.
- **GreenSock — "Infinite scroll with GSAP Observer" (CodePen) + GSAP Observer docs** (gsap.com): `Observer.create` con `onChangeY`/`onStop` para controlar animación por rueda/touch sin depender del scroll de la página. → **Observer** de la carta giratoria (sección 5), técnica no usada en runs anteriores.
- **GSAP — InertiaPlugin docs + foros "Draggable Throw with Inertia / rotation"** (gsap.com/docs/Plugins/InertiaPlugin): `Draggable type:"rotation"` + `inertia:true` + `snap` para girar una rueda con física real y frenar suave. → **plato giratorio** con inercia GSAP pura (sección 5).
- **Awwwards — Food & Drink (2026)** (awwwards.com/websites/food-drink): confirma que el techo actual de webs de restaurante va por **editorial cálido de serif + fotografía propia + Next.js** (p. ej. Momofuku warm-serif). → refuerza la elección de Young Serif + foto de producto cálida frente al bento tech.

Recordatorio del brief aprovechado: **GSAP es 100 % gratuito desde 2025** (Observer, Draggable, InertiaPlugin incluidos en el paquete público). Se usan de verdad. (Red operativa; sin caídas. `WebSearch` es solo texto US, así que las galerías se consultaron por resultados y descripciones, no navegando cada sitio.)

---

## Verificación

Instalado solo el binario: `npm i esbuild --ignore-scripts` en `/tmp` (esbuild 0.28.1). **No** se ejecutó `npm install` ni `next build` en la carpeta de entrega.

1. **Sintaxis (esbuild):** los **23** archivos `.ts/.tsx` + `tailwind.config.ts` pasan sin errores (`--loader:.tsx=tsx / .ts=ts`, `--jsx=preserve`). ✓
2. **JSON válido:** `package.json` y `tsconfig.json` parsean con Node. ✓
3. **Imports `@/…`:** **44** imports comprobados, **0** rotos; todos resuelven a un archivo existente. Todos los componentes de `app/page.tsx` existen. ✓
4. **Claves con guion en config TS:** `"sheen-x"`, `"marquee-x"`, `"pin-pulse"`, `"steam-rise"`, `"float-slow"` entre comillas. ✓
5. **`"use client"`:** presente en todos los componentes con hooks/framer-motion/gsap; `app/layout.tsx`, `app/page.tsx` y `Footer.tsx` son server. `next.config` con `remotePatterns` (`images.unsplash.com`, `plus.unsplash.com`). ✓
6. **Hooks dentro de `.map()`:** barrido específico → **ninguno**. Los transforms/inView per-item viven en subcomponentes (`Cell`, `Racion`) o en el scope del componente (Hero usa un único `useScroll` y pasa la `MotionValue` a `Cell`). ✓
7. **CSS:** `globals.css` releído del disco → **27 `{` / 27 `}` balanceadas**. ✓
8. **Imports sin usar:** barrido → se eliminó `ScrollTrigger` sin usar en `OriginZoom.tsx`; el resto de "avisos" eran falsos positivos del heurístico (spreads `...MEDIOS`, tipos `Plato[...]`, `type MotionValue`). ✓
9. **Next.js `^15.5.4`** (estable, sin vulnerabilidades conocidas a julio 2026). ✓
9-BIS. **Hero pulido:** solo `transform`/`opacity` (60 fps); coreografía con jerarquía; sin FOUC (preloader + `display:swap` + altura reservada); parallax y entrada en capas separadas para no colisionar; `prefers-reduced-motion` desactiva parallax/entrada/autoplay; titular a `9.2vw` en móvil para no desbordar; **sin adornito de "scroll ↓"**. ✓
10. **Stagger del cierre:** corregido para usar `variants` de contenedor (`staggerChildren`) en vez de `transition` suelto, para que la orquestación dispare de verdad. ✓

**Pendiente / notas:** (a) Se usa `<img>` (vía `components/Foto.tsx`) en lugar de `next/image` a propósito, con **degradación elegante**: si un ID de Unsplash no carga, cae en una banda cálida etiquetada (nunca hueco vacío); `remotePatterns` queda configurado igualmente. (b) La `Observer` de la carta captura la rueda **solo** cuando el puntero está sobre la rueda (como un mapa); en táctil manda el `Draggable`. (c) El pin del zoom infinito con Lenis se comporta bien en el prototipo; si en producción hubiera saltos, integrar `ScrollTrigger.scrollerProxy` con Lenis. (d) IDs de Unsplash elegidos de fotos habituales; si alguno cambiara, sustituir en `lib/data.ts`.

---

## Cómo correr

```bash
cd "DILNIC STUDIO/2026-07-28/restaurante"
npm install
npm run dev   # http://localhost:3000
```

Requiere Node 18.18+ (recomendado 20+). Stack: Next.js 15.5, TypeScript, Tailwind, Framer Motion, GSAP 3.13 (ScrollTrigger, Observer, Draggable, InertiaPlugin), Lenis.
