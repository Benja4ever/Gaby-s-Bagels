import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useUser } from "../../../../src/context/UserContext";

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { login } = useUser();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const url = `${import.meta.env.VITE_API_BASE_URL}/api/users/login`;
    const payload = {
      correo: email,
      pass: password,
    };

    // 🔍 DEBUG FRONT: ver qué se envía y a dónde
    console.log("🧪 LOGIN REQUEST FRONT:");
    console.log("➡️ URL:", url);
    console.log("➡️ Payload:", payload);

    try {
      const response = await axios.post(url, payload);

      console.log("✅ LOGIN RESPONSE FRONT:", response.status, response.data);

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('firstLogin', JSON.stringify(response.data.firstLogin));

        login(response.data.user);

        console.log("🎯 Usuario logueado:", response.data.user);
        console.log("🔐 Rol detectado:", response.data.user.role);

        if (response.data.firstLogin) {
          navigate('/nueva-contraseña');
          return;
        }

        const role = response.data.user.role;

        if (role === 'admin' || role === 'superadmin' || role === 'tecnico') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setError(response.data.message || 'Error al iniciar sesión');
      }
    } catch (err: unknown) {
      // 🔍 DEBUG FRONT: ver exactamente qué responde el backend
      if (axios.isAxiosError(err)) {
        console.log("🔴 LOGIN ERROR FRONT:");
        console.log("   Status:", err.response?.status);
        console.log("   Data:", err.response?.data);
        console.log("   Message:", err.message);

        if (err.response?.status === 401) {
          const msgFromApi =
            (err.response.data as any)?.message ||
            'Credenciales incorrectas';
          setError(msgFromApi);
        } else {
          setError('Error de conexión con el servidor');
        }
      } else {
        console.log("❌ ERROR NO AXIOS:", err);
        setError('Error inesperado al iniciar sesión');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-0 bg-white/10 backdrop-blur-md shadow-lg border border-white/20 rounded-2xl">
      <div className="w-full border border-neutral-4 rounded-lg p-6 space-y-4">
        <p className="titulo3 text-neutral-4 font-bold mb-6 text-center">
          Iniciar sesión
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="text-red-600 text-sm font-medium text-center">
              {error}
            </div>
          )}

          <div className="flex flex-col">
            <label className="mb-1 titulo4 text-neutral-4">
              Correo electrónico
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="p-2 rounded-md border border-neutral-4 focus:outline-none focus:ring-2 focus:ring-primary-1"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 titulo4 text-neutral-4">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="p-2 rounded-md border border-neutral-4 focus:outline-none focus:ring-2 focus:ring-primary-1"
            />
          </div>

          <button
            type="submit"
            className="w-full h-[43px] rounded-[5px] text-center border bg-secondary-1 cursor-pointer hover:scale-105 flex items-center justify-center"
            disabled={loading}
          >
            {loading ? 'Cargando...' : 'Acceder'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
