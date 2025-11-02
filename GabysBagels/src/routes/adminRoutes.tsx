// src/routes/adminRoutes.tsx
import { Route } from 'react-router-dom';
import PrivateAdminRoute from '../../panel/admin/privateAdmin';
import MasterAdmin from '../../panel/admin/MasterAdmin';
import Informes from '../../panel/admin/sidebar_ventanas/Informes';
import BriefIniciales from '../../panel/admin/sidebar_ventanas/briefInicial';
import Clientes from '../../panel/admin/sidebar_ventanas/Clientes';
import Empleados from '../../panel/admin/sidebar_ventanas/Empleados';
import Figma from '../../panel/admin/sidebar_ventanas/Figma';
import Agenda from '../../panel/admin/sidebar_ventanas/Agenda';
import PlanesContratados from '../../panel/admin/sidebar_ventanas/PlanesContratados';

const AdminRoutes = (
  <Route
    path="/admin"
    element={
      <PrivateAdminRoute>
        <MasterAdmin />
      </PrivateAdminRoute>
    }
  >
    <Route index element={<Clientes />} />
    <Route path="informes" element={<Informes />} />
    <Route path="clientes" element={<Clientes />} />
    <Route path="empleados" element={<Empleados />} />
    <Route path="brief-inicial" element={<BriefIniciales />} />
    <Route path="figma" element={<Figma />} />
    <Route path="agenda" element={<Agenda />} />
    <Route path="planes-contratados" element={<PlanesContratados />} />
  </Route>
);

export default AdminRoutes;
