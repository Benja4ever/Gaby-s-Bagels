import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ModalCookies from "./ModalCookies";
import {
  getCookieConsent,
  setCookieConsent,
  CookieConsentValue,
} from "./CookiesConsent";

type BannerCookiesProps = {
  /** Se dispara cuando el usuario Acepta/Rechaza (útil si luego quieres inicializar Analytics) */
  onConsentChange?: (value: CookieConsentValue) => void;
};

const BannerCookies = ({ onConsentChange }: BannerCookiesProps) => {
  const [visible, setVisible] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  useEffect(() => {
    const current = getCookieConsent();
    if (current) {
      setVisible(false);
      return;
    }
    setVisible(true);
  }, []);

  const handleAccept = () => {
    setCookieConsent("accepted");
    onConsentChange?.("accepted");
    setVisible(false);
    setShowConfig(false);
  };

  const handleReject = () => {
    setCookieConsent("rejected");
    onConsentChange?.("rejected");
    setVisible(false);
    setShowConfig(false);
  };

  const handleOpenConfig = () => setShowConfig(true);
  const handleCloseConfig = () => setShowConfig(false);

  if (!visible) return null;

  return (
    <>
      {/* Overlay suave */}
      <div className="fixed inset-0 bg-white/10 backdrop-blur-[2px] z-[9998]" />

      {/* Contenedor centrado */}
      <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">
        {/* Card con GLASS */}
        <div
          className="
            relative
            w-full max-w-3xl
            p-0
            rounded-lg
            shadow-lg
            backdrop-blur-md
            bg-white/70
            border border-white/50
          "
        >
          <div className="p-6 sm:p-8">
            <h3 className="text-2xl text-neutral-4 mb-4 font-bold">
              Acerca de las cookies en este sitio
            </h3>

            <div className="text-base leading-relaxed space-y-4 text-neutral-4">
              <p>
                Este sitio, propiedad de{" "}
                <strong className="text-primary-1">Gaby's Bagels</strong>, utiliza cookies
                propias y de terceros que permiten mejorar la usabilidad de
                navegación y recopilar información estadística.
              </p>

              <p>
                Puedes aceptar todas las cookies, rechazarlas o configurar tus
                preferencias. Para más información consulta nuestra{" "}
                <Link
                  to="/politica-cookies"
                  className="underline underline-offset-2 hover:opacity-80 transition-colors"
                >
                  Política de Cookies
                </Link>
                .
              </p>
            </div>

            {/* Botones */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                type="button"
                onClick={handleAccept}
                className="
                  w-full sm:w-auto
                  px-5
                  h-[44px]
                  rounded-[5px]
                  bg-primary-1 text-neutral-1
                  text-sm font-semibold
                  border border-primary-1
                  transition-transform duration-200
                  hover:scale-[1.02]
                "
              >
                Aceptar y navegar
              </button>

              <button
                type="button"
                onClick={handleReject}
                className="
                  w-full sm:w-auto
                  px-5
                  h-[44px]
                  rounded-[5px]
                  bg-primary-1 text-neutral-1
                  text-sm font-semibold
                  border border-primary-1
                  transition-transform duration-200
                  hover:scale-[1.02]
                "
              >
                Rechazar
              </button>

              <button
                type="button"
                onClick={handleOpenConfig}
                className="
                  w-full sm:w-auto
                  px-5
                  h-[44px]
                  rounded-[5px]
                  bg-neutral-2 text-neutral-4
                  text-sm font-semibold
                  border border-neutral-4
                  transition-transform duration-200
                  hover:scale-[1.02]
                "
              >
                Configurar cookies
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Configuración (modal) */}
      {showConfig && (
        <ModalCookies
          onClose={handleCloseConfig}
          onAccept={handleAccept}
          onReject={handleReject}
        />
      )}
    </>
  );
};

export default BannerCookies;