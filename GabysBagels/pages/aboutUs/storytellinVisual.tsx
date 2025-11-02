import { Helmet } from "react-helmet-async";

const StorytellingVisual = () => {
  return (
    <>
      <Helmet>
        <title>NeoDigitalCrea | Nosotros</title>
        <meta
          name="description"
          content="Nosotros Digitales que Transforman tu Marca. Desde el desarrollo web hasta la optimización continua, encuentra la solución ideal para tu proyecto."
        />
        <meta
          name="keywords"
          content="digital, proyecto, Nosotros, solución"
        />
      </Helmet>

      {/* Sección Storytelling Visual */}
      <section className="w-full h-[200px] md:h-[250px] lg:h-[300px] bg-[#010104] flex items-center justify-center text-center py-6 md:py-8">
        <div className="w-[90%] md:w-[80%] h-auto flex flex-col justify-center space-y-2 md:space-y-3">
          <h2
            className="text-lg md:text-xl lg:text-4xl font-bold text-white"
            style={{ WebkitTextStroke: "0.2px #6B7280" }}
          >
            Detrás de NeoDigital Crea
          </h2>
          <h3
            className="text-base md:text-lg lg:text-3xl font-bold text-[#433BFF]"
            style={{ WebkitTextStroke: "0.2px #6B7280" }}
          >
            Un Equipo de Creadores Digitales
          </h3>
          <p className="text-white text-xs md:text-sm lg:text-base mt-0.5 md:mt-1">
            Descubre cómo nuestras habilidades y pasión por la tecnología transforman cada proyecto
          </p>
        </div>
      </section>
    </>
  );
};

export default StorytellingVisual;