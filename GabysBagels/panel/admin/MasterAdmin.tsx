import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import HeaderAdmin from './HeaderaAdmin';
import SidebarAdmin from './SidebarAdmin';
import FooterAdmin from './FooterAdmin';

const MasterAdmin = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* Header ─ pasa el callback para abrir el drawer en móvil */}
      <header>
        <HeaderAdmin onMenuClick={() => setSidebarOpen(true)} />
      </header>

      <div className="flex flex-1 min-h-0">

        {/* ── Sidebar Desktop (≥ md) ─────────────────────────────────────────── */}
        <aside className="hidden md:block w-64 flex-shrink-0 bg-primary-1 text-white">
          <SidebarAdmin />
        </aside>

        {/* ── Drawer Overlay Móvil (< md) ────────────────────────────────────── */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-neutral-900/40 backdrop-blur-sm md:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          >
            {/* Panel del drawer: stopPropagation para que el click interno no cierre */}
            <div
              className="absolute inset-y-0 left-0 w-72 bg-primary-1 text-white overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <SidebarAdmin
                onClose={() => setSidebarOpen(false)}
                isDrawer
              />
            </div>
          </div>
        )}

        {/* ── Área de contenido principal ────────────────────────────────────── */}
        <main className="flex-1 min-w-0 bg-neutral-1 flex flex-col">
          <div className="h-10 bg-secondary-2 mb-4" />
          {/*
            - mx-2 en móvil, mx-4 en desktop
            - overflow-x-auto como protección para tablas/formularios anchos
            - min-w-0 evita que el flex item desborde
          */}
          <div className="flex-1 bg-white p-4 shadow rounded mx-2 md:mx-4 overflow-x-auto scrollbar-thin">
            <Outlet />
          </div>
          <footer className="mt-4">
            <FooterAdmin />
          </footer>
        </main>

      </div>
    </div>
  );
};

export default MasterAdmin;
