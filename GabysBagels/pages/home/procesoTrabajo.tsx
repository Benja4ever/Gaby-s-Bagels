// src/componentes/pages/Home/procesoTrabajo.tsx
import { Link } from "react-router-dom";

const ProcesoTrabajo = () => {
  return (
    <section className="w-full min-h-[200px] bg-[#010104] flex items-center justify-center px-4 py-10">
      <div className="w-[80%] grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* COLUMNA IZQUIERDA */}
        <div className="space-y-6 text-left">
          <h2 className="text-[#DEDCFF] text-3xl md:text-4xl font-bold leading-snug">
            "Proceso Transparente,<br />Resultados Predecibles"
          </h2>
          <p className="text-gray-300 text-lg">¿Listo para comenzar?</p>
          <Link
            to="/contacto"
            className="inline-block text-[#433BFF] hover:text-[#C8C5FF] font-bold text-lg transition-transform transform hover:scale-105"
          >
            Inicia tu Proyecto... →
          </Link>
        </div>

        {/* COLUMNA DERECHA */}
        <div className="grid sm:grid-cols-2 gap-8">
          {[
            {
              n: "1",
              titulo: "Briefing Estratégico",
              desc: "Asesoría inicial sin costo, definición de KPIs, formulario de brief.",
              quote: "Entendemos tus metas y audiencia antes de escribir una línea de código.",
            },
            {
              n: "2",
              titulo: "Diseño Iterativo",
              desc: "Pre-diseño + 3 rondas de cambios, prototipo interactivo en Figma.",
              quote: "Tú apruebas cada detalle: colores, flujos y funcionalidades.",
            },
            {
              n: "3",
              titulo: "Desarrollo Ágil",
              desc: "Codificación modular, pruebas de usabilidad, integración de APIs.",
              quote: "Desarrollamos en sprints semanales con entregables visibles.",
            },
            {
              n: "4",
              titulo: "Lanzamiento + Soporte",
              desc: "Migración de datos, capacitación, soporte 30 días post-lanzamiento.",
              quote: "No te dejamos sol@: garantía de funcionamiento y actualizaciones.",
            },
          ].map((bloque) => (
            <div
              key={bloque.n}
              className="flex gap-x-4 hover:scale-[1.02] transition-transform duration-300"
            >
              <span
                className="text-5xl font-bold"
                style={{
                  color: "#433BFF",
                  WebkitTextStroke: "1px #6B7280",
                  textShadow: "0 0 8px #433BFF",
                }}
              >
                {bloque.n}
              </span>
              <div>
                <h3
                  className="text-xl font-bold"
                  style={{
                    color: "#DEDCFF",
                    WebkitTextStroke: "0.1px #6B7280",
                  }}
                >
                  {bloque.titulo}
                </h3>
                <p className="text-white text-base">{bloque.desc}</p>
                <p
                  className="font-bold mt-1 text-base"
                  style={{
                    color: "#FFFFFF",
                    WebkitTextStroke: "1px #6B7280",
                  }}
                >
                  "{bloque.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcesoTrabajo;
