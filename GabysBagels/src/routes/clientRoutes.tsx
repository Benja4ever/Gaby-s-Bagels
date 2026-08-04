// src/routes/ClientRoutes.tsx
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "../componentes/Layout/ScrollToTop";

// ─── Lazy-loaded: cada ruta pública se descarga solo cuando el usuario la visita
const SplashScreen       = lazy(() => import("../pages/Index"));
const Home               = lazy(() => import("../pages/Home/Home"));
const Register           = lazy(() => import("../pages/Register/Register"));
const NuevaContraseña    = lazy(() => import("../pages/Register/Section/NuevaContraseña"));
const AvisoLegal         = lazy(() => import("../pages/Legal/AvisoLegal"));
const TablaAlergenos     = lazy(() => import("../pages/Legal/TablaAlergenos"));
const CondicionesEnvioVenta = lazy(() => import("../pages/Legal/CondicionesEnvioVenta"));
const PoliticaPrivacidad = lazy(() => import("../pages/Legal/PoliticaPrivacidad"));
const PoliticaCookies    = lazy(() => import("../pages/Legal/PoliticaCookies"));
const FAQ                = lazy(() => import("../pages/Legal/FAQ"));

// ─── Fallback invisible: evita un parpadeo de UI sin añadir peso visual ───────
const NullFallback = () => <div aria-hidden="true" />;

const ClientRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<NullFallback />}>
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
      </Suspense>
    </>
  );
};

export default ClientRoutes;
