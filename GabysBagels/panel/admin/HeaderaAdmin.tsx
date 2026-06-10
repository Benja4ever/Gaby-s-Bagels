import { Link } from "react-router-dom";
import logoAdmin from "../../public/assets/Logos/logo5.png";

// ─── Props ────────────────────────────────────────────────────────────────────

interface HeaderAdminProps {
  onMenuClick: () => void;
}

// ─── Componente ───────────────────────────────────────────────────────────────

const HeaderAdmin = ({ onMenuClick }: HeaderAdminProps) => {
  return (
    <div className="bg-neutral-1 py-3 px-4 shadow-sm flex items-center justify-between md:justify-start gap-3">

      {/* Hamburguesa — solo visible en móvil (< md) */}
      <button
        type="button"
        onClick={onMenuClick}
        className="cursor-pointer md:hidden flex-shrink-0 p-1 text-neutral-3 hover:text-primary-1 transition-colors"
        aria-label="Abrir menú"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="3" y1="6"  x2="21" y2="6"  />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Logo ─ centrado automáticamente en móvil, alineado a la izquierda en desktop */}
      <div className="flex-1 flex items-center justify-center md:justify-start">
        <Link to="/">
          <img
            src={logoAdmin}
            alt="Gaby's Bagels Logo"
            className="h-10 w-auto object-contain hover:opacity-80 transition-opacity"
          />
        </Link>
      </div>

      {/*
        Spacer invisible (mismo ancho que la hamburguesa) para que el logo
        quede perfectamente centrado en móvil mediante el flex justify-center.
      */}
      <div className="w-8 md:hidden flex-shrink-0" aria-hidden="true" />

    </div>
  );
};

export default HeaderAdmin;
