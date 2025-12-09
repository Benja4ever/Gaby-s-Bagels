import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

// LOGOS
import logoNormal from "../../../public/logos/logo1-sin.png";
import logoSticky from "../../../public/logos/logo11-sin.png";
import logoMobile from "../../../public/logos/textoLogo-1.png";

// BOTONES
import Button3 from "../Buttons/Button3";
import Button3Mini from "../Buttons/Button3Mini"; // CTA versión mobile

const NavTab = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Detectar scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Detectar resize para activar logo correcto sin esperar scroll
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Logo dinámico por estado + dispositivo
  const getLogo = () => {
    if (isMobile) return logoMobile;
    return isScrolled ? logoSticky : logoNormal;
  };

  const menuItems = [
    { label: "Nuestra Esencia", link: "/esencia" },
    { label: "Nuestra Carta", link: "/carta" },
    { label: "Encuéntranos", link: "/encuentranos" },
  ];

  return (
    <nav
      className={`
        w-full sticky top-0 z-50 transition-all duration-300
        ${isScrolled ? "bg-neutral-2/70 backdrop-blur-md shadow-md" : "bg-primary-1"}
      `}
    >

      {/* ========================================================= */}
      {/* === NAV MOBILE (< md) — CENTRADO PERFECTO === */}
      {/* ========================================================= */}
      <div className="flex md:hidden items-center w-full px-4 py-2">

        {/* LEFT — HAMBURGER */}
        <div className="w-1/4 flex justify-start">
          <button onClick={() => setIsMobileMenuOpen(p => !p)}>
            <Icon
              icon="mdi:menu"
              className={`w-8 h-8 ${isScrolled ? "text-primary-1" : "text-neutral-2"}`}
            />
          </button>
        </div>

        {/* CENTER — LOGO CENTRADO */}
        <div className="w-2/4 flex justify-center">
          <img
            src={logoMobile}
            alt="Logo Mobile"
            className="h-8 w-auto object-contain"
          />
        </div>

        {/* RIGHT — CTA MINI */}
        <div className="w-1/4 flex justify-end">
          <Button3Mini>Llévalo a casa</Button3Mini>
        </div>

      </div>

      {/* ========================================================= */}
      {/* === NAV DESKTOP (>= md) === */}
      {/* ========================================================= */}
      <div className="hidden md:flex items-center w-full px-12 py-2">

        {/* LOGO DESKTOP */}
        <div className="flex items-center md:w-[18%]">
          <Link to="/">
            <img src={getLogo()} alt="Logo" className="h-12 w-auto object-contain" />
          </Link>
        </div>

        {/* MENÚ */}
        <ul
          className={`
            flex items-center gap-12 flex-none mx-10
            titulo4 transition-colors
            ${isScrolled ? "text-primary-1" : "text-neutral-2"}
          `}
        >
          {menuItems.map((item) => (
            <li key={item.label}>
              <Link to={item.link} className="hover:opacity-80 transition-opacity">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ESPACIADOR FLEXIBLE */}
        <div className="flex-1"></div>

        {/* CTA + ICONOS */}
        <div className="flex items-center gap-4">
          <Button3>Llévalo a casa</Button3>

          <Link to="https://instagram.com" target="_blank">
            <Icon
              icon="mdi:instagram"
              className={`w-8 h-8 ${isScrolled ? "text-primary-1" : "text-neutral-2"}`}
            />
          </Link>

          <Link to="/login">
            <Icon
              icon="mdi:account"
              className={`w-8 h-8 ${isScrolled ? "text-primary-1" : "text-neutral-2"}`}
            />
          </Link>
        </div>

      </div>

      {/* ========================================================= */}
      {/* === MENÚ MOBILE DESPLEGABLE === */}
      {/* ========================================================= */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-primary-1/95 backdrop-blur px-4 py-3 space-y-3">

          {menuItems.map((item) => (
            <Link
              key={item.label}
              to={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block titulo4 text-neutral-2 py-1"
            >
              {item.label}
            </Link>
          ))}

          <hr className="border-neutral-2/40" />

          <Link
            to="/login"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block titulo4 text-neutral-2 py-1"
          >
            Iniciar sesión
          </Link>
        </div>
      )}
    </nav>
  );
};

export default NavTab;
