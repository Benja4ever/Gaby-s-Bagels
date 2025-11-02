import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useUser } from "../context/UserContext";

import LayoutWrapper from '../components/layoutWrapper';
import HeadServicios from '../../pages/services/headServicios';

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

        try {
            const response = await axios.post('http://localhost:5000/api/users/login', {
                correo: email,
                pass: password,
            });

            if (response.data.success) {
                //Guarda el token y datos
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));

                //Actualiza el contexto
                login(response.data.user);

                alert('Inicio de sesión exitoso');

                //Redirige al dashboard si el login es de un Admin
                if (response.data.user.role === 'admin') {
                    navigate('/admin');
                } else {
                    navigate('/');
                }
            } else {
                setError(response.data.message || 'Error al iniciar sesión');
            }
        } catch (err) {
            setError('Error de conexión o credenciales incorrectas');
        } finally {
            setLoading(false);
        }
    };

    return (
        <LayoutWrapper>
            <div className="w-full">
                <HeadServicios/>
            </div>
            <main className="pt-10 pb-10 px-4 bg-[#010104]">
                <div className="max-w-md mx-auto p-4 bg-[#433BFF] rounded-xl shadow-lg border border-[#6B7280]">
                    <div className="p-4 sm:p-7">
                        <div className="text-center mb-8">
                            <h1 className="font-h1h2 text-3xl font-bold text-[#F9FAFB]"
                                style={{ color: '#F9FAFB', WebkitTextStroke: '1px #6B7280' }}>
                                Iniciar sesión
                            </h1>
                        </div>

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {error && (
                                <div className="bg-red-100 text-red-700 p-2 rounded">
                                    {error}
                                </div>
                            )}

                            <div>
                                <label className="font-h3 block text-3x1 mb-2 dark:text-[#F9FAFB]">
                                    Correo electrónico
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="font-parra w-full py-2.5 px-4 text-[#010104] hover:text-[#FBFBFE] font-lato border border-neutral-gray rounded-lg focus:ring-2 focus:ring-secondary2-300 bg-[#C8C5FF] hover:bg-[#8580FF] dark:border-neutral-600 transition-colors duration-300"
                                    placeholder="ejemplo@neodigital.com"
                                    required
                                />
                            </div>

                            <div>
                                <div className="flex justify-between mb-2">
                                    <label className="font-h3 block text-3x1 mb-2 dark:text-[#F9FAFB]">
                                        Contraseña
                                    </label>
                                    <a className="font-parra text-[#010104] text-md hover:text-[#F5F5FF] transition duration-300" href="#">
                                        ¿Olvidaste tu contraseña?
                                    </a>
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="font-parra w-full py-2.5 px-4 text-[#010104] hover:text-[#FBFBFE] font-lato border border-neutral-gray rounded-lg focus:ring-2 focus:ring-secondary2-300 bg-[#C8C5FF] hover:bg-[#8580FF] dark:border-neutral-600 transition-colors duration-300"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 border border-neutral-gray rounded focus:ring-secondary2-300 dark:bg-neutral-800"
                                    id="rememberMe"
                                />
                                <label className="font-h3 text-sm dark:text-[#F5F5FF]" htmlFor="rememberMe">
                                    Mantener sesión iniciada
                                </label>
                            </div>

                            <button type="submit"
                                className="w-full py-2 font-h3 font-bold rounded-lg text-[#F5F5FF] bg-[#433BFF] hover:text-[#010104] hover:bg-[#C8C5FF] transition-colors duration-300 cursor-pointer"
                                disabled={loading}>
                                {loading ? 'Cargando...' : 'Acceder'}
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </LayoutWrapper>
    );
};

export default LoginForm;