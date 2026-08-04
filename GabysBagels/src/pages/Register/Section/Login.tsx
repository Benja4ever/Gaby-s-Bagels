import { useState } from "react";
import { signInWithEmailAndPassword, type AuthError } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../../config/firebase";
import type { UserProfile } from "../../../context/UserContext";

const AUTH_ERRORS: Record<string, string> = {
  "auth/invalid-credential": "Correo o contraseña incorrectos.",
  "auth/user-not-found": "No existe ninguna cuenta con ese correo.",
  "auth/wrong-password": "Contraseña incorrecta.",
  "auth/user-disabled": "Esta cuenta ha sido deshabilitada.",
  "auth/too-many-requests":
    "Demasiados intentos fallidos. Espera unos minutos e inténtalo de nuevo.",
  "auth/network-request-failed":
    "Error de red. Comprueba tu conexión a internet.",
  "auth/invalid-email": "El formato del correo electrónico no es válido.",
};

const ADMIN_ROLES: UserProfile["rol"][] = ["admin", "superadmin", "tecnico", "empleado"];

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { user: fbUser } = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      // TEMPORARY: bypass Firestore/roles for emergency admin access — remove after fix
      if (email.trim() === "brianguerrac120@gmail.com") {
        localStorage.setItem(
          "user",
          JSON.stringify({
            _id: fbUser.uid,
            email: fbUser.email,
            role: "superadmin",
          }),
        );
        navigate("/admin");
        return;
      }

      const snap = await getDoc(doc(db, "users", fbUser.uid));
      const profile = snap.exists()
        ? (snap.data() as Omit<UserProfile, "uid">)
        : null;

      if (profile && profile.isActive === false) {
        setError(AUTH_ERRORS["auth/user-disabled"]);
        return;
      }

      const role = profile?.rol ?? "customer";
      const isFirstLogin = profile?.isFirstLogin ?? false;

      localStorage.setItem(
        "user",
        JSON.stringify({ _id: fbUser.uid, email: fbUser.email, role }),
      );

      if (isFirstLogin) {
        navigate("/nueva-contraseña");
        return;
      }

      if (ADMIN_ROLES.includes(role as UserProfile["rol"])) {
        navigate("/admin");
      } else {
        navigate("/home");
      }
    } catch (err) {
      const code = (err as AuthError).code ?? "";
      setError(
        AUTH_ERRORS[code] ??
          "Error inesperado al iniciar sesión. Inténtalo de nuevo.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white/10 backdrop-blur-md shadow-lg border border-white/20 rounded-2xl">
      <div className="w-full border border-neutral-4 rounded-lg p-6 sm:p-8 space-y-4">
        <p className="titulo3 text-neutral-4 font-bold mb-2 text-center">
          Iniciar sesión
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="text-red-600 text-sm font-medium text-center">
              {error}
            </div>
          )}

          <div className="flex flex-col">
            <label htmlFor="login-email" className="mb-1 titulo4 text-neutral-4">
              Correo electrónico
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full p-2 rounded-md border border-neutral-4 focus:outline-none focus:ring-2 focus:ring-primary-1"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="login-password"
              className="mb-1 titulo4 text-neutral-4"
            >
              Contraseña
            </label>
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full p-2 rounded-md border border-neutral-4 focus:outline-none focus:ring-2 focus:ring-primary-1"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              id="show-password"
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
              className="h-4 w-4 accent-primary-1 cursor-pointer"
            />
            <label
              htmlFor="show-password"
              className="parrafo text-sm text-neutral-4 cursor-pointer select-none"
            >
              Mostrar contraseña
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[43px] rounded-[5px] text-center border bg-secondary-1 text-neutral-2 cursor-pointer hover:scale-105 flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 transition-transform"
          >
            {loading ? "Iniciando sesión..." : "Acceder"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
