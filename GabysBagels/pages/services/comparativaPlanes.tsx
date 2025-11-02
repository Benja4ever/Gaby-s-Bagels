import React from "react";
import { FaCheck } from "react-icons/fa";

const planes = [
  {
    nombre: "Basic",
    caracteristicas: [
      "Diseño Personalizado",
      "Integración con Redes Sociales",
      "Soporte técnico",
    ],
    color: "bg-[#0F172A] text-white",
    destacado: false,
  },
  {
    nombre: "Pro",
    caracteristicas: [
      "Diseño Personalizado",
      "Integración con Redes Sociales",
      "Soporte técnico",
      "Análisis de tráfico en tiempo real",
      "Pasarela de pagos",
    ],
    color: "bg-[#8580FF] text-white",
    destacado: true,
  },
  {
    nombre: "Premium",
    caracteristicas: [
      "Diseño Personalizado",
      "Integración con Redes Sociales",
      "Soporte técnico",
      "Análisis de tráfico en tiempo real",
      "Pasarela de pagos",
      "Posicionamiento SEO",
    ],
    color: "bg-[#0F172A] text-white",
    destacado: false,
  },
];

const ComparativaPlanes = () => {
  return (
    <section className="w-full bg-[#010104] text-white py-20 px-4">
      <div className="max-w-6xl mx-auto space-y-10">

        {/* Texto superior */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#DEDCFF]" style={{ WebkitTextStroke: "1px #6B7280" }}>
            Elige el Plan que Mejor se Adapte a tu Negocio
          </h2>
          <p className="text-[#F9FAFB] text-sm sm:text-base">
            "Compara nuestras opciones y encuentra la solución perfecta para tu presencia online"
          </p>
        </div>

        {/* Tarjetas de planes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {planes.map((plan, index) => (
            <div
              key={index}
              className={`relative w-full p-6 pt-8 rounded-2xl flex flex-col justify-between ${plan.color} shadow-lg`}
            >
              {plan.destacado && (
                <p className="absolute top-7 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-[#DEDCFF] text-[#433BFF] text-xs px-3 py-1 rounded-full font-bold shadow-sm z-10">
                  Más Popular
                </p>
              )}

              <div className="mt-4 text-center">
                <h3 className="text-xl sm:text-2xl font-bold mb-4">{plan.nombre}</h3>
                <ul className="text-left pl-4 space-y-3 text-sm sm:text-base">
                  {plan.caracteristicas.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <FaCheck className="text-[#0600C2] mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex justify-center">
                <button
                  className={`w-full py-3 rounded font-semibold text-center transition-all duration-300 ${plan.destacado
                      ? "bg-[#433BFF] text-white border border-[#6B7280] hover:shadow-[0_0_20px_#433BFF] hover:-translate-y-1"
                      : "border border-white text-white hover:bg-white hover:text-black hover:shadow-[0_0_20px_#ffffff] hover:-translate-y-1"
                    }`}
                >
                  Contratar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComparativaPlanes;