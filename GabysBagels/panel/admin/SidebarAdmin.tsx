import { NavLink } from "react-router-dom";

const SidebarAdmin = () => {
  const activeClass = "bg-[#F4EFE4] text-[#050316]";
  const baseClass = "block px-4 py-2 rounded hover:bg-[#F4EFE4] hover:text-[#050316] transition-colors duration-200";

  // Función manejadora para bloquear la navegación de los módulos en desarrollo
  const handleDisabledClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
  };

  return (
    <aside className="w-64 bg-primary-1 text-white p-4 space-y-6 min-h-screen flex-shrink-0">
      <nav className="space-y-4">
        
        {/* BLOQUE: GESTIÓN DE USUARIOS */}
        <div>
          <h3 className="text-neutral-3 text-xs uppercase mb-2">Gestión de Usuarios</h3>
          <ul className="space-y-1">
            <li>
              <NavLink 
                to="/admin/usuarios" 
                className={({ isActive }) => isActive ? `${baseClass} ${activeClass}` : baseClass}
              >
                Usuarios y Permisos
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/admin/control-horario" 
                onClick={handleDisabledClick}
                className={({ isActive }) => isActive ? `${baseClass} ${activeClass}` : baseClass}
              >
                Control Horario / Horas
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/admin/auditoria" 
                onClick={handleDisabledClick}
                className={({ isActive }) => isActive ? `${baseClass} ${activeClass}` : baseClass}
              >
                Auditoría de Sistema
              </NavLink>
            </li>
          </ul>
        </div>

        {/* BLOQUE: SITIO WEB */}
        <div>
          <h3 className="text-neutral-3 text-xs uppercase mb-2">Sitio Web</h3>
          <ul className="space-y-1">
            <li>
              <NavLink
                to="/admin/sitio-web/header"
                className={({ isActive }) => isActive ? `${baseClass} ${activeClass}` : baseClass}
              >
                Edición del Header
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/admin/sitio-web/esencia" 
                className={({ isActive }) => isActive ? `${baseClass} ${activeClass}` : baseClass}
              >
                Nuestra Esencia
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/admin/sitio-web/favoritos" 
                onClick={handleDisabledClick}
                className={({ isActive }) => isActive ? `${baseClass} ${activeClass}` : baseClass}
              >
                Carrusel de Favoritos
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/admin/sitio-web/sucursales" 
                className={({ isActive }) => isActive ? `${baseClass} ${activeClass}` : baseClass}
              >
                Sucursales y Locales
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/admin/sitio-web/alergenos" 
                className={({ isActive }) => isActive ? `${baseClass} ${activeClass}` : baseClass}
              >
                Documentos y Alérgenos
              </NavLink>
            </li>
          </ul>
        </div>

        {/* BLOQUE: OPERACIONES / NEGOCIO */}
        <div>
          <h3 className="text-neutral-3 text-xs uppercase mb-2">Operaciones / Negocio</h3>
          <ul className="space-y-1">
            <li>
              <NavLink 
                to="/admin/operaciones/carta" 
                onClick={handleDisabledClick}
                className={({ isActive }) => isActive ? `${baseClass} ${activeClass}` : baseClass}
              >
                Menú Digital / La Carta
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/admin/operaciones/pedidos" 
                onClick={handleDisabledClick}
                className={({ isActive }) => isActive ? `${baseClass} ${activeClass}` : baseClass}
              >
                Gestión de Pedidos
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/admin/operaciones/inventario" 
                onClick={handleDisabledClick}
                className={({ isActive }) => isActive ? `${baseClass} ${activeClass}` : baseClass}
              >
                Inventario de Almacén
              </NavLink>
            </li>
          </ul>
        </div>

      </nav>
    </aside>
  );
};

export default SidebarAdmin;