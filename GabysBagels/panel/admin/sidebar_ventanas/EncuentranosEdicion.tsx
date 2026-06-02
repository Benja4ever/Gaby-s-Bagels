import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
} from "firebase/firestore";
import { db } from "../../../src/config/firebase";

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface Sucursal {
  id:            string;
  pestanaLabel:  string;
  direccion:     string;
  horarioSemana: string;
  horarioFinde:  string;
  mapEmbedUrl:   string;
}

// ─── Estado vacío del formulario ──────────────────────────────────────────────

const FORM_VACIO: Omit<Sucursal, "id"> = {
  pestanaLabel:  "",
  direccion:     "",
  horarioSemana: "",
  horarioFinde:  "",
  mapEmbedUrl:   "",
};

// ─── Colección Firestore ──────────────────────────────────────────────────────
const COL = "sucursales";

// ─── Conversión automática de URL de Google Maps a formato embed ──────────────
/**
 * Google Maps solo permite incrustar iframes con URLs de tipo embed.
 * Una URL normal (/maps/place/...) es rechazada con X-Frame-Options.
 * Esta función convierte automáticamente cualquier URL de Google Maps
 * al formato embebible: https://maps.google.com/maps?q=QUERY&output=embed
 */
function toEmbedUrl(url: string): string {
  if (!url.trim()) return url;
  // Ya es URL embed → devolver tal cual
  if (url.includes("/maps/embed") || url.includes("output=embed")) return url;

  try {
    const u = new URL(url);
    // Caso: /maps/place/NOMBRE/@lat,lng,...
    const placeMatch = u.pathname.match(/\/maps\/place\/([^/]+)/);
    if (placeMatch) {
      const place = decodeURIComponent(placeMatch[1]).replace(/\+/g, " ");
      return `https://maps.google.com/maps?q=${encodeURIComponent(place)}&output=embed`;
    }
    // Caso: ?q=QUERY (ej. maps?q=Calle+algo)
    const q = u.searchParams.get("q");
    if (q) {
      return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
    }
    // Caso: URL con coordenadas @lat,lng
    const coordMatch = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (coordMatch) {
      return `https://maps.google.com/maps?q=${coordMatch[1]},${coordMatch[2]}&output=embed`;
    }
  } catch {
    // URL inválida, devolver sin modificar
  }
  return url;
}

function esUrlEmbedValida(url: string): boolean {
  if (!url.trim()) return true; // vacío = no mostrar error
  return url.includes("/maps/embed") || url.includes("output=embed");
}

// ─── Componente ───────────────────────────────────────────────────────────────

