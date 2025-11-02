import { useEffect, useState } from "react";

const HeadServicios = () => {
  const segmentos = [
    { texto: "Haz que tu ", clase: "text-[#F9FAFB]" },
    { texto: "Marca", clase: "text-[#433BFF]" },
    { texto: " Brille ", clase: "text-[#F9FAFB]" },
    { texto: "Online", clase: "text-[#DEDCFF]" },
  ];

  const textoTotal = segmentos.map((s) => s.texto).join("");
  const [letrasVisibles, setLetrasVisibles] = useState(0);

  useEffect(() => {
    if (letrasVisibles < textoTotal.length) {
      const timer = setTimeout(() => setLetrasVisibles(letrasVisibles + 1), 70);
      return () => clearTimeout(timer);
    } else {
      const reinicio = setTimeout(() => setLetrasVisibles(0), 8000);
      return () => clearTimeout(reinicio);
    }
  }, [letrasVisibles]);

  let acumulado = 0;
  const renderizado = segmentos.map((seg, i) => {
    const inicio = acumulado;
    const fin = acumulado + seg.texto.length;
    acumulado = fin;

    const visible =
      letrasVisibles >= inicio
        ? seg.texto.slice(0, Math.min(letrasVisibles - inicio, seg.texto.length))
        : "";

    return (
      <span
        key={i}
        className={`${seg.clase} text-3xl md:text-5xl font-bold`}
        style={{ WebkitTextStroke: "0.5px #D8E0EE" }}
      >
        {visible}
      </span>
    );
  });

  return (
    <section className="relative w-full min-h-[300px] md:min-h-[500px] bg-cover bg-center flex items-center justify-center"
  style={{ backgroundImage: "url('/imgServicios/portadaGeneral.webp')" }}>
  {/* Texto encima del overlay */}
  <div className="relative z-10">
    <h1 className="font-h1h2 relative z-10 -translate-y-10 text-center" style={{ WebkitTextStroke: "0.5px #D8E0EE" }}>
      {renderizado}
    </h1>
  </div>
</section>

  );
};

export default HeadServicios;