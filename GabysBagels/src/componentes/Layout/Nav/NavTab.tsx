import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "@iconify/react";
import DeliveryCtaLink from "../Buttons/DeliveryCtaLink";

// LOGOS
import logoNormal       from "../../../public/logos/logo4opuesto.png";
import logoSticky       from "../../../public/logos/logo4sin.png";
import logoMobile       from "../../../public/logos/logo5opuesto.png";
import logoMobileSticky from "../../../public/logos/logo5.png"; // ← asignar ruta del logo sticky mobile

const menuItems = [
  { label: "Sobre Nosotros", anchor: "esencia" },
  { label: "Encuéntranos",   anchor: "encuentranos" },
];

const NavTab = () => {
  const location = useLocation();

  const [isScrolled,       setIsScrolled]       = useState(false);
  const [isMobile,         setIsMobile]         = useState(window.innerWidth < 768);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ── Detectar scroll ──────────────────────────────────────────────────────────
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── Detectar resize ──────────────────────────────────────────────────────────
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ── Cerrar menú al cambiar de ruta ──────────────────────────────────────────
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // ── Logo según estado y dispositivo ────────────────────────────────────────
  const getLogo = () => {
    if (isMobile) return isScrolled ? logoMobileSticky : logoMobile;
    return isScrolled ? logoSticky : logoNormal;
  };

  // ── Handler de anclas en menú móvil ────────────────────────────────────────
  // Cierra el menú primero y, tras el frame de pintado, desplaza suavemente.
  const handleMobileAnchorClick = (anchor: string) => {
    setIsMobileMenuOpen(false);

    // Dejar que React actualice el DOM (menú cerrado) antes de desplazar
    requestAnimationFrame(() => {
      setTimeout(() => {
        const target = document.getElementById(anchor);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 50);
    });
  };

  // ── Clases reutilizables ────────────────────────────────────────────────────
  const iconColor = isScrolled ? "text-primary-1" : "text-neutral-2";

  return (
    <nav
      className={`
        w-full sticky top-0 z-50 transition-all duration-300
        ${isScrolled ? "bg-neutral-2/70 backdrop-blur-md shadow-md" : "bg-primary-1"}
      `}
    >

      {/* ================================================================ */}
      {/* NAV MOBILE (< md)                                                */}
      {/* ================================================================ */}
      <div className="flex md:hidden items-center w-full px-4 py-2">

        {/* IZQUIERDA — HAMBURGUESA */}
        <div className="w-1/4 flex justify-start">
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            <Icon
              icon={isMobileMenuOpen ? "mdi:close" : "mdi:menu"}
              className={`w-8 h-8 ${iconColor}`}
            />
          </button>
        </div>

        {/* CENTRO — LOGO */}
        <div className="w-2/4 flex justify-center">
          <img
            src={getLogo()}
            alt="Gaby's Bagels"
            className="h-8 w-auto object-contain"
          />
        </div>

        {/* DERECHA — CTA MINI */}
        <div className="w-1/4 flex justify-end">
          <DeliveryCtaLink variant="mobile" />
        </div>

      </div>

      {/* ================================================================ */}
      {/* NAV DESKTOP (>= md)                                              */}
      {/* ================================================================ */}
      <div className="hidden md:flex items-center w-full px-12 py-2">

        {/* LOGO */}
        <div className="flex items-center md:w-[18%]">
          <Link to="/">
            <img src={getLogo()} alt="Gaby's Bagels" className="h-12 w-auto object-contain" />
          </Link>
        </div>

        {/* ENLACES */}
        <ul
          className={`
            flex items-center gap-12 flex-none mx-10
            titulo4 transition-colors
            ${isScrolled ? "text-primary-1" : "text-neutral-2"}
          `}
        >
          {menuItems.map((item) => (
            <li key={item.label}>
              <a
                href={`#${item.anchor}`}
                className="hover:opacity-80 transition-opacity"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* ESPACIADOR */}
        <div className="flex-1" />

        {/* CTA + REDES */}
        <div className="flex items-center gap-4">
          <DeliveryCtaLink variant="desktop" />

          <a
            href="https://www.instagram.com/gabysbagels/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Gaby's Bagels"
            className="hover:opacity-80 transition-opacity"
          >
            <Icon icon="mdi:instagram" className={`w-8 h-8 ${iconColor}`} />
          </a>

          <a
            href="https://www.tiktok.com/@gabys.bagels"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok de Gaby's Bagels"
            className="hover:opacity-80 transition-opacity"
          >
            <Icon icon="simple-icons:tiktok" className={`w-7 h-7 mx-0.5 ${iconColor}`} />
          </a>
        </div>

      </div>

      {/* ================================================================ */}
      {/* MENÚ MOBILE DESPLEGABLE                                          */}
      {/* ================================================================ */}
      {isMobileMenuOpen && (
        <div
          className={`
            md:hidden px-4 py-3 space-y-1
            ${isScrolled ? "bg-neutral-2/95" : "bg-primary-1/95"}
            backdrop-blur
          `}
        >
          {menuItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleMobileAnchorClick(item.anchor)}
              className={`
                block w-full text-left titulo4 py-2.5 px-1
                hover:opacity-80 transition-opacity
                ${isScrolled ? "text-primary-1" : "text-neutral-2"}
              `}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

    </nav>
  );
};

export default NavTab;
