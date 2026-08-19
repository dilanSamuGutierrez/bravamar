"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Foto from "@/components/Foto";
import { IMG } from "@/lib/data";

const VIEJO = [
  { k: "Carta plastificada", v: "La misma foto brillante desde hace seis años." },
  { k: "Pescado de ayer", v: "Lo que sobró se disfraza de fresco." },
  { k: "Prisa por rotar", v: "Comes rápido para que entre la siguiente mesa." },
  { k: "Sabor a nada", v: "Leche de tigre aguada para no ofender a nadie." }
];

const NUESTRO = [
  { k: "Pizarra del día", v: "Cambia según lo que hubo en el muelle." },
  { k: "Pesca de esta mañana", v: "Llega antes de las ocho o no sale a la carta." },
  { k: "Sin prisa", v: "La banqueta es tuya hasta que quieras irte." },
  { k: "Pica lo justo", v: "Rocoto medido. Y si lo quieres bravo, se sube." }
];

export default function SplitTension() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const yUp = useTransform(scrollYProgress, [0, 1], ["8%", "-30%"]);
  const yDown = useTransform(scrollYProgress, [0, 1], ["-30%", "8%"]);

  return (
    <section id="tension" ref={ref} className="relative bg-crema">
      <div className="relative h-[210vh] md:h-[230vh]">
        <div className="sticky top-0 flex h-screen items-stretch overflow-hidden">
          {/* Columna izquierda — sube */}
          <div className="relative w-1/2 overflow-hidden border-r border-tinta/10">
            <motion.div
              style={reduce ? undefined : { y: yUp }}
              className="flex flex-col gap-4 px-4 py-6 md:px-8"
            >
              {[...VIEJO, ...VIEJO].map((it, i) => (
                <article
                  key={`v-${i}`}
                  className="rounded-2xl border border-tinta/10 bg-[#e9e0cf] p-5 md:p-7"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-tinta/40">
                    lo de siempre
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-tinta/55 md:text-3xl">
                    {it.k}
                  </h3>
                  <p className="mt-2 max-w-xs text-[14px] text-tinta/45">{it.v}</p>
                </article>
              ))}
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-crema via-transparent to-crema" />
          </div>

          {/* Columna derecha — baja */}
          <div className="relative w-1/2 overflow-hidden bg-petroleo">
            <motion.div
              style={reduce ? undefined : { y: yDown }}
              className="flex flex-col gap-4 px-4 py-6 md:px-8"
            >
              {[...NUESTRO, ...NUESTRO].map((it, i) => (
                <article
                  key={`n-${i}`}
                  className="overflow-hidden rounded-2xl bg-crema/5 p-5 ring-1 ring-crema/10 md:p-7"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-aji">
                    aquí
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-crema md:text-3xl">{it.k}</h3>
                  <p className="mt-2 max-w-xs text-[14px] text-crema/70">{it.v}</p>
                </article>
              ))}
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-petroleo via-transparent to-petroleo" />
          </div>

          {/* Sello central */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <div className="flex flex-col items-center rounded-full border border-tinta/15 bg-crema px-6 py-6 text-center shadow-[0_20px_50px_-24px_rgba(20,18,14,0.6)] md:px-8">
              <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-tinta/50">
                elige
              </span>
              <span className="max-w-[7rem] font-display text-lg leading-tight text-tinta md:max-w-[9rem] md:text-2xl">
                dos formas de darte de comer
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* pie de sección, imagen real de contraste */}
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-20 pt-4 md:grid-cols-2 md:px-6">
        <p className="max-w-md font-display text-[1.7rem] leading-tight text-tinta md:text-3xl">
          Una de las dos te deja con hambre de la buena. La otra, con ganas de no volver.
        </p>
        <div className="relative aspect-[16/10] overflow-hidden rounded-bento">
          <Foto src={IMG.tensionB.src} alt={IMG.tensionB.alt} className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
