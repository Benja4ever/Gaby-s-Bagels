import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API =
  import.meta.env.VITE_API_BASE_URL ||
  "https://am3c-backend.onrender.com";

const NuevaContraseña: React.FC = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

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
      const token = localStorage.getItem("token") || "";
      const user = JSON.parse(localStorage.getItem("user") || "{}");

      const res = await fetch(`${API}/api/users/${user._id}/password`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ pass: password }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Error al actualizar la contraseña");
      }

      setExito("Contraseña actualizada con éxito");
      setError("");

      setTimeout(() => {
        if (user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/"); // De momento socias al home
        }
      }, 2000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-neutral-5/30 backdrop-blur-md">
      <div className="relative bg-white/80 backdrop-blur-md border border-white/30 rounded-lg shadow-lg w-full max-w-md p-6">
        <p className="text-xl font-bold text-neutral-1 mb-4 text-center">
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
            <label className="block text-sm font-medium text-neutral-1 mb-1">
              Nueva contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-secondary-1"
              required
            />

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
            <label className="block text-sm font-medium text-neutral-1 mb-1">
              Confirmar contraseña
            </label>
            <input
              type="password"
              value={confirmar}
              onChange={(e) => setConfirmar(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-secondary-1"
              required
            />
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="submit"
              className="bg-[#C03137] hover:bg-[#EEAA7D] text-white font-semibold py-2 px-4 rounded shadow"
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
