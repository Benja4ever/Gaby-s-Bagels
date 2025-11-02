// src/App.tsx
import { HelmetProvider } from 'react-helmet-async';
import { Routes, Route } from 'react-router-dom';

import ClientRoutes from './routes/clientRoutes';         // Rutas públicas/usuarios
import AdminRoutes from './routes/adminRoutes';           // Rutas de administración

function App() {
  return (
    <HelmetProvider>
      <Routes>
        {/* Rutas públicas y de usuario (con Nav + Footer) */}
        <Route path="/*" element={<ClientRoutes />} />

        {/* Rutas del panel de administración */}
        {AdminRoutes}
      </Routes>
    </HelmetProvider>
  );
}

export default App;
