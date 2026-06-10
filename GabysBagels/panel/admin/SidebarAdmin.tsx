import { useState } from "react";
import { NavLink } from "react-router-dom";

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface SidebarAdminProps {
  /** Callback para cerrar el drawer (solo en modo móvil) */
  onClose?: () => void;
  /** true cuando se usa dentro del drawer flotante móvil */
  isDrawer?: boolean;
}

type SeccionId = "usuarios" | "sitio-web" | "documentacion" | "operaciones";

// ─── Subcomponente: Chevron ───────────────────────────────────────────────────

const Chevron = ({ open }: { open: boolean }) => (
  <svg
    className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 md:hidden ${open ? "rotate-180" : "rotate-0"}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

// ─── Componente ───────────────────────────────────────────────────────────────

const SidebarAdmin = ({ onClose, isDrawer = false }: SidebarAdminProps) => {
  const activeClass = "bg-[#F4EFE4] text-[#050316]";
  const baseLink    = "block px-4 py-2 rounded hover:bg-[#F4EFE4] hover:text-[#050316] transition-colors duration-200 text-sm";

  // Acordeón exclusivo: solo una sección abierta a la vez.
  // En desktop (md:), las ul siempre son visibles vía `md:block`.
  const [seccionAbierta, setSeccionAbierta] = useState<SeccionId | null>("usuarios");

  const toggleSeccion = (id: SeccionId) => {
    setSeccionAbierta((prev) => (prev === id ? null : id));
  };

  // Cierra el drawer al navegar en móvil (para links activos)
  const onNavClick = () => {
    if (isDrawer && onClose) onClose();
  };

  // Links deshabilitados: solo previene navegación, no cierra drawer
  const handleDisabled = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
  };

  // Cabecera de cada sección del acordeón
  const SeccionHeader = ({
    id,
    label,
  }: {
    id: SeccionId;
    label: string;
  }) => (
    <button
      type="button"
      onClick={() => toggleSeccion(id)}
      className="cursor-pointer md:cursor-default w-full flex items-center justify-between px-1 py-1.5 text-left group"
      aria-expanded={seccionAbierta === id}
    >
      <h3 className="text-neutral-3/80 text-xs uppercase tracking-wider font-semibold group-hover:text-neutral-3 transition-colors md:text-neutral-3">
        {label}
      </h3>
      <Chevron open={seccionAbierta === id} />
    </button>
  );

  // Contenedor colapsable de items: oculto en móvil si no está abierto,
  // siempre visible en desktop gracias a `md:block`.
  const ItemList = ({
    id,
    children,
  }: {
    id: SeccionId;
    children: React.ReactNode;
  }) => (
    <ul
      className={`space-y-0.5 mt-0.5 overflow-hidden transition-all duration-200 ${
        seccionAbierta === id ? "block" : "hidden"
      } md:block`}
    >
      {children}
    </ul>
  );

  return (
    <aside className="w-full bg-primary-1 text-white flex flex-col min-h-screen">

      {/* Cabecera del drawer (solo visible en modo drawer móvil) */}
      {isDrawer && (
        <div className="flex items-center justify-between px-4 py-4 border-b border-white/20 flex-shrink-0">
          <span className="text-white text-sm font-bold uppercase tracking-wide">
            Panel de Administración
          </span>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-white/70 hover:text-white transition-colors p-1"
            aria-label="Cerrar menú"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6"  x2="6"  y2="18" />
              <line x1="6"  y1="6"  x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}

      {/* Navegación */}
      <nav className="flex-1 p-4 space-y-3 overflow-y-auto">

        {/* ── GESTIÓN DE USUARIOS ────────────────────────────────────────────── */}
        <div>
          <SeccionHeader id="usuarios" label="Gestión de Usuarios" />
          <ItemList id="usuarios">
            <li>
              <NavLink
                to="/admin/usuarios"
                onClick={onNavClick}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : baseLink
                }
              >
                Usuarios y Permisos
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/control-horario"
                onClick={handleDisabled}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : `${baseLink} opacity-50`
                }
              >
                Control Horario / Horas
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/auditoria"
                onClick={handleDisabled}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : `${baseLink} opacity-50`
                }
              >
                Auditoría de Sistema
              </NavLink>
            </li>
          </ItemList>
        </div>

        {/* ── SITIO WEB ──────────────────────────────────────────────────────── */}
        <div>
          <SeccionHeader id="sitio-web" label="Sitio Web" />
          <ItemList id="sitio-web">
            <li>
              <NavLink
                to="/admin/sitio-web/header"
                onClick={onNavClick}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : baseLink
                }
              >
                Edición del Header
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/sitio-web/esencia"
                onClick={onNavClick}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : baseLink
                }
              >
                Nuestra Esencia
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/sitio-web/favoritos"
                onClick={onNavClick}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : baseLink
                }
              >
                Carrusel de Favoritos
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/sitio-web/sucursales"
                onClick={onNavClick}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : baseLink
                }
              >
                Sucursales y Locales
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/sitio-web/alergenos"
                onClick={onNavClick}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : baseLink
                }
              >
                Documentos y Alérgenos
              </NavLink>
            </li>
          </ItemList>
        </div>

        {/* ── DOCUMENTACIÓN INTERNA ──────────────────────────────────────────── */}
        <div>
          <SeccionHeader id="documentacion" label="Documentación Interna" />
          <ItemList id="documentacion">
            <li>
              <NavLink
                to="/admin/informes"
                onClick={onNavClick}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : baseLink
                }
              >
                Informes Internos
              </NavLink>
            </li>
          </ItemList>
        </div>

        {/* ── OPERACIONES / NEGOCIO ──────────────────────────────────────────── */}
        <div>
          <SeccionHeader id="operaciones" label="Operaciones / Negocio" />
          <ItemList id="operaciones">
            <li>
              <NavLink
                to="/admin/operaciones/carta"
                onClick={handleDisabled}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : `${baseLink} opacity-50`
                }
              >
                Menú Digital / La Carta
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/operaciones/pedidos"
                onClick={handleDisabled}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : `${baseLink} opacity-50`
                }
              >
                Gestión de Pedidos
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/operaciones/inventario"
                onClick={handleDisabled}
                className={({ isActive }) =>
                  isActive ? `${baseLink} ${activeClass}` : `${baseLink} opacity-50`
                }
              >
                Inventario de Almacén
              </NavLink>
            </li>
          </ItemList>
        </div>

      </nav>
    </aside>
  );
};

export default SidebarAdmin;
