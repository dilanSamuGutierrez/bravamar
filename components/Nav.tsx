"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, BRAND } from "@/lib/data";
import { scrollToId } from "@/components/SmoothScroll";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  const activeLabel = NAV.find((n) => n.id === active)?.label ?? "La barra";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex justify-center px-4 pt-4">
      <div className="pointer-events-auto w-full max-w-5xl">
        <div
          className={`flex items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-500 ${
            solid
              ? "border-tinta/10 bg-crema/85 shadow-[0_10px_40px_-24px_rgba(20,18,14,0.7)] backdrop-blur-md"
              : "border-transparent bg-transparent"
          }`}
        >
          <button
            onClick={() => go("hero")}
            className="flex items-baseline gap-2 pl-2 text-left"
          >
            <span className="font-display text-xl leading-none text-tinta">{BRAND.name}</span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.3em] text-tinta/50 sm:inline">
              Barranco
            </span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="flex items-center gap-2 rounded-full border border-tinta/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-tinta transition-colors hover:bg-tinta hover:text-crema"
            >
              <span className="hidden sm:inline">{open ? "Cerrar" : activeLabel}</span>
              <span className="sm:hidden">Carta</span>
              <motion.svg
                viewBox="0 0 20 20"
                className="h-3.5 w-3.5"
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
              </motion.svg>
            </button>

            <button
              onClick={() => go("reserva")}
              className="btn-fill rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em]"
            >
              Reservar
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-2 overflow-hidden rounded-3xl border border-tinta/10 bg-crema/95 p-3 shadow-[0_24px_60px_-30px_rgba(20,18,14,0.8)] backdrop-blur-md"
            >
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                {NAV.map((n, i) => (
                  <li key={n.id}>
                    <button
                      onClick={() => go(n.id)}
                      className={`group flex w-full flex-col rounded-2xl border px-3 py-3 text-left transition-colors ${
                        active === n.id
                          ? "border-tinta/20 bg-tinta text-crema"
                          : "border-tinta/8 bg-crema hover:border-aji/50 hover:bg-sillar"
                      }`}
                    >
                      <span className="font-mono text-[10px] tracking-[0.2em] opacity-60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[15px] leading-tight">{n.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
