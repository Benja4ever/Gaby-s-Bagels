import { Helmet } from "react-helmet-async";

const Brian = () => {
  return (
    <>
      <Helmet>
        <title>NeoDigitalCrea | Brian</title>
      </Helmet>

      <section className="w-full h-[800px] bg-black text-white flex justify-center items-center">
        <div className="w-[80%] h-full flex flex-col md:flex-row">
          
          {/* Columna Izquierda: Imagen */}
          <div className="w-full md:w-1/2 flex justify-center items-center">
            <div className="w-[80%]">
              <img
                src="/imgNosotros/brian.jpg"
                alt="Brian Guerra"
                className="w-full h-auto object-contain rounded-xl bg-white"
              />
            </div>
          </div>

          {/* Columna Derecha: Texto */}
          <div className="w-full md:w-1/2 flex justify-center items-center">
            <div className="w-[70%] space-y-4 text-center md:text-left">
              <h2
                className="text-3xl font-bold text-[#433BFF]"
                style={{ WebkitTextStroke: "0.2px #6B7280" }}
              >
                Brian Guerra C.
              </h2>
              <h3 className="text-xl text-white">Web Development</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                ***Desarrollador web especializado en diseño estructural, marketing digital y gestión de comunidades.
                Su enfoque combina creatividad y estrategia para crear experiencias digitales atractivas y funcionales.
                Encargado de conectar con los clientes, traducir ideas en prototipos viables y liderar la creación de interfaces
                intuitivas utilizando herramientas como Figma y React. Su capacidad para gestionar proyectos de principio a fin garantiza soluciones efectivas y resultados alineados con los objetivos del cliente.***
              </p>
              <p className="text-[#7B7BFF] hover:underline cursor-pointer font-semibold">
                Ven y conoce más sobre mí... <span className="ml-1">→</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Brian;
