import { motion } from "framer-motion";

// IMPORTA TU ÚNICA IMAGEN (bolsa + vaso + bagel)
import llevatodo from "../../../public/Home/bolsa2.png";

// IMPORTA ICONOS DELIVERY
import glovo from "../../../public/icon/globo.png";
import uber from "../../../public/icon/uber.png";
import justeat from "../../../public/icon/juseat.png";

const LlevaloAcasa = () => {
  // URLs de navegación
  const goGlovo = () => window.open("https://glovoapp.com", "_blank");
  const goUberEats = () => window.open("https://ubereats.com", "_blank");
  const goJustEat = () => window.open("https://just-eat.es", "_blank");

  return (
    <section className="w-full bg-neutral-1 py-20 flex justify-center">
      <div className="w-[85%] max-w-6xl grid grid-cols-1 md:grid-cols-2 items-center gap-12">

        {/* IMAGEN IZQUIERDA */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex justify-center md:justify-start"
        >
          <img
            src={llevatodo}
            alt="Bolsa con bagels y matcha de Gaby's Bagels para llevar a casa"
            width={500}
            height={500}
            loading="lazy"
            className="w-[330px] md:w-[430px] lg:w-[500px] -ml-0 md:-ml-10 lg:-ml-16"
          />
        </motion.div>

        {/* CONTENEDOR DE TEXTO + LOGOS */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8"
        >
          {/* TITULO */}
          <div>
            <h2 className="titulo2 text-primary-1">
              Llévalo a casa, disfrútalo<br />donde quieras
            </h2>
            <p className="parrafo text-neutral-4 mt-3 max-w-md">
              Pide tus bagels recién horneados y matchas cremosos a través de nuestras
              plataformas favoritas.
            </p>
          </div>

          {/* CONTENEDOR RECTANGULAR DE LOGOS */}
          <div className="bg-secondary-3 rounded-xl py-4 px-6 grid grid-cols-3 items-center justify-items-center shadow-md">

            {/* LOGO GLOVO */}
            <img
              src={glovo}
              alt="Pedir en Glovo"
              width={80}
              height={80}
              loading="lazy"
              className="w-20 cursor-pointer hover:scale-110 transition-transform duration-300"
              onClick={goGlovo}
            />

            {/* LOGO UBER EATS */}
            <img
              src={uber}
              alt="Pedir en Uber Eats"
              width={80}
              height={27}
              loading="lazy"
              className="w-20 cursor-pointer hover:scale-110 transition-transform duration-300"
              onClick={goUberEats}
            />

            {/* LOGO JUST EAT */}
            <img
              src={justeat}
              alt="Pedir en Just Eat"
              width={80}
              height={27}
              loading="lazy"
              className="w-20 cursor-pointer hover:scale-110 transition-transform duration-300"
              onClick={goJustEat}
            />
          </div>

          {/* FRASE EMOTIVA */}
          <p className="parrafo text-primary-3 italic leading-relaxed max-w-md">
            “Warm bagels, cool matcha, cozy mornings. The Gaby’s trifecta.”
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default LlevaloAcasa;
