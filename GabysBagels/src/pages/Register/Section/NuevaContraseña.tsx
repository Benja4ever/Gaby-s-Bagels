import React, { useState } from "react";
import { updatePassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../../config/firebase";
import { Icon } from "@iconify/react";

const ADMIN_ROLES = ["admin", "superadmin", "tecnico"];

const NuevaContraseña: React.FC = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  // Estados para alternar la visibilidad de las contraseñas
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false);

  // Regex de validación
  const regex = {
    length: /^.{8,}$/,
    uppercase: /[A-Z]/,
    lowercase: /[a-z]/,
    number: /[0-9]/,
    special: /[!@#$%^&*(),.?":{}|<>]/,
  };

  // Validaciones dinámicas
  const validaciones = {
    length: regex.length.test(password),
    uppercase: regex.uppercase.test(password),
    lowercase: regex.lowercase.test(password),
    number: regex.number.test(password),
    special: regex.special.test(password),
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validar que cumpla todos los requisitos
    if (Object.values(validaciones).includes(false)) {
      setError("La contraseña no cumple con todos los requisitos.");
      return;
    }

    if (password !== confirmar) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    try {
      const currentUser = auth.currentUser;
      if (!currentUser) throw new Error("No hay sesión activa. Vuelve a iniciar sesión.");

      // Actualizar contraseña en Firebase Auth
      await updatePassword(currentUser, password);

      // Marcar primer acceso como completado en Firestore
      await setDoc(
        doc(db, "users", currentUser.uid),
        { isFirstLogin: false },
        { merge: true },
      );

      // Leer rol del perfil mínimo guardado en localStorage por el Login
      const stored = localStorage.getItem("user");
      const role = stored ? (JSON.parse(stored) as { role?: string }).role ?? "customer" : "customer";

      setExito("Contraseña actualizada con éxito");
      setError("");

      setTimeout(() => {
        if (ADMIN_ROLES.includes(role)) {
          navigate("/admin");
        } else {
          navigate("/home");
        }
      }, 2000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error al actualizar la contraseña");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-neutral-5/30 backdrop-blur-md">
      <div className="relative bg-white/80 backdrop-blur-md border border-white/30 rounded-lg shadow-lg w-full max-w-md p-6">
        <p className="text-xl font-bold text-primary-1 mb-4 text-center">
          Introduce tu nueva contraseña
        </p>

        {error && (
          <p className="mb-3 text-red-600 font-medium text-sm">{error}</p>
        )}
        {exito && (
          <p className="mb-3 text-green-600 font-medium text-sm">{exito}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary-1 mb-1">
              Nueva contraseña
            </label>
            <div className="relative flex items-center">
              <input
                type={mostrarPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-secondary-1"
                required
              />
              <button
                type="button"
                onClick={() => setMostrarPassword(!mostrarPassword)}
                className="absolute right-3 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                <Icon
                  icon={mostrarPassword ? "mdi:eye-off" : "mdi:eye"}
                  className="w-5 h-5"
                />
              </button>
            </div>

            {/* Lista de validaciones */}
            <ul className="mt-2 text-sm space-y-1">
              <li className={validaciones.length ? "text-green-600" : "text-red-600"}>
                {validaciones.length ? "✔️" : "✖️"} Mínimo 8 caracteres
              </li>
              <li className={validaciones.uppercase ? "text-green-600" : "text-red-600"}>
                {validaciones.uppercase ? "✔️" : "✖️"} Al menos 1 mayúscula (Ej: A, B, C)
              </li>
              <li className={validaciones.lowercase ? "text-green-600" : "text-red-600"}>
                {validaciones.lowercase ? "✔️" : "✖️"} Al menos 1 minúscula (Ej: a, b, c)
              </li>
              <li className={validaciones.number ? "text-green-600" : "text-red-600"}>
                {validaciones.number ? "✔️" : "✖️"} Al menos 1 número (Ej: 1, 2, 3)
              </li>
              <li className={validaciones.special ? "text-green-600" : "text-red-600"}>
                {validaciones.special ? "✔️" : "✖️"} Al menos 1 caracter especial (Ej: !, @, #)
              </li>
            </ul>
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-1 mb-1">
              Confirmar contraseña
            </label>
            <div className="relative flex items-center">
              <input
                type={mostrarConfirmar ? "text" : "password"}
                value={confirmar}
                onChange={(e) => setConfirmar(e.target.value)}
                className="w-full p-2 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-secondary-1"
                required
              />
              <button
                type="button"
                onClick={() => setMostrarConfirmar(!mostrarConfirmar)}
                className="absolute right-3 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                <Icon
                  icon={mostrarConfirmar ? "mdi:eye-off" : "mdi:eye"}
                  className="w-5 h-5"
                />
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="submit"
              className="bg-[#C66E4E] hover:bg-[#EEAA7D] text-white font-semibold py-2 px-4 rounded shadow"
            >
              Guardar nueva contraseña
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NuevaContraseña;