import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const FAVORITOS_PRODUCTS = [
  {
    id: 1,
    nombre: "Toscana",
    imagenLimpia: "/assets/bagels/1.webp",
    imagenDescripcion: "/assets/bagels/2.webp",
  },
  {
    id: 2,
    nombre: "New York",
    imagenLimpia: "/assets/bagels/4.webp",
    imagenDescripcion: "/assets/bagels/3.webp",
  },
  {
    id: 3,
    nombre: "Salmon Cream",
    imagenLimpia: "/assets/bagels/6.webp",
    imagenDescripcion: "/assets/bagels/5.webp",
  },
  {
    id: 4,
    nombre: "Veggie Pesto",
    imagenLimpia: "/assets/bagels/8.webp",
    imagenDescripcion: "/assets/bagels/7.webp",
  },
];

const AUTOPLAY_INTERVAL = 4500;

const Carta3 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // --- CONTROL DEL AUTOPLAY ---
  const startAutoplay = () => {
    stopAutoplay();
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FAVORITOS_PRODUCTS.length);
    }, AUTOPLAY_INTERVAL);
  };

  const stopAutoplay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, []);

  // --- CONTROLES MANUALES ---
  const handlePrev = () => {
    stopAutoplay();
    setActiveIndex((prev) => (prev === 0 ? FAVORITOS_PRODUCTS.length - 1 : prev - 1));
    startAutoplay();
  };

  const handleNext = () => {
    stopAutoplay();
    setActiveIndex((prev) => (prev + 1) % FAVORITOS_PRODUCTS.length);
    startAutoplay();
  };

  return (
    <section id="favoritos" className="w-full min-h-screen bg-neutral-1 flex flex-col justify-center items-center py-16 md:py-24 overflow-hidden">
      
      {/* CONTENEDOR INTERNO ESTRUCTURAL */}
      <div className="w-[85%] max-w-6xl flex flex-col gap-8 md:gap-14">
        
        {/* TÍTULO DE LA SECCIÓN */}
        <motion.h2 
          className="titulo2 text-primary-1 text-center w-full"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Los Favoritos de la Casa
        </motion.h2>

        {/* ========================================================= */}
        {/* === VISTA DESKTOP: SISTEMA DE SLOTS HORIZONTALES FIJOS === */}
        {/* ========================================================= */}
        <div className="hidden md:flex flex-col items-center w-full gap-8">
          {/* Escenario con posición relativa controlada */}
          <div className="relative w-full max-w-4xl h-[430px] flex items-center justify-center">
            
            {FAVORITOS_PRODUCTS.map((product, index) => {
              // Fórmula matemática circular para asignar la ranura (slot) de cada tarjeta
              let slot = (index - activeIndex + FAVORITOS_PRODUCTS.length) % FAVORITOS_PRODUCTS.length;

              const isCenter = slot === 0;
              const isRight = slot === 1;
              const isHiddenBehind = slot === 2; // El cuarto elemento espera oculto atrás
              const isLeft = slot === 3;

              // Definición espacial estricta de las ranuras en la pantalla
              let translateX = 0;
              let scale = 1;
              let opacity = 1;
              let zIndex = 10;

              if (isCenter) {
                translateX = 0;
                scale = 1;
                opacity = 1;
                zIndex = 30;
              } else if (isRight) {
                translateX = 290;
                scale = 0.75;
                opacity = 0.4;
                zIndex = 20;
              } else if (isLeft) {
                translateX = -290;
                scale = 0.75;
                opacity = 0.4;
                zIndex = 20;
              } else if (isHiddenBehind) {
                translateX = 0;
                scale = 0.5;
                opacity = 0;
                zIndex = 1;
              }

              return (
                <motion.div
                  key={product.id}
                  onClick={() => {
                    if (!isCenter) {
                      stopAutoplay();
                      setActiveIndex(index);
                      startAutoplay();
                    }
                  }}
                  className="absolute aspect-[3/4] rounded-none overflow-hidden shadow-lg bg-neutral-1 cursor-pointer"
                  style={{ width: isCenter ? "320px" : "240px" }}
                  animate={{
                    x: translateX,
                    scale: scale,
                    opacity: opacity,
                    zIndex: zIndex,
                  }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                >
                  <img
                    src={isCenter ? product.imagenDescripcion : product.imagenLimpia}
                    alt={product.nombre}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </motion.div>
              );
            })}
          </div>

          {/* Indicadores Inferiores Desktop */}
          <div className="flex gap-2">
            {FAVORITOS_PRODUCTS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  stopAutoplay();
                  setActiveIndex(i);
                  startAutoplay();
                }}
                className={`h-1.5 w-6 rounded-full bg-primary-1 origin-left transition-[transform,opacity] duration-300 ${activeIndex === i ? "scale-x-100 opacity-100" : "scale-x-[0.333] opacity-30"}`}
                aria-label={`Ir al favorito ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* ========================================================= */}
        {/* === VISTA MOBILE: PASARELA EN EJE VERTICAL (INTACTA) === */}
        {/* ========================================================= */}
        <div className="flex md:hidden flex-col items-center justify-center w-full gap-6">
          
          <div className="relative w-[80vw] max-w-[320px] h-[450px] flex flex-col items-center justify-center">
            {FAVORITOS_PRODUCTS.map((product, index) => {
              const isCenter = activeIndex === index;
              
              const isPrev = (activeIndex === 0 ? FAVORITOS_PRODUCTS.length - 1 : activeIndex - 1) === index;
              const isNext = ((activeIndex + 1) % FAVORITOS_PRODUCTS.length) === index;

              if (!isCenter && !isPrev && !isNext) return null;

              let translateY = 0;
              if (isPrev) translateY = -135; 
              if (isNext) translateY = 135;  

              return (
                <motion.div
                  key={product.id}
                  className="absolute w-full aspect-[3/4] rounded-none overflow-hidden shadow-lg bg-neutral-1"
                  initial={{ opacity: 0, scale: 0.6, y: isNext ? 200 : -200 }}
                  animate={{
                    opacity: isCenter ? 1 : 0.35,
                    scale: isCenter ? 1 : 0.7,
                    y: translateY,
                    zIndex: isCenter ? 10 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 140, damping: 22 }}
                >
                  <img
                    src={isCenter ? product.imagenDescripcion : product.imagenLimpia}
                    alt={product.nombre}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              );
            })}
          </div>

          {/* CONTROLES INFERIORES PLANOS */}
          <div className="flex items-center justify-between w-full max-w-[320px] px-2 mt-4">
            
            <button 
              onClick={handlePrev}
              className="p-1 text-primary-1 active:scale-90 transition-transform"
              aria-label="Anterior Favorito"
            >
              <Icon icon="hi2:chevron-left" className="w-6 h-6 stroke-2" />
            </button>

            <div className="flex gap-1.5">
              {FAVORITOS_PRODUCTS.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1 w-5 rounded-full bg-primary-1 origin-left transition-[transform,opacity] duration-300 ${activeIndex === i ? "scale-x-100 opacity-100" : "scale-x-[0.4] opacity-25"}`}
                />
              ))}
            </div>

            <button 
              onClick={handleNext}
              className="p-1 text-primary-1 active:scale-90 transition-transform"
              aria-label="Siguiente Favorito"
            >
              <Icon icon="hi2:chevron-right" className="w-6 h-6 stroke-2" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Carta3;