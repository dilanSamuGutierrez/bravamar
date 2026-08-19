"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { TURNOS, BRAND } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

type ZonaId = "barra" | "ventana" | "patio";

const ZONAS: {
  id: ZonaId;
  nombre: string;
  corto: string;
  tipo: string;
  detalle: string;
  total: number;
  ocupadas: number[];
}[] = [
  { id: "barra", nombre: "Barra frente a la cocina", corto: "Barra", tipo: "Banqueta", detalle: "ves cortar el pescado", total: 8, ocupadas: [3, 6] },
  { id: "ventana", nombre: "Ventana al Malecón", corto: "Ventana", tipo: "Mesa", detalle: "luz de tarde sobre el Pacífico", total: 4, ocupadas: [2] },
  { id: "patio", nombre: "Patio de la bajada", corto: "Patio", tipo: "Mesa", detalle: "al aire, con toldo", total: 6, ocupadas: [4] }
];

const ACCENT: Record<ZonaId, { sel: string; ring: string; hover: string; dot: string; soft: string }> = {
  barra: { sel: "bg-aji border-aji text-tinta", ring: "ring-aji/40", hover: "hover:border-aji", dot: "bg-aji", soft: "bg-aji/10" },
  ventana: { sel: "bg-lima border-lima text-tinta", ring: "ring-lima/40", hover: "hover:border-lima", dot: "bg-lima", soft: "bg-lima/10" },
  patio: { sel: "bg-rocoto border-rocoto text-crema", ring: "ring-rocoto/40", hover: "hover:border-rocoto", dot: "bg-rocoto", soft: "bg-rocoto/10" }
};

