import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";

// DECLARACIÓN DE IMÁGENES DE DELIVERY (Configura aquí tus rutas exactas)
const GLOVO_LOGO = "/assets/iconos/globo.png";
const UBER_LOGO = "/assets/iconos/uber.png";
const JUSTEAT_LOGO = "/assets/iconos/justeat.png";

// ARRAY DE SUCURSALES: Pensado para escalar sumando nuevos objetos desde el panel
const SUCURSALES_DATA = [
  {
    id: 1,
    pestanaLabel: "Hortaleza",
    direccion: "C/ Hortaleza 67, 28004, Madrid",
    horarioSemana: "De Lunes a Viernes de 08:00 a 22:30",
    horarioFinde: "Sábados y Domingos de 09:30 a 22:30",
    // Mapa incrustado original
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3036.654021197671!2d-3.7016379236494285!3d40.42521897144233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4228fa3b8c03ef%3A0x8508ea044b947304!2sC.%20de%20Hortaleza%2C%2067%2C%20Centro%2C%2028004%20Madrid!5e0!3m2!1ses!2ses!4v1716824523456!5m2!1ses!2ses"
  },
  {
    id: 2,
    pestanaLabel: "General Pardiñas",
    direccion: "C/ General Pardiñas 61, 28006, Madrid",
    horarioSemana: "De Lunes a Viernes de 08:30 a 17:30",
    horarioFinde: "Sábados y Domingos de 09:30 a 18:00",
    // Conversión a formato embed de la URL compartida
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3036.353272481024!2d-3.6809002!3d40.4318873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4228bf22782937%3A0xc8aa64b6c2474659!2sC.%20del%20Gral.%20Pardi%C3%B1as%2C%2061%2C%20Salamanca%2C%2028006%20Madrid!5e0!3m2!1ses!2ses!4v1716825000000!5m2!1ses!2ses"
  }
];

