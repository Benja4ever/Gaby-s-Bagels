// src/routes/adminRoutes.tsx
import { lazy, Suspense } from 'react';
import { Route } from 'react-router-dom';
import PrivateAdminRoute from '../../panel/admin/privateAdmin';

// ─── Lazy-loaded: todo el panel admin se descarga SOLO cuando el usuario
//     visita /admin, nunca en la carga inicial pública. ─────────────────────
const MasterAdmin       = lazy(() => import('../../panel/admin/MasterAdmin'));
const Admin             = lazy(() => import('../../panel/admin/sidebar_ventanas/Admin'));
const Usuarios          = lazy(() => import('../../panel/admin/sidebar_ventanas/Usuarios'));
const EdicionHeader     = lazy(() => import('../../panel/admin/sidebar_ventanas/EdicionHeader'));
const EsenciaEdicion    = lazy(() => import('../../panel/admin/sidebar_ventanas/EsenciaEdicion'));
const EncuentranosEdic  = lazy(() => import('../../panel/admin/sidebar_ventanas/EncuentranosEdicion'));
const AlergenosEdicion  = lazy(() => import('../../panel/admin/sidebar_ventanas/AlergenosEdicion'));
const FavoritosEdicion  = lazy(() => import('../../panel/admin/sidebar_ventanas/FavoritosEdicion'));
const Informes          = lazy(() => import('../../panel/admin/sidebar_ventanas/Informes'));

// ─── Spinners de fallback ────────────────────────────────────────────────────

/** Spinner a pantalla completa: se muestra mientras carga el shell del panel */
const PanelSpinner = () => (
  <div className="flex min-h-screen items-center justify-center bg-neutral-1">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#C03137] border-t-transparent" />
  </div>
);

/** Spinner inline: se muestra mientras carga una vista hija dentro del Outlet */
const ContentSpinner = () => (
  <div className="flex items-center justify-center p-12">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#C03137] border-t-transparent" />
  </div>
);

// ─── Rutas ───────────────────────────────────────────────────────────────────

const AdminRoutes = (
  <Route
    path="/admin"
    element={
      <PrivateAdminRoute>
        {/* Suspense externo: cubre la carga inicial del shell (header + sidebar) */}
        <Suspense fallback={<PanelSpinner />}>
          <MasterAdmin />
        </Suspense>
      </PrivateAdminRoute>
    }
  >
    <Route index                        element={<Suspense fallback={<ContentSpinner />}><Admin /></Suspense>} />
    <Route path="usuarios"              element={<Suspense fallback={<ContentSpinner />}><Usuarios /></Suspense>} />
    <Route path="sitio-web/header"      element={<Suspense fallback={<ContentSpinner />}><EdicionHeader /></Suspense>} />
    <Route path="sitio-web/esencia"     element={<Suspense fallback={<ContentSpinner />}><EsenciaEdicion /></Suspense>} />
    <Route path="sitio-web/favoritos"   element={<Suspense fallback={<ContentSpinner />}><FavoritosEdicion /></Suspense>} />
    <Route path="sitio-web/sucursales"  element={<Suspense fallback={<ContentSpinner />}><EncuentranosEdic /></Suspense>} />
    <Route path="sitio-web/alergenos"   element={<Suspense fallback={<ContentSpinner />}><AlergenosEdicion /></Suspense>} />
    <Route path="sitio-web/documentos"  element={<Suspense fallback={<ContentSpinner />}><AlergenosEdicion /></Suspense>} />
    <Route path="informes"              element={<Suspense fallback={<ContentSpinner />}><Informes /></Suspense>} />
  </Route>
);

export default AdminRoutes;
