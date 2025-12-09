// src/routes/ClientRoutes.tsx

import { Routes, Route } from "react-router-dom";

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
import PoliticaPrivacidadLegal from "../pages/Legal/PoliticaPrivacidadLegal";
import PoliticaCookies from "../pages/Legal/PoliticaPrivacidadCookies";
import FAQ from "../pages/Legal/FAQ";

const ClientRoutes = () => {
  return (
    <Routes>
      {/* 🔹 Splash en la ruta raíz */}
      <Route path="/" element={<SplashScreen />} />

      {/* 🔹 Home real */}
      <Route path="/home" element={<Home />} />

      {/* Registro */}
      <Route path="/register" element={<Register />} />
      <Route path="/nueva-contraseña" element={<NuevaContraseña />} />

      {/* Páginas legales */}
      <Route path="/alergenos" element={<TablaAlergenos />} />
      <Route path="/condiciones-envio-venta" element={<CondicionesEnvioVenta />} />
      <Route path="/privacidad-legal" element={<PoliticaPrivacidadLegal />} />
      <Route path="/cookies" element={<PoliticaCookies />} />
      <Route path="/faq" element={<FAQ />} />
    </Routes>
  );
};

export default ClientRoutes;
