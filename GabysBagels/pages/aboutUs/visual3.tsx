import React from "react";

const Visual3 = () => {
  const images = [
    {
      src: "/imgNosotros/tele1_nosotros.webp",
      alt: "/imgNosotros/tele2_nosotros.webp",
      label: "Planificación Estratégica",
    },
    {
      src: "/imgNosotros/tele2_nosotros.webp",
      alt: "Trabajo en equipo 2",
      label: "Reuniones Creativas",
    },
    {
      src: "/imgNosotros/tele3_nosotros.webp",
      alt: "Trabajo en equipo 3",
      label: "Conexión Remota",
    },
  ];

  return (
    <section className="w-full h-[500px] md:h-[450px] lg:h-[550px] bg-black text-white flex justify-center items-center py-4 md:py-12">
      <div className="w-[90%] md:w-[80%] h-full flex flex-col justify-between py-2 md:py-6">
        {/* Parte superior: imágenes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-lg md:rounded-xl group cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-20 md:h-40 lg:h-48 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-0 left-0.5 bg-[#433BFF] text-white text-[0.5rem] md:text-sm px-1 py-0.2 md:px-3 md:py-1 rounded-sm md:rounded-md opacity-0 group-hover:opacity-100 transition duration-300">
                {img.label}
              </span>
            </div>
          ))}
        </div>

        {/* Parte inferior: textos y botón */}
        <div className="flex flex-col items-center text-center mt-2 md:mt-6 space-y-1 md:space-y-4">
          <p className="text-[0.7rem] md:text-lg text-[#F9FAFB]">
            Así trabajamos, un equipo conectado y comprometido
          </p>
          <p
            className="text-lg md:text-2xl lg:text-3xl font-bold text-[#433BFF]"
            style={{ WebkitTextStroke: "0.05px #F9FAFB" }}
          >
            ¿Buscas un equipo que transforme ideas en experiencias digitales?
          </p>
          <p
            className="text-xs md:text-xl font-semibold text-white"
            style={{ WebkitTextStroke: "0.05px #F9FAFB" }}
          >
            ¡Vamos a crear algo increíble juntos!
          </p>
        </div>

        {/* Botón separado para mejor control responsive */}
        <div className="flex justify-center mt-1 md:mt-4">
          <button className="px-2 py-0.5 md:px-6 md:py-2 bg-[#433BFF] border border-[#6B7280] text-white rounded-md hover:bg-[#8580FF] transition-all duration-300 text-[0.6rem] md:text-base">
            Comienza tu Proyecto
          </button>
        </div>
      </div>
    </section>
  );
};

export default Visual3;
