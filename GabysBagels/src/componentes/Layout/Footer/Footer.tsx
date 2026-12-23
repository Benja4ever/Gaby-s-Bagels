import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import logoMarca from "../../../public/logos/sello1opuesto.webp";

const Footer = () => {
  const legalLinks: { label: string; to?: string }[] = [
    { label: "Aviso legal y Términos de uso de Gaby", to: "/aviso-legal" },
    { label: "Política de cookies", to: "/politica-cookies" },
    { label: "Política de privacidad", to: "/politica-privacidad" },
    { label: "Tabla de Alérgenos", to: "/tabla-alergenos" },
  ];

  return (
    <footer className="bg-primary-1 text-neutral-1 w-full mt-20">

      {/* CONTENEDOR SUPERIOR — TRES COLUMNAS EN DESKTOP */}
      <div
        className="
          max-w-[65%] mx-auto
          grid grid-cols-1 md:grid-cols-3
          gap-10
          py-12
          md:items-center
        "
      >
        {/* === COLUMNA 1 — LEGAL === */}
        <div className="space-y-4 md:space-y-5 text-left">
          <h3 className="titulo3 font-bold">Legal:</h3>

          <div className="space-y-3 md:space-y-4">
            {legalLinks.map(({ label, to }) =>
              to ? (
                <Link
                  key={label}
                  to={to}
                  className="block titulo3 cursor-pointer hover:opacity-80 transition-opacity"
                >
                  {label}
                </Link>
              ) : (
                <p
                  key={label}
                  className="titulo3 cursor-pointer hover:opacity-80 transition-opacity"
                >
                  {label}
                </p>
              )
            )}
          </div>

          {/* Redes sociales — solo móvil, centradas */}
          <div className="flex md:hidden justify-center w-full pt-6 gap-6">
            <a
              href="https://www.instagram.com/gabysbagels/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Gaby's Bagels"
              className="hover:opacity-80 transition-opacity"
            >
              <Icon icon="mdi:instagram" className="w-7 h-7 text-neutral-1" />
            </a>
            <a
              href="https://www.tiktok.com/@gabys.bagels"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok de Gaby's Bagels"
              className="hover:opacity-80 transition-opacity"
            >
              <Icon icon="simple-icons:tiktok" className="w-6 h-6 text-neutral-1" />
            </a>
          </div>
        </div>

        {/* === COLUMNA 2 — ESPACIO CENTRAL (solo desktop) === */}
        <div className="hidden md:block" />

        {/* === COLUMNA 3 — SELLO DE MARCA === */}
        <div className="flex justify-center md:justify-end">
          <div className="text-center">
            <img
              src={logoMarca}
              alt="Gaby's Bagels Marca"
              className="w-64 md:w-[22rem] mx-auto"
            />
          </div>
        </div>
      </div>

      {/* === SUBVENCIÓN COMUNIDAD DE MADRID / FSE+ === */}
      <div className="w-full mb-6">
        <p className="max-w-[80%] mx-auto parrafo text-xs sm:text-[13px] text-neutral-1 text-center leading-relaxed mb-4">
          Hemos incorporado a dos personas jóvenes con contrato indefinido dentro del Programa para el fomento de la contratación de la Comunidad de Madrid (Línea 2: Contratación estable de personas jóvenes), con la ayuda financiera de la Unión Europea a través del Fondo Social Europeo Plus (FSE+). Cofinanciado por la Unión Europea.
        </p>

        {/* Franja blanca de ancho completo con los 4 logos */}
        <div className="w-full bg-neutral-2 px-6 py-6">
          <div className="max-w-[80%] mx-auto flex flex-col md:flex-row items-center justify-center md:justify-between gap-8 md:gap-6">
            {/* 1. Unión Europea (primero y no más pequeño que los demás) */}
            <img
              src="/assets/footer/GABY1.webp"
              alt="Cofinanciado por la Unión Europea"
              className="h-14 sm:h-16 md:h-20 lg:h-24 w-auto object-contain"
            />
            {/* 2. Ministerio / SEPE */}
            <img
              src="/assets/footer/GABY2.webp"
              alt="Ministerio de Trabajo y Economía Social - SEPE"
              className="h-16 sm:h-20 md:h-24 lg:h-28 w-auto object-contain"
            />
            {/* 3. Fondos Europeos */}
            <img
              src="/assets/footer/GABY3.webp"
              alt="Fondos Europeos"
              className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto object-contain"
            />
            {/* 4. Comunidad de Madrid */}
            <img
              src="/assets/footer/GABY4.webp"
              alt="Comunidad de Madrid - Consejería de Economía, Hacienda y Empleo"
              className="h-14 sm:h-16 md:h-20 lg:h-24 w-auto object-contain"
            />
          </div>
        </div>
      </div>

      {/* CONTENEDOR INFERIOR — COPYRIGHT */}
      <div className="max-w-[80%] mx-auto pb-8">
        <div className="w-full border-t border-neutral-1/60 mb-4" />

        <p className="text-center parrafo opacity-90">
          © 2026 |{" "}
          Diseñado y Desarrollado por{" "}
          <span className="cursor-pointer font-semibold hover:opacity-80 transition">
            Brian Guerra C.
          </span>{" "}
        </p>
      </div>
    </footer>
  );
};

export default Footer;