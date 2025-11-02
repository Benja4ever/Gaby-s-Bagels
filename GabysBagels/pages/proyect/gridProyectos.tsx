import { Link } from "react-router-dom";

const GridProyectos = () => {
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
          
<div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-white text-center md:text-left space-y-3 md:space-y-4 px-4 md:px-6 lg:px-8 mt-6 md:mt-0">
  <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-snug">
    “Gracias a su proyecto, optimizamos nuestro inventario en un{" "}
    <span className="text-[#433BFF] font-bold">40%</span>.”
  </h2>
  <div>
    <p className="text-sm md:text-base text-[#433BFF] font-medium">Alba Pastrana</p>
    <p className="text-sm md:text-base text-white">Pastelería – “Le Creme”</p>
  </div>
  <Link
    to="/proyecto-le-creme"
    className="font-boton mt-2 inline-block px-6 py-2 bg-[#433BFF] text-white rounded-[4px] border border-[#6B7280] hover:bg-[#C8C5FF] hover:text-[#0F172A] text-sm md:text-base transition-colors duration-300"
  >
    Ver Caso de Éxito Completo
  </Link>
</div>

        </div>

        

      </div>
    </section>
  );
};

export default GridProyectos;
