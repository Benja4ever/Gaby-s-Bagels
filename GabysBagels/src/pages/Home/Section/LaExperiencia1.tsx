import { motion } from "framer-motion";

// IMPORTA TUS IMÁGENES
import expPrincipal from "../../../public/Home/experiencia1.png";
import espiga from "../../../public/icon/trigo-sin.png";

const LaExperiencia1 = () => {
  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 1.2, ease: "easeOut", delay },
    viewport: { once: true, amount: 0.3 },
  });

  return (
    <section className="w-full bg-neutral-1 py-20 flex justify-center">
      <div className="w-[85%] max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* IMAGEN IZQUIERDA */}
        <motion.div {...fadeUp(0)}>
          <img
            src={expPrincipal}
            alt="La Experiencia"
            className="w-full h-[420px] md:h-[500px] object-cover rounded-[10px]"
          />
        </motion.div>

        {/* TEXTO DERECHA */}
        <motion.div
          className="flex flex-col gap-4 relative"
          {...fadeUp(0.15)}
        >
          {/* ESPIGA FUERA DEL BLOQUE DE TEXTO (COMO ANTES) */}
          <img
            src={espiga}
            alt="icono espiga"
            className="
              absolute 
              right-0 
              -top-10
              w-[95px]
              h-auto
              opacity-90
              pointer-events-none
            "
          />

          {/* TÍTULO */}
          <h2 className="titulo2 text-primary-1">“La Experiencia”</h2>

          {/* SUBTÍTULO */}
          <p className="titulo3 text-neutral-4">
            Tu rincón favorito de la ciudad.
          </p>

          {/* TEXTO PRINCIPAL */}
          <p className="parrafo text-neutral-4 leading-relaxed max-w-md">
            Diseñamos un espacio que te invite a quedarte. Madera clara, luz
            natural y la mejor onda para disfrutar tu bagel y matcha.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default LaExperiencia1;
