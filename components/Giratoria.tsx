"use client";

import { useEffect, useRef, useState } from "react";
import Foto from "@/components/Foto";
import { PLATOS, type Plato } from "@/lib/data";
import { initGsap, gsap, Draggable, Observer } from "@/lib/gsap";
import { scrollToId } from "@/components/SmoothScroll";

const N = PLATOS.length;
const STEP = 360 / N;
const RADIUS = 210;

const FAMILIAS: { id: Plato["familia"] | "todo"; label: string }[] = [
  { id: "todo", label: "Todo" },
  { id: "mar", label: "Del mar" },
  { id: "barra", label: "Barra nikkei" },
  { id: "brasa", label: "A la brasa" },
  { id: "dulce", label: "Dulce & barra" }
];

export default function Giratoria() {
  const section = useRef<HTMLElement>(null);
  const wheel = useRef<HTMLDivElement>(null);
  const wheelWrap = useRef<HTMLDivElement>(null);
  const targetRot = useRef(0);
  const [active, setActive] = useState(0);
  const [filtro, setFiltro] = useState<Plato["familia"] | "todo">("todo");
  const [mode, setMode] = useState<"wheel" | "grid">("wheel");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMode("grid");
      return;
    }
    initGsap();

    const readActive = () => {
      const rot = (gsap.getProperty(wheel.current, "rotation") as number) || 0;
      let idx = Math.round(-rot / STEP) % N;
      idx = ((idx % N) + N) % N;
      setActive(idx);
    };

    const spinTo = (rot: number) => {
      targetRot.current = rot;
      gsap.to(wheel.current, {
        rotation: rot,
        duration: 0.6,
        ease: "power3.out",
        onUpdate: readActive,
        onComplete: readActive
      });
    };

    const ctx = gsap.context(() => {
      const drag = Draggable.create(wheel.current, {
        type: "rotation",
        inertia: true,
        snap: { rotation: (v: number) => Math.round(v / STEP) * STEP },
        onDrag: readActive,
        onThrowUpdate: readActive,
        onThrowComplete: () => {
          targetRot.current = (gsap.getProperty(wheel.current, "rotation") as number) || 0;
          readActive();
        }
      });

      const obs = Observer.create({
        target: wheelWrap.current,
        type: "wheel",
        preventDefault: true,
        tolerance: 8,
        onChangeY: (self) => {
          targetRot.current -= self.deltaY * 0.22;
          gsap.to(wheel.current, {
            rotation: targetRot.current,
            duration: 0.5,
            ease: "power2.out",
            overwrite: true,
            onUpdate: readActive
          });
        },
        onStop: () => {
          spinTo(Math.round(targetRot.current / STEP) * STEP);
        }
      });

      (wheel.current as unknown as { _cleanup?: () => void })._cleanup = () => {
        drag[0]?.kill();
        obs.kill();
      };
    }, section);

    return () => {
      (wheel.current as unknown as { _cleanup?: () => void })._cleanup?.();
      ctx.revert();
    };
  }, []);

  const goToIndex = (idx: number) => {
    if (mode === "grid") {
      setActive(idx);
      return;
    }
    targetRot.current = -idx * STEP;
    gsap.to(wheel.current, {
      rotation: -idx * STEP,
      duration: 0.8,
      ease: "power3.out",
      onUpdate: () => {
        const rot = (gsap.getProperty(wheel.current, "rotation") as number) || 0;
        let a = Math.round(-rot / STEP) % N;
        a = ((a % N) + N) % N;
        setActive(a);
      }
    });
  };

  const step = (dir: number) => {
    const next = (active + dir + N) % N;
    goToIndex(next);
  };

  const pickFamilia = (f: Plato["familia"] | "todo") => {
    setFiltro(f);
    if (f === "todo") return;
    const idx = PLATOS.findIndex((p) => p.familia === f);
    if (idx >= 0) goToIndex(idx);
  };

  const dish = PLATOS[active];

  return (
    <section id="carta" ref={section} className="relative overflow-hidden bg-tinta text-crema">
      <div className="grain absolute inset-0 opacity-[0.08]" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-md font-display text-[2.6rem] leading-[0.95] md:text-6xl">
            La carta gira.
            <br />
            <span className="text-aji">Tú eliges dónde parar.</span>
          </h2>
          <p className="max-w-xs text-[15px] text-crema/65">
            Arrastra el plato giratorio o dale a la rueda del ratón. Ocho fijos; el resto,
            en la pizarra de cada día.
          </p>
        </div>

        {/* Filtros */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FAMILIAS.map((f) => (
            <button
              key={f.id}
              onClick={() => pickFamilia(f.id)}
              className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                filtro === f.id
                  ? "border-aji bg-aji text-tinta"
                  : "border-crema/20 text-crema/70 hover:border-crema/50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {mode === "wheel" ? (
          <div className="relative mt-8 grid items-center gap-8 md:mt-4 md:grid-cols-[1fr_360px]">
            {/* Rueda */}
            <div
              ref={wheelWrap}
              className="relative mx-auto aspect-square w-[330px] touch-none select-none sm:w-[540px]"
            >
              {/* marcador superior */}
              <div className="absolute left-1/2 top-1 z-30 -translate-x-1/2">
                <div className="h-0 w-0 border-x-[9px] border-t-[13px] border-x-transparent border-t-aji" />
              </div>

              <div className="absolute inset-0 origin-center scale-[0.61] sm:scale-100">
                <div
                  ref={wheel}
                  className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing"
                >
                  {/* aro */}
                  <div className="absolute inset-0 rounded-full border border-crema/10" />
                  <div className="absolute inset-[64px] rounded-full border border-dashed border-crema/10" />
                  {PLATOS.map((p, i) => (
                    <div
                      key={p.n}
                      className="absolute left-1/2 top-1/2 h-[132px] w-[132px]"
                      style={{
                        transform: `translate(-50%,-50%) rotate(${i * STEP}deg) translateY(-${RADIUS}px)`
                      }}
                    >
                      <div
                        className={`h-full w-full overflow-hidden rounded-full border-2 transition-all duration-300 ${
                          i === active ? "border-aji shadow-[0_0_0_6px_rgba(239,160,11,0.18)]" : "border-crema/15"
                        }`}
                      >
                        <Foto src={p.src} alt={p.alt} className="h-full w-full object-cover" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* eje central */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-tinta/80 ring-1 ring-crema/15 backdrop-blur-sm" />
            </div>

            {/* Ficha del plato activo */}
            <div className="relative">
              <div className="rounded-bento border border-crema/12 bg-crema/[0.04] p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-aji">
                    {dish.n} · {familiaLabel(dish.familia)}
                  </span>
                  <span className="font-mono text-lg text-crema">{dish.precio}</span>
                </div>
                <h3 className="mt-4 font-display text-3xl leading-tight md:text-4xl">{dish.nombre}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-crema/70">{dish.desc}</p>

                <div className="mt-6 flex items-center gap-3">
                  <button
                    onClick={() => step(-1)}
                    aria-label="Plato anterior"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-crema/25 transition-colors hover:bg-crema hover:text-tinta"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => step(1)}
                    aria-label="Plato siguiente"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-crema/25 transition-colors hover:bg-crema hover:text-tinta"
                  >
                    →
                  </button>
                  <button
                    onClick={() => scrollToId("reserva")}
                    className="ml-auto rounded-full bg-aji px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-tinta transition-transform hover:scale-[1.03]"
                  >
                    Lo quiero en mi mesa
                  </button>
                </div>
              </div>
              <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-crema/40 md:text-right">
                plato {active + 1} de {N}
              </p>
            </div>
          </div>
        ) : (
          // Fallback accesible en rejilla
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLATOS.map((p) => (
              <article key={p.n} className="overflow-hidden rounded-2xl border border-crema/12 bg-crema/[0.04]">
                <div className="relative aspect-square">
                  <Foto src={p.src} alt={p.alt} className="h-full w-full object-cover" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-aji">
                      {familiaLabel(p.familia)}
                    </span>
                    <span className="font-mono text-sm">{p.precio}</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl">{p.nombre}</h3>
                  <p className="mt-1 text-[13px] text-crema/65">{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function familiaLabel(f: Plato["familia"]) {
  switch (f) {
    case "mar":
      return "del mar";
    case "barra":
      return "barra nikkei";
    case "brasa":
      return "a la brasa";
    default:
      return "dulce & barra";
  }
}
