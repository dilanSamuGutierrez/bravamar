"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Foto from "@/components/Foto";
import { FAQS } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-crema px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[2.6rem] leading-[0.96] md:text-6xl">
            Lo que siempre
            <br />
            preguntan en la barra.
          </h2>
          <p className="max-w-xs text-[15px] text-tinta/65">
            Si tu duda no está, escríbenos por WhatsApp. Contesta alguien de la casa, no
            un robot con guion.
          </p>
        </div>

        <div className="overflow-hidden rounded-bento border border-tinta/12 bg-[#fbf6ec]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-tinta/10 last:border-b-0">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-4 px-5 py-5 text-left md:px-8 md:py-6"
                >
                  <span className="font-mono text-[11px] tabular text-rocoto">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`flex-1 font-display text-xl leading-tight transition-colors md:text-2xl ${
                      isOpen ? "text-tinta" : "text-tinta/75"
                    }`}
                  >
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="text-2xl text-tinta/60"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid items-center gap-5 px-5 pb-7 md:grid-cols-[1.6fr_1fr] md:px-8 md:pl-[3.9rem]">
                        <p className="text-[15px] leading-relaxed text-tinta/75">{f.a}</p>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                          <Foto src={f.src} alt={f.alt} className="h-full w-full object-cover" />
                          <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-tinta/15 to-transparent" />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
