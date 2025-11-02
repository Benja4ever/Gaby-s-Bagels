import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const CtaFinal = () => {
  const segmentos = [
    { texto: "¿Listo para transformar tu ", clase: "font-h1h2 text-white font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl" },
    { texto: "presencia OnLine?", clase: "font-h1h2 text-[#433BFF] font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl" },
  ];

  const textoTotal = segmentos.map(s => s.texto).join("");
  const [letrasVisibles, setLetrasVisibles] = useState(0);

  useEffect(() => {
    if (letrasVisibles < textoTotal.length) {
      const timer = setTimeout(() => setLetrasVisibles(letrasVisibles + 1), 70);
      return () => clearTimeout(timer);
    } else {
      const reinicio = setTimeout(() => setLetrasVisibles(0), 8000);
      return () => clearTimeout(reinicio);
    }
  }, [letrasVisibles]);

  let acumulado = 0;
  const renderizado = segmentos.map((seg, i) => {
    const inicio = acumulado;
    const fin = acumulado + seg.texto.length;
    acumulado = fin;
    const visible = letrasVisibles >= inicio
      ? seg.texto.slice(0, Math.min(letrasVisibles - inicio, seg.texto.length))
      : "";
    return (
      <span key={i} className={seg.clase}>
        {visible}
      </span>
    );
  });

  return (
    <section className="w-full min-h-[600px] bg-[#010104] flex justify-center items-center px-4 py-16 overflow-hidden">
      <style>
        {`
          .globe-spin {
            animation: slowspin 30s linear infinite;
          }
          @keyframes slowspin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>

      <div className="w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Columna izquierda */}
        <div className="w-full md:w-[55%] flex flex-col justify-center items-center lg:items-start text-center lg:text-left space-y-4 md:space-y-6">
          {/* Texto animado */}
          <h1 className="leading-tight text-xl sm:text-2xl md:text-3xl lg:text-5xl">
            {renderizado}
          </h1>

          {/* Texto secundario */}
          <p className="font-parra text-gray-300 text-base sm:text-lg max-w-xl md:max-w-md">
            Obtén un presupuesto personalizado y descubre cómo podemos ayudarte a alcanzar tus objetivos digitales.
          </p>

          {/* Botones */}
          <div className="font-boton flex flex-col sm:flex-row gap-2 md:gap-4 pt-4">
            <Link
              to="/contacto"
              className="px-3 py-1.5 rounded bg-[#010104] hover:bg-[#DEDCFF] text-white hover:text-black transition duration-300 border border-[#6B7280] text-sm md:text-base text-center"
            >
              ¿Conversamos sobre tu idea?
            </Link>
            <Link
              to="/formulario"
              className="font-boton px-3 py-1.5 rounded bg-[#DEDCFF] hover:bg-[#433BFF] text-black hover:text-white font-semibold transition duration-300 border border-[#6B7280] text-sm md:text-base text-center">
              Empieza tu Proyecto Hoy
            </Link>
          </div>
        </div>

        {/* Columna derecha (mano + esfera) */}
        <div className="w-full md:w-[45%] relative flex items-center justify-center overflow-visible">
          {/* Mano */}
          <img
            src="/img/mano.png"
            alt="Mano"
            className="w-[180px] sm:w-[240px] md:w-[300px] lg:w-[460px] relative z-10"
          />

          {/* Esfera superpuesta */}
          <img
            src="/img/olograma.png"
            alt="Esfera"
            className="absolute z-20 globe-spin"
            style={{
              width: '60%',
              bottom: '25%',
              left: '15%',
              transform: 'translateX(-50%)'
            }}
          />
        </div>

      </div>
    </section>
  );
};

export default CtaFinal;