import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../config/firebase";

interface FavoritoProduct {
  id: number;
  nombre: string;
  imagenLimpia: string;
  imagenDescripcion: string;
}

const FALLBACK_PRODUCTS: FavoritoProduct[] = [
  { id: 1, nombre: "Toscana",      imagenLimpia: "/assets/bagels/1.webp", imagenDescripcion: "/assets/bagels/2.webp" },
  { id: 2, nombre: "New York",     imagenLimpia: "/assets/bagels/4.webp", imagenDescripcion: "/assets/bagels/3.webp" },
  { id: 3, nombre: "Salmon Cream", imagenLimpia: "/assets/bagels/6.webp", imagenDescripcion: "/assets/bagels/5.webp" },
  { id: 4, nombre: "Veggie Pesto", imagenLimpia: "/assets/bagels/8.webp", imagenDescripcion: "/assets/bagels/7.webp" },
];

const AUTOPLAY_INTERVAL = 4500;
const RESET_AUTOPLAY_DELAY = 5000; // Tiempo de espera tras interactuar para reactivar el ciclo

const Carta1 = () => {
  const [productos, setProductos] = useState<FavoritoProduct[]>(FALLBACK_PRODUCTS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showDescription, setShowDescription] = useState(false);
  const [mobileFlipped, setMobileFlipped] = useState<number | null>(null);

  useEffect(() => {
    getDoc(doc(db, "settings", "favoritos"))
      .then((snap) => {
        if (!snap.exists()) return;
        const data = snap.data();
        if (!Array.isArray(data.productos) || data.productos.length === 0) return;
        setProductos(
          (data.productos as Record<string, string>[]).map((p) => ({
            id:               Number(p.id) || 0,
            nombre:           String(p.nombre || ""),
            imagenLimpia:     String(p.imagenLimpiaUrl || ""),
            imagenDescripcion: String(p.imagenDescripcionUrl || ""),
          })),
        );
      })
      .catch(() => { /* Firestore no disponible — usa fallback */ });
  }, []);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const resetTimerRef = useRef<NodeJS.Timeout | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const productosLenRef = useRef(productos.length);

  useEffect(() => { productosLenRef.current = productos.length; }, [productos]);

  // Bandera para evitar bucles infinitos: nos dice si el scroll se está moviendo por Autoplay o por el usuario
  const isAutoplayScrolling = useRef(false);

  // ── LÓGICA DE DESPLAZAMIENTO NATIVO ASISTIDO ────────────────────────────────
  const scrollToContainerIndex = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;

    const children = el.children;
    if (children.length > 0) {
      const cardWidth = (children[0] as HTMLElement).offsetWidth;
      // Recuperamos el gap real computado por el navegador
      const gap = parseFloat(window.getComputedStyle(el).gap) || 24; 
      
      isAutoplayScrolling.current = true;
      el.scrollTo({
        left: index * (cardWidth + gap),
        behavior: "smooth",
      });

      // Liberar la bandera una vez termine la transición del scroll smooth
      setTimeout(() => {
        isAutoplayScrolling.current = false;
      }, 600);
    }
  };

  // ── CONTROLADORES DE AUTOPLAY ──────────────────────────────────────────────
  const startAutoplay = () => {
    stopAutoplay();
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => {
        const nextIndex = (prev + 1) % productosLenRef.current;
        
        // Si estamos en mobile, ejecutamos adicionalmente el scroll físico coordinado
        if (window.innerWidth < 768) {
          scrollToContainerIndex(nextIndex);
        }
        return nextIndex;
      });
      setShowDescription(false);
    }, AUTOPLAY_INTERVAL);
  };

  const stopAutoplay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  // Pausa temporal por interacción del usuario y auto-reseteo posterior
  const handleUserInteraction = () => {
    stopAutoplay();
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    
    resetTimerRef.current = setTimeout(() => {
      startAutoplay();
    }, RESET_AUTOPLAY_DELAY);
  };

  useEffect(() => {
    startAutoplay();
    return () => {
      stopAutoplay();
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  // ── HOVER INTERACTION (DESKTOP) ─────────────────────────────────────────────
  const handleMouseEnter = (index: number) => {
    stopAutoplay();
    setActiveIndex(index);
    setShowDescription(true);
  };

  const handleMouseLeave = () => {
    setShowDescription(false);
    startAutoplay();
  };

  // ── GESTIÓN DE SCROLL MANUAL (MOBILE) ───────────────────────────────────────
  const handleMobileScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    // Si el scroll lo originó el Autoplay por software, ignoramos el evento para no interrumpir la lógica
    if (isAutoplayScrolling.current) return;

    // Si entra aquí, es porque el usuario arrastró activamente el dedo
    handleUserInteraction();

    const children = el.children;
    if (children.length > 0) {
      const cardWidth = (children[0] as HTMLElement).offsetWidth;
      const gap = parseFloat(window.getComputedStyle(el).gap) || 24;
      const index = Math.min(
        Math.round(el.scrollLeft / (cardWidth + gap)),
        productos.length - 1
      );
      setActiveIndex(index);
    }
  };

  // ── GESTIÓN DE TAP (TOQUE RÁPIDO PARA DESCRIPCIÓN EN MOBILE) ────────────────
  const handleMobileTap = (index: number) => {
    handleUserInteraction();
    setMobileFlipped((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="favoritos"
      className="w-full bg-neutral-1 flex flex-col justify-center items-center py-10 md:py-24"
    >
      <div className="w-full md:w-[85%] max-w-6xl flex flex-col gap-14 md:gap-14">

        {/* TÍTULO DE LA SECCIÓN */}
        <motion.h2
          className="titulo2 text-primary-1 text-center w-full"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          NUESTROS FAVORITOS
        </motion.h2>

        {/* ============================================================ */}
        {/* VISTA DESKTOP — TOTALMENTE INTACTA                           */}
        {/* ============================================================ */}
        <div className="hidden md:grid grid-cols-4 gap-6 w-full">
          {productos.map((product, index) => {
            const isHovered = activeIndex === index && showDescription;
            return (
              <div
                key={product.id}
                className="relative aspect-[3/4] w-full rounded-none overflow-hidden cursor-pointer shadow-md group"
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
              >
                <img
                  src={isHovered ? product.imagenDescripcion : product.imagenLimpia}
                  alt={product.nombre}
                  className="w-full h-full object-cover transition-all duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
            );
          })}
        </div>

        {/* ============================================================ */}
        {/* VISTA MOBILE — CORREGIDA, ULTRA-COMPACTA E INTERACTIVA       */}
        {/* ============================================================ */}
        <div className="flex md:hidden flex-col items-center w-full">

          {/* Carrete deslizable con Snap e imantado */}
          <div
            ref={scrollRef}
            onScroll={handleMobileScroll}
            onTouchStart={handleUserInteraction}
            className="
              flex overflow-x-auto snap-x snap-mandatory gap-6 w-full px-6
              [&::-webkit-scrollbar]:hidden
            "
            style={{ scrollbarWidth: "none" }}
          >
            {productos.map((product, index) => (
              <div
                key={product.id}
                onClick={() => handleMobileTap(index)}
                className="
                  min-w-[80vw] sm:min-w-[320px] snap-center flex-shrink-0
                  aspect-[3/4] rounded-none overflow-hidden shadow-lg
                  relative cursor-pointer
                "
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={mobileFlipped === index ? "desc" : "clean"}
                    src={
                      mobileFlipped === index
                        ? product.imagenDescripcion
                        : product.imagenLimpia
                    }
                    alt={product.nombre}
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    loading="lazy"
                  />
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Indicadores de posición — TODOS VISIBLES Y DINÁMICOS */}
          <div className="flex justify-center gap-1.5 mt-6">
            {productos.map((_, i) => (
              <div
                key={i}
                className={`
                  h-1 w-5 rounded-full bg-primary-1 origin-left
                  transition-[transform,opacity] duration-300
                  ${activeIndex === i ? "scale-x-100 opacity-100" : "scale-x-[0.4] opacity-25"}
                `}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Carta1;