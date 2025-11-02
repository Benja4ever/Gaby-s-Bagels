import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const proyectos = [
  {
    img: '/imgProyectos/rockys_proyectos.webp',
    titulo: 'Proyecto - Rockys',
    subtitulo: 'Challenge - Solución - Resultado',
    descripcion: 'Aumento de ventas del 50% en tres meses',
    link: '/proyectos/rockys',
  },
  {
    img: '../../public/imgProyectos/lecreme_proyectos.webp',
    titulo: 'Proyecto - Le Creme',
    subtitulo: 'Visualización - Ventas - Marca',
    descripcion: 'Posicionamiento de la marca y crecimiento en sus ventas.',
    link: '/proyectos/lecreme',
  },
  {
    img: '/img/webCorporativa.jpg',
    titulo: 'Proyecto - Smiling',
    subtitulo: 'Challenge - Solución - Resultado',
    descripcion: 'Excelente gestión de citas y proyección de marca.',
    link: '/proyectos/smiling',

  },
];

const FiltrosVisuales = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="w-full h-auto md:h-[800px] bg-black text-white flex justify-center items-center py-8 md:py-16">
      <div className="w-[90%] md:w-[80%] flex flex-col justify-between items-center">
        {/* Título */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold" style={{ color: '#F9FAFB', WebkitTextStroke: '0.5px #6B7280' }}>
            "Nuestros Proyectos: <span className='text-[#433BFF]'>Resultados Reales, Impacto Digital"</span>
          </h2>
          <p className="text-base md:text-lg text-white">Descubre cómo nuestras soluciones digitales transforman negocios.</p>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {proyectos.map((proyecto, index) => (
            <div
              key={index}
              className="relative w-full max-w-[300px] h-[300px] md:h-[350px] lg:h-[400px] overflow-hidden rounded-lg shadow-md group"
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
            >
              <img
                src={proyecto.img}
                alt={proyecto.titulo}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className={`absolute bottom-0 left-0 w-full bg-[#D8E0EE]/80 text-[#0F172A] p-4 transition-all duration-300 ease-in-out
                  ${hovered === index ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}
                `}
              >
                <h3 className="text-sm md:text-md lg:text-lg font-semibold">{proyecto.titulo}</h3>
                <p className="text-[0.7rem] md:text-sm">{proyecto.subtitulo}</p>
                <p className="text-[0.7rem] md:text-sm mb-2">{proyecto.descripcion}</p>
                <Link
                  to="/contacto"
                  className="inline-block text-[#433BFF] font-bold text-sm md:text-base transition-transform transform hover:scale-105 hover:underline"
                >
                  Ver... →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FiltrosVisuales;