import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  type Timestamp,
  where,
} from "firebase/firestore";
import { deleteObject, ref as storageRef } from "firebase/storage";
import { db, storage } from "../../../../src/config/firebase";
import type { Informe } from "./InformesAdministrativo";
import type { InformeSeleccionado } from "../Informes";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatFecha = (ts: Timestamp | null): string => {
  if (!ts) return "—";
  return ts.toDate().toLocaleDateString("es-ES", {
    day:   "2-digit",
    month: "short",
    year:  "numeric",
  });
};

const esInformeManualOGuia = (titulo: string): boolean =>
  /manual|guía|guia/i.test(titulo);

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface Props {
  filtro:             string;
  actualizar:         boolean;
  onActualizar:       () => void;
  seleccionados:      InformeSeleccionado[];
  onToggleSeleccion:  (id: string, storagePath: string) => void;
  puedeEliminar?:     boolean;
  filtrarSoloManuales?: boolean;
}

// ─── Componente ───────────────────────────────────────────────────────────────

const InformesTecnico: React.FC<Props> = ({
  filtro,
  seleccionados,
  onToggleSeleccion,
  puedeEliminar = true,
  filtrarSoloManuales = false,
}) => {
  const [informes,   setInformes]   = useState<Informe[]>([]);
  const [cargando,   setCargando]   = useState(true);
  const [eliminando, setEliminando] = useState<string | null>(null);
  const [errorMsg,   setErrorMsg]   = useState<string | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, "informes"),
      where("tipo", "==", "tecnico"),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs: Informe[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Informe, "id">),
        }));
        docs.sort((a, b) => (b.fechaSubida?.toMillis() ?? 0) - (a.fechaSubida?.toMillis() ?? 0));
        setInformes(docs);
        setCargando(false);
      },
      (err) => {
        console.error("[InformesTecnico]", err);
        setCargando(false);
      },
    );

    return unsubscribe;
  }, []);

  const handleEliminar = async (informe: Informe) => {
    if (!confirm(`¿Eliminar el informe "${informe.titulo}"? Esta acción no se puede deshacer.`)) return;

    setEliminando(informe.id);
    setErrorMsg(null);

    try {
      await deleteDoc(doc(db, "informes", informe.id));
      try {
        await deleteObject(storageRef(storage, informe.storagePath));
      } catch {
        // El archivo puede no existir en Storage; continuar
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Error al eliminar el informe.");
    } finally {
      setEliminando(null);
    }
  };

  const informesFiltrados = (() => {
    let lista = filtro.trim()
      ? informes.filter(
          (i) =>
            i.titulo.toLowerCase().includes(filtro.toLowerCase()) ||
            (i.descripcion ?? "").toLowerCase().includes(filtro.toLowerCase()),
        )
      : informes;

    if (filtrarSoloManuales) {
      lista = lista.filter((i) => esInformeManualOGuia(i.titulo));
    }

    return lista;
  })();

  const estaSeleccionado = (id: string) => seleccionados.some((s) => s.id === id);

  return (
    <section className="flex flex-col gap-4">

      <h3 className="titulo3 text-neutral-3 border-b border-neutral-3/10 pb-2 flex items-center gap-2">
        <Icon icon="hi2:wrench-screwdriver" width={20} className="text-[#C03137]" />
        Informes Técnicos
      </h3>

      {errorMsg && (
        <p className="parrafo text-red-600 text-sm flex items-center gap-1">
          <Icon icon="hi2:exclamation-circle" width={16} />
          {errorMsg}
        </p>
      )}

      {cargando ? (
        <p className="parrafo text-secondary-2 text-sm">Cargando informes…</p>
      ) : informesFiltrados.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 bg-white/50 border border-neutral-3/10">
          <Icon icon="hi2:document-text" width={36} className="text-neutral-3/30 mb-2" />
          <p className="parrafo text-secondary-2 text-sm">
            {filtro
              ? "No hay resultados para esa búsqueda."
              : filtrarSoloManuales
                ? "No hay manuales o guías técnicas disponibles para tu rol."
                : "No hay informes técnicos todavía."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-neutral-3/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F7D7C2] text-neutral-3">
                {puedeEliminar && (
                  <th className="w-10 px-4 py-3"></th>
                )}
                <th className="px-4 py-3 text-left titulo4 font-semibold">Título</th>
                <th className="px-4 py-3 text-left titulo4 font-semibold hidden md:table-cell">Descripción</th>
                <th className="px-4 py-3 text-left titulo4 font-semibold hidden sm:table-cell whitespace-nowrap">Fecha subida</th>
                <th className="px-4 py-3 text-left titulo4 font-semibold hidden lg:table-cell">Subido por</th>
                <th className="px-4 py-3 text-center titulo4 font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {informesFiltrados.map((inf, idx) => {
                const seleccionado = estaSeleccionado(inf.id);
                return (
                  <tr
                    key={inf.id}
                    className={`border-t border-neutral-3/10 transition-colors ${
                      seleccionado
                        ? "bg-[#C03137]/5"
                        : idx % 2 === 0
                          ? "bg-white"
                          : "bg-neutral-1/40"
                    } hover:bg-[#F7D7C2]/30`}
                  >
                    {/* Checkbox circular — solo roles con permiso de borrado */}
                    {puedeEliminar && (
                      <td className="w-10 px-4 py-3">
                        <label className="cursor-pointer flex items-center justify-center">
                          <input
                            type="checkbox"
                            checked={seleccionado}
                            onChange={() => onToggleSeleccion(inf.id, inf.storagePath)}
                            className="sr-only"
                          />
                          <span
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-150 focus-within:ring-2 focus-within:ring-[#C03137]/30 ${
                              seleccionado
                                ? "bg-[#C03137] border-[#C03137]"
                                : "border-neutral-300 bg-white"
                            }`}
                          >
                            {seleccionado && (
                              <Icon icon="hi2:check" width={9} className="text-white" />
                            )}
                          </span>
                        </label>
                      </td>
                    )}

                    <td className="px-4 py-3 parrafo text-neutral-3 font-medium max-w-[200px] truncate">
                      {inf.titulo}
                    </td>
                    <td className="px-4 py-3 parrafo text-secondary-2 hidden md:table-cell max-w-[240px] truncate">
                      {inf.descripcion || "—"}
                    </td>
                    <td className="px-4 py-3 parrafo text-secondary-2 hidden sm:table-cell whitespace-nowrap">
                      {formatFecha(inf.fechaSubida)}
                    </td>
                    <td className="px-4 py-3 parrafo text-secondary-2 hidden lg:table-cell">
                      {inf.subidoPor || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <a
                          href={inf.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 border border-[#C03137] text-[#C03137] hover:bg-[#C03137] hover:text-white titulo4 text-xs transition-colors duration-200 rounded-none"
                          title="Ver PDF"
                        >
                          <Icon icon="mdi:file-pdf-box" width={14} />
                          Ver
                        </a>
                        {puedeEliminar && (
                          <button
                            onClick={() => handleEliminar(inf)}
                            disabled={eliminando === inf.id}
                            className="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 border border-neutral-3/20 text-neutral-3 hover:border-red-400 hover:text-red-500 titulo4 text-xs transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-none"
                            title="Eliminar informe"
                          >
                            <Icon icon="hi2:trash" width={14} />
                            {eliminando === inf.id ? "…" : "Borrar"}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Contador */}
      {!cargando && informesFiltrados.length > 0 && (
        <p className="parrafo text-xs text-secondary-2 text-right">
          {informesFiltrados.length} informe{informesFiltrados.length !== 1 ? "s" : ""}
        </p>
      )}

    </section>
  );
};

export default InformesTecnico;
