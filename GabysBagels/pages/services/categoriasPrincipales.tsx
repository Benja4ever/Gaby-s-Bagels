import { Link } from "react-router-dom";

const CategoriasPrincipales = () => {
  return (
    <section className="relative z-20 -mt-16 sm:-mt-20 md:-mt-24 lg:-mt-32 w-full min-h-[auto] bg-[#010104] text-white flex items-center justify-center rounded-t-2xl md:rounded-t-3xl shadow-2xl px-4 py-8 md:py-12">
      <div className="w-full max-w-7xl h-full flex flex-col gap-8 md:gap-12">
        {/* TÍTULOS SUPERIORES */}
        <div className="text-center space-y-3 md:space-y-4">
          <h2 className="font-h1h2 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold" style={{ color: "#433BFF", WebkitTextStroke: "0.5px #6B7280" }}>
            Servicios Digitales que Transforman tu Marca
          </h2>
          <p className="font-parra text-sm sm:text-base md:text-lg text-[#F9FAFB]">
            Desde el desarrollo web hasta la optimización continua, encuentra la solución ideal para tu proyecto.
          </p>
        </div>

        {/* TARJETAS DE SERVICIOS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 justify-center items-start">
          {/* Tarjeta 1 */}
          <div className="bg-[#0F172A] rounded-xl md:rounded-2xl border border-[#DEDCFF] p-4 md:p-6 shadow-lg text-center transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_30px_#433BFF]">
            <h3 className="font-h3 text-lg sm:text-xl font-semibold mb-3 md:mb-4" style={{ color: "#FBFBFE", WebkitTextStroke: "0.3px #6B7280" }}>
              Desarrollo Digital
            </h3>
            <ul className="font-parra text-sm text-gray-300 space-y-1 md:space-y-2" style={{ color: "#DEDCFF", WebkitTextStroke: "0.3px #6B7280" }}>
              <li>Landing Pages</li>
              <li>E-commerce</li>
              <li>Portales Corporativos</li>
            </ul>
            <div className="mt-4 md:mt-6">
              <Link to="/Proyectos" className="font-boton font-semibold text-sm md:text-base px-4 py-1.5 md:px-6 md:py-2 bg-[#DEDCFF] text-[#000000] border border-[#6B7280] rounded-lg hover:bg-[#8580FF] hover:text-[#0F172A]">
                Conoce nuestros Proyectos
              </Link>
            </div>
          </div>

          {/* Tarjeta 2 */}
          <div className="bg-[#0F172A] rounded-xl md:rounded-2xl border border-[#DEDCFF] p-4 md:p-6 shadow-lg text-center transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_30px_#433BFF]">
            <h3 className="font-h3 text-lg sm:text-xl font-semibold mb-3 md:mb-4" style={{ color: "#FBFBFE", WebkitTextStroke: "0.3px #6B7280" }}>
              Servicios Adicionales
            </h3>
            <ul className="font-parra text-sm text-gray-300 space-y-1 md:space-y-2" style={{ color: "#DEDCFF", WebkitTextStroke: "0.3px #6B7280" }}>
              <li>SEO y Optimización</li>
              <li>Mantenimiento Web</li>
              <li>Integración de Pasarelas de Pago</li>
            </ul>
            <div className="mt-4 md:mt-6">
              <Link to="/Proyectos" className="font-boton font-semibold text-sm md:text-base px-4 py-1.5 md:px-6 md:py-2 bg-[#DEDCFF] text-[#000000] border border-[#6B7280] rounded-lg hover:bg-[#8580FF] hover:text-[#0F172A]">
                Mira Nuestros Resultados
              </Link>
            </div>
          </div>
        </div>

        {/* TEXTO + BOTÓN */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 mt-6 md:mt-10">
          <div className="w-full md:w-2/3 text-center md:text-left space-y-1 md:space-y-2">
            <p className="font-parra text-lg md:text-xl text-white">¿Ya Tienes una Web y Quieres Más?</p>
            <p className="font-parra text-sm sm:text-base font-semibold" style={{ color: "#DEDCFF", WebkitTextStroke: "0.3px #433BFF" }}>
              "Mejoramos tu sitio con las últimas tecnologías y un enfoque estratégico."
            </p>
          </div>
          <div className="w-full md:w-1/3 flex justify-center md:justify-end">
            <Link to="/Proyectos" className="font-boton font-semibold text-sm md:text-lg px-4 py-1.5 md:px-6 md:py-2 bg-[#433BFF] text-[#FFFFFF] border border-[#6B7280] rounded-lg hover:bg-[#C8C5FF] hover:text-[#0F172A]">
              Contáctanos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoriasPrincipales;
