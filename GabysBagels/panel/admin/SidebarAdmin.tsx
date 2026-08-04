import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useUser } from "../../src/context/UserContext";
import type { UserRole } from "../../src/context/UserContext";

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface SidebarAdminProps {
  /** Callback para cerrar el drawer (solo en modo móvil) */
  onClose?: () => void;
  /** true cuando se usa dentro del drawer flotante móvil */
  isDrawer?: boolean;
}

type SeccionId = "usuarios" | "sitio-web" | "documentacion" | "operaciones" | "empleados";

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
  const { user } = useUser();
  const rol: UserRole | undefined = user?.rol;

  const esSuperadmin = rol === "superadmin";
  const esTecnico    = rol === "tecnico";
  const esAdmin      = rol === "admin";
  const esEmpleado   = rol === "empleado";

  const activeClass = "bg-[#F4EFE4] text-[#050316]";
  const baseLink    = "block px-4 py-2 rounded hover:bg-[#F4EFE4] hover:text-[#050316] transition-colors duration-200 text-sm";

  const seccionInicial: SeccionId = esEmpleado ? "empleados" : "sitio-web";
  const [seccionAbierta, setSeccionAbierta] = useState<SeccionId | null>(seccionInicial);

  const toggleSeccion = (id: SeccionId) => {
    setSeccionAbierta((prev) => (prev === id ? null : id));
  };

  const onNavClick = () => {
    if (isDrawer && onClose) onClose();
  };

  const handleDisabled = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
  };

  const restrictedLinkClass = `${baseLink} opacity-50 cursor-not-allowed hover:bg-transparent hover:text-white flex items-center gap-2`;

  const RestrictedItem = ({ label }: { label: string }) => (
    <a
      href="#"
      onClick={handleDisabled}
      className={restrictedLinkClass}
      aria-disabled="true"
    >
      <Icon icon="hi2:lock-closed" width={14} className="flex-shrink-0 text-white/60" />
      <span className="flex-1">{label}</span>
      <span className="text-[10px] uppercase tracking-wide text-white/40 hidden sm:inline">
        Acceso Restringido
      </span>
    </a>
  );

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

  const navLinkProps = (to: string, enabled = true) => ({
    to,
    onClick: enabled ? onNavClick : handleDisabled,
    className: ({ isActive }: { isActive: boolean }) =>
      isActive && enabled
        ? `${baseLink} ${activeClass}`
        : enabled
          ? baseLink
          : `${baseLink} opacity-50`,
  });

  const muestraModulosAdmin = !esEmpleado;
  const muestraUsuarios     = muestraModulosAdmin;
  const muestraSitioWeb     = muestraModulosAdmin && (esSuperadmin || esTecnico || esAdmin);
  const muestraDocumentacion = muestraModulosAdmin && (esSuperadmin || esTecnico || esAdmin);
  const muestraOperaciones  = muestraModulosAdmin && (esSuperadmin || esAdmin);

  const usuariosBloqueado     = esTecnico || esAdmin;
  const controlHorarioBloqueado = !esSuperadmin;
  const auditoriaBloqueada    = esAdmin;
  const auditoriaHabilitada   = esSuperadmin || esTecnico;

  return (
    <aside className="w-full bg-primary-1 text-white flex flex-col min-h-screen">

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

      <nav className="flex-1 p-4 space-y-3 overflow-y-auto">

        {/* ── GESTIÓN DE USUARIOS ────────────────────────────────────────────── */}
        {muestraUsuarios && (
          <div>
            <SeccionHeader id="usuarios" label="Gestión de Usuarios" />
            <ItemList id="usuarios">
              <li>
                {usuariosBloqueado ? (
                  <RestrictedItem label="Usuarios y Permisos" />
                ) : (
                  <NavLink {...navLinkProps("/admin/usuarios")}>
                    Usuarios y Permisos
                  </NavLink>
                )}
              </li>
              <li>
                {controlHorarioBloqueado ? (
                  <RestrictedItem label="Control Horario / Horas" />
                ) : (
                  <NavLink {...navLinkProps("/admin/control-horario", false)}>
                    Control Horario / Horas
                  </NavLink>
                )}
              </li>
              <li>
                {auditoriaBloqueada ? (
                  <RestrictedItem label="Auditoría de Sistema" />
                ) : (
                  <NavLink {...navLinkProps("/admin/auditoria", auditoriaHabilitada)}>
                    Auditoría de Sistema
                  </NavLink>
                )}
              </li>
            </ItemList>
          </div>
        )}

        {/* ── SITIO WEB ──────────────────────────────────────────────────────── */}
        {muestraSitioWeb && (
          <div>
            <SeccionHeader id="sitio-web" label="Sitio Web" />
            <ItemList id="sitio-web">
              <li>
                <NavLink {...navLinkProps("/admin/sitio-web/header")}>
                  Edición del Header
                </NavLink>
              </li>
              <li>
                <NavLink {...navLinkProps("/admin/sitio-web/esencia")}>
                  Nuestra Esencia
                </NavLink>
              </li>
              <li>
                <NavLink {...navLinkProps("/admin/sitio-web/favoritos")}>
                  Carrusel de Favoritos
                </NavLink>
              </li>
              <li>
                <NavLink {...navLinkProps("/admin/sitio-web/sucursales")}>
                  Sucursales y Locales
                </NavLink>
              </li>
              <li>
                <NavLink {...navLinkProps("/admin/sitio-web/alergenos")}>
                  Documentos y Alérgenos
                </NavLink>
              </li>
            </ItemList>
          </div>
        )}

        {/* ── DOCUMENTACIÓN INTERNA ──────────────────────────────────────────── */}
        {muestraDocumentacion && (
          <div>
            <SeccionHeader id="documentacion" label="Documentación Interna" />
            <ItemList id="documentacion">
              <li>
                <NavLink {...navLinkProps("/admin/informes")}>
                  Informes Internos
                </NavLink>
              </li>
            </ItemList>
          </div>
        )}

        {/* ── OPERACIONES / NEGOCIO ──────────────────────────────────────────── */}
        {muestraOperaciones && (
          <div>
            <SeccionHeader id="operaciones" label="Operaciones / Negocio" />
            <ItemList id="operaciones">
              <li>
                <NavLink {...navLinkProps("/admin/operaciones/carta", false)}>
                  Menú Digital / La Carta
                </NavLink>
              </li>
              <li>
                <NavLink {...navLinkProps("/admin/operaciones/pedidos", false)}>
                  Gestión de Pedidos
                </NavLink>
              </li>
              <li>
                <NavLink {...navLinkProps("/admin/operaciones/inventario", false)}>
                  Inventario de Almacén
                </NavLink>
              </li>
            </ItemList>
          </div>
        )}

        {/* ── ÁREA DE EMPLEADOS ──────────────────────────────────────────────── */}
        {esEmpleado && (
          <div>
            <SeccionHeader id="empleados" label="Área de Empleados" />
            <ItemList id="empleados">
              <li>
                <span className={`${baseLink} opacity-50 cursor-not-allowed flex items-center gap-2 hover:bg-transparent hover:text-white`}>
                  <Icon icon="hi2:clock" width={14} className="flex-shrink-0 text-white/60" />
                  <span>Fichaje y Tareas</span>
                  <span className="text-[10px] text-white/40 ml-auto">(Habilitado próximamente)</span>
                </span>
              </li>
            </ItemList>
          </div>
        )}

      </nav>
    </aside>
  );
};

export default SidebarAdmin;
