import React from "react";
import { Icon } from "@iconify/react";
import logoMarca from "../../../public/logos/logo-muñeca1-sin.png";

const Footer = () => {
  const legalLinks = [
    "Tabla de Alergenos",
    "Condiciones de envío y Condiciones de venta",
    "Política de privacidad y Aviso Legal",
    "Política de Cookies",
    "FAQ’s",
  ];

  return (
    <footer className="bg-primary-1 text-neutral-1 w-full mt-20">

      {/* CONTENEDOR SUPERIOR */}
      <div
        className="
          max-w-[80%] mx-auto
          grid grid-cols-1 md:grid-cols-3
          gap-12
          py-16        /* más aire vertical */
          md:items-center   /* ALINEACIÓN VERTICAL IDEAL */
        "
      >
        {/* === COLUMNA 1 — LEGAL === */}
        <div className="space-y-5 md:space-y-6">
          {legalLinks.map((item) => (
            <p
              key={item}
              className="titulo3 cursor-pointer hover:opacity-80 transition-opacity"
            >
              {item}
            </p>
          ))}
        </div>

        {/* === COLUMNA 2 — CONTACTO === */}
        <div className="space-y-5 md:space-y-6">
          <h3 className="titulo3 font-bold">Contacto:</h3>

          <p className="titulo3">Calle de Hortaleza 67, 28004</p>

          <div className="flex items-center gap-2">
            <Icon icon="mdi:phone" className="w-5 h-5 text-neutral-1" />
            <p className="titulo3">+34 666 666 666</p>
          </div>

          <div className="flex items-center gap-2">
            <Icon icon="mdi:email-outline" className="w-5 h-5 text-neutral-1" />
            <p className="titulo3">gabysbagel@gmail.com</p>
          </div>

          <div className="flex items-start gap-2">
            <Icon
              icon="mdi:clock-outline"
              className="w-5 h-5 text-neutral-1 mt-1"
            />
            <p className="titulo3 leading-relaxed">
              De LUNES a VIERNES de 9:00 a 22:30 <br />
              Sábados y Domingos de 10:00 a 22:30
            </p>
          </div>
        </div>

        {/* === COLUMNA 3 — SELLO DE MARCA === */}
        <div className="flex justify-center md:justify-end">
          <div className="text-center">
            <img
              src={logoMarca}
              alt="Gaby’s Bagels Marca"
              className="w-72 md:w-[22rem] mx-auto mb-4" // tamaño ideal equilibrado
            />
          </div>
        </div>
      </div>

      {/* CONTENEDOR INFERIOR */}
      <div className="max-w-[80%] mx-auto pb-10">
        {/* Línea */}
        <div className="w-full border-t border-neutral-1/60 mb-4"></div>

        {/* Sello personal */}
        <p className="text-center titulo4 opacity-90">
          © 2025 | “Brian Guerra C.” Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
