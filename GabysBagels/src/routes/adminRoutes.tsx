// src/routes/adminRoutes.tsx
import { Route } from 'react-router-dom';
import PrivateAdminRoute from '../../panel/admin/privateAdmin';
import MasterAdmin from '../../panel/admin/MasterAdmin';

import Admin                from '../../panel/admin/sidebar_ventanas/Admin';
import Usuarios             from '../../panel/admin/sidebar_ventanas/Usuarios';
import EdicionHeader        from '../../panel/admin/sidebar_ventanas/EdicionHeader';
import EsenciaEdicion       from '../../panel/admin/sidebar_ventanas/EsenciaEdicion';
import EncuentranosEdicion  from '../../panel/admin/sidebar_ventanas/EncuentranosEdicion';
import AlergenosEdicion     from '../../panel/admin/sidebar_ventanas/AlergenosEdicion';
import FavoritosEdicion    from '../../panel/admin/sidebar_ventanas/FavoritosEdicion';

const AdminRoutes = (
  <Route
    path="/admin"
    element={
      <PrivateAdminRoute>
        <MasterAdmin />
      </PrivateAdminRoute>
    }
  >
    <Route index element={<Admin />} />
    <Route path="usuarios"                element={<Usuarios />} />
    <Route path="sitio-web/header"        element={<EdicionHeader />} />
    <Route path="sitio-web/esencia"       element={<EsenciaEdicion />} />
    <Route path="sitio-web/favoritos"     element={<FavoritosEdicion />} />
    <Route path="sitio-web/sucursales"    element={<EncuentranosEdicion />} />
    <Route path="sitio-web/alergenos"     element={<AlergenosEdicion />} />
    <Route path="sitio-web/documentos"    element={<AlergenosEdicion />} />

  </Route>
);

export default AdminRoutes;