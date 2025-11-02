import { Link } from "react-router-dom";

const PotenciaServicio2 = () => {
  return (
    <section className="w-full bg-[#010104] flex items-center justify-center py-8 md:py-12 lg:py-16">
      <div className="w-[90%] md:w-[80%] flex flex-col justify-between h-auto md:h-[auto] lg:h-[573px]">
        {/* Contenedor superior */}
        <div className="flex flex-col md:flex-row h-auto md:h-auto lg:h-[80%]">
          {/* Imagen izquierda */}
          <div className="w-full md:w-1/2 flex items-center justify-center relative pb-6 md:pb-0">
            <div className="absolute w-[40%] md:w-[300px] lg:w-[500px] h-[80px] md:h-[180px] lg:h-[300px] bg-[#433BFF] z-0 translate-y-[20px] md:translate-y-[40px] lg:translate-y-[80px]" />
            <div className="absolute w-[40%] md:w-[300px] lg:w-[500px] h-[80px] md:h-[180px] lg:h-[300px] bg-[#DEDCFF] z-10 translate-x-4 -translate-y-2 md:translate-x-8 md:-translate-y-4 lg:translate-x-16 lg:-translate-y-8" />
            <img
              src="/img/mockup1.png"
              alt="Mockup"
              className="relative z-20 max-w-full max-h-[150px] md:max-h-[300px] lg:max-h-full object-contain"
            />
          </div>

          {/* Texto derecha */}
          <div className="w-full md:w-1/2 flex flex-col justify-center text-white pl-0 md:pl-6 lg:pl-8 space-y-2 md:space-y-3 lg:space-y-4 mt-6 md:mt-0">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-semibold">
              Proyecto{" "}
              <span className="text-[#433BFF] hover:drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)] transition-all">
                “Le Creme”
              </span>
            </h2>
            <p className="text-xs md:text-sm lg:text-lg">
              Tienda on-line con integración de pasarelas de pago y diseño
              responsive.
            </p>
            <Link
              to="/proyecto-le-creme"
              className="text-[#433BFF] text-xs md:text-sm lg:text-base font-semibold flex items-center gap-2 hover:text-white transition-all"
            >
              Ver Caso de Exito Completo...{" "}
              <span className="text-lg md:text-xl">→</span>
            </Link>
          </div>
        </div>

        {/* Contenedor inferior */}
        <div className="flex flex-col md:flex-row items-center justify-center md:justify-between pt-4 md:pt-2 lg:pt-4">
          <div className="w-full md:w-[70%] text-center md:text-left mb-2 md:mb-0">
            <p className="text-white text-sm md:text-lg">
              ¿Ya Tienes una Web y Quieres Más?
            </p>
            <p className="text-[#DEDCFF] text-[0.7rem] md:text-xs lg:text-md font-medium">
              "Mejoramos tu sitio con las últimas tecnologías y un enfoque
              estratégico."
            </p>
          </div>
          <div className="w-full md:w-[30%] flex justify-center md:justify-end">
            <Link
              to="/Proyectos"
              className="font-boton px-3 py-1.5 bg-[#433BFF] text-[#FFFFFF] border border-[#6B7280] rounded-lg hover:bg-[#8580FF] hover:text-[#0F172A] text-xs md:text-sm"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PotenciaServicio2;