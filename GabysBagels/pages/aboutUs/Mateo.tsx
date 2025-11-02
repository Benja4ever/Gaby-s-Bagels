import { Helmet } from "react-helmet-async";

const Mateo = () => {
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
                src="/imgNosotros/adminMateo.webp"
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
                Mateo F. Toribio
              </h2>
              <h3 className="text-xl text-white">Web Development</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                *****"Desarrollador web especializado en backend,  con amplia experiencia en estructuras de datos, bases de datos y entornos UML. Su enfoque está orientado a crear soluciones robustas y escalables que optimicen el rendimiento de aplicaciones web.
Destaca por su capacidad de analizar y estructurar proyectos complejos, integrando tecnologías eficientes para asegurar el funcionamiento óptimo de cada componente. Su habilidad para trabajar con arquitecturas modernas lo convierte en un pilar fundamental en el desarrollo de aplicaciones completas."*****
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

export default Mateo;
