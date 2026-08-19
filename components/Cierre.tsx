"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Foto from "@/components/Foto";
import { IMG, BRAND, HORARIO } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } }
};

const item = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1 }
};

export default function Cierre() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const waHref = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
    "¡Hola, Bravamar! Guárdenme una banqueta para esta semana."
  )}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes("@") && email.length > 4) setSent(true);
  };

  return (
    <section id="cierre" className="relative w-full overflow-hidden bg-tinta text-crema">
      {/* flatlay a sangre */}
      <div className="absolute inset-0">
        <Foto src={IMG.cierre.src} alt={IMG.cierre.alt} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-tinta/78" />
        <div className="grain absolute inset-0 opacity-[0.1]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-12%" }}
        className="relative mx-auto max-w-6xl px-4 py-24 md:px-6 md:py-32"
      >
        <motion.p
          variants={item}
          transition={{ duration: 0.7, ease: EASE }}
          className="font-mono text-[10px] uppercase tracking-[0.32em] text-aji"
        >
          la mesa está puesta
        </motion.p>
        <motion.h2
          variants={item}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-4 max-w-3xl font-display text-[3rem] leading-[0.92] md:text-[6rem]"
        >
          Te guardamos una banqueta.
        </motion.h2>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {/* plato — CTA */}
          <motion.div
            variants={item}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col justify-between rounded-bento bg-aji p-7 text-tinta"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
              lo más rápido
            </span>
            <p className="mt-6 font-display text-3xl leading-[0.98]">
              Una banqueta, una copa de quebranta y el pescado cortándose delante.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-tinta py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-crema transition-transform hover:scale-[1.02]"
            >
              Reservar por WhatsApp
            </a>
          </motion.div>

          {/* servilleta — mapa */}
          <motion.div
            variants={item}
            transition={{ duration: 0.7, ease: EASE }}
            className="rounded-bento border border-crema/12 bg-crema/[0.05] p-6"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-crema/50">
              dónde
            </span>
            <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-2xl bg-petroleo-900">
              <svg viewBox="0 0 300 220" className="h-full w-full">
                <rect width="300" height="220" fill="#03211F" />
                <path d="M0 150 Q80 120 150 150 T300 140 L300 220 L0 220 Z" fill="#062b29" />
                <g stroke="#0f4a45" strokeWidth="3" fill="none">
                  <path d="M40 0 L60 220" />
                  <path d="M120 0 L135 220" />
                  <path d="M0 70 L300 55" />
                  <path d="M0 120 L300 108" />
                </g>
                <path d="M150 150 Q210 165 300 150" stroke="#EFA00B" strokeWidth="2" strokeDasharray="5 6" fill="none" />
                <g>
                  <circle cx="128" cy="112" r="16" fill="#E0492A" opacity="0.28">
                    <animate attributeName="r" values="10;22;10" dur="2.4s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.4;0;0.4" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="128" cy="112" r="5" fill="#EFA00B" />
                </g>
                <text x="140" y="108" fill="#F7EFE1" fontSize="10" fontFamily="monospace">
                  Bajada de Baños
                </text>
                <text x="196" y="176" fill="#9db0ad" fontSize="8" fontFamily="monospace">
                  Malecón · Pacífico
                </text>
              </svg>
            </div>
            <p className="mt-4 text-[13px] text-crema/75">{BRAND.address}</p>
            <p className="font-mono text-[12px] text-crema/50">{BRAND.phone}</p>
          </motion.div>

          {/* posavasos — horario + newsletter */}
          <motion.div
            variants={item}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col rounded-bento border border-crema/12 bg-crema/[0.05] p-6"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-crema/50">
              cuándo
            </span>
            <ul className="mt-4 space-y-2">
              {HORARIO.map((h) => (
                <li key={h.dia} className="flex items-baseline justify-between gap-3 border-b border-crema/10 pb-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-crema/60">
                    {h.dia}
                  </span>
                  <span className="text-right text-[12px] text-crema/85">{h.franja}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              {sent ? (
                <p className="font-display text-xl leading-snug text-aji">
                  Anotado. La primera copa de quebranta corre por cuenta de la casa.
                </p>
              ) : (
                <form onSubmit={submit}>
                  <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-crema/50">
                    la pizarra en tu correo
                  </label>
                  <div className="mt-2 flex overflow-hidden rounded-full border border-crema/20">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.pe"
                      className="w-full bg-transparent px-4 py-2.5 text-[13px] text-crema placeholder:text-crema/35 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 bg-aji px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-tinta"
                    >
                      Va
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
