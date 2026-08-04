import { useState } from "react";
import { Icon } from "@iconify/react";
import { deleteDoc, doc } from "firebase/firestore";
import { deleteObject, ref as storageRef } from "firebase/storage";
import { db, storage } from "../../../src/config/firebase";
import { useUser } from "../../../src/context/UserContext";
import InformesAdministrativo from "./SectionInform/InformesAdministrativo";
import InformesTecnico from "./SectionInform/InformesTecnico";
import ModalInformes from "./SectionInform/ModalInformes";

// ─── Tipos ────────────────────────────────────────────────────────────────────

export interface InformeSeleccionado {
  id:          string;
  storagePath: string;
}

// ─── Componente ───────────────────────────────────────────────────────────────

export default function Informes() {
  const { user } = useUser();
  const rol = user?.rol;

  const puedeVerInformes =
    rol === "superadmin" || rol === "admin" || rol === "tecnico";
  const puedeEliminarTecnico = rol === "superadmin" || rol === "tecnico";
  const esAdmin = rol === "admin";
  const puedeEliminarMasivo = rol === "superadmin" || rol === "tecnico" || esAdmin;

  const [filtro,              setFiltro]              = useState("");
  const [actualizar,          setActualizar]          = useState(false);
  const [mostrarModal,        setMostrarModal]        = useState(false);
  const [seleccionados,       setSeleccionados]       = useState<InformeSeleccionado[]>([]);
  const [mostrarConfirm,      setMostrarConfirm]      = useState(false);
  const [eliminandoMasivo,    setEliminandoMasivo]    = useState(false);
  const [errorMasivo,         setErrorMasivo]         = useState<string | null>(null);

  const manejarBusqueda = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiltro(e.target.value);
  };

  const manejarActualizar = () => setActualizar((prev) => !prev);

  // ── Selección ──────────────────────────────────────────────────────────────

  const toggleSeleccion = (id: string, storagePath: string) => {
    setSeleccionados((prev) =>
      prev.some((s) => s.id === id)
        ? prev.filter((s) => s.id !== id)
        : [...prev, { id, storagePath }],
    );
  };

  // ── Eliminación masiva ─────────────────────────────────────────────────────

  const handleEliminarMasivo = async () => {
    setEliminandoMasivo(true);
    setErrorMasivo(null);

    try {
      await Promise.all(
        seleccionados.map(async ({ id, storagePath }) => {
          await deleteDoc(doc(db, "informes", id));
          try {
            await deleteObject(storageRef(storage, storagePath));
          } catch {
            // El archivo puede no existir en Storage; continuar
          }
        }),
      );
      setSeleccionados([]);
      setMostrarConfirm(false);
      manejarActualizar();
    } catch (err: unknown) {
      setErrorMasivo(
        err instanceof Error ? err.message : "Error inesperado al eliminar los informes.",
      );
    } finally {
      setEliminandoMasivo(false);
    }
  };

  const cancelarConfirm = () => {
    setMostrarConfirm(false);
    setErrorMasivo(null);
  };

  if (!puedeVerInformes) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 py-16 flex flex-col items-center justify-center text-center gap-4">
        <Icon icon="hi2:lock-closed" width={40} className="text-neutral-3/30" />
        <p className="parrafo text-secondary-2 text-sm leading-relaxed max-w-md">
          Acceso restringido. Este módulo no está disponible para tu rol.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col gap-8">

      {/* Encabezado de sección */}
      <div>
        <h2 className="titulo2 text-neutral-3">Informes Internos</h2>
        <p className="parrafo text-secondary-2 mt-1">
          Gestiona y consulta los informes administrativos y técnicos del negocio.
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
          Los informes se almacenan en Firebase Storage y quedan accesibles solo
          desde este panel. Cada PDF se asocia a una categoría y al usuario que lo subió.
        </p>
      </div>

      {/* Barra de controles */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">

        {/* Búsqueda */}
        <div className="relative w-full sm:w-80">
          <Icon
            icon="hi2:magnifying-glass"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-2 pointer-events-none"
            width={18}
          />
          <input
            type="text"
            value={filtro}
            onChange={manejarBusqueda}
            placeholder="Buscar por título o descripción…"
            className="w-full pl-9 pr-3 py-2 border border-neutral-3/20 rounded-none bg-white parrafo text-neutral-3 text-sm focus:outline-none focus:border-[#C03137] transition-colors"
          />
        </div>

        {/* Botones de acción */}
        <div className="flex items-center gap-2">

          {/* Eliminar seleccionados — solo roles con permiso de borrado */}
          {puedeEliminarMasivo && seleccionados.length > 0 && (
            <button
              onClick={() => setMostrarConfirm(true)}
              className="cursor-pointer flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white titulo4 text-sm transition-colors duration-200 rounded-none whitespace-nowrap"
            >
              <Icon icon="hi2:trash" width={16} />
              Eliminar seleccionados ({seleccionados.length})
            </button>
          )}

          {/* Subir nuevo informe */}
          <button
            onClick={() => setMostrarModal(true)}
            className="cursor-pointer flex items-center gap-2 px-5 py-2.5 bg-[#C03137] hover:bg-[#EEAA7D] text-white titulo4 text-sm transition-colors duration-200 rounded-none whitespace-nowrap"
          >
            <Icon icon="hi2:arrow-up-tray" width={18} />
            Subir nuevo informe
          </button>

        </div>
      </div>

      {/* Secciones de informes */}
      <InformesAdministrativo
        filtro={filtro}
        actualizar={actualizar}
        onActualizar={manejarActualizar}
        seleccionados={seleccionados}
        onToggleSeleccion={toggleSeleccion}
        puedeEliminar={puedeEliminarMasivo}
      />
      <InformesTecnico
        filtro={filtro}
        actualizar={actualizar}
        onActualizar={manejarActualizar}
        seleccionados={seleccionados}
        onToggleSeleccion={toggleSeleccion}
        puedeEliminar={puedeEliminarTecnico}
        filtrarSoloManuales={esAdmin}
      />

      {/* Modal de subida */}
      {mostrarModal && (
        <ModalInformes
          categoriaFija={esAdmin ? "administrativo" : undefined}
          onClose={() => setMostrarModal(false)}
          onGuardado={() => {
            setMostrarModal(false);
            manejarActualizar();
          }}
        />
      )}

      {/* Modal de confirmación de eliminación masiva */}
      {mostrarConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white/80 backdrop-blur-md border border-white/30 rounded-lg shadow-xl w-full max-w-sm mx-4 p-6 flex flex-col gap-4">

            <div className="flex items-start gap-3">
              <Icon
                icon="hi2:exclamation-triangle"
                width={24}
                className="text-red-600 flex-shrink-0 mt-0.5"
              />
              <div>
                <p className="titulo4 text-neutral-3">
                  ¿Eliminar {seleccionados.length} informe{seleccionados.length !== 1 ? "s" : ""}?
                </p>
                <p className="parrafo text-secondary-2 text-sm mt-1">
                  Esta acción eliminará permanentemente los archivos de Firebase Storage
                  y sus registros de Firestore. No se puede deshacer.
                </p>
              </div>
            </div>

            {errorMasivo && (
              <p className="parrafo text-red-600 text-sm flex items-center gap-1">
                <Icon icon="hi2:exclamation-circle" width={16} />
                {errorMasivo}
              </p>
            )}

            <div className="flex justify-end gap-3 pt-2 border-t border-neutral-3/10">
              <button
                type="button"
                onClick={cancelarConfirm}
                disabled={eliminandoMasivo}
                className="cursor-pointer px-4 py-2 border border-neutral-3/20 text-neutral-3 hover:bg-neutral-3/5 titulo4 text-sm transition-colors rounded-none disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleEliminarMasivo}
                disabled={eliminandoMasivo}
                className="cursor-pointer px-5 py-2 bg-red-600 hover:bg-red-700 text-white titulo4 text-sm disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 rounded-none"
              >
                {eliminandoMasivo
                  ? "Eliminando…"
                  : `Eliminar ${seleccionados.length}`}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
