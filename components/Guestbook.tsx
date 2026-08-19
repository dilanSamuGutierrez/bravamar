"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CountUp from "@/components/CountUp";
import { FIRMAS, MEDIOS } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Guestbook() {
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);

  const turn = (d: number) => {
    setDir(d);
    setPage((p) => (p + d + FIRMAS.length) % FIRMAS.length);
  };

  const firma = FIRMAS[page];

  return (
    <section id="guestbook" className="relative px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-xl font-display text-[2.4rem] leading-[0.98] md:text-6xl">
            El libro de la casa,
            <br />
            firma a firma.
          </h2>
          <p className="max-w-xs text-[15px] text-tinta/70">
            Cada mesa deja algo escrito. Estas son cuatro páginas de las de verdad; las
            otras mil se quedan en la barra.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-bento border border-tinta/10 bg-crema shadow-[0_40px_90px_-50px_rgba(20,18,14,0.7)] md:grid-cols-2">
          {/* Tapa izquierda */}
          <div className="relative flex flex-col justify-between bg-petroleo p-7 text-crema md:p-10">
            <div className="grain absolute inset-0 opacity-10" />
            <div className="relative">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aji">
                desde 2019
              </p>
              <p className="mt-6 font-display text-[3.4rem] leading-none md:text-[4.6rem]">
                <CountUp to={12480} />
              </p>
              <p className="mt-1 text-[15px] text-crema/70">mesas servidas y contando</p>
            </div>

            <div className="relative mt-8 flex items-center gap-5">
              <div>
                <p className="font-display text-4xl leading-none">
                  <CountUp to={49} suffix="" />
                  <span className="text-aji">·</span>
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-crema/60">
                  4,9 sobre 5
                </p>
              </div>
              <div className="h-10 w-px bg-crema/20" />
              <div>
                <p className="font-display text-4xl leading-none">
                  <CountUp to={87} suffix="%" />
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-crema/60">
                  vuelve antes de un mes
                </p>
              </div>
            </div>

            <div className="relative mt-8 overflow-hidden">
              <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.3em] text-crema/40">
                han escrito de nosotros
              </p>
              <div className="flex gap-6 whitespace-nowrap [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
                <div className="flex animate-marquee-x gap-6">
                  {[...MEDIOS, ...MEDIOS].map((m, i) => (
                    <span key={i} className="font-display text-lg text-crema/70">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Página derecha con volteo */}
          <div className="persp relative min-h-[22rem] bg-[#fbf6ec] p-7 md:p-10">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-tinta/12 to-transparent" />
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-tinta/45">
                  página {page + 1} / {FIRMAS.length}
                </span>
                <span className="text-aji">
                  {"★".repeat(5)}
                </span>
              </div>

              <div className="relative mt-4 flex-1">
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.figure
                    key={page}
                    custom={dir}
                    initial={{ rotateY: dir > 0 ? 62 : -62, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: dir > 0 ? -62 : 62, opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    style={{ transformOrigin: dir > 0 ? "left center" : "right center" }}
                    className="preserve3d"
                  >
                    <blockquote className="font-display text-[1.6rem] leading-[1.28] text-tinta md:text-[2rem]">
                      “{firma.texto}”
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <span className="h-px w-8 bg-rocoto" />
                      <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-tinta/70">
                        {firma.quien} · {firma.fecha}
                      </span>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={() => turn(-1)}
                  className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-tinta/60 transition-colors hover:text-tinta"
                >
                  <span aria-hidden>←</span> anterior
                </button>
                <button
                  onClick={() => turn(1)}
                  className="flex items-center gap-2 rounded-full border border-tinta/20 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-tinta transition-colors hover:bg-tinta hover:text-crema"
                >
                  pasar página <span aria-hidden>→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
