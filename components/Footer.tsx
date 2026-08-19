import { BRAND, HORARIO, NAV } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-petroleo text-crema">
      <div className="grain absolute inset-0 opacity-[0.08]" />
      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-aji">
              {BRAND.tagline}
            </p>
            <p className="mt-4 max-w-sm font-display text-2xl leading-tight text-crema/90">
              Del mercado de Villa María a tu banqueta, sin escalas.
            </p>
            <div className="mt-6 space-y-1 font-mono text-[12px] text-crema/70">
              <p>{BRAND.address}</p>
              <p>{BRAND.phone}</p>
              <p>{BRAND.ig}</p>
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-crema/50">
              Cuándo
            </p>
            <ul className="mt-4 space-y-2 text-[13px]">
              {HORARIO.map((h) => (
                <li key={h.dia} className="flex flex-col border-b border-crema/10 pb-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-crema/60">
                    {h.dia}
                  </span>
                  <span className="text-crema/90">{h.franja}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-crema/50">
              La casa
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] text-crema/80">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="transition-colors hover:text-aji">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 select-none">
          <p
            className="font-display leading-[0.82] text-crema/10"
            style={{ fontSize: "clamp(3.5rem, 17vw, 15rem)" }}
          >
            Bravamar
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-crema/10 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-crema/50 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Bravamar · cebichería & barra nikkei</span>
          <span>Prototipo DILNIC STUDIO · marca ficticia</span>
        </div>
      </div>
    </footer>
  );
}
