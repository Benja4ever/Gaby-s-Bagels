import { motion } from "framer-motion";
import Button3 from "../../../componentes/Layout/Buttons/Button3";

const MAP_URL =
  "https://www.google.com/maps/place/C.+de+Hortaleza,+67,+Centro,+28004+Madrid";

const Encuentranos = () => {
  return (
    <section className="w-full bg-neutral-1 py-20 flex justify-center">
      <div className="w-[80%] max-w-6xl flex flex-col md:flex-row items-start gap-12">
        
        {/* BLOQUE IZQUIERDO – 40% */}
        <motion.div
          className="md:w-[40%] w-full flex flex-col gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="titulo2 text-primary-1">Encuéntranos</h2>

          <div>
            <p className="titulo3 text-neutral-4">¿Dónde estamos?</p>
            <p className="parrafo text-neutral-4 mt-1">
              C/ de Hortaleza, 67, Centro, 28004 Madrid
            </p>
          </div>

          <div>
            <p className="titulo3 text-neutral-4">Nuestro Horario</p>

            <p className="parrafo text-neutral-4 mt-2">
              De <b>LUNES a VIERNES</b> de 9:00 a 22:30 <br />
              <b>Sábados y Domingos</b> de 10:00 a 22:30
            </p>
          </div>

          {/* BUTTON3 → AHORA REDIRIGE AL MAPS */}
          <div className="mt-4">
            <Button3 
              texto="¡Ven a Conocernos Hoy Mismo!"
              link={'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3036.654021197671!2d-3.7016379236494285!3d40.42521897144233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4228fa3b8c03ef%3A0x8508ea044b947304!2sC.%20de%20Hortaleza%2C%2067%2C%20Centro%2C%2028004%20Madrid!5e0!3m2!1ses!2ses!4v1716824523456!5m2!1ses!2ses'}
            />
          </div>
        </motion.div>

        {/* BLOQUE DERECHO – 60% */}
        <motion.div
          className="md:w-[60%] w-full rounded-[12px] overflow-hidden shadow-lg"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-full h-[400px] overflow-hidden rounded-[12px] relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3036.654021197671!2d-3.7016379236494285!3d40.42521897144233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4228fa3b8c03ef%3A0x8508ea044b947304!2sC.%20de%20Hortaleza%2C%2067%2C%20Centro%2C%2028004%20Madrid!5e0!3m2!1ses!2ses!4v1716824523456!5m2!1ses!2ses"
              width="100%"
              height="100%"
              style={{
                border: 0,
                transition: "transform 6s ease-out",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="hover:scale-110"
            ></iframe>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Encuentranos;
