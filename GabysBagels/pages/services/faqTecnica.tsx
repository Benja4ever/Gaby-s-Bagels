import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";

const preguntas = [
  {
    titulo: "¿Incluyen Dominio y Hosting?",
    respuesta:
      "Sí, ofrecemos paquetes que incluyen dominio propio y alojamiento web en servidores seguros.",
  },
  {
    titulo: "¿Hacen migración de datos?",
    respuesta:
      "Sí, garantizamos una migración completa y segura desde tu plataforma anterior.",
  },
  {
    titulo: "¿El sitio es adaptable a dispositivos móviles?",
    respuesta:
      "Sí, todos nuestros desarrollos siguen el enfoque mobile-first para asegurar la mejor experiencia.",
  },
  {
    titulo: "¿Puedo integrar sistemas de pago en mi web?",
    respuesta:
      "Claro, ofrecemos integración con múltiples pasarelas como PayPal, Stripe y más.",
  },
  {
    titulo: "¿Brindan soporte técnico después de la entrega?",
    respuesta:
      "Sí, cada plan incluye soporte técnico según el nivel contratado: Básico, Estándar o Premium.",
  },
];

const FaqTecnica = () => {
  const [activa, setActiva] = useState<number | null>(null);

  const togglePregunta = (index: number) => {
    setActiva(activa === index ? null : index);
  };

  return (
    <section className="w-full bg-black text-white px-4 py-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-start">

        {/* Columna izquierda */}
        <div className="w-full md:w-1/2 flex flex-col gap-y-6">
          <div>
            <h2 className="font-h1h2 text-3xl sm:text-4xl font-bold text-[#433BFF]" style={{ WebkitTextStroke: "1px #6B7280" }}>
              Preguntas Frecuentes:
            </h2>
            <h3 className="font-h1h2 text-xl sm:text-2xl font-semibold text-[#F9FAFB]" style={{ WebkitTextStroke: "1px #6B7280" }}>
              Soporte y Servicios Técnicos
            </h3>
            <p className="font-h3 text-sm sm:text-base text-[#DEDCFF]" style={{ WebkitTextStroke: "0.2px #433BFF" }}>
              Resuelve tus dudas sobre nuestros servicios de desarrollo y mantenimiento.
            </p>
          </div>

          <img src="/imgServicios/soporte_servicios.webp" alt="Soporte" className="w-3/4 sm:w-[80%] h-auto" />

          <div>
            <p className="font-parra text-base sm:text-lg text-white">¿No encontraste tu pregunta?</p>
            <Link
              to="/proyecto-le-creme"
              className="text-[#433BFF] font-parra text-base font-semibold hover:text-white transition-all inline-flex items-center gap-2"
              style={{ WebkitTextStroke: "0.5px #433BFF" }}
            >
              Ponte en contacto con nosotros... <span className="text-xl">→</span>
            </Link>
          </div>
        </div>

        {/* Columna derecha (acordeón) */}
        <div className="w-full md:w-1/2 bg-[#D8E0EE] p-6 rounded-lg space-y-4">
          {preguntas.map((item, index) => (
            <div
              key={index}
              className="border border-[#0F172A] p-4 rounded-md transition-all duration-300"
              onMouseEnter={() => setActiva(index)}
              onMouseLeave={() => setActiva(null)}
            >
              <div className="flex justify-between items-center cursor-pointer">
                <p className="font-h3 text-base text-[#433BFF]">{item.titulo}</p>
                <FaChevronDown className="text-[#433BFF]" />
              </div>
              {activa === index && (
                <p className="mt-2 font-parra text-[#0F172A] transition-all duration-300">{item.respuesta}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqTecnica;
