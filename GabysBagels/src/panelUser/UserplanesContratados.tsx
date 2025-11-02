import { useEffect, useState } from 'react';
import axios from 'axios';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import LayoutWrapper from '../components/layoutWrapper';

const VerPlanesContratados = () => {
    const { user } = useUser();
    const navigate = useNavigate();
    const [planes, setPlanes] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchPlanes = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/planes/${user._id}`);
                setPlanes(response.data);
            } catch (err) {
                setError('❌ No se pudieron cargar los planes contratados');
            }
        };

        fetchPlanes();
    }, [user, navigate]);

    return (
        <LayoutWrapper>
            <main className="pt-30 pb-10 px-4">
                <div className="max-w-2xl mx-auto p-6 bg-[#433BFF] rounded-xl shadow-lg border border-neutral-gray text-white">
                    <h1 className="text-2xl font-bold mb-6 text-center">Planes Contratados</h1>
                    {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4">{error}</div>}

                    {planes.length === 0 ? (
                        <p className="text-center">No tienes planes contratados aún.</p>
                    ) : (
                        <ul className="space-y-4">
                            {planes.map((plan: any) => (
                                <li
                                    key={plan._id}
                                    className="bg-white text-black p-4 rounded-lg shadow border border-gray-300"
                                >
                                    <h2 className="text-lg font-semibold">{plan.nombrePlan}</h2>
                                    <p>Fecha de contratación: {new Date(plan.fechaContratacion).toLocaleDateString()}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </main>
        </LayoutWrapper>
    );
};

export default VerPlanesContratados;
