"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Encabezado({ titulo, subtitulo }) {
  const rutaActual = usePathname();

  const enlaces = [
    { href: "/", texto: "Inicio" },
    { href: "/catalogo", texto: "Catálogo" },
    { href: "/nosotros", texto: "Nosotros" },
    { href: "/contacto", texto: "Contacto" },
    { href: "/admin", texto: "Administración" },
  ];

  return (
    <header className="encabezado">
      <div className="marca">
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#FF9F1C" />
          <path
            d="M12 34c0-12 8-20 24-20 0 14-8 22-20 22-1.5 0-3-.5-4-2z"
            fill="#FFF8EC"
          />
          <path
            d="M14 34c6-8 12-12 18-14"
            stroke="#0B6E4F"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
        <span className="nombre-marca">Ecoshop</span>
      </div>
      <h1>{titulo}</h1>
      <p>{subtitulo}</p>
      <nav className="menu">
        {enlaces.map(({ href, texto }) => (
          <Link
            key={href}
            href={href}
            aria-current={rutaActual === href ? "page" : undefined}
          >
            {texto}
          </Link>
        ))}
      </nav>
    </header>
  );
}

