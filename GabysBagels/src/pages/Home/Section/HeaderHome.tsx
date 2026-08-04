import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../config/firebase";
import DeliveryCtaLink from "../../../componentes/Layout/Buttons/DeliveryCtaLink";

// ─── Tipos ─────────────────────────────────────────────────────────────────────

interface Slide {
  desktopUrl: string;
  mobileUrl:  string;
}

// ─── Fallback: imágenes locales mientras Firestore no tiene datos ──────────────

const FALLBACK_SLIDES: Slide[] = [
  { desktopUrl: "/assets/header/header1.webp", mobileUrl: "/assets/header/header1.webp" },
  { desktopUrl: "/assets/header/header2.webp", mobileUrl: "/assets/header/header2.webp" },
  { desktopUrl: "/assets/header/header3.webp", mobileUrl: "/assets/header/header3.webp" },
  { desktopUrl: "/assets/header/header4.webp", mobileUrl: "/assets/header/header4.webp" },
];

const FALLBACK_TITULO    = "Gaby's Bagels";
const FALLBACK_LEMA      = "Specialty Bagels and Matcha";
const FALLBACK_SUBTITULO = "";

// ─── Componente ────────────────────────────────────────────────────────────────

const HeaderHomeBagels = () => {
  const [index,     setIndex]     = useState(0);
  const [slides,    setSlides]    = useState<Slide[]>(FALLBACK_SLIDES);
  const [titulo,    setTitulo]    = useState(FALLBACK_TITULO);
  const [lema,      setLema]      = useState(FALLBACK_LEMA);
  const [subtitulo, setSubtitulo] = useState(FALLBACK_SUBTITULO);

  // ─── Cargar configuración desde Firestore ─────────────────────────────────

  useEffect(() => {
    const cargar = async () => {
      try {
        const snap = await getDoc(doc(db, "settings", "header"));
        if (!snap.exists()) return;

        const data = snap.data();

        if (typeof data.titulo    === "string" && data.titulo.trim()) setTitulo(data.titulo);
        if (typeof data.lema      === "string")                        setLema(data.lema);
        if (typeof data.subtitulo === "string")                        setSubtitulo(data.subtitulo);

        if (Array.isArray(data.slides) && data.slides.length > 0) {
          setSlides(
            (data.slides as Record<string, string>[]).map((s) => ({
              // Backward-compat: documentos guardados antes del rediseño solo tienen `url`
              desktopUrl: s.desktopUrl ?? s.url ?? "",
              mobileUrl:  s.mobileUrl  ?? s.url ?? "",
            })),
          );
        }
      } catch (err) {
        console.warn("[HeaderHome] No se pudo cargar config desde Firestore:", err);
      }
    };

    cargar();
  }, []);

  // ─── Autoavance del carrusel ──────────────────────────────────────────────

  useEffect(() => {
    if (slides.length === 0) return;
    const interval = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      8500,
    );
    return () => clearInterval(interval);
  }, [slides.length]);

  // ─── RENDER ───────────────────────────────────────────────────────────────

  return (
    <section className="relative w-full h-screen overflow-hidden">

      {/* ── Carrusel de imágenes ── */}
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <motion.div
            key={i}
            className={`absolute top-0 left-0 w-full h-full ${active ? "z-20" : "z-0"}`}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 1.02 }}
            transition={{ duration: 2.2, ease: "easeOut" }}
          >
            {/* Imagen Desktop — oculta en móvil */}
            <img
              src={slide.desktopUrl}
              alt=""
              aria-hidden="true"
              width={1920}
              height={1080}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
              className="hidden md:block w-full h-full object-cover"
            />
            {/* Imagen Mobile — oculta en desktop */}
            <img
              src={slide.mobileUrl}
              alt=""
              aria-hidden="true"
              width={390}
              height={844}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
              className="block md:hidden w-full h-full object-cover"
            />
          </motion.div>
        );
      })}

      {/* ── Overlay oscuro ── */}
      <div className="absolute inset-0 bg-black/25 z-30" />

      {/* ── Bloque de texto ── */}
      <motion.div
        className="absolute z-40 text-neutral-1 max-w-2xl flex flex-col gap-4 px-6 left-[8%] top-1/2 -translate-y-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.3, ease: "easeOut" }}
      >
        {/* H1 — único en la sección, tipografía dominante */}
        <h1 className="titulo1 text-neutral-1">{titulo}</h1>

        {/* H2 — lema de la marca; solo si tiene contenido */}
        {lema && lema.trim() && (
          <h2 className="titulo2 text-neutral-1">{lema}</h2>
        )}

        {/* Subtítulo — nodo completamente ausente si está vacío */}
        {subtitulo && subtitulo.trim() && (
          <p className="titulo3 text-neutral-1 opacity-95">{subtitulo}</p>
        )}

        <div className="mt-2">
          <DeliveryCtaLink variant="header" />
        </div>
      </motion.div>

    </section>
  );
};

export default HeaderHomeBagels;
