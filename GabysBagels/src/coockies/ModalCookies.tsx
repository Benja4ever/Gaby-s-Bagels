import { Link } from "react-router-dom";

type ModalCookiesProps = {
  onClose: () => void;
  onAccept: () => void;
  onReject: () => void;
};

const actionBtnBase = `
  w-full sm:w-auto
  px-5
  h-[44px]
  rounded-[5px]
  text-sm font-semibold
  transition-transform duration-200
  hover:scale-[1.02]
`;

const ModalCookies = ({ onClose, onAccept, onReject }: ModalCookiesProps) => {
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center px-4 py-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal — altura limitada + layout en columna */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookies-config-title"
        className="
          relative w-full max-w-2xl max-h-[90vh] sm:max-h-[85vh]
          flex flex-col bg-white border border-neutral-2 shadow-xl rounded-md overflow-hidden
        "
      >
        {/* Encabezado fijo */}
        <div className="flex-shrink-0 flex items-start justify-between gap-4 p-6 sm:p-8 pb-4">
          <h3
            id="cookies-config-title"
            className="text-xl sm:text-2xl font-bold text-neutral-4"
          >
            Configuración de cookies
          </h3>

          <button
            type="button"
            onClick={onClose}
            className="text-neutral-4 hover:opacity-70 transition-opacity font-semibold text-xl flex-shrink-0"
            aria-label="Cerrar configuración de cookies"
          >
            ✕
          </button>
        </div>

        {/* Contenido desplazable */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 pr-2 pb-2 text-neutral-4">
          <div className="space-y-4 text-base leading-relaxed">
            <p>
              En <strong className="font-semibold">Gaby&apos;s Bagels</strong>{" "}
              utilizamos cookies para garantizar el funcionamiento básico del
              sitio y, si lo autorizas, para realizar mediciones anónimas de
              uso (cookies de análisis).
            </p>

            <div className="space-y-2">
              <p className="font-semibold">
                Tipos de cookies que pueden utilizarse:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Cookies técnicas (necesarias):</strong> permiten el
                  funcionamiento correcto de la web.
                </li>
                <li>
                  <strong>Cookies de análisis (opcionales):</strong> nos ayudan
                  a entender el uso del sitio para mejorar contenidos y
                  navegación.
                </li>
              </ul>
            </div>

            <p>
              Puedes cambiar tu elección en cualquier momento. Para más
              información consulta nuestra{" "}
              <Link
                to="/politica-cookies"
                className="underline underline-offset-2 hover:opacity-80 transition-colors"
              >
                Política de Cookies
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Botones fijos inferiores */}
        <div className="flex-shrink-0 p-6 sm:p-8 pt-4 border-t border-neutral-2/40 bg-white">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onAccept}
              className={`
                ${actionBtnBase}
                bg-primary-1 text-neutral-1 border border-primary-1
              `}
            >
              Aceptar
            </button>

            <button
              type="button"
              onClick={onReject}
              className={`
                ${actionBtnBase}
                bg-primary-1 text-neutral-1 border border-primary-1
              `}
            >
              Rechazar
            </button>

            <button
              type="button"
              onClick={onClose}
              className={`
                ${actionBtnBase}
                bg-[#F4EFE4] text-[#050316] border border-[#050316]
              `}
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalCookies;
