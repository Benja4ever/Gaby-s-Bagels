// src/routes/ClientRoutes.tsx

import { Routes, Route, Navigate } from "react-router-dom";

// Pantalla inicial (Splash)
import SplashScreen from "../pages/Index";

// Home 
import Home from "../pages/Home/Home";

// Registro
import Register from "../pages/Register/Register";
import NuevaContraseña from "../pages/Register/Section/NuevaContraseña";

// Páginas legales
import TablaAlergenos from "../pages/Legal/TablaAlergenos";
import CondicionesEnvioVenta from "../pages/Legal/CondicionesEnvioVenta";
import PoliticaPrivacidad from "../pages/Legal/PoliticaPrivacidad";
import PoliticaCookies from "../pages/Legal/PoliticaCookies";
import FAQ from "../pages/Legal/FAQ";
import AvisoLegal from "../pages/Legal/AvisoLegal";
import ScrollToTop from "../componentes/Layout/ScrollToTop";

const ClientRoutes = () => {
  return (
    <>
    <ScrollToTop />
    <Routes>
      {/* 🔹 Splash en la ruta raíz */}
      <Route path="/" element={<SplashScreen />} />

      {/* 🔹 Home real */}
      <Route path="/home" element={<Home />} />

      {/* Registro */}
      <Route path="/register" element={<Register />} />
      <Route path="/nueva-contraseña" element={<NuevaContraseña />} />
      <Route path="/nueva-contrasena" element={<Navigate to="/nueva-contraseña" replace />} />

      {/* Páginas legales */}
      <Route path="/aviso-legal" element={<AvisoLegal />} />
      <Route path="/tabla-alergenos" element={<TablaAlergenos />} />
      <Route path="/alergenos" element={<Navigate to="/tabla-alergenos" replace />} />
      <Route path="/condiciones-envio-venta" element={<CondicionesEnvioVenta />} />
      <Route path="/politica-privacidad" element={<PoliticaPrivacidad />} />
      <Route path="/privacidad-legal" element={<Navigate to="/politica-privacidad" replace />} />
      <Route path="/politica-cookies" element={<PoliticaCookies />} />
      <Route path="/cookies" element={<Navigate to="/politica-cookies" replace />} />
      <Route path="/faq" element={<FAQ />} />
    </Routes>
    </>
  );
};

export default ClientRoutes;