const Encuentranos = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(0);
  const [shouldAnimateDelivery, setShouldAnimateDelivery] = useState(false);

  const deliveryRef = useRef<HTMLDivElement>(null);
  const deliveryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goGlovo = () => window.open("https://glovoapp.com/es/es/madrid/stores/gabys-bagels-madrid", "_blank");
  const goUberEats = () => window.open("https://www.ubereats.com/es-en/store/gaby-s-bagels/Z2lkCUP0U2ytGS8Zj6KK0g?msockid=25833d97282368782f492b9729546972", "_blank");
  const goJustEat = () => window.open("https://www.just-eat.es/restaurants-gabys-bagels-madrid/menu?utm_campaignid=710808393&msclkid=2317e1876b621d2299348b9e6b7cb5f6&utm_source=bing&utm_medium=cpc&utm_campaign=CM_S_B_ESP_ES_%5BGROC%5D_%5BENGM%5D_INDIE_Bakery+%26+Sweets_%7EEM8Bl%7E_Madrid_1005493&utm_term=Gaby%27s+Bagels&utm_content=S_ESP_ES_%5BGROC%5D_%5BENGM%5D_INDIE_Bakery+%26+Sweets_%7EEM8Bl%7E_Madrid_JE%3AES%3A99879_Gaby%27s+Bagels", "_blank");

  // Resaltado contextual al llegar con state.action === "delivery"
  useEffect(() => {
    const navState = location.state as { action?: string } | null;
    if (navState?.action !== "delivery") return;

    if (deliveryTimerRef.current) clearTimeout(deliveryTimerRef.current);

    requestAnimationFrame(() => {
      setTimeout(() => {
        deliveryRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        setShouldAnimateDelivery(true);

        deliveryTimerRef.current = setTimeout(() => {
          setShouldAnimateDelivery(false);
          window.history.replaceState({}, document.title);
        }, 3000);
      }, 120);
    });

    return () => {
      if (deliveryTimerRef.current) clearTimeout(deliveryTimerRef.current);
    };
  }, [location]);

  const currentLocal = SUCURSALES_DATA[activeTab];

  return (
    <section id="encuentranos" className="w-full bg-neutral-1 py-20 flex justify-center overflow-hidden">
      <div className="w-[80%] max-w-6xl flex flex-col md:flex-row items-start gap-12">
        
        {/* ========================================================= */}
        {/* === BLOQUE IZQUIERDO – 40% (CONTROL Y DATOS) === */}
        {/* ========================================================= */}
        <div className="md:w-[40%] w-full flex flex-col gap-6">
          <h2 className="titulo2 text-primary-1">ENCUÉNTRANOS</h2>

          {/* SELECTOR DE PESTAÑAS (TABS) - ESCALABLE RECTO */}
          <div className="flex flex-wrap gap-2 border-b border-neutral-3/30 pb-3">
            {SUCURSALES_DATA.map((sucursal, index) => (
              <button
                key={sucursal.id}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 border rounded-none ${
                  activeTab === index
                    ? "bg-primary-1 text-neutral-1 border-primary-1 font-bold shadow-xs"
                    : "bg-transparent text-neutral-4 border-neutral-3/50 hover:border-neutral-4"
                }`}
              >
                {sucursal.pestanaLabel}
              </button>
            ))}
          </div>

          {/* CONTENEDOR DINÁMICO CON ANIMACIÓN AL CAMBIAR DE SUCURSAL */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-5 min-h-[180px]"
            >
              <div>
                <p className="titulo3 text-neutral-4">¿Dónde estamos?</p>
                <p className="parrafo text-neutral-4 mt-1">
                  {currentLocal.direccion}
                </p>
              </div>

              <div>
                <p className="titulo3 text-neutral-4">Nuestro Horario</p>
                <p className="parrafo text-neutral-4 mt-1.5 whitespace-pre-line">
                  {currentLocal.horarioSemana} <br />
                  {currentLocal.horarioFinde}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* SECCIÓN UNIFICADA DE DELIVERY INTEGRADO */}
          <div className="flex flex-col gap-3 mt-4 border-t border-neutral-3/20 pt-5">
            <p className="titulo3 text-secondary-1">Pídelo a casa</p>
            
            <motion.div
              ref={deliveryRef}
              className="flex items-center gap-6 mt-1"
              animate={
                shouldAnimateDelivery
                  ? { scale: [1, 1.05, 1, 1.05, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 1.5, ease: "easeInOut" }}
            >
              {/* LOGO GLOVO */}
              <img
                src={GLOVO_LOGO}
                alt="Pedir en Glovo"
                width={64}
                height={64}
                loading="lazy"
                className="w-16 h-auto cursor-pointer hover:scale-110 active:scale-95 transition-transform duration-300"
                onClick={goGlovo}
              />

              {/* LOGO UBER EATS */}
              <img
                src={UBER_LOGO}
                alt="Pedir en Uber Eats"
                width={64}
                height={22}
                loading="lazy"
                className="w-16 h-auto cursor-pointer hover:scale-110 active:scale-95 transition-transform duration-300"
                onClick={goUberEats}
              />

              {/* LOGO JUST EAT */}
              <img
                src={JUSTEAT_LOGO}
                alt="Pedir en Just Eat"
                width={64}
                height={22}
                loading="lazy"
                className="w-16 h-auto cursor-pointer hover:scale-110 active:scale-95 transition-transform duration-300"
                onClick={goJustEat}
              />
            </motion.div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* === BLOQUE DERECHO – 60% (IFRAME DEL MAPA DINÁMICO) === */}
        {/* ========================================================= */}
        <motion.div
          className="md:w-[60%] w-full rounded-none overflow-hidden shadow-lg border border-neutral-3/20"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-full h-[430px] overflow-hidden relative bg-neutral-2/40">
            {/* El iframe lee dinámicamente la propiedad mapEmbedUrl del local seleccionado */}
            <iframe
              src={currentLocal.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{
                border: 0,
                transition: "transform 6s ease-out",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="hover:scale-105 transition-transform duration-700"
            ></iframe>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Encuentranos;