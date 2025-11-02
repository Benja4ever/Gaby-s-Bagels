import { Helmet } from "react-helmet-async";

const EquipoRostro = () => {
  return (
    <>
      <Helmet>
        <title>NeoDigitalCrea | El Equipo</title>
      </Helmet>

      <section className="w-full h-[800px] bg-black text-white flex justify-center items-center">
        <div className="w-[80%] h-full flex flex-col md:flex-row">
          {/* Contenedor Izquierdo */}
          <div className="w-full md:w-1/2 flex justify-center items-center">
            <div className="w-[55%] space-y-4 text-center md:text-left">
              <p
                className="text-lg text-[#DEDCFF]"
                style={{ WebkitTextStroke: "0.5px #6B7280" }}
              >
                Dos mentes creativas
              </p>
              <p
                className="text-3xl font-semibold text-white"
                style={{ WebkitTextStroke: "0.2px #6B7280" }}
              >
                Un mismo propósito
              </p>
              <p
                className="text-2xl md:text-3xl font-bold text-[#433BFF]"
                style={{ WebkitTextStroke: "1px #6B7280" }}
              >
                “Transformar ideas en experiencias Digitales”
              </p>
            </div>
          </div>

          {/* Contenedor Derecho */}
          <div className="w-full md:w-1/2 flex justify-center items-center">
            <div className="w-[80%] h-[80%]">
              <img
                src="../../public/img/manos.png"
                alt="Equipo NeoDigital"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default EquipoRostro;