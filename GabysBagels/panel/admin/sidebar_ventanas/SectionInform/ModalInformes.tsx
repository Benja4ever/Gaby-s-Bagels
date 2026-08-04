import React, { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getDownloadURL, ref as storageRef, uploadBytes } from "firebase/storage";
import { db, storage } from "../../../../src/config/firebase";
import { useUser } from "../../../../src/context/UserContext";

// ─── Tipos ────────────────────────────────────────────────────────────────────

type TipoInforme = "administrativo" | "tecnico";

interface ModalInformesProps {
  onClose: () => void;
  onGuardado: () => void;
  /** Si se define, bloquea el selector de categoría en ese valor */
  categoriaFija?: TipoInforme;
}

// ─── Componente ───────────────────────────────────────────────────────────────

const ModalInformes: React.FC<ModalInformesProps> = ({ onClose, onGuardado, categoriaFija }) => {
  const { user } = useUser();

  const [titulo,      setTitulo]      = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [tipo,        setTipo]        = useState<TipoInforme>(categoriaFija ?? "administrativo");
  const [archivo,     setArchivo]     = useState<File | null>(null);
  const [guardando,   setGuardando]   = useState(false);
  const [errorMsg,    setErrorMsg]    = useState<string | null>(null);

  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      setErrorMsg("Solo se permiten archivos en formato PDF.");
      setArchivo(null);
      return;
    }
    setErrorMsg(null);
    setArchivo(file);
  };

  const validar = (): string | null => {
    if (!titulo.trim()) return "El título es obligatorio.";
    if (!archivo)       return "Debes seleccionar un archivo PDF.";
    return null;
  };

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validar();
    if (err) { setErrorMsg(err); return; }

    setGuardando(true);
    setErrorMsg(null);

    try {
      const ts          = Date.now();
      const tipoFinal     = categoriaFija ?? tipo;
      const storagePath = `informes/${tipoFinal}/${ts}_${archivo!.name}`;
      const sRef        = storageRef(storage, storagePath);

      await uploadBytes(sRef, archivo!, { contentType: "application/pdf" });
      const pdfUrl = await getDownloadURL(sRef);

      await addDoc(collection(db, "informes"), {
        titulo:        titulo.trim(),
        descripcion:   descripcion.trim(),
        tipo:          tipoFinal,
        pdfUrl,
        storagePath,
        nombreArchivo: archivo!.name,
        fechaSubida:   serverTimestamp(),
        subidoPor:     user ? `${user.nombres} ${user.apellido_1}` : "Sistema",
      });

      onGuardado();
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : "Error inesperado al subir el informe.",
      );
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative bg-white/80 backdrop-blur-md border border-white/30 rounded-lg shadow-xl w-full max-w-lg mx-4 p-6">

        {/* Cerrar */}
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer absolute top-3 right-3 text-secondary-2 hover:text-[#C03137] transition-colors"
          aria-label="Cerrar modal"
        >
          <Icon icon="hi2:x-mark" width={22} />
        </button>

        <h2 className="titulo3 text-neutral-3 mb-5">Subir nuevo informe</h2>

        <form onSubmit={handleGuardar} className="flex flex-col gap-4">

          {/* Título */}
          <label className="flex flex-col gap-1">
            <span className="titulo4 text-neutral-3 text-sm">
              Título <span className="text-[#C03137]">*</span>
            </span>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ej: Informe mensual Junio 2026"
              className="w-full px-3 py-2 border border-neutral-3/20 rounded-none bg-white parrafo text-sm focus:outline-none focus:border-[#C03137] transition-colors"
            />
          </label>

          {/* Descripción */}
          <label className="flex flex-col gap-1">
            <span className="titulo4 text-neutral-3 text-sm">
              Descripción{" "}
              <span className="text-secondary-2 font-normal text-xs">(opcional)</span>
            </span>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Notas adicionales sobre el informe…"
              rows={3}
              className="w-full px-3 py-2 border border-neutral-3/20 rounded-none bg-white parrafo text-sm resize-none focus:outline-none focus:border-[#C03137] transition-colors"
            />
          </label>

          {/* Tipo / Categoría */}
          <label className="flex flex-col gap-1">
            <span className="titulo4 text-neutral-3 text-sm">
              Categoría <span className="text-[#C03137]">*</span>
            </span>
            <select
              value={categoriaFija ?? tipo}
              onChange={(e) => setTipo(e.target.value as TipoInforme)}
              disabled={Boolean(categoriaFija)}
              className={`w-full px-3 py-2 border border-neutral-3/20 rounded-none bg-white parrafo text-sm focus:outline-none focus:border-[#C03137] transition-colors ${
                categoriaFija ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              <option value="administrativo">Administrativo</option>
              <option value="tecnico">Técnico</option>
            </select>
            {categoriaFija && (
              <span className="parrafo text-secondary-2 text-xs">
                Tu rol solo permite subir informes administrativos.
              </span>
            )}
          </label>

          {/* Archivo PDF */}
          <div className="flex flex-col gap-2">
            <span className="titulo4 text-neutral-3 text-sm">
              Archivo PDF <span className="text-[#C03137]">*</span>
            </span>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={handleFileChange}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="cursor-pointer w-full sm:w-auto px-4 py-2 border border-[#C03137] text-[#C03137] hover:bg-[#C03137] hover:text-white titulo4 text-sm transition-colors duration-200 rounded-none"
            >
              Seleccionar PDF
            </button>
            {archivo && (
              <p className="parrafo text-sm text-secondary-1 flex items-center gap-2">
                <Icon icon="mdi:file-pdf-box" width={18} className="text-[#C03137]" />
                {archivo.name}
              </p>
            )}
          </div>

          {/* Error */}
          {errorMsg && (
            <p className="parrafo text-red-600 text-sm flex items-center gap-1">
              <Icon icon="hi2:exclamation-circle" width={16} />
              {errorMsg}
            </p>
          )}

          {/* Acciones */}
          <div className="flex justify-end gap-3 pt-3 border-t border-neutral-3/10">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer px-4 py-2 border border-neutral-3/20 text-neutral-3 hover:bg-neutral-3/5 titulo4 text-sm transition-colors rounded-none"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={guardando}
              className="cursor-pointer px-5 py-2 bg-[#C03137] hover:bg-[#EEAA7D] text-white titulo4 text-sm disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 rounded-none"
            >
              {guardando ? "Subiendo…" : "Guardar informe"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ModalInformes;
