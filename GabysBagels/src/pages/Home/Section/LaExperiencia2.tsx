import { motion } from "framer-motion";

// IMPORTA AQUÍ TUS IMÁGENES (6 imágenes reales)
import exp1 from "../../../public/Home/comuni1.png";
import exp2 from "../../../public/Home/comuni2.png";
import exp3 from "../../../public/Home/comuni3.png";
import exp4 from "../../../public/Home/comuni4.png";
import exp5 from "../../../public/Home/comuni5.png";
import exp6 from "../../../public/Home/comuni6.png";

const LaExperiencia2 = () => {
  const images = [exp1, exp2, exp3, exp4, exp5, exp6];

  return (
    <section className="w-full bg-neutral-1 py-20 flex flex-col items-center">

      {/* Títulos */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="titulo2 text-primary-1">“La Experiencia”</h2>
        <p className="titulo3 text-neutral-3 mt-2">
          Así disfruta nuestra comunidad. ¡Únete!
        </p>
      </motion.div>

      {/* GRID SIN ESPACIOS */}
      <div className="w-[90%] max-w-6xl grid grid-cols-3 grid-rows-2 gap-0 overflow-hidden rounded-[10px]">

        {images.map((img, index) => (
          <motion.div
            key={index}
            className="relative w-full h-[220px] sm:h-[260px] md:h-[300px] overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <motion.img
              src={img}
              className="
                w-full h-full object-cover
                rounded-[6px]
              "
              whileHover={{
                scale: 1.05,
                filter: "brightness(1.05)",
              }}
              transition={{
                duration: 0.7,
                ease: "easeOut"
              }}
            />
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default LaExperiencia2;
