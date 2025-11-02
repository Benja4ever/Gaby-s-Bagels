import { Link } from "react-router-dom";

const servicios = [
  {
    imagen: "/img/landing.png",
    titulo: "Landing Page que den visualización a tu proyecto",
    link: "/servicio1",
  },
  {
    imagen: "/img/webCorporativa.jpg",
    titulo: "Webs personalizadas para tu marca.",
    link: "/servicio2",
  },
  {
    imagen: "/img/webEcomerce.jpg",
    titulo: "Sistema organizado y funcional para generar ventas.",
    link: "/servicio3",
  },
  {
    imagen: "/img/mantenimiento.jpg",
    titulo: "Mantenimiento seguro las 24 horas.",
    link: "/servicio4",
  },
];

const ServiciosDestacados = () => {
  return (
    <section className="w-full min-h-[800px] flex items-center justify-center bg-[#010104] px-4">
      <div className="w-full max-w-7xl flex flex-col lg:flex-row justify-between items-center gap-10">
        {/* Texto lateral */}
        <div className="w-full lg:w-1/2 space-y-6 text-white text-center lg:text-left">
          <p className="text-lg md:text-xl text-[#999]">"Transformación Digital Integral"</p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
            No Solo Diseñamos Webs <br />
            <span className="text-[#433BFF]">Construimos Herramientas que Crecen Contigo</span>.
          </h2>
          <p className="text-base md:text-lg">¿Listo para empezar?</p>
          <button className="px-6 py-3 rounded bg-[#DEDCFF] text-black hover:bg-[#b8b3ff] transition-all">
            Hagámoslo Realidad
          </button>
        </div>

        {/* Carrusel funcional convertido */}
        <div className="w-full lg:w-1/2 overflow-hidden">
          <div className="relative w-full h-[200px] overflow-hidden shadow-lg">
            <div className="flex animate-[scroll_40s_linear_infinite] hover:[animation-play-state:paused] w-[2000px]">
              {[...servicios, ...servicios].map((serv, index) => (
                <div
                  key={index}
                  className="relative flex-shrink-0 w-[250px] h-full p-4 flex items-center justify-center overflow-hidden transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src={serv.imagen}
                    alt={`Servicio ${index}`}
                    className="w-full h-full object-cover rounded-lg transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-sm text-center px-2 py-2 opacity-0 hover:opacity-100 transition-all duration-300">
                    <p className="mb-1">{serv.titulo}</p>
                    <Link to={serv.link} className="underline text-[#a99fff] hover:text-white">
                      Ver detalle...
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Gradientes laterales */}
            <div className="absolute left-0 top-0 h-full w-[10%] z-10 bg-gradient-to-r from-[#010104] to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 h-full w-[10%] z-10 bg-gradient-to-l from-[#010104] to-transparent pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Animación en línea */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>
    </section>
  );
};

export default ServiciosDestacados;
