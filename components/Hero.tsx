"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  AnimatePresence,
  type MotionValue
} from "framer-motion";
import Foto from "@/components/Foto";
import { IMG, PLATOS } from "@/lib/data";
import { scrollToId } from "@/components/SmoothScroll";

const EASE = [0.22, 1, 0.36, 1] as const;

const DISHES = [IMG.heroPlato, PLATOS[1], PLATOS[4]];

/* ---- estado en vivo (reloj + abierto/cerrado) ---- */
function useLive() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);

  const clock = now
    ? now.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" })
    : "--:--";

  let abierto = false;
  let linea = "Martes a domingo · reserva tu banqueta";
  if (now) {
    const d = now.getDay(); // 0 dom … 6 sáb
    const h = now.getHours() + now.getMinutes() / 60;
    const almuerzo = h >= 12.5 && h < 16.5;
    const cena = h >= 19.5 && h < 23.5;
    abierto = d !== 1 && (almuerzo || cena);
    if (d === 1) linea = "Hoy descansa la barra · abrimos mañana 12:30";
    else if (abierto) linea = "Barra abierta ahora · aún queda pesca";
    else if (h < 12.5) linea = "Abrimos hoy a las 12:30";
    else if (h < 19.5) linea = "Cena desde las 19:30 · vamos calentando";
    else linea = "Cerramos por hoy · mañana más pescado";
  }
  return { clock, abierto, linea };
}

/* ---- celda del bento: parallax fuera, entrada dentro ---- */
function Cell({
  progress,
  depth,
  delay,
  start,
  reduce,
  className,
  children
}: {
  progress: MotionValue<number>;
  depth: number;
  delay: number;
  start: boolean;
  reduce: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const yParallax = useTransform(progress, [0, 1], [0, depth]);
  return (
    <motion.div style={reduce ? undefined : { y: yParallax }} className={className}>
      <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.93, y: 24 }}
        animate={start || reduce ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ duration: 0.85, ease: EASE, delay: reduce ? 0 : delay }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceRaw = useReducedMotion();
  const reduce = !!reduceRaw;
  const [start, setStart] = useState(false);
  const [dish, setDish] = useState(0);
  const live = useLive();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  useEffect(() => {
    const fire = () => setStart(true);
    window.addEventListener("bravamar:ready", fire);
    const fallback = setTimeout(fire, 1500);
    return () => {
      window.removeEventListener("bravamar:ready", fire);
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (reduce) return;
    const i = setInterval(() => setDish((d) => (d + 1) % DISHES.length), 3600);
    return () => clearInterval(i);
  }, [reduce]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden px-4 pb-6 pt-24 md:px-6 md:pt-28"
    >
      <div className="mx-auto grid max-w-6xl gap-2.5 md:h-[calc(100svh-8.5rem)] md:grid-cols-6 md:grid-rows-6 md:gap-3">
        {/* A — titular */}
        <Cell
          progress={scrollYProgress}
          depth={-70}
          delay={0}
          start={start}
          reduce={reduce}
          className="md:[grid-column:1/5] md:[grid-row:1/5]"
        >
          <div className="grain relative flex h-full flex-col justify-between overflow-hidden rounded-bento bg-petroleo p-6 text-crema md:p-9">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-aji">
                Bajada de Baños 342
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.28em] text-crema/50 sm:inline">
                est. 2019
              </span>
            </div>

            <h1 className="font-display leading-[0.86]">
              <span className="block text-[9.2vw] md:text-[6.4rem]">Cebiche</span>
              <span className="block text-[9.2vw] md:text-[6.4rem]">
                <span className="text-aji">del día</span>,
              </span>
              <span className="block text-[9.2vw] md:text-[6.4rem]">barra nikkei</span>
            </h1>

            <div>
              <p className="max-w-md text-[15px] leading-relaxed text-crema/75 md:text-base">
                Pescado que llega del mercado antes de las ocho. Leche de tigre que
                pica lo justo. Y una banqueta frente a la cocina, si la reservas a tiempo.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => scrollToId("reserva")}
                  className="rounded-full bg-aji px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-tinta transition-transform duration-300 hover:scale-[1.03]"
                >
                  Reservar barra
                </button>
                <button
                  onClick={() => scrollToId("carta")}
                  className="rounded-full border border-crema/25 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-crema transition-colors hover:bg-crema hover:text-petroleo"
                >
                  Ver la carta
                </button>
              </div>
            </div>
          </div>
        </Cell>

        {/* B — plato del día en vivo */}
        <Cell
          progress={scrollYProgress}
          depth={55}
          delay={0.14}
          start={start}
          reduce={reduce}
          className="md:[grid-column:5/7] md:[grid-row:1/4]"
        >
          <div className="relative h-full min-h-[38svh] overflow-hidden rounded-bento bg-tinta">
            <AnimatePresence mode="sync">
              <motion.div
                key={dish}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: EASE }}
                className="absolute inset-0"
              >
                <Foto
                  src={DISHES[dish].src}
                  alt={DISHES[dish].alt}
                  eager
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-tinta/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-crema/85">
                la pizarra de hoy
              </span>
              <div className="flex gap-1.5">
                {DISHES.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === dish ? "w-5 bg-aji" : "w-1.5 bg-crema/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Cell>

        {/* C — estado en vivo */}
        <Cell
          progress={scrollYProgress}
          depth={-40}
          delay={0.3}
          start={start}
          reduce={reduce}
          className="md:[grid-column:5/7] md:[grid-row:4/7]"
        >
          <div className="flex h-full min-h-[22svh] flex-col justify-between rounded-bento border border-tinta/10 bg-crema p-5">
            <div className="flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  live.abierto ? "bg-lima" : "bg-rocoto"
                }`}
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-tinta/70">
                {live.abierto ? "abierto" : "cerrado"}
              </span>
              <span className="ml-auto font-mono text-[11px] tabular text-tinta/50">
                {live.clock}
              </span>
            </div>
            <p className="font-display text-[1.35rem] leading-tight text-tinta">
              {live.linea}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-tinta/45">
              hora de Lima (GMT-5)
            </p>
          </div>
        </Cell>

        {/* D — acento ají */}
        <Cell
          progress={scrollYProgress}
          depth={40}
          delay={0.42}
          start={start}
          reduce={reduce}
          className="md:[grid-column:1/3] md:[grid-row:5/7]"
        >
          <div className="flex h-full min-h-[16svh] flex-col justify-between rounded-bento bg-aji p-5 text-tinta">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
              4,9 / 5 · 1.240 comensales
            </span>
            <p className="font-display text-[1.6rem] leading-[0.95]">
              Del mar a la barra sin escalas.
            </p>
          </div>
        </Cell>

        {/* E — barra */}
        <Cell
          progress={scrollYProgress}
          depth={-24}
          delay={0.5}
          start={start}
          reduce={reduce}
          className="md:[grid-column:3/5] md:[grid-row:5/7]"
        >
          <div className="relative h-full min-h-[16svh] overflow-hidden rounded-bento bg-tinta">
            <Foto
              src={IMG.heroBarra.src}
              alt={IMG.heroBarra.alt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-petroleo/60 to-transparent" />
            <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-crema/90">
              8 banquetas · frente a la cocina
            </span>
          </div>
        </Cell>
      </div>
    </section>
  );
}
