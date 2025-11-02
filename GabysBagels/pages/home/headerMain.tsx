import { useEffect, useState } from "react";

const HeaderMain = () => {
  /*Style y js para el header*/
  const segmentos = [
    { texto: "Transformamos tu ", clase: "text-white" },
    { texto: "visión", clase: "text-[#433BFF]" },
    { texto: " en ", clase: "text-white" },
    { texto: "Resultados", clase: "text-black" },
    { texto: " Digitales", clase: "text-white" },
  ];

  const textoTotal = segmentos.map(s => s.texto).join("");
  const [letrasVisibles, setLetrasVisibles] = useState(0);

  useEffect(() => {
    if (letrasVisibles < textoTotal.length) {
      const timer = setTimeout(() => setLetrasVisibles(letrasVisibles + 1), 70);
      return () => clearTimeout(timer);
    } else {
      const reinicio = setTimeout(() => setLetrasVisibles(0), 10000);
      return () => clearTimeout(reinicio);
    }
  }, [letrasVisibles]);

  const estiloEspecial = {
    WebkitTextStroke: '1px #6B7280',
  };

  let acumulado = 0;
  const renderizado = segmentos.flatMap((seg, i) => {
    const palabras = seg.texto.split(/(\s+)/);
    return palabras.map((palabra, j) => {
      const inicio = acumulado;
      const fin = acumulado + palabra.length;
      acumulado = fin;

      const visible =
        letrasVisibles >= inicio
          ? palabra.slice(0, Math.min(letrasVisibles - inicio, palabra.length))
          : "";

      return (
        <span key={`${i}-${j}`} className={seg.clase} style={estiloEspecial}>
          {visible}
        </span>
      );
    });
  });/*Fin del style*/
  return (
    <>
      <section
        className="w-full h-[800px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/imgHome/bg_hologramHome.webp')" }}
      >
        <style>
          {`
            .spinning {
              animation: spin 20s linear infinite;
            }

            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}
        </style>

        <div className="w-[90%] md:w-[80%] h-auto md:h-[70%] flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
          {/* Columna izquierda */}
          <div className="w-full md:w-1/2 space-y-4 md:space-y-6 text-center md:text-left">
            <h1 className="font-h1h2 text-3xl md:text-5xl font-bold leading-tight">
              {renderizado}
            </h1>

            <p className="font-h3 text-[#F9FAFB] text-lg md:text-xl max-w-none md:max-w-xl">
              "Desarrollamos desde landing pages impactantes hasta e-commerce inteligentes
              con análisis de ventas en tiempo real. Todo, 100% personalizado para tu marca."
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 sm:gap-4">
              <button className="font-boton text-sm md:text-base lg:text-lg font-semibold transition-colors duration-300 px-4 py-2 rounded border border-[#6B7280] bg-[#0F172A] text-white hover:bg-[#C8C5FF] hover:text-black cursor-pointer">
                ¿Conversamos sobre tu idea?
              </button>
              <button className="font-boton text-sm md:text-base lg:text-lg font-semibold transition-colors duration-300 px-4 py-2 rounded border border-[#6B7280] bg-[#DEDCFF] text-black hover:bg-[#433BFF] hover:text-white cursor-pointer">
                Empieza tu Proyecto Hoy
              </button>
            </div>
          </div>
          {/* Columna derecha */}
          <div className="w-full md:w-1/2 flex justify-center items-center">
            <img
              src="/imgHome/hologramHome.webp"
              alt="Holograma"
              className="max-h-[300px] md:max-h-full max-w-full spinning"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default HeaderMain;