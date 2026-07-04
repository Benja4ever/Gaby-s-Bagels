import React, { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import imageCompression from "browser-image-compression";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { getDownloadURL, ref as storageRef, uploadBytes } from "firebase/storage";
import { db, storage } from "../../../src/config/firebase";

// ─── Constantes ────────────────────────────────────────────────────────────────

const FIRESTORE_DOC = { col: "settings", id: "favoritos" };

// ─── Tipos ─────────────────────────────────────────────────────────────────────

interface CardState {
  id:                 number;
  nombre:             string;
  imagenLimpiaUrl:    string;
  imagenDescripcionUrl: string;
  imagenLimpiaFile:   File | null;
  imagenDescripcionFile: File | null;
}

// ─── Fallback mientras Firestore no tiene datos ────────────────────────────────

const FALLBACK_CARDS: CardState[] = [
  { id: 1, nombre: "Toscana",      imagenLimpiaUrl: "/assets/bagels/1.webp", imagenDescripcionUrl: "/assets/bagels/2.webp", imagenLimpiaFile: null, imagenDescripcionFile: null },
  { id: 2, nombre: "New York",     imagenLimpiaUrl: "/assets/bagels/4.webp", imagenDescripcionUrl: "/assets/bagels/3.webp", imagenLimpiaFile: null, imagenDescripcionFile: null },
  { id: 3, nombre: "Salmon Cream", imagenLimpiaUrl: "/assets/bagels/6.webp", imagenDescripcionUrl: "/assets/bagels/5.webp", imagenLimpiaFile: null, imagenDescripcionFile: null },
  { id: 4, nombre: "Veggie Pesto", imagenLimpiaUrl: "/assets/bagels/8.webp", imagenDescripcionUrl: "/assets/bagels/7.webp", imagenLimpiaFile: null, imagenDescripcionFile: null },
];

// ─── Componente ────────────────────────────────────────────────────────────────

const FavoritosEdicion: React.FC = () => {
  const [cards,    setCards]    = useState<CardState[]>(FALLBACK_CARDS);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [exito,    setExito]    = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const limpiaRefs      = useRef<(HTMLInputElement | null)[]>([null, null, null, null]);
  const descripcionRefs = useRef<(HTMLInputElement | null)[]>([null, null, null, null]);

  // ─── Carga inicial ───────────────────────────────────────────────────────────

  useEffect(() => {
    const cargar = async () => {
      try {
        const snap = await getDoc(doc(db, FIRESTORE_DOC.col, FIRESTORE_DOC.id));
        if (snap.exists()) {
          const data = snap.data();
          if (Array.isArray(data.productos) && data.productos.length > 0) {
            setCards(
              (data.productos as Record<string, string>[]).map((p) => ({
                id:                   Number(p.id) || 0,
                nombre:               String(p.nombre || ""),
                imagenLimpiaUrl:      String(p.imagenLimpiaUrl || ""),
                imagenDescripcionUrl: String(p.imagenDescripcionUrl || ""),
                imagenLimpiaFile:     null,
                imagenDescripcionFile: null,
              })),
            );
          }
        }
      } catch (err) {
        console.warn("[FavoritosEdicion] Error al cargar config:", err);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  // ─── Cambio de imagen (con compresión WebP automática) ──────────────────────

  const handleImageChange = async (
    index: number,
    kind: "limpia" | "descripcion",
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
      console.error("[FavoritosEdicion] Error al comprimir imagen, usando original:", err);
      // fallback: archivoFinal ya apunta al archivo original
    }

    const blobUrl = URL.createObjectURL(archivoFinal);

    setCards((prev) =>
      prev.map((c, i) => {
        if (i !== index) return c;
        return kind === "limpia"
          ? { ...c, imagenLimpiaUrl: blobUrl,      imagenLimpiaFile: archivoFinal }
          : { ...c, imagenDescripcionUrl: blobUrl,  imagenDescripcionFile: archivoFinal };
      }),
    );
  };

  // ─── Cambio de nombre ────────────────────────────────────────────────────────

  const handleNombreChange = (index: number, valor: string) => {
    setCards((prev) =>
      prev.map((c, i) => (i === index ? { ...c, nombre: valor } : c)),
    );
  };

  // ─── Guardar: subir a Storage + persistir en Firestore ───────────────────────

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);
    setExito(false);
    setErrorMsg(null);

    try {
      const productosGuardados = await Promise.all(
        cards.map(async (card) => {
          let imagenLimpiaUrl      = card.imagenLimpiaUrl;
          let imagenDescripcionUrl = card.imagenDescripcionUrl;

          if (card.imagenLimpiaFile) {
            const sRef = storageRef(storage, `favoritos/card-${card.id}-limpia`);
            await uploadBytes(sRef, card.imagenLimpiaFile, { contentType: card.imagenLimpiaFile.type });
            imagenLimpiaUrl = await getDownloadURL(sRef);
          }

          if (card.imagenDescripcionFile) {
            const sRef = storageRef(storage, `favoritos/card-${card.id}-descripcion`);
            await uploadBytes(sRef, card.imagenDescripcionFile, { contentType: card.imagenDescripcionFile.type });
            imagenDescripcionUrl = await getDownloadURL(sRef);
          }

          return { id: card.id, nombre: card.nombre, imagenLimpiaUrl, imagenDescripcionUrl };
        }),
      );

      await setDoc(
        doc(db, FIRESTORE_DOC.col, FIRESTORE_DOC.id),
        { productos: productosGuardados },
        { merge: true },
      );

      setCards(productosGuardados.map((p) => ({
        ...p,
        imagenLimpiaFile: null,
        imagenDescripcionFile: null,
      })));
      setExito(true);
      setTimeout(() => setExito(false), 5000);
    } catch (err: unknown) {
      console.error("[FavoritosEdicion] Error al guardar:", err);
      setErrorMsg(err instanceof Error ? err.message : "Error inesperado al guardar los cambios.");
    } finally {
      setGuardando(false);
    }
  };

  // ─── Render ──────────────────────────────────────────────────────────────────

  if (cargando) {
    return (
      <div className="flex items-center justify-center p-12 text-secondary-2 parrafo">
        Cargando configuración del carrusel…
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 flex flex-col gap-8">

      {/* Encabezado de sección */}
      <div>
        <h2 className="titulo2 text-neutral-3">Carrusel de Favoritos</h2>
        <p className="parrafo text-secondary-2 mt-1">
          Actualiza el nombre y las imágenes de cada tarjeta del carrusel de la sección "Nuestros Favoritos".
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
          Cada tarjeta tiene dos imágenes: <strong>Limpia</strong> (la que se ve por defecto) e{" "}
          <strong>Info</strong> (la que aparece al hacer hover en desktop o al tocar en móvil).
          Usa imágenes <strong>.webp</strong> verticales (ratio 3:4) de menos de <strong>500 KB</strong>.
        </p>
      </div>

      <form onSubmit={handleGuardar} className="flex flex-col gap-8">

        {cards.map((card, index) => (
          <div
            key={card.id}
            className="flex flex-col gap-4 p-4 border border-neutral-3/10 bg-neutral-2/50"
          >
            {/* Cabecera de tarjeta */}
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center bg-primary-1 text-neutral-2 text-xs font-bold w-6 h-6 leading-none flex-shrink-0">
                {index + 1}
              </span>
              <div className="flex-1">
                <label
                  htmlFor={`nombre-${card.id}`}
                  className="titulo4 text-neutral-3 text-xs block mb-1"
                >
                  Nombre del producto
                </label>
                <input
                  id={`nombre-${card.id}`}
                  type="text"
                  value={card.nombre}
                  onChange={(e) => handleNombreChange(index, e.target.value)}
                  placeholder="Ej: Toscana"
                  className="w-full px-3 py-1.5 rounded-none border border-neutral-3/20 bg-white parrafo text-neutral-3 text-sm focus:outline-none focus:border-primary-1 transition-colors"
                />
              </div>
            </div>

            {/* Imágenes: Limpia | Descripción */}
            <div className="grid grid-cols-2 gap-4">

              {/* Imagen Limpia */}
              <div className="flex flex-col gap-2">
                <p className="titulo4 text-secondary-2 text-xs">
                  Imagen Limpia{" "}
                  <span className="font-normal opacity-70">(vista por defecto)</span>
                </p>
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-3/5 border border-neutral-3/10">
                  <img
                    src={card.imagenLimpiaUrl}
                    alt={`${card.nombre} limpia`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='120'%3E%3Crect width='90' height='120' fill='%23e0d9cc'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='10' fill='%23888'%3ELimpia%3C/text%3E%3C/svg%3E";
                    }}
                  />
                  {card.imagenLimpiaFile && (
                    <span className="absolute top-1 right-1 bg-secondary-1 text-neutral-2 text-[10px] px-1.5 py-0.5 leading-none">
                      Nueva
                    </span>
                  )}
                </div>
                <input
                  ref={(el) => { limpiaRefs.current[index] = el; }}
                  type="file"
                  accept="image/webp,image/jpeg,image/png"
                  className="hidden"
                  onChange={(e) => handleImageChange(index, "limpia", e)}
                />
                <button
                  type="button"
                  onClick={() => limpiaRefs.current[index]?.click()}
                  className="w-full px-2 py-1.5 rounded-none text-xs border border-primary-1 text-primary-1 hover:bg-primary-1 hover:text-neutral-2 transition-colors duration-200 titulo4"
                >
                  Cambiar imagen Limpia
                </button>
              </div>

              {/* Imagen Descripción */}
              <div className="flex flex-col gap-2">
                <p className="titulo4 text-secondary-2 text-xs">
                  Imagen Info{" "}
                  <span className="font-normal opacity-70">(hover / tap)</span>
                </p>
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-3/5 border border-neutral-3/10">
                  <img
                    src={card.imagenDescripcionUrl}
                    alt={`${card.nombre} descripción`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='120'%3E%3Crect width='90' height='120' fill='%23e0d9cc'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='10' fill='%23888'%3EInfo%3C/text%3E%3C/svg%3E";
                    }}
                  />
                  {card.imagenDescripcionFile && (
                    <span className="absolute top-1 right-1 bg-secondary-1 text-neutral-2 text-[10px] px-1.5 py-0.5 leading-none">
                      Nueva
                    </span>
                  )}
                </div>
                <input
                  ref={(el) => { descripcionRefs.current[index] = el; }}
                  type="file"
                  accept="image/webp,image/jpeg,image/png"
                  className="hidden"
                  onChange={(e) => handleImageChange(index, "descripcion", e)}
                />
                <button
                  type="button"
                  onClick={() => descripcionRefs.current[index]?.click()}
                  className="w-full px-2 py-1.5 rounded-none text-xs border border-primary-1 text-primary-1 hover:bg-primary-1 hover:text-neutral-2 transition-colors duration-200 titulo4"
                >
                  Cambiar imagen Info
                </button>
              </div>

            </div>
          </div>
        ))}

        <p className="parrafo text-secondary-2 text-xs">
          Las imágenes se previsualizan localmente. Los cambios no se publican en la web
          hasta que hagas clic en <strong>Guardar cambios</strong>.
        </p>

        {/* Acciones */}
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

export default FavoritosEdicion;
