import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../../../src/config/firebase";
import type { Usuario } from "../Usuarios";

type Rol = "superadmin" | "admin" | "tecnico" | "empleado";

interface EditarUsuariosProps {
  usuario:  Usuario;
  onClose:  () => void;
  /** Llamado tras guardar con éxito (el padre muestra el toast) */
  onSave:   () => void;
}

const EditarUsuarios: React.FC<EditarUsuariosProps> = ({ usuario, onClose, onSave }) => {
  const [telefono,  setTelefono]  = useState(usuario.telefono  || "");
  const [dni,       setDni]       = useState(usuario.dni       || "");
  const [direccion, setDireccion] = useState(usuario.direccion || "");
  const [rol,       setRol]       = useState<Rol>(usuario.rol  as Rol);

  const [enviando,  setEnviando]  = useState(false);
  const [errorMsg,  setErrorMsg]  = useState<string | null>(null);

  // Sincroniza si el padre cambia el usuario (edge case con onSnapshot)
  useEffect(() => {
    setTelefono(usuario.telefono  || "");
    setDni(usuario.dni            || "");
    setDireccion(usuario.direccion || "");
    setRol(usuario.rol as Rol);
  }, [usuario]);

  const validar = (): string | null => {
    if (!rol) return "Debes seleccionar un rol.";
    return null;
  };

  const handleGuardar = async () => {
    const err = validar();
    if (err) { setErrorMsg(err); return; }

    try {
      setEnviando(true);
      setErrorMsg(null);

      await updateDoc(doc(db, "users", usuario.uid), {
        telefono:  telefono.trim(),
        dni:       dni.trim().toUpperCase(),
        direccion: direccion.trim(),
        rol,
      });

      onSave();
      onClose();
    } catch (e: unknown) {
      setErrorMsg(e instanceof Error ? e.message : "Error al guardar cambios");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="relative bg-white p-6 rounded-lg shadow-lg w-full max-w-md backdrop-blur-md bg-white/70 pointer-events-auto border border-white/50">
        {/* Cerrar */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-neutral-3 hover:text-primary-1 cursor-pointer"
          title="Cerrar"
        >
          <X size={20} />
        </button>

        <h2 className="text-lg font-semibold mb-4 text-neutral-3">
          Editar usuario
        </h2>

        {/* Datos fijos (solo lectura) */}
        <div className="mb-4 text-sm text-neutral-3">
          <p>
            <strong>Nombre:</strong>{" "}
            {usuario.nombres} {usuario.apellido_1} {usuario.apellido_2 || ""}
          </p>
          <p className="mt-1">
            <strong>Correo:</strong> {usuario.correoPersonal}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-3 text-sm text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded">
            {errorMsg}
          </div>
        )}

        {/* Campos editables */}
        <label className="block mb-2 text-sm font-medium">
          Teléfono:
          <input
            type="text"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </label>

        <label className="block mb-2 text-sm font-medium">
          DNI:
          <input
            type="text"
            value={dni}
            onChange={(e) => setDni(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded uppercase"
          />
        </label>

        <label className="block mb-2 text-sm font-medium">
          Dirección:
          <input
            type="text"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </label>

        <label className="block mb-4 text-sm font-medium">
          Rol:
          <select
            value={rol}
            onChange={(e) => setRol(e.target.value as Rol)}
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="superadmin">Super Administrador</option>
            <option value="admin">Administradora</option>
            <option value="tecnico">Técnico</option>
            <option value="empleado" disabled>
              Empleado (no disponible)
            </option>
          </select>
        </label>

        {/* Botones */}
        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded text-neutral-3 hover:bg-gray-100"
          >
            Cancelar
          </button>
          <button
            onClick={handleGuardar}
            disabled={enviando}
            className="bg-[#C66E4E] hover:bg-[#EEAA7D] text-white font-semibold py-2 px-4 rounded shadow disabled:opacity-60"
          >
            {enviando ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditarUsuarios;
