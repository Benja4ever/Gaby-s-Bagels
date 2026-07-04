import React, { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import imageCompression from "browser-image-compression";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { getDownloadURL, ref as storageRef, uploadBytes } from "firebase/storage";
import { db, storage } from "../../../src/config/firebase";

// ─── Constantes ────────────────────────────────────────────────────────────────

const FIRESTORE_DOC = { col: "settings", id: "header" };

// ─── Tipos ─────────────────────────────────────────────────────────────────────

interface SlideState {
  id:          number;
  label:       string;
  desktopUrl:  string;   // URL pública o blob de previsualización — Desktop
  mobileUrl:   string;   // URL pública o blob de previsualización — Mobile
  desktopFile: File | null;
  mobileFile:  File | null;
}

// ─── Fallback mientras Firestore no tiene datos ────────────────────────────────

const FALLBACK_SLIDES: SlideState[] = [
  { id: 1, label: "Slide 1", desktopUrl: "/assets/header/header1.webp", mobileUrl: "/assets/header/header1.webp", desktopFile: null, mobileFile: null },
  { id: 2, label: "Slide 2", desktopUrl: "/assets/header/header2.webp", mobileUrl: "/assets/header/header2.webp", desktopFile: null, mobileFile: null },
  { id: 3, label: "Slide 3", desktopUrl: "/assets/header/header3.webp", mobileUrl: "/assets/header/header3.webp", desktopFile: null, mobileFile: null },
  { id: 4, label: "Slide 4", desktopUrl: "/assets/header/header4.webp", mobileUrl: "/assets/header/header4.webp", desktopFile: null, mobileFile: null },
];

// ─── Componente ────────────────────────────────────────────────────────────────

const EdicionHeader: React.FC = () => {
  const [titulo,    setTitulo]    = useState("Gaby's Bagels");
  const [lema,      setLema]      = useState("Specialty Bagels and Matcha");
  const [subtitulo, setSubtitulo] = useState("Pídelo a casa y disfrútalo donde quieras.");
  const [slides,    setSlides]    = useState<SlideState[]>(FALLBACK_SLIDES);

  const [cargando,  setCargando]  = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [exito,     setExito]     = useState(false);
  const [errorMsg,  setErrorMsg]  = useState<string | null>(null);

  // Dos arrays de refs independientes: uno por canal de dispositivo
  const desktopRefs = useRef<(HTMLInputElement | null)[]>([null, null, null, null]);
  const mobileRefs  = useRef<(HTMLInputElement | null)[]>([null, null, null, null]);

  // ─── Carga inicial ─────────────────────────────────────────────────────────

  useEffect(() => {
    const cargar = async () => {
      try {
        const snap = await getDoc(doc(db, FIRESTORE_DOC.col, FIRESTORE_DOC.id));
        if (snap.exists()) {
          const data = snap.data();
          if (typeof data.titulo    === "string" && data.titulo.trim()) setTitulo(data.titulo);
          if (typeof data.lema      === "string")                        setLema(data.lema);
          if (typeof data.subtitulo === "string")                        setSubtitulo(data.subtitulo);
          if (Array.isArray(data.slides) && data.slides.length > 0) {
            setSlides(
              (data.slides as Record<string, string>[]).map((s) => ({
                id:          Number(s.id)  || 0,
                label:       String(s.label) || "",
                // Backward-compat: si el slide antiguo solo tiene `url`, usarla en ambos canales
                desktopUrl:  s.desktopUrl ?? s.url ?? "",
                mobileUrl:   s.mobileUrl  ?? s.url ?? "",
                desktopFile: null,
                mobileFile:  null,
              })),
            );
          }
        }
      } catch (err) {
        console.warn("[EdicionHeader] Error al cargar config:", err);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  // ─── Previsualización al seleccionar archivo (con compresión WebP automática) ─

  const handleImageChange = async (
    index: number,
    kind: "desktop" | "mobile",
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    let archivoFinal: File = file;

    try {
      archivoFinal = await imageCompression(file, {
        maxSizeMB:        0.4,
        maxWidthOrHeight: 1920,
        useWebWorker:     true,
        fileType:         "image/webp",
      });
    } catch (err) {
      console.error("[EdicionHeader] Error al comprimir imagen, usando original:", err);
      // fallback: archivoFinal ya apunta al archivo original
    }

    const blobUrl = URL.createObjectURL(archivoFinal);

    setSlides((prev) =>
      prev.map((s, i) => {
        if (i !== index) return s;
        return kind === "desktop"
          ? { ...s, desktopUrl: blobUrl, desktopFile: archivoFinal }
          : { ...s, mobileUrl: blobUrl, mobileFile: archivoFinal };
      }),
    );
  };

  // ─── Guardar: subir archivos a Storage + persistir en Firestore ────────────

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);
    setExito(false);
    setErrorMsg(null);

    try {
      const slidesGuardadas = await Promise.all(
        slides.map(async (slide) => {
          let desktopUrl = slide.desktopUrl;
          let mobileUrl  = slide.mobileUrl;

          if (slide.desktopFile) {
            const ref = storageRef(storage, `header/slide-${slide.id}-desktop`);
            await uploadBytes(ref, slide.desktopFile, { contentType: slide.desktopFile.type });
            desktopUrl = await getDownloadURL(ref);
          }

          if (slide.mobileFile) {
            const ref = storageRef(storage, `header/slide-${slide.id}-mobile`);
            await uploadBytes(ref, slide.mobileFile, { contentType: slide.mobileFile.type });
            mobileUrl = await getDownloadURL(ref);
          }

          return { id: slide.id, label: slide.label, desktopUrl, mobileUrl };
        }),
      );

      await setDoc(
        doc(db, FIRESTORE_DOC.col, FIRESTORE_DOC.id),
        { titulo, lema, subtitulo, slides: slidesGuardadas },
        { merge: true },
      );

      // Actualizar estado local con URLs definitivas (limpiar blobs y files)
      setSlides(slidesGuardadas.map((s) => ({ ...s, desktopFile: null, mobileFile: null })));
      setExito(true);
      setTimeout(() => setExito(false), 5000);
    } catch (err: unknown) {
      console.error("[EdicionHeader] Error al guardar:", err);
      setErrorMsg(
        err instanceof Error ? err.message : "Error inesperado al guardar los cambios.",
      );
    } finally {
      setGuardando(false);
    }
  };

  // ─── Render ────────────────────────────────────────────────────────────────

  if (cargando) {
    return (
      <div className="flex items-center justify-center p-12 text-secondary-2 parrafo">
        Cargando configuración del header…
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 flex flex-col gap-8">

      {/* Encabezado de sección */}
      <div>
        <h2 className="titulo2 text-neutral-3">Edición del Header</h2>
        <p className="parrafo text-secondary-2 mt-1">
          Actualiza los textos y las imágenes del carrusel principal de la web.
        </p>
      </div>

      {/* Banner informativo */}
      <div className="flex items-start gap-3 bg-[#F2E5AA33] border border-[#F2E5AA] px-4 py-3">
        <Icon
          icon="hi2:information-circle"
          className="text-primary-1 flex-shrink-0 mt-0.5"
          width={22}
          height={22}
        />
        <p className="parrafo text-secondary-2 text-sm leading-relaxed">
          Para mantener la web ultra rápida, usa imágenes en <strong>.webp</strong> y menos de{" "}
          <strong>500 KB</strong>. Usa imágenes <strong>horizontales</strong> para Desktop
          (16:9) y <strong>verticales o cuadradas</strong> para Mobile (9:16 o 1:1).
        </p>
      </div>

      <form onSubmit={handleGuardar} className="flex flex-col gap-8">

        {/* ── Textos del header ── */}
        <section className="flex flex-col gap-5">
          <h3 className="titulo3 text-neutral-3 border-b border-neutral-3/10 pb-2">
            Textos del Header
          </h3>

          {/* Título principal → H1 */}
          <div className="flex flex-col gap-1">
            <label htmlFor="header-titulo" className="titulo4 text-neutral-3">
              Título Principal / Marca{" "}
              <span className="text-secondary-2 font-normal text-xs">— se muestra como H1</span>
            </label>
            <input
              id="header-titulo"
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ej: Gaby's Bagels"
              className="w-full px-3 py-2 rounded-none border border-neutral-3/20 bg-neutral-2 parrafo text-neutral-3 focus:outline-none focus:border-primary-1 transition-colors"
            />
          </div>

          {/* Lema → H2 */}
          <div className="flex flex-col gap-1">
            <label htmlFor="header-lema" className="titulo4 text-neutral-3">
              Lema / Especialidad{" "}
              <span className="text-secondary-2 font-normal text-xs">— se muestra como H2</span>
            </label>
            <input
              id="header-lema"
              type="text"
              value={lema}
              onChange={(e) => setLema(e.target.value)}
              placeholder="Ej: Specialty Bagels and Matcha"
              className="w-full px-3 py-2 rounded-none border border-neutral-3/20 bg-neutral-2 parrafo text-neutral-3 focus:outline-none focus:border-primary-1 transition-colors"
            />
          </div>

          {/* Subtítulo → opcional */}
          <div className="flex flex-col gap-1">
            <label htmlFor="header-subtitulo" className="titulo4 text-neutral-3">
              Subtítulo / Descripción{" "}
              <span className="text-secondary-2 font-normal text-xs">
                — opcional; si lo dejas vacío desaparece completamente de la web
              </span>
            </label>
            <textarea
              id="header-subtitulo"
              value={subtitulo}
              onChange={(e) => setSubtitulo(e.target.value)}
              rows={2}
              placeholder="Ej: Pídelo a casa y disfrútalo donde quieras."
              className="w-full px-3 py-2 rounded-none resize-y border border-neutral-3/20 bg-neutral-2 parrafo text-neutral-3 focus:outline-none focus:border-primary-1 transition-colors"
            />
          </div>
        </section>

        {/* ── Imágenes del carrusel ── */}
        <section className="flex flex-col gap-6">
          <h3 className="titulo3 text-neutral-3 border-b border-neutral-3/10 pb-2">
            Imágenes del carrusel
          </h3>

          <div className="flex flex-col gap-5">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className="flex flex-col gap-3 p-4 border border-neutral-3/10 bg-neutral-2/50"
              >
                {/* Etiqueta del slide */}
                <p className="titulo4 text-neutral-3 flex items-center gap-2">
                  <span className="inline-flex items-center justify-center bg-primary-1 text-neutral-2 text-xs font-bold w-5 h-5 leading-none flex-shrink-0">
                    {index + 1}
                  </span>
                  {slide.label}
                </p>

                {/* Dos columnas: Desktop | Mobile */}
                <div className="grid grid-cols-2 gap-4">

                  {/* Desktop */}
                  <div className="flex flex-col gap-2">
                    <p className="titulo4 text-secondary-2 text-xs">
                      Desktop{" "}
                      <span className="font-normal opacity-70">(horizontal · 16:9)</span>
                    </p>
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-neutral-3/5 border border-neutral-3/10">
                      <img
                        src={slide.desktopUrl}
                        alt={`${slide.label} Desktop`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src =
                            "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='90'%3E%3Crect width='160' height='90' fill='%23e0d9cc'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='11' fill='%23888'%3EDesktop%3C/text%3E%3C/svg%3E";
                        }}
                      />
                      {slide.desktopFile && (
                        <span className="absolute top-1 right-1 bg-secondary-1 text-neutral-2 text-[10px] px-1.5 py-0.5 leading-none">
                          Nueva
                        </span>
                      )}
                    </div>
                    <input
                      ref={(el) => { desktopRefs.current[index] = el; }}
                      type="file"
                      accept="image/webp,image/jpeg,image/png"
                      className="hidden"
                      onChange={(e) => handleImageChange(index, "desktop", e)}
                    />
                    <button
                      type="button"
                      onClick={() => desktopRefs.current[index]?.click()}
                      className="w-full px-2 py-1.5 rounded-none text-xs border border-primary-1 text-primary-1 hover:bg-primary-1 hover:text-neutral-2 transition-colors duration-200 titulo4"
                    >
                      Cambiar imagen Desktop
                    </button>
                  </div>

                  {/* Mobile */}
                  <div className="flex flex-col gap-2">
                    <p className="titulo4 text-secondary-2 text-xs">
                      Mobile{" "}
                      <span className="font-normal opacity-70">(vertical / cuadrada)</span>
                    </p>
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-neutral-3/5 border border-neutral-3/10">
                      <img
                        src={slide.mobileUrl}
                        alt={`${slide.label} Mobile`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src =
                            "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='90'%3E%3Crect width='160' height='90' fill='%23e0d9cc'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='11' fill='%23888'%3EMobile%3C/text%3E%3C/svg%3E";
                        }}
                      />
                      {slide.mobileFile && (
                        <span className="absolute top-1 right-1 bg-secondary-1 text-neutral-2 text-[10px] px-1.5 py-0.5 leading-none">
                          Nueva
                        </span>
                      )}
                    </div>
                    <input
                      ref={(el) => { mobileRefs.current[index] = el; }}
                      type="file"
                      accept="image/webp,image/jpeg,image/png"
                      className="hidden"
                      onChange={(e) => handleImageChange(index, "mobile", e)}
                    />
                    <button
                      type="button"
                      onClick={() => mobileRefs.current[index]?.click()}
                      className="w-full px-2 py-1.5 rounded-none text-xs border border-primary-1 text-primary-1 hover:bg-primary-1 hover:text-neutral-2 transition-colors duration-200 titulo4"
                    >
                      Cambiar imagen Mobile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="parrafo text-secondary-2 text-xs">
            Las imágenes se previsualizan localmente. Los cambios no se aplican en la web
            hasta que hagas clic en <strong>Guardar cambios</strong>.
          </p>
        </section>

        {/* ── Acciones ── */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2 border-t border-neutral-3/10">

          {errorMsg && (
            <p className="parrafo text-red-600 text-sm flex items-center gap-1">
              <Icon icon="hi2:exclamation-circle" width={18} />
              {errorMsg}
            </p>
          )}

          {exito && (
            <p className="parrafo text-secondary-1 text-sm flex items-center gap-1">
              <Icon icon="hi2:check-circle" width={18} />
              Cambios guardados y publicados correctamente.
            </p>
          )}

          <button
            type="submit"
            disabled={guardando}
            className="px-6 py-2.5 rounded-none bg-primary-1 text-neutral-2 hover:bg-primary-1/85 disabled:opacity-60 disabled:cursor-not-allowed titulo4 transition-colors duration-200"
          >
            {guardando ? "Subiendo y guardando…" : "Guardar cambios"}
          </button>
        </div>

      </form>
    </div>
  );
};

export default EdicionHeader;
