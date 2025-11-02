import { useState, useEffect } from 'react';
import axios from 'axios';
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

import LayoutWrapper from "../components/layoutWrapper";

const ContratarServicio = () => {
  const { user } = useUser();
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleContratar = async (nombrePlan: string) => {
    setMensaje('');
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/planes', {
        usuario: user?._id,
        nombrePlan,
      });

      if (response.status === 201) {
        setMensaje('✅ Servicio contratado con éxito');
      } else {
        setError('❌ Error al contratar el servicio');
      }
    } catch (err) {
      setError('❌ No se pudo conectar con el servidor');
    }
  };

  return (
    <LayoutWrapper>
      <main className="pt-30 pb-10 px-4">
        <div className="max-w-md mx-auto p-6 bg-[#433BFF] rounded-xl shadow-lg border border-neutral-gray">
          <h1 className="text-2xl font-bold text-white mb-6 text-center">Contratar un Plan</h1>

          <div className="space-y-4">
            <button
              onClick={() => handleContratar("Basic")}
              className="w-full py-2 font-bold bg-blue-500 rounded-lg hover:bg-blue-600 text-white"
            >
              Contratar Basic
            </button>
            <button
              onClick={() => handleContratar("Pro")}
              className="w-full py-2 font-bold bg-purple-500 rounded-lg hover:bg-purple-600 text-white"
            >
              Contratar Pro
            </button>
            <button
              onClick={() => handleContratar("Premium")}
              className="w-full py-2 font-bold bg-green-500 rounded-lg hover:bg-green-600 text-white"
            >
              Contratar Premium
            </button>

            {mensaje && <div className="bg-green-100 text-green-700 p-2 rounded">{mensaje}</div>}
            {error && <div className="bg-red-100 text-red-700 p-2 rounded">{error}</div>}
          </div>
        </div>
      </main>
    </LayoutWrapper>
  );
};

export default ContratarServicio;
