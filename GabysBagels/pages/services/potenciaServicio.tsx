// src/componentes/pages/DetalleServicio/subsecciones/Potencia2.tsx

import React from "react";
import { FaPaypal, FaChartLine, FaMobileAlt } from "react-icons/fa"; // Importando algunos iconos similares

const PotenciaServicio = () => {
  const cardsData = [
    {
      icono: <FaPaypal size={60} color="#00457C" />,
      titulo: "Integración con Paypal y otros medios de pago",
      texto: "Aumenta tus ventas ofreciendo múltiples métodos de pago seguros y rápidos.",
    },
    {
      icono: <FaChartLine size={60} color="#433BFF" />,
      titulo: "Análisis de ventas en Tiempo Real",
      texto: "Monitorea el rendimiento de tu tienda con informes automáticos y métricas clave.",
    },
    {
      icono: <FaMobileAlt size={60} color="#00BFFF" />,
      titulo: "Diseño Mobile - First",
      texto: "Atrae a usuarios con móviles con interfaces intuitivas y rápidas.",
    },
  ];

  return (
    <section className="font-parra w-full bg-[#D8E0EE] py-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cardsData.map((card, index) => (
          <div key={index} className="bg-[#C8C5FF] p-6 rounded-lg shadow-md text-center border border-[#6B7280] hover:shadow-2xl transition-shadow duration-300">
            <div className="flex justify-center mb-4 hover:scale-110 transition-transform duration-300">
              {card.icono}
            </div>
            <p className="text-lg font-semibold text-black mb-2">{card.titulo}</p>
            <p className="text-gray-700 text-sm">{card.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PotenciaServicio;