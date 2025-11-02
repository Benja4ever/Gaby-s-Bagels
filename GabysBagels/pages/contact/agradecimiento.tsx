import { Helmet } from "react-helmet-async";

const Agradecimiento = () => {
  return (
    <>
      <Helmet>
        <title>NeoDigitalCrea | Contacto</title>
        <meta
          name="description"
          content="Contacto Digitales que Transforman tu Marca. Desde el desarrollo web hasta la optimización continua, encuentra la solución ideal para tu proyecto."
        />
        <meta
          name="keywords"
          content="digital, proyecto, Contacto, solución"
        />
      </Helmet>


      {/* Sección de agradecimiento */}
      <div className="w-full h-[400px] bg-black text-white flex justify-center items-center">
        <div className="w-[80%] h-[80%] flex flex-col justify-between py-4">
          {/* Título */}
          <div className="h-[25%] flex items-center justify-center text-center">
            <h2
              className="font-h1h2 font-semibold text-center"
              style={{
                fontSize: "clamp(1.25rem, 5vw, 2.5rem)", // entre 20px y 40px
                color: "#F9FAFB",
              }}
            >
              Gracias por interesarte en{" "}
              <span
                style={{
                  color: "#433BFF",
                  WebkitTextStroke: "1px #6B7280",
                }}
              >
                NeoDigital Crea
              </span>
            </h2>
          </div>

          {/* Contenido */}
          <div className="h-[75%] flex items-center justify-center text-center">
            <p
              className="text-white max-w-5xl"
              style={{
                fontSize: "clamp(0.875rem, 2vw, 1.25rem)", // 14px a 20px
                lineHeight: "1.7",
              }}
            >
              Somos un equipo apasionado por el desarrollo web y las soluciones digitales personalizadas. Nuestra misión es acompañarte en el proceso de transformar tus ideas en proyectos digitales únicos y efectivos. <br />
              Si tienes una idea o un proyecto en mente, estamos aquí para ayudarte a hacerlo realidad. Ya sea que necesites un sitio web desde cero o una mejora estratégica en tu plataforma actual, cuéntanos tu visión y te ofreceremos la mejor solución. <br />
              Nos encantaría trabajar contigo y llevar tu marca al siguiente nivel.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Agradecimiento;
