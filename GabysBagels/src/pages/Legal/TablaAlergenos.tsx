import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import LayoutWrapper from "../../componentes/Layout/layoutWrapper";
import BotonDescargarPDF from "../../componentes/Layout/Buttons/BotonDescargarPDF";
import { db } from "../../config/firebase";
import {
  ALERGENOS_DEFAULT_FILE_NAME,
  ALERGENOS_FIRESTORE,
} from "../../config/alergenos";

const TablaAlergenos = () => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState(ALERGENOS_DEFAULT_FILE_NAME);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const docRef = doc(db, ALERGENOS_FIRESTORE.col, ALERGENOS_FIRESTORE.id);

    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setPdfUrl(typeof data.pdfUrl === "string" ? data.pdfUrl : null);
          if (typeof data.fileName === "string" && data.fileName.trim()) {
            setFileName(data.fileName);
          }
        } else {
          setPdfUrl(null);
        }
        setCargando(false);
      },
      (error) => {
        console.warn("[TablaAlergenos] Error al leer Firestore:", error);
        setCargando(false);
      },
    );

    return unsubscribe;
  }, []);

  const viewerUrl = pdfUrl ? `${pdfUrl}#toolbar=0` : null;

  return (
    <LayoutWrapper>
      <article className="max-w-5xl mx-auto px-6 py-12 space-y-8">
        <header className="space-y-4">
          <h1 className="titulo2 font-bold text-primary-1">
            Tabla de Alérgenos
          </h1>
          <p className="parrafo leading-relaxed text-neutral-4">
            En Gaby&apos;s Bagels nos importa tu seguridad. Consulta el
            documento oficial con la información detallada sobre alérgenos
            presentes en nuestros productos. Puedes descargarlo en tu
            dispositivo o visualizarlo directamente desde esta página en
            pantallas de escritorio.
          </p>
        </header>

        {cargando ? (
          <p className="parrafo text-neutral-4 leading-relaxed">
            Cargando documento…
          </p>
        ) : pdfUrl ? (
          <>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <BotonDescargarPDF pdfUrl={pdfUrl} fileName={fileName} />
              <p className="parrafo text-sm text-neutral-4 leading-relaxed md:hidden">
                En dispositivos móviles, utiliza el botón de descarga para
                consultar el PDF con tu visor habitual.
              </p>
            </div>

            <div className="hidden md:block w-full rounded-lg overflow-hidden border border-neutral-2/60 shadow-sm">
              <iframe
                src={viewerUrl ?? undefined}
                title="Tabla de Alérgenos — Gaby's Bagels"
                className="w-full h-[700px] bg-neutral-2/20"
              />
            </div>
          </>
        ) : (
          <p className="parrafo leading-relaxed text-neutral-4">
            El documento de alérgenos estará disponible próximamente. Vuelve a
            consultar esta sección en breve.
          </p>
        )}
      </article>
    </LayoutWrapper>
  );
};

export default TablaAlergenos;
