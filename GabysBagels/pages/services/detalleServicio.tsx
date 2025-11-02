// src/componentes/pages/DetalleServicio/detalleServicio.tsx

import React, { useEffect, useState } from "react";

const DetalleServicio = () => {
  // Datos para la animación del título
  const segmentosTitulo = [
    { texto: "Potencia tu ", clase: "text-[#D8E0EE] #DEDCFF" },
    { texto: "Negocio", clase: "text-[#433BFF] #DEDCFF" },
    { texto: " Online", clase: "text-[#D8E0EE] #DEDCFF" },
  ];
  const textoTituloTotal = segmentosTitulo.map(s => s.texto).join("");
  const [letrasVisiblesTitulo, setLetrasVisiblesTitulo] = useState(0);

  useEffect(() => {
    if (letrasVisiblesTitulo < textoTituloTotal.length) {
      const timer = setTimeout(() => setLetrasVisiblesTitulo(letrasVisiblesTitulo + 1), 70);
      return () => clearTimeout(timer);
    } else {
      const reinicio = setTimeout(() => setLetrasVisiblesTitulo(0), 10000);
      return () => clearTimeout(reinicio);
    }
  }, [letrasVisiblesTitulo]);

  let acumuladoTitulo = 0;
  const renderizadoTitulo = segmentosTitulo.map((seg, i) => {
    const inicio = acumuladoTitulo;
    const fin = acumuladoTitulo + seg.texto.length;
    acumuladoTitulo = fin;

    const visible = letrasVisiblesTitulo >= inicio ? seg.texto.slice(0, Math.min(letrasVisiblesTitulo - inicio, seg.texto.length)) : "";

    return (
      <span key={i} className={seg.clase}>
        {visible}
      </span>
    );
  });

  return (
    <div className="w-full h-[800px] bg-[#010104] flex items-center justify-center px-4">
      {/*Subsección potencia*/}
      <section className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-8 lg:gap-12">
        {/* Contenedor izquierdo para el texto */}
        <div className="w-full md:w-1/2 space-y-4 lg:space-y-6">
          <h2 className="font-h1h2 text-3xl lg:text-5xl font-bold leading-tight text-white" style={{ WebkitTextStroke: "0.5px #D8E0EE" }}>
            {renderizadoTitulo}
          </h2>
          <h3 className="font-h3 text-xl md:text-2xl font-semibold text-[#433BFF]" style={{ WebkitTextStroke: "0.8px #D8E0EE" }}>
            Soluciones completas para tiendas digitales efectivas.
          </h3>
          <p className="font-parra text-base md:text-lg text-white">
            Lleva tu negocio al siguiente nivel con plataformas de e-commerce
            optimizadas, integradas y seguras.
          </p>
        </div>

        {/* Contenedor derecho para la imagen */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img
            src="/imgServicios/carritoGif.gif"
            alt="Carrito de compras"
            className="w-auto max-h-[400px] md:max-h-full object-contain"
          />
        </div>
      </section>
      {/* Aquí irán las otras subsecciones */}
    </div>
  );
};
export default DetalleServicio;