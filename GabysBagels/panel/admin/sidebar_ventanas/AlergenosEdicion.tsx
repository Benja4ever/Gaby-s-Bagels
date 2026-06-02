import React, { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { doc, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import {
  getDownloadURL,
  ref as storageRef,
  uploadBytes,
} from "firebase/storage";
import { db, storage } from "../../../src/config/firebase";
import {
  ALERGENOS_DEFAULT_FILE_NAME,
  ALERGENOS_FIRESTORE,
  ALERGENOS_STORAGE_PATH,
} from "../../../src/config/alergenos";

const AlergenosEdicion: React.FC = () => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [archivo, setArchivo] = useState<File | null>(null);
  const [nombreArchivo, setNombreArchivo] = useState<string>("");

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [exito, setExito] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const docRef = doc(db, ALERGENOS_FIRESTORE.col, ALERGENOS_FIRESTORE.id);

    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setPdfUrl(typeof data.pdfUrl === "string" ? data.pdfUrl : null);
        } else {
          setPdfUrl(null);
        }
        setCargando(false);
      },
      (error) => {
        console.warn("[AlergenosEdicion] Error al leer Firestore:", error);
        setCargando(false);
      },
    );

    return unsubscribe;
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setErrorMsg("Solo se permiten archivos en formato PDF.");
      setArchivo(null);
      setNombreArchivo("");
      return;
    }

    setErrorMsg(null);
    setArchivo(file);
    setNombreArchivo(file.name);
  };

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!archivo) {
      setErrorMsg("Selecciona un archivo PDF antes de guardar.");
      return;
    }

    setGuardando(true);
    setExito(false);
    setErrorMsg(null);

    try {
      const fileStorageRef = storageRef(storage, ALERGENOS_STORAGE_PATH);
      await uploadBytes(fileStorageRef, archivo, {
        contentType: "application/pdf",
      });
      const publicUrl = await getDownloadURL(fileStorageRef);

      await setDoc(
        doc(db, ALERGENOS_FIRESTORE.col, ALERGENOS_FIRESTORE.id),
        {
          pdfUrl: publicUrl,
          fileName: ALERGENOS_DEFAULT_FILE_NAME,
          storagePath: ALERGENOS_STORAGE_PATH,
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );

      setPdfUrl(publicUrl);
      setArchivo(null);
      setNombreArchivo("");
      if (fileRef.current) fileRef.current.value = "";

      setExito(true);
      setTimeout(() => setExito(false), 5000);
    } catch (err: unknown) {
      console.error("[AlergenosEdicion] Error al subir PDF:", err);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Error inesperado al subir el documento.",
      );
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) {
    return (
      <div className="flex items-center justify-center p-12 text-secondary-2 parrafo">
        Cargando configuración de alérgenos…
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 flex flex-col gap-8">
      <div>
        <h2 className="titulo2 text-neutral-3">Documentos y Alérgenos</h2>
        <p className="parrafo text-secondary-2 mt-1">
          Sube el PDF oficial de la tabla de alérgenos. Cada nueva subida
          reemplaza automáticamente el documento anterior en Firebase Storage.
        </p>
      </div>

      <div className="flex items-start gap-3 bg-[#F2E5AA33] border border-[#F2E5AA] px-4 py-3">
        <Icon
          icon="hi2:information-circle"
          className="text-primary-1 flex-shrink-0 mt-0.5"
          width={22}
          height={22}
        />
        <p className="parrafo text-secondary-2 text-sm leading-relaxed">
          El archivo se guardará en la ruta fija{" "}
          <strong>{ALERGENOS_STORAGE_PATH}</strong>. La web pública leerá la
          URL actualizada en tiempo real desde Firestore.
        </p>
      </div>

      <form onSubmit={handleGuardar} className="flex flex-col gap-6">
        <section className="flex flex-col gap-4">
          <h3 className="titulo3 text-neutral-3 border-b border-neutral-3/10 pb-2">
            Tabla de Alérgenos (PDF)
          </h3>

          {pdfUrl && (
            <div className="flex items-center gap-2 parrafo text-sm text-secondary-1">
              <Icon icon="hi2:document-check" width={18} />
              Documento publicado actualmente.{" "}
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-primary-1 hover:opacity-80 transition-opacity"
              >
                Ver PDF actual
              </a>
            </div>
          )}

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
            className="w-full sm:w-auto px-4 py-2 rounded-none border border-primary-1 text-primary-1 hover:bg-primary-1 hover:text-neutral-2 transition-colors duration-200 titulo4 text-sm"
          >
            Seleccionar archivo PDF
          </button>

          {nombreArchivo && (
            <p className="parrafo text-sm text-neutral-3 flex items-center gap-2">
              <Icon icon="mdi:file-pdf-box" width={20} className="text-primary-1" />
              Archivo seleccionado: <strong>{nombreArchivo}</strong>
            </p>
          )}
        </section>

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
              PDF subido y publicado correctamente.
            </p>
          )}

          <button
            type="submit"
            disabled={guardando || !archivo}
            className="px-6 py-2.5 rounded-none bg-primary-1 text-neutral-2 hover:bg-primary-1/85 disabled:opacity-60 disabled:cursor-not-allowed titulo4 transition-colors duration-200"
          >
            {guardando ? "Subiendo…" : "Publicar PDF"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AlergenosEdicion;
