// src/routes/adminRoutes.tsx
import { Route, Navigate } from 'react-router-dom';
import PrivateAdminRoute from '../../panel/admin/privateAdmin';
import MasterAdmin from '../../panel/admin/MasterAdmin';


const AdminRoutes = (
  <Route
    path="/admin"
    element={
      <PrivateAdminRoute>
        <MasterAdmin />
      </PrivateAdminRoute>
    }
  >
    {/* /admin -> Bienvenida */}

    {/* Cualquier otra subruta de /admin redirige a usuarios */}
    <Route path="*" element={<Navigate to="usuarios" replace />} />



  </Route>
);

export default AdminRoutes;
