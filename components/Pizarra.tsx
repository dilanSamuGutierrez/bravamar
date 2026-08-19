"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { PESCA_HOY } from "@/lib/data";
import { scrollToId } from "@/components/SmoothScroll";

const EASE = [0.22, 1, 0.36, 1] as const;

function Racion({ item }: { item: (typeof PESCA_HOY)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const [n, setN] = useState(item.total);

  useEffect(() => {
    if (!inView) return;
    const c = animate(item.total, item.quedan, {
      duration: 1.5,
      ease: EASE,
      onUpdate: (x) => setN(Math.round(x))
    });
    return () => c.stop();
  }, [inView, item.total, item.quedan]);

  const agotado = item.quedan === 0;
  const pct = Math.max(0, item.quedan / item.total);
  const low = !agotado && pct <= 0.25;

  return (
    <div
      ref={ref}
      className={`relative border-b border-crema/15 py-5 transition-opacity ${
        agotado ? "opacity-45" : "opacity-100"
      }`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="chalk-text relative text-2xl md:text-3xl">
          {item.plato}
          {agotado && (
            <motion.span
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.7, ease: EASE, delay: 1.2 }}
              className="absolute left-0 top-1/2 h-[2px] w-full origin-left bg-rocoto"
            />
          )}
        </h3>
        <span
          className={`shrink-0 font-mono text-sm tabular ${
            agotado ? "text-rocoto" : low ? "text-aji" : "text-crema/70"
          }`}
        >
          {agotado ? "agotado" : `quedan ${n}`}
        </span>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-crema/10">
        <motion.div
          initial={{ scaleX: 1 }}
          animate={inView ? { scaleX: pct } : {}}
          transition={{ duration: 1.5, ease: EASE }}
          className={`h-full origin-left rounded-full ${
            agotado ? "bg-rocoto/60" : low ? "bg-aji" : "bg-crema/70"
          }`}
        />
      </div>

      {low && (
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-aji">
          casi volando · hoy no se repone
        </p>
      )}
    </div>
  );
}

export default function Pizarra() {
  return (
    <section id="pizarra" className="chalk relative w-full overflow-hidden py-20 md:py-28">
      <div className="grain absolute inset-0 opacity-[0.14]" />
      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aji">
              pizarra de la barra · {new Date().toLocaleDateString("es-PE", { day: "2-digit", month: "long" })}
            </p>
            <h2 className="chalk-text mt-4 text-[2.6rem] leading-[0.95] md:text-6xl">
              Lo que no reservas hoy,
              <br />
              se lo come otro.
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-crema/70">
              El pescado del día llega en cantidad contada. Cuando se tacha, se tachó.
              No hay congelador que valga para volver a ponerlo.
            </p>
            <button
              onClick={() => scrollToId("reserva")}
              className="mt-7 rounded-full bg-aji px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-tinta transition-transform hover:scale-[1.03]"
            >
              Aparta lo tuyo
            </button>
          </div>

          <div className="rounded-bento border border-crema/12 bg-black/20 p-6 md:p-8">
            <div className="mb-3 flex items-center justify-between">
              <span className="chalk-text text-lg">la pesca de hoy</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-crema/40">
                actualizado 12:05
              </span>
            </div>
            {PESCA_HOY.map((it) => (
              <Racion key={it.plato} item={it} />
            ))}
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-crema/40">
              lunes cerrado · el mar también descansa
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
