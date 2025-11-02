import { Helmet } from "react-helmet-async";

const ClientesConfian = () => {
  return (
    <>
      <div className="w-full h-[800px] bg-black text-white py-12 flex justify-center items-center">
        <div className="w-[80%] h-full flex flex-col justify-between">
          
          {/* Contenedor superior - Título */}
          <div className="h-[25%] flex items-center justify-center text-center">
            <h2 className="text-2xl md:text-3xl font-semibold">
              Clientes que confían en{" "}
              <span
                className="font-bold text-[#433BFF]"
                style={{
                  WebkitTextStroke: "0.5px #6B7280",
                  padding: "0.5rem",
                }}
              >
                NeoDigital Crea
              </span>
            </h2>
          </div>

          {/* Contenedor medio - Logos */}
          <div className="h-[50%] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 items-center justify-items-center">
            <img
              src="/public/imgProyectos/norkys.jpg"
              alt="Norky's"
              className="w-32 h-auto object-contain rounded-lg"
            />
            <img
              src="/public/imgProyectos/leCreme_logo.jpg"
              alt="Le Creme"
              className="w-32 h-auto object-contain rounded-lg"
            />
            <img
              src="/imgProyectos/potxola.jpg"
              alt="La Potxola"
              className="w-32 h-auto object-contain rounded-lg"
            />
            <img
              src="/imgProyectos/veterinaria.jpg"
              alt="Malasaña"
              className="w-32 h-auto object-contain rounded-lg"
            />
            <img
              src="/imgProyectos/veterinaria.jpg"
              alt="Malasaña"
              className="w-32 h-auto object-contain rounded-lg"
            />
          
          </div>

          {/* Contenedor inferior - Botones */}
          <div className="h-[25%] flex flex-col md:flex-row items-center justify-center gap-4 mt-8">
            <button className="w-[260px] px-6 py-2 bg-[#0F172A] border border-[#6B7280] text-white rounded-md hover:bg-[#C8C5FF] hover:text-black transition-all duration-300">
              ¿Conversamos sobre tu idea?
            </button>
            <button className="w-[260px] px-6 py-2 bg-[#DEDCFF] border border-[#000000] text-black rounded-md hover:bg-[#433BFF] hover:text-white transition-all duration-300">
              Empieza tu Proyecto Hoy
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClientesConfian;
