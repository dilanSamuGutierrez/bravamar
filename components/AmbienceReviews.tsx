"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Foto from "@/components/Foto";
import { IMG, SUBTITULOS, MEDIOS } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function AmbienceReviews() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % SUBTITULOS.length), 3400);
    return () => clearInterval(t);
  }, [reduce]);

  const words = SUBTITULOS[i].split(" ");

  return (
    <section id="voces" className="relative h-[92svh] w-full overflow-hidden bg-tinta text-crema">
      {/* fondo ambiente con zoom lento (Ken Burns) */}
      <motion.div
        className="absolute inset-0"
        animate={reduce ? undefined : { scale: [1, 1.09] }}
        transition={{ duration: 14, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
      >
        <Foto src={IMG.voces.src} alt={IMG.voces.alt} className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-tinta via-tinta/40 to-tinta/70" />
      <div className="grain absolute inset-0 opacity-[0.12]" />

      {/* barra superior tipo directo */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 pt-24 md:px-10">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 animate-pin-pulse rounded-full bg-rocoto" />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-crema/80">
            en directo desde la sala
          </span>
        </div>
        <span className="font-display text-3xl md:text-5xl">
          4,9<span className="text-aji">·</span>
        </span>
      </div>

      {/* subtítulos cinéticos */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto max-w-4xl">
          <div className="min-h-[4.5em] md:min-h-[3.2em]">
            <AnimatePresence mode="wait">
              <motion.p
                key={i}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: -10, transition: { duration: 0.3 } }}
                className="font-display text-[2rem] leading-[1.12] md:text-[3.4rem]"
              >
                {words.map((w, wi) => (
                  <motion.span
                    key={wi}
                    className="mr-[0.28em] inline-block"
                    variants={{
                      hidden: { opacity: 0, y: "0.5em" },
                      show: { opacity: 1, y: 0 }
                    }}
                    transition={{ duration: 0.5, ease: EASE, delay: reduce ? 0 : wi * 0.05 }}
                  >
                    {w}
                  </motion.span>
                ))}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center gap-4 border-t border-crema/15 pt-5">
            <div className="flex gap-1.5">
              {SUBTITULOS.map((_, s) => (
                <span
                  key={s}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    s === i ? "w-8 bg-aji" : "w-3 bg-crema/30"
                  }`}
                />
              ))}
            </div>
            <div className="ml-auto flex items-center gap-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_20%,#000_100%)]">
              {MEDIOS.slice(0, 4).map((m) => (
                <span key={m} className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-crema/55">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
