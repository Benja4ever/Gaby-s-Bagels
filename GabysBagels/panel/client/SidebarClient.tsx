// src/componentes/panel/cliente/SidebarCliente.tsx
import { Link } from "react-router-dom";

const SidebarCliente = () => {
  return (
    <aside className="w-64 bg-[#0F172A] text-white p-4 space-y-6">
      <nav className="space-y-4">
        <div>
          <h3 className="text-gray-400 text-xs uppercase mb-2">Mi Panel</h3>
          <ul className="space-y-1">
            <li>
              <Link to="/cliente/inicio" className="block px-4 py-2 rounded hover:bg-[#DEDCFF] hover:text-[#0F172A]">
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/cliente/datos" className="block px-4 py-2 rounded hover:bg-[#DEDCFF] hover:text-[#0F172A]">
                Mis Datos
              </Link>
            </li>
            <li>
              <Link to="/cliente/servicios" className="block px-4 py-2 rounded hover:bg-[#DEDCFF] hover:text-[#0F172A]">
                Mi Servicio
              </Link>
            </li>
            <li>
              <Link to="/cliente/briefs" className="block px-4 py-2 rounded hover:bg-[#DEDCFF] hover:text-[#0F172A]">
                Briefs
              </Link>
            </li>
            <li>
              <Link to="/cliente/figma" className="block px-4 py-2 rounded hover:bg-[#DEDCFF] hover:text-[#0F172A]">
                Diseño Figma
              </Link>
            </li>
            <li>
              <Link to="/cliente/archivos" className="block px-4 py-2 rounded hover:bg-[#DEDCFF] hover:text-[#0F172A]">
                Archivos
              </Link>
            </li>
            <li>
              <Link to="/cliente/facturas" className="block px-4 py-2 rounded hover:bg-[#DEDCFF] hover:text-[#0F172A]">
                Facturas y Pagos
              </Link>
            </li>
            <li>
              <Link to="/cliente/mantenimiento" className="block px-4 py-2 rounded hover:bg-[#DEDCFF] hover:text-[#0F172A]">
                Soporte / Mantenimiento
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  );
};

export default SidebarCliente;
