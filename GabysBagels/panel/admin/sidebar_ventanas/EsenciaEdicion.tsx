import React, { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import imageCompression from "browser-image-compression";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../../src/config/firebase";

// ─── Documento Firestore ──────────────────────────────────────────────────────
const FIRESTORE_DOC = { col: "settings", id: "esencia" };

// ─── Valores por defecto (fallback) ──────────────────────────────────────────
const DEFAULT_TITULO = "Quienes Somos";
const DEFAULT_FIRMA  = "Gaby y Rafa";
const DEFAULT_PARRAFOS = [
  "Cuando empezamos a imaginar Gaby's Bagels, queríamos crear un lugar donde cada momento fuese especial. Un sitio donde sentirse como en casa, relajarse y disfrutar de bagels artesanales con ingredientes de calidad y bebidas preparadas con cariño.",
  "Desde el principio tuvimos claro algo: queríamos hacer nuestros propios bagels, los de Gaby's. Pero Gaby's es más que bagels.",
  "Es el café de la mañana, el primer matcha del día, las conversaciones en la barra y la gente que vuelve a por su pedido favorito.",
  "Creamos Gaby's como el lugar al que nos gustaría ir cada día: un espacio acogedor, lleno de vida, donde empezar la mañana con algo realmente bueno.",
  "Nos encanta ver cómo, poco a poco, se ha convertido en parte de la rutina de mucha gente del barrio.",
  "Nos vemos en Gaby's.",
];

// ─── Componente ───────────────────────────────────────────────────────────────

const EsenciaEdicion: React.FC = () => {
  const [titulo,    setTitulo]    = useState(DEFAULT_TITULO);
  const [firma,     setFirma]     = useState(DEFAULT_FIRMA);
  const [parrafos,  setParrafos]  = useState<string[]>(DEFAULT_PARRAFOS);
  const [imageBase64, setImageBase64] = useState<string>("");
  const [preview,   setPreview]   = useState<string>("/assets/QuienesSomos.webp");

  const [cargando,  setCargando]  = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [exito,     setExito]     = useState(false);
  const [errorMsg,  setErrorMsg]  = useState<string | null>(null);

  const fileRef = useRef<HTMLInputElement | null>(null);

  // ─── Carga inicial desde Firestore ────────────────────────────────────────

  useEffect(() => {
    const cargarConfig = async () => {
      try {
        const snap = await getDoc(doc(db, FIRESTORE_DOC.col, FIRESTORE_DOC.id));
        if (snap.exists()) {
          const data = snap.data();
          if (data.titulo)               setTitulo(data.titulo);
          if (data.firma)                setFirma(data.firma);
          if (Array.isArray(data.parrafos)) setParrafos(data.parrafos);
          if (data.imageBase64) {
            setImageBase64(data.imageBase64);
            setPreview(data.imageBase64);
          }
        }
      } catch (err) {
        console.warn("[EsenciaEdicion] No se pudo cargar config desde Firestore:", err);
      } finally {
        setCargando(false);
      }
    };
    cargarConfig();
  }, []);

  // ─── Conversión a Base64 via FileReader (con compresión WebP automática) ────

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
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
      console.error("[EsenciaEdicion] Error al comprimir imagen, usando original:", err);
      // fallback: archivoFinal ya apunta al archivo original
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setImageBase64(result);
      setPreview(result);
    };
    reader.readAsDataURL(archivoFinal);
  };

  // ─── Gestión de párrafos ──────────────────────────────────────────────────

  const updateParrafo = (index: number, value: string) => {
    setParrafos((prev) => prev.map((p, i) => (i === index ? value : p)));
  };

  const addParrafo = () => {
    setParrafos((prev) => [...prev, ""]);
  };

  const removeParrafo = (index: number) => {
    setParrafos((prev) => prev.filter((_, i) => i !== index));
  };

  // ─── Guardar en Firestore ─────────────────────────────────────────────────

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);
    setExito(false);
    setErrorMsg(null);

    try {
      const payload: Record<string, unknown> = {
        titulo,
        firma,
        parrafos: parrafos.filter((p) => p.trim() !== ""),
      };
      if (imageBase64) payload.imageBase64 = imageBase64;

      await setDoc(doc(db, FIRESTORE_DOC.col, FIRESTORE_DOC.id), payload, { merge: true });

      setExito(true);
      setTimeout(() => setExito(false), 5000);
    } catch (err: unknown) {
      console.error("[EsenciaEdicion] Error al guardar:", err);
      setErrorMsg(
        err instanceof Error ? err.message : "Error inesperado al guardar los cambios.",
      );
    } finally {
      setGuardando(false);
    }
  };

  // ─── RENDER ───────────────────────────────────────────────────────────────

  if (cargando) {
    return (
      <div className="flex items-center justify-center p-12 text-secondary-2 parrafo">
        Cargando configuración de Nuestra Esencia…
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 flex flex-col gap-8">

      {/* Título de sección */}
      <div>
        <h2 className="titulo2 text-neutral-3">Nuestra Esencia</h2>
        <p className="parrafo text-secondary-2 mt-1">
          Edita los textos y la imagen de la sección "Quiénes Somos" que aparece en la web.
        </p>
      </div>

      {/* ── Banner de advertencia ── */}
      <div className="flex items-start gap-3 bg-[#F2E5AA33] border border-[#F2E5AA] px-4 py-3">
        <Icon
          icon="hi2:information-circle"
          className="text-primary-1 flex-shrink-0 mt-0.5"
          width={22}
          height={22}
        />
        <p className="parrafo text-secondary-2 text-sm leading-relaxed">
          Para mantener la web ultra rápida y optimizada, te recomendamos que las imágenes que
          subas estén en formato <strong>.webp</strong> y no superen los{" "}
          <strong>500 KB</strong> de peso. Puedes usar herramientas gratuitas online para
          convertirlas antes de subirlas.
        </p>
      </div>

      <form onSubmit={handleGuardar} className="flex flex-col gap-8">

        {/* ── Textos ── */}
        <section className="flex flex-col gap-5">
          <h3 className="titulo3 text-neutral-3 border-b border-neutral-3/10 pb-2">
            Textos de la sección
          </h3>

          {/* Título */}
          <div className="flex flex-col gap-1">
            <label htmlFor="esencia-titulo" className="titulo4 text-neutral-3">
              Título principal
            </label>
            <input
              id="esencia-titulo"
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ej: Quiénes Somos"
              className="w-full px-3 py-2 rounded-none border border-neutral-3/20 bg-neutral-2 parrafo text-neutral-3 focus:outline-none focus:border-primary-1 transition-colors"
            />
          </div>

          {/* Párrafos */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <label className="titulo4 text-neutral-3">Párrafos del texto</label>
              <button
                type="button"
                onClick={addParrafo}
                className="flex items-center gap-1 text-sm text-primary-1 hover:text-primary-1/75 transition-colors titulo4"
              >
                <Icon icon="hi2:plus-circle" width={18} />
                Añadir párrafo
              </button>
            </div>
            {parrafos.map((parrafo, index) => (
              <div key={index} className="flex gap-2 items-start">
                <textarea
                  value={parrafo}
                  onChange={(e) => updateParrafo(index, e.target.value)}
                  rows={3}
                  placeholder={`Párrafo ${index + 1}`}
                  className="flex-1 px-3 py-2 rounded-none resize-y border border-neutral-3/20 bg-neutral-2 parrafo text-neutral-3 focus:outline-none focus:border-primary-1 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => removeParrafo(index)}
                  className="mt-1 text-red-400 hover:text-red-600 transition-colors flex-shrink-0"
                  title="Eliminar párrafo"
                >
                  <Icon icon="hi2:trash" width={20} />
                </button>
              </div>
            ))}
          </div>

          {/* Firma */}
          <div className="flex flex-col gap-1">
            <label htmlFor="esencia-firma" className="titulo4 text-neutral-3">
              Firma al final del texto
            </label>
            <input
              id="esencia-firma"
              type="text"
              value={firma}
              onChange={(e) => setFirma(e.target.value)}
              placeholder="Ej: Gaby y Rafa"
              className="w-full px-3 py-2 rounded-none border border-neutral-3/20 bg-neutral-2 parrafo text-neutral-3 focus:outline-none focus:border-primary-1 transition-colors"
            />
          </div>
        </section>

        {/* ── Imagen ── */}
        <section className="flex flex-col gap-5">
          <h3 className="titulo3 text-neutral-3 border-b border-neutral-3/10 pb-2">
            Imagen de la sección
          </h3>

          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Previsualización */}
            <div className="w-full md:w-64 flex-shrink-0">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-3/5 border border-neutral-3/10">
                <img
                  src={preview}
                  alt="Previsualización imagen esencia"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='75'%3E%3Crect width='100' height='75' fill='%23e0d9cc'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='11' fill='%23888'%3ESin imagen%3C/text%3E%3C/svg%3E";
                  }}
                />
                {imageBase64 && (
                  <span className="absolute top-1 right-1 bg-secondary-1 text-neutral-2 text-[10px] px-1.5 py-0.5 leading-none">
                    Base64
                  </span>
                )}
              </div>
              <p className="text-xs text-secondary-2 mt-1.5 text-center">
                Vista previa actual
              </p>
            </div>

            {/* Controles */}
            <div className="flex flex-col gap-3 flex-1">
              <p className="parrafo text-neutral-3 text-sm">
                La imagen se convierte automáticamente a{" "}
                <strong>Base64</strong> y se guarda en Firestore directamente, sin pasar por
                Storage. Esto evita cualquier problema de CORS y funciona al 100% en local y
                en producción.
              </p>
              <input
                ref={fileRef}
                type="file"
                accept="image/webp,image/jpeg,image/png"
                className="hidden"
                onChange={handleImageChange}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-full sm:w-auto px-4 py-2 rounded-none border border-primary-1 text-primary-1 hover:bg-primary-1 hover:text-neutral-2 transition-colors duration-200 titulo4 text-sm"
              >
                Seleccionar nueva imagen
              </button>
              {imageBase64 && (
                <p className="text-xs text-secondary-1 flex items-center gap-1">
                  <Icon icon="hi2:check-circle" width={16} />
                  Imagen cargada y lista para guardar.
                </p>
              )}
              <p className="text-xs text-secondary-2">
                La imagen se aplica en la web al hacer clic en{" "}
                <strong>Guardar cambios</strong>.
              </p>
            </div>
          </div>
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
            {guardando ? "Guardando…" : "Guardar cambios"}
          </button>
        </div>

      </form>
    </div>
  );
};

export default EsenciaEdicion;
