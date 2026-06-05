import React, { useState } from "react";
import { X } from "lucide-react";
import { doc, setDoc, Timestamp } from "firebase/firestore";
import { db, createUserWithoutSignIn } from "../../../../src/config/firebase";
import type { Usuario } from "../Usuarios";

type Rol = "superadmin" | "admin" | "tecnico" | "empleado";

interface ModalUsuariosProps {
  onClose: () => void;
  onSaved: () => void;
}

/* -----------------------------------------
   Utilidades
----------------------------------------- */

const generarPasswordTemporal = (): string => {
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower = "abcdefghijkmnpqrstuvwxyz";
  const nums  = "23456789";
  const syms  = "!@#$%^&*";

  const pick = (chars: string, n: number) =>
    Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join("");

  return (pick(upper, 2) + pick(lower, 4) + pick(nums, 2) + pick(syms, 2))
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
};

const copyText = async (txt: string): Promise<void> => {
  try { await navigator.clipboard.writeText(txt); } catch { /* ignora */ }
};

/* -----------------------------------------
   Componente
----------------------------------------- */

const ModalUsuarios: React.FC<ModalUsuariosProps> = ({ onClose, onSaved }) => {
  const [nombres,         setNombres]        = useState("");
  const [apellido_1,      setApellido1]      = useState("");
  const [apellido_2,      setApellido2]      = useState("");
  const [correoPersonal,  setCorreoPersonal] = useState("");
  const [telefono,        setTelefono]       = useState("");
  const [dni,             setDni]            = useState("");
  const [rol,             setRol]            = useState<Rol>("admin");

  const [tempPassword] = useState(generarPasswordTemporal);

  const [enviando,    setEnviando]   = useState(false);
  const [errorMsg,    setErrorMsg]   = useState<string | null>(null);
  const [credenciales, setCredenciales] = useState<{ correo: string; password: string } | null>(null);

  const validar = (): string | null => {
    if (!nombres.trim())        return "El nombre es obligatorio.";
    if (!apellido_1.trim())     return "El primer apellido es obligatorio.";
    if (!correoPersonal.trim()) return "El correo personal es obligatorio.";
    if (!/\S+@\S+\.\S+/.test(correoPersonal)) return "El formato del correo no es válido.";
    if (!rol)                   return "Debes seleccionar un rol.";
    return null;
  };

  const handleGuardar = async () => {
    const err = validar();
    if (err) { setErrorMsg(err); return; }

    try {
      setEnviando(true);
      setErrorMsg(null);

      const correo = correoPersonal.trim().toLowerCase();

      // 1️⃣ Crear usuario en Firebase Auth sin afectar la sesión del admin
      const uid = await createUserWithoutSignIn(correo, tempPassword);

      // 2️⃣ Crear documento en Firestore con el mismo UID
      const perfil: Omit<Usuario, "uid"> = {
        nombres:        nombres.trim(),
        apellido_1:     apellido_1.trim(),
        apellido_2:     apellido_2.trim(),
        correoPersonal: correo,
        telefono:       telefono.trim(),
        dni:            dni.trim().toUpperCase(),
        rol,
        isFirstLogin:   true,
        isActive:       true,
        createdAt:      Timestamp.now(),
        deletedAt:      null,
      };

      await setDoc(doc(db, "users", uid), perfil);

      // 3️⃣ Mostrar credenciales y notificar al padre
      setCredenciales({ correo, password: tempPassword });
      onSaved();

    } catch (e: unknown) {
      setErrorMsg(e instanceof Error ? e.message : "Error desconocido al crear usuario");
    } finally {
      setEnviando(false);
    }
  };

  /* ── Vista: credenciales generadas ── */
  if (credenciales) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
        <div className="relative bg-white/80 backdrop-blur-md p-6 rounded-lg shadow-lg w-full max-w-md pointer-events-auto border border-white/50">
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-neutral-3 hover:text-primary-1"
          >
            <X size={20} />
          </button>

          <h2 className="text-lg font-semibold mb-3">Usuario creado correctamente</h2>

          <div className="space-y-2 bg-white/80 border border-neutral-200 rounded p-3">
            <p className="text-sm">
              <strong>Correo: </strong>{credenciales.correo}
            </p>
            <p className="text-sm">
              <strong>Contraseña temporal: </strong>{credenciales.password}
            </p>
          </div>

          <div className="mt-4 flex gap-2 justify-end">
            <button
              onClick={() => copyText(`${credenciales.correo}\n${credenciales.password}`)}
              className="px-4 py-2 border rounded"
            >
              Copiar
            </button>
            <button
              onClick={onClose}
              className="bg-[#C03137] hover:bg-[#EEAA7D] text-white font-semibold py-2 px-4 rounded"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Vista: formulario ── */
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="relative bg-white/80 backdrop-blur-md p-6 rounded-lg shadow-lg w-full max-w-md pointer-events-auto border border-white/50 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-neutral-3 hover:text-primary-1"
        >
          <X size={20} />
        </button>

        <h2 className="text-lg font-semibold mb-4">Crear nuevo usuario</h2>

        {errorMsg && (
          <div className="mb-3 text-sm text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded">
            {errorMsg}
          </div>
        )}

        <label className="block mb-2 text-sm font-medium">
          Nombres:
          <input
            type="text"
            value={nombres}
            onChange={(e) => setNombres(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </label>

        <label className="block mb-2 text-sm font-medium">
          Apellido 1:
          <input
            type="text"
            value={apellido_1}
            onChange={(e) => setApellido1(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </label>

        <label className="block mb-2 text-sm font-medium">
          Apellido 2 (opcional):
          <input
            type="text"
            value={apellido_2}
            onChange={(e) => setApellido2(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </label>

        <label className="block mb-2 text-sm font-medium">
          Correo personal:
          <input
            type="email"
            value={correoPersonal}
            onChange={(e) => setCorreoPersonal(e.target.value)}
            placeholder="empleado@ejemplo.com"
            className="w-full p-2 border rounded"
            autoComplete="off"
          />
        </label>

        <label className="block mb-2 text-sm font-medium">
          Teléfono:
          <input
            type="text"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </label>

        <label className="block mb-2 text-sm font-medium">
          DNI:
          <input
            type="text"
            value={dni}
            onChange={(e) => setDni(e.target.value)}
            className="w-full p-2 border rounded uppercase"
          />
        </label>

        <label className="block mb-2 text-sm font-medium">
          Rol:
          <select
            value={rol}
            onChange={(e) => setRol(e.target.value as Rol)}
            className="w-full p-2 border rounded"
          >
            <option value="superadmin">Super Administrador</option>
            <option value="admin">Administradora</option>
            <option value="tecnico">Técnico</option>
            <option value="empleado" disabled>
              Empleado (no disponible)
            </option>
          </select>
        </label>

        <label className="block mb-4 text-sm font-medium">
          Contraseña temporal:
          <div className="flex gap-2">
            <input
              type="text"
              value={tempPassword}
              readOnly
              className="w-full p-2 border rounded bg-gray-100"
            />
            <button
              type="button"
              onClick={() => copyText(tempPassword)}
              className="px-3 border rounded"
            >
              Copiar
            </button>
          </div>
        </label>

        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded text-neutral-3 hover:bg-gray-100">
            Cancelar
          </button>
          <button
            onClick={handleGuardar}
            disabled={enviando}
            className="bg-[#C66E4E] hover:bg-[#EEAA7D] text-white font-semibold py-2 px-4 rounded disabled:opacity-60"
          >
            {enviando ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalUsuarios;