export default function Reserva() {
  const [sel, setSel] = useState<{ zona: ZonaId; n: number }>({ zona: "barra", n: 1 });
  const [turno, setTurno] = useState(TURNOS[0].hora);
  const [pax, setPax] = useState(2);

  const zonaObj = ZONAS.find((z) => z.id === sel.zona)!;
  const turnoObj = TURNOS.find((t) => t.hora === turno)!;
  const asiento = `${zonaObj.tipo} ${sel.n}`;

  const waHref = useMemo(() => {
    const msg = `¡Hola, Bravamar! Quiero reservar:%0A· ${asiento} — ${zonaObj.nombre}%0A· Turno: ${turno} (${turnoObj.zona})%0A· Personas: ${pax}%0A¿Me lo confirman?`;
    return `https://wa.me/${BRAND.whatsapp}?text=${msg}`;
  }, [asiento, zonaObj, turno, turnoObj, pax]);

  const pick = (zona: ZonaId, n: number, ocupada: boolean) => {
    if (ocupada) return;
    setSel({ zona, n });
  };

  const seatBtn = (z: (typeof ZONAS)[number], n: number, shape: string) => {
    const ocupada = z.ocupadas.includes(n);
    const activa = sel.zona === z.id && sel.n === n;
    const a = ACCENT[z.id];
    const base =
      "relative flex items-center justify-center border font-mono text-[11px] tabular transition-all duration-200";
    let state = "";
    if (ocupada) state = "cursor-not-allowed border-tinta/10 bg-tinta/[0.06] text-tinta/25";
    else if (activa) state = `${a.sel} ${a.ring} ring-4 scale-110 shadow-md`;
    else state = `border-tinta/25 bg-crema text-tinta/70 ${a.hover} hover:text-tinta`;
    return (
      <button
        key={n}
        type="button"
        disabled={ocupada}
        aria-label={`${z.tipo} ${n}${ocupada ? " (ocupada)" : ""}`}
        onClick={() => pick(z.id, n, ocupada)}
        className={`${base} ${shape} ${state}`}
      >
        {ocupada ? "×" : n}
      </button>
    );
  };

  const libres = (z: (typeof ZONAS)[number]) => z.total - z.ocupadas.length;

  return (
    <section id="reserva" className="relative bg-crema px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-rocoto">
              la barra vuela los fines de semana
            </p>
            <h2 className="mt-3 font-display text-[2.6rem] leading-[0.96] md:text-6xl">
              Escoge tu sitio en el plano.
            </h2>
          </div>
          {/* leyenda */}
          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.14em] text-tinta/55">
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full border border-tinta/30 bg-crema" /> libre</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-tinta/15" /> ocupada</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-aji" /> tu sitio</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          {/* PLANO DE SALA */}
          <div className="relative overflow-hidden rounded-bento border border-tinta/12 bg-[#f2e9d6] p-5 md:p-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-tinta/50">
                planta · toca una banqueta o mesa
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-tinta/40">
                Bajada de Baños 342
              </span>
            </div>

            {/* blueprint */}
            <div
              className="relative rounded-2xl border border-dashed border-tinta/20 p-4 md:p-5"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(20,18,14,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(20,18,14,0.05) 1px, transparent 1px)",
                backgroundSize: "26px 26px"
              }}
            >
              {/* cocina */}
              <div className="mb-4 flex items-center justify-between rounded-lg bg-tinta px-4 py-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-crema/90">
                  cocina · barra de corte
                </span>
                <span className="flex gap-1">
                  <span className="animate-steam-rise text-crema/40">‧</span>
                </span>
              </div>

              {/* BARRA */}
              <ZoneHead z={ZONAS[0]} libres={libres(ZONAS[0])} accent={ACCENT.barra.dot} activa={sel.zona === "barra"} />
              <div className="mb-6 mt-2 rounded-xl bg-tinta/[0.04] p-3">
                <div className="mb-2 h-1.5 rounded-full bg-tinta/25" />
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: ZONAS[0].total }, (_, i) => seatBtn(ZONAS[0], i + 1, "h-9 w-9 rounded-full"))}
                </div>
              </div>

              {/* VENTANA + PATIO */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative rounded-xl bg-tinta/[0.04] p-3">
                  <div className="absolute inset-y-3 left-1 w-1 rounded-full bg-lima/50" title="ventana" />
                  <div className="pl-3">
                    <ZoneHead z={ZONAS[1]} libres={libres(ZONAS[1])} accent={ACCENT.ventana.dot} activa={sel.zona === "ventana"} />
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {Array.from({ length: ZONAS[1].total }, (_, i) => seatBtn(ZONAS[1], i + 1, "h-11 rounded-md"))}
                    </div>
                  </div>
                </div>

                <div
                  className="rounded-xl p-3"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, rgba(224,73,42,0.07) 0 8px, transparent 8px 16px)"
                  }}
                >
                  <ZoneHead z={ZONAS[2]} libres={libres(ZONAS[2])} accent={ACCENT.patio.dot} activa={sel.zona === "patio"} />
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {Array.from({ length: ZONAS[2].total }, (_, i) => seatBtn(ZONAS[2], i + 1, "h-10 rounded-full"))}
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-[13px] text-tinta/65">
              <span className="font-semibold text-tinta">{asiento}</span> · {zonaObj.nombre}. {zonaObj.detalle}.
            </p>
          </div>

          {/* CONTROLES + TARJETA */}
          <div className="flex flex-col gap-4">
            <div className="rounded-bento border border-tinta/12 bg-crema p-5 md:p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-tinta/50">turno</span>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {TURNOS.map((t) => (
                  <button
                    key={t.hora}
                    disabled={!t.libre}
                    onClick={() => t.libre && setTurno(t.hora)}
                    className={`rounded-xl border px-2 py-2.5 font-mono text-[12px] tabular transition-all ${
                      !t.libre
                        ? "cursor-not-allowed border-tinta/10 text-tinta/25 line-through"
                        : turno === t.hora
                        ? "border-tinta bg-tinta text-crema"
                        : "border-tinta/20 text-tinta hover:border-tinta/50"
                    }`}
                  >
                    {t.hora}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-tinta/50">personas</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setPax((p) => Math.max(1, p - 1))}
                    aria-label="Menos personas"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-tinta/25 hover:bg-tinta hover:text-crema"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-display text-2xl tabular">{pax}</span>
                  <button
                    onClick={() => setPax((p) => Math.min(8, p + 1))}
                    aria-label="Más personas"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-tinta/25 hover:bg-tinta hover:text-crema"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Tarjeta en vivo */}
            <motion.div
              layout
              transition={{ duration: 0.4, ease: EASE }}
              className="relative overflow-hidden rounded-bento bg-petroleo p-6 text-crema md:p-7"
            >
              <div className="grain absolute inset-0 opacity-10" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl">Bravamar</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-aji">reserva</span>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 border-y border-crema/15 py-4">
                  <Field k="sitio" v={asiento} />
                  <Field k="turno" v={turno} />
                  <Field k="mesa" v={`${pax} pax`} />
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-crema/45">
                  {zonaObj.corto} · {zonaObj.detalle}
                </p>
                <p className="mt-4 text-[13px] text-crema/70">
                  Te lo confirmamos por WhatsApp en cuanto lo veamos. Si tu sitio se ocupa antes,
                  te ofrecemos el de al lado. Nada de bots.
                </p>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-aji py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-tinta transition-transform hover:scale-[1.02]"
                >
                  Enviar por WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ZoneHead({
  z,
  libres,
  accent,
  activa
}: {
  z: (typeof ZONAS)[number];
  libres: number;
  accent: string;
  activa: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${accent}`} />
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
            activa ? "text-tinta" : "text-tinta/55"
          }`}
        >
          {z.corto}
        </span>
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-tinta/40">
        {libres} libres
      </span>
    </div>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-crema/45">{k}</p>
      <p className="mt-1 font-display text-lg leading-tight">{v}</p>
    </div>
  );
}
