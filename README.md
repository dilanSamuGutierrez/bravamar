# Bravamar — cebichería & barra nikkei · Barranco, Lima

Prototipo web de una sola página (Next.js App Router) para **DILNIC STUDIO**.
Marca ficticia. Dirección: bento cálido / editorial modular orgánico (el "bento box" como guiño literal a la mitad japonesa del nikkei).

## Stack
- Next.js `^15.5.4` (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- GSAP `^3.13` con plugins gratuitos: ScrollTrigger, Observer, Draggable, **InertiaPlugin**
- Lenis (smooth scroll)

## Cómo correrlo
```bash
npm install
npm run dev
# http://localhost:3000
```

## Mecanismo del hero
Una **caja bento que se monta sola al cargar** (celdas que caen a su sitio con coreografía
escalonada), con el **plato del día en vivo** (crossfade), **reloj + abierto/cerrado en vivo**, y que
se **desempaca con el scroll** (las celdas se separan en profundidad por parallax).

## Secciones (el orden es fijo; nunca se etiquetan por su función)
1. Hero bento auto-montaje + estado en vivo
2. Libro de la casa (páginas que pasan + contadores)
3. Dos formas (split-scroll en direcciones opuestas)
4. Del mar al plato (zoom infinito pinneado, GSAP)
5. La carta giratoria (plato giratorio arrastrable con inercia física GSAP + Observer)
6. Tu sitio (plano de sala interactivo + tarjeta de reserva en vivo + WhatsApp)
7. Voces (fondo ambiente + reseñas como subtítulos cinéticos)
8. La pesca de hoy (pizarra que se agota + tachado)
9. Dudas de barra (acordeón carta con miniatura)
10. Cierre (flatlay de mesa puesta + mapa de Barranco + newsletter)

## Notas
- Las imágenes usan Unsplash con degradación elegante: si una foto no carga, cae en una banda
  cálida etiquetada (nunca un hueco vacío). Ver `components/Foto.tsx`.
- Respeta `prefers-reduced-motion`: el zoom infinito y la carta giratoria tienen versión estática.
- Marca, precios, reseñas y datos son ficticios pero verosímiles.
