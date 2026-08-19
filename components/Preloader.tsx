"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Preloader() {
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => {
      setDone(true);
      window.dispatchEvent(new CustomEvent("bravamar:ready"));
    }, reduce ? 200 : 1300);
    return () => clearTimeout(t);
  }, [reduce]);

  useEffect(() => {
    // Bloquea el scroll a través de Lenis (no tocar overflow del html: rompe Lenis).
    if (done) {
      window.__lenis?.start();
      return;
    }
    window.__lenis?.stop();
    return () => {
      window.__lenis?.start();
    };
  }, [done]);

  return (
    <motion.div
      aria-hidden
      initial={{ y: 0 }}
      animate={done ? { y: "-101%" } : { y: 0 }}
      transition={{ duration: reduce ? 0.2 : 0.9, ease: EASE }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-petroleo text-crema"
    >
      <div className="grain absolute inset-0 opacity-10" />
      <div className="relative flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.02em" }}
          transition={{ duration: reduce ? 0.2 : 1.0, ease: EASE }}
          className="font-display text-[13vw] leading-none md:text-[7rem]"
        >
          Bravamar
        </motion.span>
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: reduce ? 0.2 : 1.1, ease: EASE, delay: 0.15 }}
          className="mt-4 h-px w-40 origin-left bg-aji md:w-64"
        />
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-4 font-mono text-[10px] uppercase tracking-[0.4em] text-crema/70"
        >
          Barranco · Lima
        </motion.span>
      </div>
    </motion.div>
  );
}
