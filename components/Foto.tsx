"use client";

import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
};

/**
 * <img> con degradación elegante: si la foto de Unsplash no carga,
 * cae en una banda cálida con una etiqueta corta (nunca un hueco vacío).
 */
export default function Foto({ src, alt, className = "", eager = false }: Props) {
  const [failed, setFailed] = useState(false);

  const etiqueta = alt.replace(/^BRIEF:\s*/i, "").split(/[—,·]/)[0].trim().slice(0, 46);

  if (failed) {
    return (
      <div
        className={`${className} relative grid place-items-center overflow-hidden`}
        style={{
          background:
            "linear-gradient(135deg,#0a3230 0%,#0d403c 45%,#c97e05 130%)"
        }}
        role="img"
        aria-label={alt}
      >
        <span className="px-4 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-crema/70">
          {etiqueta}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
