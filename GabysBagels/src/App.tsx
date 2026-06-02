// src/App.tsx
import { HelmetProvider } from 'react-helmet-async';
import { Routes, Route } from 'react-router-dom';

import ClientRoutes from './routes/clientRoutes';         // Rutas públicas/usuarios
import AdminRoutes from './routes/adminRoutes';           // Rutas de administración

function App() {
  return (
    <HelmetProvider>
      <Routes>
        {/* Panel admin: debe ir ANTES del catch-all para que /admin no quede en blanco */}
        {AdminRoutes}

        {/* Rutas públicas y de usuario (con Nav + Footer) */}
        <Route path="/*" element={<ClientRoutes />} />
      </Routes>
    </HelmetProvider>
  );
}

export default App;
