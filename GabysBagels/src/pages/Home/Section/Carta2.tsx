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
    imagenLinter: "/assets/bagels/4.webp", // Mantenemos tu ruta idéntica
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

const Carta2 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // --- LÓGICA DE ROTACIÓN AUTOMÁTICA ---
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
      
      {/* CONTENEDOR INTERNO */}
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
        {/* === VISTA DESKTOP: CARRUSEL ENFOCADO (INTACTO) === */}
        {/* ========================================================= */}
        <div className="hidden md:flex flex-col items-center w-full gap-8">
          <div className="flex items-center justify-center w-full gap-6">
            {FAVORITOS_PRODUCTS.map((product, index) => {
              const isCenter = activeIndex === index;
              return (
                <motion.div
                  key={product.id}
                  onClick={() => {
                    stopAutoplay();
                    setActiveIndex(index);
                    startAutoplay();
                  }}
                  className="relative aspect-[3/4] overflow-hidden cursor-pointer shadow-lg rounded-none transition-all duration-500"
                  animate={{
                    width: isCenter ? "320px" : "220px",
                    opacity: isCenter ? 1 : 0.4,
                    scale: isCenter ? 1 : 0.85,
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

          {/* Indicador de Páginas Desktop */}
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
              />
            ))}
          </div>
        </div>

        {/* ==================================================================== */}
        {/* === VISTA MOBILE: COVERFLOW TRIDIMENSIONAL EN ABANICO (OPCIÓN B) === */}
        {/* ==================================================================== */}
        <div className="flex md:hidden flex-col items-center justify-center w-full gap-10">
          
          {/* Escenario del abanico con espacio de desborde horizontal */}
          <div className="relative w-full max-w-[280px] h-[390px] flex items-center justify-center">
            
            {FAVORITOS_PRODUCTS.map((product, index) => {
              // Algoritmo modular para asignar los slots espaciales fijos de tu dibujo
              let slot = (index - activeIndex + FAVORITOS_PRODUCTS.length) % FAVORITOS_PRODUCTS.length;

              const isCenter = slot === 0; // Tu tarjeta Azul
              const isRight = slot === 1;  // Tu tarjeta Roja derecha
              const isHiddenBehind = slot === 2; // Oculta atrás
              const isLeft = slot === 3;   // Tu tarjeta Roja izquierda

              // Asignación de variables espaciales físicas (Eje X, Rotación, Escala y Z-Index)
              let translateX = 0;
              let translateY = 0;
              let rotate = 0;
              let scale = 1;
              let opacity = 1;
              let zIndex = 10;

              if (isCenter) {
                translateX = 0;
                translateY = 0;
                rotate = 0;
                scale = 1;
                opacity = 1;
                zIndex = 30; // Al frente de todo
              } else if (isRight) {
                translateX = 125;   // Se desplaza a la derecha
                translateY = 25;    // Cae un poco hacia abajo para el arco
                rotate = 15;        // Rotación horaria en abanico
                scale = 0.82;
                opacity = 0.35;     // Atenuada estilo sombra
                zIndex = 20;
              } else if (isLeft) {
                translateX = -125;  // Se desplaza a la izquierda
                translateY = 25;    // Cae un poco hacia abajo para el arco
                rotate = -15;       // Rotación antihoraria en abanico
                scale = 0.82;
                opacity = 0.35;     // Atenuada estilo sombra
                zIndex = 20;
              } else if (isHiddenBehind) {
                translateX = 0;
                translateY = 0;
                rotate = 0;
                scale = 0.6;
                opacity = 0;        // Totalmente invisible en el "punto ciego"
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
                  className="absolute w-full h-full rounded-none overflow-hidden shadow-xl bg-neutral-1 cursor-pointer origin-bottom"
                  animate={{
                    x: translateX,
                    y: translateY,
                    rotate: rotate,
                    scale: scale,
                    opacity: opacity,
                    zIndex: zIndex,
                  }}
                  transition={{ type: "spring", stiffness: 130, damping: 22 }}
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

          {/* CONTROLES INFERIORES PLANOS RECTOS */}
          <div className="flex items-center justify-between w-full max-w-[300px] px-2 z-40">
            
            {/* Flecha Izquierda */}
            <button 
              onClick={handlePrev}
              className="p-1 text-primary-1 active:scale-90 transition-transform"
              aria-label="Anterior Favorito"
            >
              <Icon icon="hi2:chevron-left" className="w-6 h-6 stroke-2" />
            </button>

            {/* Indicador de Páginas */}
            <div className="flex gap-1.5">
              {FAVORITOS_PRODUCTS.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1 w-5 rounded-full bg-primary-1 origin-left transition-[transform,opacity] duration-300 ${activeIndex === i ? "scale-x-100 opacity-100" : "scale-x-[0.4] opacity-25"}`}
                />
              ))}
            </div>

            {/* Flecha Derecha */}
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

export default Carta2;