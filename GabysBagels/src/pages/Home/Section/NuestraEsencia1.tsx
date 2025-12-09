import { motion } from "framer-motion";
import espiga from "../../../public/icon/trigo-sin.png";
import esencia1 from "../../../public/Home/esencia1.png";

const NuestraEsencia1 = () => {
  return (
    <section className="w-full min-h-screen bg-neutral-1 flex flex-col justify-center items-center py-16 md:py-24">

      {/* CONTENEDOR INTERNO */}
      <div className="w-[85%] max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">

        {/* === COLUMNA IZQUIERDA: TEXTO + ICONO === */}
        <div className="flex flex-col gap-6">

          {/* Icono espiga */}
          <motion.img
            src={espiga}
            alt="icono espiga"
            className="w-10 md:w-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          />

          {/* Título */}
          <motion.h2
            className="titulo2 text-primary-1"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            “Nuestra esencia”
          </motion.h2>

          {/* Subtítulo */}
          <motion.p
            className="titulo3 text-neutral-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            viewport={{ once: true }}
          >
            Hecho con tiempo, cuidado y ganas de compartir buenos momentos
          </motion.p>

          {/* Párrafos */}
          <motion.div
            className="flex flex-col gap-4 max-w-md"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="parrafo text-neutral-3">
              En Gaby’s Bagels creemos que lo artesanal no es una moda, sino una forma de cuidar.
            </p>
            <p className="parrafo text-neutral-3">
              Cada bagel se elabora a mano, fermenta por 48 horas y se hornea con dedicación, porque el sabor auténtico nace del detalle.
            </p>
          </motion.div>
        </div>

        {/* === COLUMNA DERECHA: IMAGEN PRINCIPAL === */}
        <motion.div
          className="w-full flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <img
            src={esencia1}
            alt="Pareja elaborando bagels"
            className="w-full max-w-xl rounded-[12px] object-cover shadow-md"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default NuestraEsencia1;
