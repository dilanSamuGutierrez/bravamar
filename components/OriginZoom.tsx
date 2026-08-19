"use client";

import { useEffect, useRef, useState } from "react";
import Foto from "@/components/Foto";
import { IMG } from "@/lib/data";
import { initGsap, gsap } from "@/lib/gsap";

const STAGES = [
  { img: IMG.origen1, t: "06:40", label: "Muelle de Pucusana", note: "El mar decide el menú antes que nosotros." },
  { img: IMG.origen2, t: "07:50", label: "Mercado de Villa María", note: "Se escoge a mano, pieza por pieza, con hielo." },
  { img: IMG.origen3, t: "11:30", label: "La barra, Barranco", note: "Cuchillo largo, tabla de madera, nada de trucos." },
  { img: IMG.origen4, t: "13:00", label: "Tu plato", note: "El mismo pescado, siete horas después. Punto." }
];

export default function OriginZoom() {
  const wrap = useRef<HTMLElement>(null);
  const layers = useRef<HTMLDivElement[]>([]);
  const caps = useRef<HTMLDivElement[]>([]);
  const [mode, setMode] = useState<"zoom" | "static">("zoom");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMode("static");
      return;
    }
    initGsap();
    const ctx = gsap.context(() => {
      const L = layers.current;
      const C = caps.current;
      gsap.set(L[0], { scale: 1, opacity: 1 });
      for (let i = 1; i < L.length; i++) gsap.set(L[i], { scale: 0.14, opacity: 0 });
      C.forEach((c, i) => gsap.set(c, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 16 }));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: "+=240%",
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      for (let i = 0; i < L.length - 1; i++) {
        tl.to(L[i], { scale: 5.4, opacity: 0, ease: "power2.in", duration: 1 }, i)
          .to(L[i + 1], { scale: 1, opacity: 1, ease: "power2.out", duration: 1 }, i)
          .to(C[i], { opacity: 0, y: -16, duration: 0.4 }, i)
          .to(C[i + 1], { opacity: 1, y: 0, duration: 0.5 }, i + 0.45);
      }
    }, wrap);

    return () => ctx.revert();
  }, []);

  if (mode === "static") {
    return (
      <section id="origen" className="relative bg-tinta text-crema">
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-6">
          <h2 className="font-display text-4xl leading-tight md:text-5xl">
            Del mar al plato, sin escalas.
          </h2>
        </div>
        <div className="flex flex-col gap-1">
          {STAGES.map((s) => (
            <div key={s.label} className="relative h-[64svh] overflow-hidden">
              <Foto src={s.img.src} alt={s.img.alt} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-tinta/80 to-transparent" />
              <div className="absolute bottom-6 left-5 md:left-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-aji">
                  {s.t} · {s.label}
                </p>
                <p className="mt-1 max-w-md font-display text-2xl md:text-3xl">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="origen" ref={wrap} className="relative h-screen overflow-hidden bg-tinta text-crema">
      {STAGES.map((s, i) => (
        <div
          key={s.label}
          ref={(el) => {
            if (el) layers.current[i] = el;
          }}
          className="absolute inset-0 will-change-transform"
          style={{ transformOrigin: "50% 46%" }}
        >
          <Foto src={s.img.src} alt={s.img.alt} eager={i === 0} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-tinta/25" />
        </div>
      ))}

      {/* Marco / viñeta */}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_180px_60px_rgba(6,20,19,0.7)]" />

      {/* Título fijo */}
      <div className="pointer-events-none absolute left-1/2 top-10 z-20 -translate-x-1/2 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-crema/60">
          siete horas, cuatro paradas
        </p>
      </div>

      {/* Captions por etapa */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center pb-14">
        <div className="relative h-28 w-full max-w-2xl px-6">
          {STAGES.map((s, i) => (
            <div
              key={s.label}
              ref={(el) => {
                if (el) caps.current[i] = el;
              }}
              className="absolute inset-x-6 bottom-0 text-center"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-aji">
                {s.t} · {s.label}
              </p>
              <p className="mx-auto mt-2 max-w-lg font-display text-[1.7rem] leading-tight md:text-4xl">
                {s.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