const EncuentranosEdicion: React.FC = () => {
  const [sucursales,  setSucursales]  = useState<Sucursal[]>([]);
  const [form,        setForm]        = useState<Omit<Sucursal, "id">>(FORM_VACIO);
  const [editandoId,  setEditandoId]  = useState<string | null>(null);

  const [cargando,    setCargando]    = useState(true);
  const [guardando,   setGuardando]   = useState(false);
  const [eliminando,  setEliminando]  = useState<string | null>(null);
  const [exito,       setExito]       = useState(false);
  const [errorMsg,    setErrorMsg]    = useState<string | null>(null);

  // ─── Listener en tiempo real de Firestore ───────────────────────────────

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, COL),
      (snap) => {
        const docs = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Sucursal, "id">) }));
        // Ordenar por pestanaLabel alfabéticamente
        docs.sort((a, b) => a.pestanaLabel.localeCompare(b.pestanaLabel, "es"));
        setSucursales(docs);
        setCargando(false);
      },
      (err) => {
        console.error("[EncuentranosEdicion] Error Firestore:", err);
        setCargando(false);
      },
    );
    return () => unsub();
  }, []);

  // ─── Helpers de formulario ───────────────────────────────────────────────

  const handleField = (key: keyof Omit<Sucursal, "id">, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const cargarEnFormulario = (s: Sucursal) => {
    setEditandoId(s.id);
    setForm({
      pestanaLabel:  s.pestanaLabel,
      direccion:     s.direccion,
      horarioSemana: s.horarioSemana,
      horarioFinde:  s.horarioFinde,
      mapEmbedUrl:   s.mapEmbedUrl,
    });
    setExito(false);
    setErrorMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setForm(FORM_VACIO);
    setErrorMsg(null);
  };

  // ─── Guardar (crear o actualizar) ────────────────────────────────────────

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.pestanaLabel.trim()) {
      setErrorMsg("El nombre del barrio es obligatorio.");
      return;
    }
    setGuardando(true);
    setExito(false);
    setErrorMsg(null);

    try {
      const docId = editandoId ?? `suc-${Date.now()}`;
      // Convertir la URL al formato embed antes de guardar
      const dataToSave = {
        ...form,
        mapEmbedUrl: toEmbedUrl(form.mapEmbedUrl),
      };
      await setDoc(doc(db, COL, docId), dataToSave, { merge: true });

      setExito(true);
      setForm(FORM_VACIO);
      setEditandoId(null);
      setTimeout(() => setExito(false), 5000);
    } catch (err: unknown) {
      console.error("[EncuentranosEdicion] Error al guardar:", err);
      setErrorMsg(
        err instanceof Error ? err.message : "Error inesperado al guardar.",
      );
    } finally {
      setGuardando(false);
    }
  };

  // ─── Eliminar sucursal ───────────────────────────────────────────────────

  const handleEliminar = async (id: string) => {
    if (!confirm("¿Seguro que quieres eliminar esta sucursal? Esta acción no se puede deshacer.")) return;
    setEliminando(id);
    try {
      await deleteDoc(doc(db, COL, id));
      if (editandoId === id) cancelarEdicion();
    } catch (err) {
      console.error("[EncuentranosEdicion] Error al eliminar:", err);
    } finally {
      setEliminando(null);
    }
  };

  // ─── RENDER ───────────────────────────────────────────────────────────────

  if (cargando) {
    return (
      <div className="flex items-center justify-center p-12 text-secondary-2 parrafo">
        Cargando sucursales…
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 flex flex-col gap-8">

      {/* Título de sección */}
      <div>
        <h2 className="titulo2 text-neutral-3">Sucursales y Locales</h2>
        <p className="parrafo text-secondary-2 mt-1">
          Gestiona las sucursales que aparecen en la sección "Encuéntranos" de la web.
          Los cambios se publican en tiempo real.
        </p>
      </div>

      {/* ── Grid principal: izquierda formulario / derecha listado ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

        {/* ═══ COLUMNA IZQUIERDA: Formulario ═══════════════════════════════ */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-neutral-3/10 pb-2">
            <h3 className="titulo3 text-neutral-3">
              {editandoId ? "Editando sucursal" : "Nueva sucursal"}
            </h3>
            {editandoId && (
              <button
                type="button"
                onClick={cancelarEdicion}
                className="text-sm text-secondary-2 hover:text-neutral-3 flex items-center gap-1 transition-colors titulo4"
              >
                <Icon icon="hi2:x-mark" width={16} />
                Cancelar
              </button>
            )}
          </div>

          <form onSubmit={handleGuardar} className="flex flex-col gap-4">

            {/* Nombre del Barrio */}
            <div className="flex flex-col gap-1">
              <label htmlFor="suc-barrio" className="titulo4 text-neutral-3">
                Nombre del Barrio <span className="text-red-500">*</span>
              </label>
              <input
                id="suc-barrio"
                type="text"
                value={form.pestanaLabel}
                onChange={(e) => handleField("pestanaLabel", e.target.value)}
                placeholder="Ej: Hortaleza"
                required
                className="w-full px-3 py-2 rounded-none border border-neutral-3/20 bg-neutral-2 parrafo text-neutral-3 focus:outline-none focus:border-primary-1 transition-colors"
              />
              <p className="text-xs text-secondary-2">
                Este nombre aparecerá como pestaña de navegación en la sección "Encuéntranos".
              </p>
            </div>

            {/* Dirección */}
            <div className="flex flex-col gap-1">
              <label htmlFor="suc-direccion" className="titulo4 text-neutral-3">
                Dirección
              </label>
              <input
                id="suc-direccion"
                type="text"
                value={form.direccion}
                onChange={(e) => handleField("direccion", e.target.value)}
                placeholder="Ej: C/ Hortaleza 67, 28004, Madrid"
                className="w-full px-3 py-2 rounded-none border border-neutral-3/20 bg-neutral-2 parrafo text-neutral-3 focus:outline-none focus:border-primary-1 transition-colors"
              />
            </div>

            {/* Horario entre semana */}
            <div className="flex flex-col gap-1">
              <label htmlFor="suc-semana" className="titulo4 text-neutral-3">
                Horario entre semana
              </label>
              <input
                id="suc-semana"
                type="text"
                value={form.horarioSemana}
                onChange={(e) => handleField("horarioSemana", e.target.value)}
                placeholder="Ej: De Lunes a Viernes de 08:00 a 22:30"
                className="w-full px-3 py-2 rounded-none border border-neutral-3/20 bg-neutral-2 parrafo text-neutral-3 focus:outline-none focus:border-primary-1 transition-colors"
              />
            </div>

            {/* Horario fin de semana */}
            <div className="flex flex-col gap-1">
              <label htmlFor="suc-finde" className="titulo4 text-neutral-3">
                Horario fin de semana
              </label>
              <input
                id="suc-finde"
                type="text"
                value={form.horarioFinde}
                onChange={(e) => handleField("horarioFinde", e.target.value)}
                placeholder="Ej: Sábados y Domingos de 09:30 a 22:30"
                className="w-full px-3 py-2 rounded-none border border-neutral-3/20 bg-neutral-2 parrafo text-neutral-3 focus:outline-none focus:border-primary-1 transition-colors"
              />
            </div>

            {/* URL de Google Maps */}
            <div className="flex flex-col gap-1">
              <label htmlFor="suc-maps" className="titulo4 text-neutral-3">
                URL de Google Maps
              </label>
              <textarea
                id="suc-maps"
                value={form.mapEmbedUrl}
                onChange={(e) => handleField("mapEmbedUrl", e.target.value)}
                rows={3}
                placeholder="Pega aquí cualquier URL de Google Maps…"
                className={`w-full px-3 py-2 rounded-none resize-y border parrafo text-neutral-3 focus:outline-none transition-colors ${
                  form.mapEmbedUrl && !esUrlEmbedValida(form.mapEmbedUrl)
                    ? "border-amber-400 bg-amber-50 focus:border-amber-500"
                    : "border-neutral-3/20 bg-neutral-2 focus:border-primary-1"
                }`}
              />

              {/* Aviso si la URL no es embed */}
              {form.mapEmbedUrl && !esUrlEmbedValida(form.mapEmbedUrl) && (
                <div className="flex items-start gap-2 bg-amber-50 border border-amber-300 px-3 py-2 mt-1">
                  <Icon icon="hi2:exclamation-triangle" width={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-800 leading-relaxed">
                    Esta URL no está en formato embed. Al guardar,{" "}
                    <strong>se convertirá automáticamente</strong> al formato correcto para
                    que el mapa se muestre sin errores.
                  </p>
                </div>
              )}

              {/* URL embed ya válida */}
              {form.mapEmbedUrl && esUrlEmbedValida(form.mapEmbedUrl) && (
                <p className="text-xs text-secondary-1 flex items-center gap-1 mt-0.5">
                  <Icon icon="hi2:check-circle" width={14} />
                  URL en formato embed correcto.
                </p>
              )}

              {/* Guía paso a paso */}
              <div className="mt-2 flex flex-col gap-1">
                <p className="text-xs text-secondary-2 font-semibold">Cómo obtener la URL embed:</p>
                <ol className="text-xs text-secondary-2 flex flex-col gap-0.5 list-decimal list-inside">
                  <li>Abre <strong>Google Maps</strong> y busca la dirección.</li>
                  <li>Haz clic en <strong>Compartir</strong> (icono de enlace).</li>
                  <li>Selecciona la pestaña <strong>"Insertar un mapa"</strong>.</li>
                  <li>Copia solo la URL que aparece dentro de <code>src="…"</code>.</li>
                </ol>
                <p className="text-xs text-secondary-2 mt-1">
                  Si pegas una URL normal de Google Maps, se convertirá automáticamente.
                </p>
              </div>
            </div>

            {/* Mensajes */}
            {errorMsg && (
              <p className="parrafo text-red-600 text-sm flex items-center gap-1">
                <Icon icon="hi2:exclamation-circle" width={18} />
                {errorMsg}
              </p>
            )}
            {exito && (
              <p className="parrafo text-secondary-1 text-sm flex items-center gap-1">
                <Icon icon="hi2:check-circle" width={18} />
                {editandoId ? "Sucursal actualizada correctamente." : "Sucursal agregada correctamente."}
              </p>
            )}

            {/* Botón */}
            <button
              type="submit"
              disabled={guardando}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-none bg-primary-1 text-neutral-2 hover:bg-primary-1/85 disabled:opacity-60 disabled:cursor-not-allowed titulo4 transition-colors duration-200"
            >
              {guardando ? (
                <>
                  <Icon icon="hi2:arrow-path" className="animate-spin" width={18} />
                  Guardando…
                </>
              ) : editandoId ? (
                <>
                  <Icon icon="hi2:check" width={18} />
                  Guardar cambios
                </>
              ) : (
                <>
                  <Icon icon="hi2:plus" width={18} />
                  Agregar nueva sucursal
                </>
              )}
            </button>

          </form>
        </div>

        {/* ═══ COLUMNA DERECHA: Listado de sucursales ══════════════════════ */}
        <div className="flex flex-col gap-4">
          <h3 className="titulo3 text-neutral-3 border-b border-neutral-3/10 pb-2">
            Sucursales registradas{" "}
            <span className="text-sm font-normal text-secondary-2">
              ({sucursales.length})
            </span>
          </h3>

          {sucursales.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 gap-3 text-secondary-2 border border-dashed border-neutral-3/20">
              <Icon icon="hi2:map-pin" width={36} className="opacity-40" />
              <p className="parrafo text-sm">No hay sucursales todavía.</p>
              <p className="text-xs">Usa el formulario de la izquierda para agregar la primera.</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {sucursales.map((suc) => (
                <li
                  key={suc.id}
                  className={`flex flex-col gap-2 p-4 border transition-colors ${
                    editandoId === suc.id
                      ? "border-primary-1 bg-[#F4EFE4]/40"
                      : "border-neutral-3/15 bg-neutral-2/50 hover:border-neutral-3/30"
                  }`}
                >
                  {/* Cabecera de la tarjeta */}
                  <div className="flex items-start justify-between gap-2">
                    <span className="titulo4 text-neutral-3 text-base leading-tight">
                      {suc.pestanaLabel || <em className="text-secondary-2">Sin nombre</em>}
                    </span>
                    {editandoId === suc.id && (
                      <span className="text-[10px] bg-primary-1 text-neutral-2 px-2 py-0.5 leading-none flex-shrink-0 self-center">
                        Editando
                      </span>
                    )}
                  </div>

                  {/* Detalles */}
                  <div className="flex flex-col gap-1">
                    {suc.direccion && (
                      <p className="text-xs text-secondary-2 flex items-start gap-1.5">
                        <Icon icon="hi2:map-pin" width={14} className="mt-0.5 flex-shrink-0" />
                        {suc.direccion}
                      </p>
                    )}
                    {suc.horarioSemana && (
                      <p className="text-xs text-secondary-2 flex items-start gap-1.5">
                        <Icon icon="hi2:clock" width={14} className="mt-0.5 flex-shrink-0" />
                        {suc.horarioSemana}
                      </p>
                    )}
                    {suc.horarioFinde && (
                      <p className="text-xs text-secondary-2 flex items-start gap-1.5">
                        <Icon icon="hi2:calendar-days" width={14} className="mt-0.5 flex-shrink-0" />
                        {suc.horarioFinde}
                      </p>
                    )}
                    {suc.mapEmbedUrl && (
                      <p className="text-xs text-secondary-1 flex items-center gap-1.5 mt-0.5">
                        <Icon icon="hi2:check-circle" width={14} className="flex-shrink-0" />
                        Mapa configurado
                      </p>
                    )}
                  </div>

                  {/* Acciones */}
                  <div className="flex gap-2 pt-2 border-t border-neutral-3/10 mt-1">
                    <button
                      type="button"
                      onClick={() => cargarEnFormulario(suc)}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm border border-primary-1 text-primary-1 hover:bg-primary-1 hover:text-neutral-2 transition-colors duration-200 titulo4"
                    >
                      <Icon icon="hi2:pencil-square" width={15} />
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEliminar(suc.id)}
                      disabled={eliminando === suc.id}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm border border-red-400 text-red-500 hover:bg-red-500 hover:text-white transition-colors duration-200 titulo4 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Icon
                        icon={eliminando === suc.id ? "hi2:arrow-path" : "hi2:trash"}
                        width={15}
                        className={eliminando === suc.id ? "animate-spin" : ""}
                      />
                      {eliminando === suc.id ? "Eliminando…" : "Eliminar"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
};

export default EncuentranosEdicion;
