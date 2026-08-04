import { useEffect, useMemo, useState } from "react";
import { FaEdit, FaTrash, FaUser, FaPlus, FaDownload, FaPowerOff } from "react-icons/fa";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../../src/config/firebase";
import { useUser } from "../../../src/context/UserContext";
import ModalUsuarios from "./Usuarios/ModalUsuarios";
import EditarUsuarios from "./Usuarios/EditarUsuarios";

// ─── Tipos ────────────────────────────────────────────────────────────────────

type Rol          = "superadmin" | "admin" | "tecnico" | "empleado";
type FiltroEstado = "activos" | "inactivos" | "todos";

export type Usuario = {
  uid:            string;
  nombres:        string;
  apellido_1:     string;
  apellido_2?:    string;
  correoPersonal: string;
  telefono?:      string;
  dni?:           string;
  direccion?:     string;
  rol:            Rol;
  isActive:       boolean;
  isFirstLogin:   boolean;
  createdAt?:     Timestamp;
  deletedAt?:     Timestamp | null;
};

// ─── Componente ───────────────────────────────────────────────────────────────

export default function Usuarios() {
  const { user } = useUser();

  const [usuarios,        setUsuarios]        = useState<Usuario[]>([]);
  const [busqueda,        setBusqueda]        = useState("");
  const [filtroRol,       setFiltroRol]       = useState<"todos" | Rol>("todos");
  const [filtroEstado,    setFiltroEstado]    = useState<FiltroEstado>("todos");

  const [loading,         setLoading]         = useState(true);
  const [errorMsg,        setErrorMsg]        = useState<string | null>(null);
  const [mensajeExito,    setMensajeExito]    = useState<string | null>(null);

  const [mostrarCrear,    setMostrarCrear]    = useState(false);
  const [usuarioEditar,   setUsuarioEditar]   = useState<Usuario | null>(null);
  const [usuarioEliminar, setUsuarioEliminar] = useState<Usuario | null>(null);

  // ─── Listener en tiempo real ─────────────────────────────────────────────

  useEffect(() => {
    setLoading(true);
    const unsub = onSnapshot(
      collection(db, "users"),
      (snap) => {
        const docs = snap.docs.map((d) => ({ uid: d.id, ...d.data() } as Usuario));
        setUsuarios(docs);
        setLoading(false);
      },
      (err) => {
        setErrorMsg(err.message);
        setLoading(false);
      },
    );
    return () => unsub();
  }, []);

  // ─── Filtros ─────────────────────────────────────────────────────────────

  const listaFiltrada = useMemo(() => {
    const byEstado = (u: Usuario) => {
      if (filtroEstado === "activos")   return u.isActive  === true;
      if (filtroEstado === "inactivos") return u.isActive  === false;
      return true;
    };
    const byText = (u: Usuario) =>
      `${u.nombres} ${u.apellido_1} ${u.correoPersonal}`
        .toLowerCase()
        .includes(busqueda.toLowerCase());
    const byRole = (u: Usuario) => {
      if (filtroRol === "todos") return true;
      return u.rol === filtroRol;
    };

    return usuarios.filter((u) => byEstado(u) && byText(u) && byRole(u));
  }, [usuarios, busqueda, filtroRol, filtroEstado]);

  // ─── Toast helper ────────────────────────────────────────────────────────

  const toast = (msg: string) => {
    setMensajeExito(msg);
    setTimeout(() => setMensajeExito(null), 4000);
  };

  // ─── Alta / Baja lógica ──────────────────────────────────────────────────

  const handleCambiarEstado = async (u: Usuario) => {
    try {
      const ref = doc(db, "users", u.uid);
      if (u.isActive) {
        await updateDoc(ref, { isActive: false, deletedAt: Timestamp.now() });
        toast(`${u.nombres} dado de baja correctamente`);
      } else {
        await updateDoc(ref, { isActive: true, deletedAt: null });
        toast(`${u.nombres} dado de alta correctamente`);
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Error al cambiar estado");
    }
  };

  // ─── Borrado físico ──────────────────────────────────────────────────────

  const handleEliminar = async (uid: string) => {
    try {
      await deleteDoc(doc(db, "users", uid));
      setUsuarioEliminar(null);
      toast("Usuario eliminado definitivamente");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Error al eliminar usuario");
    }
  };

  // ─── Callbacks de modales ────────────────────────────────────────────────

  const onUsuarioCreado = () => toast("Usuario creado con éxito");

  const onGuardarEdicion = () => {
    setUsuarioEditar(null);
    toast("Usuario actualizado correctamente");
  };

  // ─── Permisos (RGPD: datos personales solo para Dirección / Superadmin) ──

  const rol = user?.rol;
  const puedeCompilar = rol === "superadmin" || rol === "tecnico";
  const accesoRestringido =
    rol === "tecnico" || rol === "admin" || !puedeCompilar;

  if (accesoRestringido) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 py-16 flex flex-col items-center justify-center text-center gap-4">
        <div className="w-14 h-14 rounded-full bg-neutral-3/5 flex items-center justify-center">
          <FaUser className="text-neutral-3/40 text-2xl" />
        </div>
        <p className="parrafo text-secondary-2 text-sm leading-relaxed max-w-md">
          Acceso restringido. Módulo exclusivo para la gestión de personal de la
          Dirección (Superadmin).
        </p>
      </div>
    );
  }

  // ─── RENDER ──────────────────────────────────────────────────────────────

  return (
    <>
      <div className="p-6">
        <h2 className="text-2xl font-bold text-neutral-3 mb-6">
          Gestión de usuarios
        </h2>

        {loading && (
          <div className="mb-4 text-neutral-3">Cargando usuarios...</div>
        )}

        {errorMsg && (
          <div className="mb-4 text-red-600 bg-red-50 border border-red-200 px-4 py-2 rounded">
            {errorMsg}
          </div>
        )}

        {/* Filtros */}
        <div className="flex flex-wrap gap-2 items-center mb-4">
          <input
            type="text"
            placeholder="Buscar por nombre o correo"
            className="p-2 border rounded w-full sm:w-1/3"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <select
            className="p-2 border rounded"
            value={filtroRol}
            onChange={(e) => setFiltroRol(e.target.value as "todos" | Rol)}
          >
            <option value="todos">Todos los roles</option>
            <option value="superadmin">Superadministradores</option>
            <option value="admin">Administradoras</option>
            <option value="tecnico">Técnicos</option>
            <option value="empleado" disabled>Empleados (no disponible)</option>
          </select>

          <select
            className="p-2 border rounded"
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value as FiltroEstado)}
          >
            <option value="activos">Usuarios Activos (Alta)</option>
            <option value="inactivos">Usuarios Inactivos (Baja)</option>
            <option value="todos">Todos</option>
          </select>

          <button className="p-2 border rounded cursor-pointer" title="Exportar">
            <FaDownload />
          </button>

          <button
            onClick={() => setMostrarCrear(true)}
            className="flex items-center gap-2 bg-[#366140] text-white px-4 py-2 rounded hover:bg-[#EEAA7D]"
          >
            <FaPlus /> Nuevo Usuario
          </button>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="min-w-full text-sm">
            <thead className="bg-primary-1 text-neutral-1 font-semibold">
              <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Nombres</th>
                <th className="px-4 py-2">Apellido 1</th>
                <th className="px-4 py-2">Apellido 2</th>
                <th className="px-4 py-2">Correo</th>
                <th className="px-4 py-2">Teléfono</th>
                <th className="px-4 py-2">Rol</th>
                <th className="px-4 py-2">DNI</th>
                <th className="px-4 py-2">Estado</th>
                <th className="px-4 py-2">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {listaFiltrada.map((u) => {
                const celdaInactiva = !u.isActive ? "text-secondary-2" : "";
                return (
                <tr key={u.uid} className="odd:bg-gray-100 even:bg-white">
                  <td className="px-4 py-2 font-mono text-xs">{u.uid.slice(-4)}</td>

                  <td className={`px-4 py-2 flex items-center gap-2 ${celdaInactiva}`}>
                    <FaUser className="text-[#C03137]" />
                    {u.nombres}
                  </td>

                  <td className={`px-4 py-2 ${celdaInactiva}`}>{u.apellido_1}</td>
                  <td className={`px-4 py-2 ${celdaInactiva}`}>{u.apellido_2 || "—"}</td>
                  <td className={`px-4 py-2 ${celdaInactiva}`}>{u.correoPersonal}</td>
                  <td className={`px-4 py-2 ${celdaInactiva}`}>{u.telefono || "—"}</td>
                  <td className="px-4 py-2 capitalize">{u.rol}</td>
                  <td className={`px-4 py-2 ${celdaInactiva}`}>{u.dni || "—"}</td>

                  <td className="px-4 py-2">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                        u.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {u.isActive ? "Alta" : "Baja"}
                    </span>
                  </td>

                  <td className="px-4 py-2">
                    <div className="flex gap-3 justify-center">
                      {/* Editar */}
                      <button
                        onClick={() => setUsuarioEditar(u)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Editar"
                      >
                        <FaEdit />
                      </button>

                      {/* Alta / Baja lógica */}
                      <button
                        onClick={() => handleCambiarEstado(u)}
                        title={u.isActive ? "Dar de baja" : "Dar de alta"}
                        className={
                          u.isActive
                            ? "text-amber-500 hover:text-amber-700"
                            : "text-red-600 hover:text-red-800"
                        }
                      >
                        <FaPowerOff />
                      </button>

                      {/* Borrado físico */}
                      <button
                        onClick={() => setUsuarioEliminar(u)}
                        className="text-red-600 hover:text-red-800"
                        title="Eliminar permanentemente"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              );
              })}

              {!loading && listaFiltrada.length === 0 && (
                <tr>
                  <td
                    colSpan={10}
                    className="px-4 py-6 text-center text-neutral-3"
                  >
                    No se encontraron usuarios con ese criterio.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal crear */}
      {mostrarCrear && (
        <ModalUsuarios
          onClose={() => setMostrarCrear(false)}
          onSaved={onUsuarioCreado}
        />
      )}

      {/* Modal editar */}
      {usuarioEditar && (
        <EditarUsuarios
          usuario={usuarioEditar}
          onClose={() => setUsuarioEditar(null)}
          onSave={onGuardarEdicion}
        />
      )}

      {/* Confirmación borrado físico */}
      {usuarioEliminar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="relative bg-white p-6 rounded-lg shadow-lg w-full max-w-md backdrop-blur-md pointer-events-auto">
            <h3 className="text-lg font-bold mb-2 text-primary-1">
              ¿Eliminar este usuario?
            </h3>
            <p className="mb-1 text-sm text-gray-700">
              Esta acción es <span className="font-semibold text-red-600">irreversible</span>.
              El usuario desaparecerá de Firebase Auth y de Firestore.
            </p>
            <p className="mb-4 text-sm font-semibold text-secondary-1">
              {usuarioEliminar.nombres} {usuarioEliminar.apellido_1}
              <span className="block text-gray-500 font-normal">
                {usuarioEliminar.correoPersonal}
              </span>
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setUsuarioEliminar(null)}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleEliminar(usuarioEliminar.uid)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-neutral-2 rounded font-semibold"
              >
                Eliminar definitivamente
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast de éxito */}
      {mensajeExito && (
        <div className="fixed bottom-4 right-4 bg-green-600/90 text-white px-6 py-3 rounded-lg shadow-lg">
          {mensajeExito}
        </div>
      )}
    </>
  );
}
