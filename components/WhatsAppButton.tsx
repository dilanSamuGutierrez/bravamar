"use client";

import { BRAND } from "@/lib/data";

export default function WhatsAppButton() {
  const msg = encodeURIComponent(
    "¡Hola, Bravamar! Quiero reservar barra. ¿Qué tienen para esta semana?"
  );
  const href = `https://wa.me/${BRAND.whatsapp}?text=${msg}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-black/20 transition-transform duration-300 hover:scale-105"
    >
      <span className="absolute inset-0 animate-pin-pulse rounded-full bg-[#25D366]" />
      <svg
        viewBox="0 0 32 32"
        className="relative h-7 w-7 fill-white"
        aria-hidden
      >
        <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.6 1.9 6.5L4 29l7.9-1.8c1.8 1 3.9 1.5 6.1 1.5 6.6 0 12-5.3 12-11.9C30 8.3 24.6 3 18 3h-2zm.1 2.9c5.5 0 9.9 4.4 9.9 9.9s-4.4 9.9-9.9 9.9c-2 0-3.9-.6-5.5-1.6l-.4-.2-4 .9.9-3.9-.3-.4a9.7 9.7 0 01-1.6-5.2C5 10.3 9.4 5.9 16.1 5.9zm-4.6 4.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.5 3.8 6 5.1 3 1.1 3.5.9 4.2.8.7-.1 2.1-.9 2.4-1.7.3-.9.3-1.6.2-1.7-.1-.2-.4-.3-.8-.5-.4-.2-2.1-1-2.4-1.1-.3-.1-.6-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.8.1-.4-.2-1.5-.6-2.9-1.8-1.1-.9-1.8-2.1-2-2.5-.2-.4 0-.6.2-.8l.5-.6c.2-.2.2-.4.4-.6.1-.2.1-.5 0-.7-.1-.2-.8-2-1.1-2.7-.3-.6-.5-.6-.8-.6h-.7z" />
      </svg>
    </a>
  );
}
