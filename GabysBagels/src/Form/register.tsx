import { UserProvider } from "../context/UserContext";
import { useState } from 'react';
import axios from 'axios';

import LayoutWrapper from "../components/layoutWrapper";
import HeadServicios from "../../pages/services/headServicios";

const RegisterForm = () => {
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        apellido2: '',
        correo: '',
        birthDate: '',
        telefono: '',
        pass: '',
        consentimiento: false,
    });

    const [imagen, setImagen] = useState<File | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [showPass, setShowPass] = useState(false);
    const [repeatPass, setRepeatPass] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formDataToSend = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            formDataToSend.append(key, value.toString());
        });

        if (imagen) {
            formDataToSend.append("imagen", imagen);
        }
        try {
            const response = await axios.post('http://localhost:5000/api/users', formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.status === 201) {
                alert('Usuario registrado con éxito ✅');
                console.log(response.data);
                setFormData({
                    nombre: '',
                    apellido: '',
                    apellido2: '',
                    correo: '',
                    birthDate: '',
                    telefono: '',
                    pass: '',
                    consentimiento: false,
                });
                setImagen(null);
            } else {
                setError('Algo salió mal al registrar el usuario');
            }
        } catch (err) {
            setError('Error al conectar con el servidor');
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
                <div className="max-w-4xl mx-auto p-4 bg-[#433BFF] rounded-xl shadow-lg border border-neutral-gray">
                    <div className="p-4 sm:p-6 md:p-8">
                        <div className="text-center mb-8">
                            <h1
                                className="font-h1h2 text-2xl sm:text-3xl font-bold text-[#F9FAFB]"
                                style={{ color: '#F9FAFB', WebkitTextStroke: '1px #6B7280' }}
                            >
                                Registro de usuario
                            </h1>
                        </div>

                        <form className="space-y-6" onSubmit={handleSubmit} encType="multipart/form-data">
                            {error && <div className="bg-red-100 text-red-700 p-2 rounded">{error}</div>}

                            <div>
                                <label
                                    className="font-parra block text-sm sm:text-base mb-2 dark:text-[#F9FAFB]"
                                    style={{ color: '#F9FAFB', WebkitTextStroke: '0.1px #6B7280' }}
                                >
                                    Foto de perfil (opcional)
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setImagen(e.target.files?.[0] || null)}
                                    className="font-parra w-full py-2.5 px-2 rounded-lg text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#2B26A5] transition-colors duration-300 cursor-pointer"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {([
                                    { label: 'Nombres', name: 'nombre', required: true, type: 'text' },
                                    { label: 'Primer Apellido', name: 'apellido', required: true, type: 'text' },
                                    { label: 'Segundo Apellido', name: 'apellido2', required: false, type: 'text' },
                                    { label: 'Correo Electrónico', name: 'correo', required: true, type: 'email' },
                                    { label: 'Fecha de Nacimiento', name: 'birthDate', required: true, type: 'date' },
                                ] as const).map(({ label, name, required, type }) => (
                                    <div key={name}>
                                        <label
                                            className="font-h3 block text-sm sm:text-base mb-2 dark:text-[#F9FAFB]"
                                            style={{ color: '#F9FAFB', WebkitTextStroke: '0.1px #6B7280' }}
                                        >
                                            {label}
                                        </label>
                                        <input
                                            type={type}
                                            name={name}
                                            placeholder={label}
                                            value={formData[name] as string}
                                            onChange={handleChange}
                                            required={required}
                                            className="font-parra w-full py-2.5 px-4 rounded-lg text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#2B26A5] transition-colors duration-300 cursor-pointer focus:ring-2 dark:border-neutral-600"
                                        />
                                    </div>
                                ))}

                                <div>
                                    <label
                                        className="font-h3 block text-sm sm:text-base mb-2 dark:text-[#F9FAFB]"
                                        style={{ color: '#F9FAFB', WebkitTextStroke: '0.1px #6B7280' }}
                                    >
                                        Teléfono móvil
                                    </label>
                                    <div className="flex gap-3">
                                        <span className="inline-flex items-center px-3 rounded-l-md font-parra py-2.5 text-[#010104] hover:text-[#FBFBFE] border border-neutral-gray bg-[#C8C5FF] hover:bg-[#8580FF] dark:border-neutral-600">
                                            +34
                                        </span>
                                        <input
                                            type="tel"
                                            name="telefono"
                                            placeholder="Número de teléfono"
                                            value={formData.telefono}
                                            onChange={handleChange}
                                            className="font-parra w-full py-2.5 px-4 rounded-lg text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#2B26A5] transition-colors duration-300 cursor-pointer dark:border-neutral-600"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        className="font-h3 block text-sm sm:text-base mb-2 dark:text-[#F9FAFB]"
                                        style={{ color: '#F9FAFB', WebkitTextStroke: '0.1px #6B7280' }}
                                    >
                                        Contraseña
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPass ? 'text' : 'password'}
                                            name="pass"
                                            placeholder="Contraseña"
                                            value={formData.pass}
                                            onChange={handleChange}
                                            required
                                            className="font-parra w-full py-2.5 px-4 pr-10 rounded-lg text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#2B26A5] transition-colors duration-300 cursor-pointer dark:border-neutral-600"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPass(!showPass)}
                                            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-600"
                                        >
                                            {showPass ? 'Ocultar' : 'Mostrar'}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label
                                        className="font-h3 block text-sm sm:text-base mb-2 dark:text-[#F9FAFB]"
                                        style={{ color: '#F9FAFB', WebkitTextStroke: '0.1px #6B7280' }}
                                    >
                                        Repetir contraseña
                                    </label>
                                    <input
                                        type={showPass ? 'text' : 'password'}
                                        placeholder="Repetir contraseña"
                                        value={repeatPass}
                                        onChange={(e) => setRepeatPass(e.target.value)}
                                        required
                                        className="font-parra w-full py-2.5 px-4 rounded-lg text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#2B26A5] transition-colors duration-300 cursor-pointer dark:border-neutral-600"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    name="consentimiento"
                                    checked={formData.consentimiento}
                                    onChange={handleChange}
                                    id="consentimiento"
                                />
                                <label htmlFor="consentimiento" className="font-h3 text-sm sm:text-base dark:text-[#F5F5FF]">
                                    Acepto los términos y condiciones
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-2.5 font-h3 font-bold rounded-lg text-[#F5F5FF] bg-[#433BFF] hover:text-[#010104] hover:bg-[#C8C5FF] transition-colors duration-300 cursor-pointer"
                                disabled={loading}
                            >
                                {loading ? 'Registrando...' : 'Registrarse'}
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </LayoutWrapper>
    );
};

export default RegisterForm;
