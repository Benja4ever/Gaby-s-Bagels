import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../../src/config/firebase";

// ─── Fallback estático ────────────────────────────────────────────────────────
const FALLBACK_TITULO   = "Quienes Somos";
const FALLBACK_FIRMA    = "Gaby y Rafa";
const FALLBACK_PARRAFOS = [
  "Cuando empezamos a imaginar Gaby's Bagels, queríamos crear un lugar donde cada momento fuese especial. Un sitio donde sentirse como en casa, relajarse y disfrutar de bagels artesanales con ingredientes de calidad y bebidas preparadas con cariño.",
  "Desde el principio tuvimos claro algo: queríamos hacer nuestros propios bagels, los de Gaby's. Pero Gaby's es más que bagels.",
  "Es el café de la mañana, el primer matcha del día, las conversaciones en la barra y la gente que vuelve a por su pedido favorito.",
  "Creamos Gaby's como el lugar al que nos gustaría ir cada día: un espacio acogedor, lleno de vida, donde empezar la mañana con algo realmente bueno.",
  "Nos encanta ver cómo, poco a poco, se ha convertido en parte de la rutina de mucha gente del barrio.",
  "Nos vemos en Gaby's.",
];
const FALLBACK_IMAGE = "/assets/QuienesSomos.webp";

// ─── Componente ───────────────────────────────────────────────────────────────

const NuestraEsencia1 = () => {
  const [titulo,   setTitulo]   = useState(FALLBACK_TITULO);
  const [firma,    setFirma]    = useState(FALLBACK_FIRMA);
  const [parrafos, setParrafos] = useState<string[]>(FALLBACK_PARRAFOS);
  const [imagen,   setImagen]   = useState(FALLBACK_IMAGE);

  useEffect(() => {
    const cargar = async () => {
      try {
        const snap = await getDoc(doc(db, "settings", "esencia"));
        if (snap.exists()) {
          const data = snap.data();
          if (data.titulo)                  setTitulo(data.titulo);
          if (data.firma)                   setFirma(data.firma);
          if (Array.isArray(data.parrafos)) setParrafos(data.parrafos);
          if (data.imageBase64)             setImagen(data.imageBase64);
        }
      } catch (err) {
        console.warn("[NuestraEsencia1] No se pudo cargar config desde Firestore:", err);
      }
    };
    cargar();
  }, []);

  return (
    <section id="esencia" className="w-full min-h-screen bg-neutral-1 flex flex-col justify-center items-center py-16 md:py-24">

      {/* CONTENEDOR INTERNO */}
      <div className="w-[85%] max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">

        {/* === COLUMNA IZQUIERDA: TEXTO + ICONO === */}
        <div className="flex flex-col gap-6">

          {/* Título */}
          <motion.h2
            className="titulo2 text-primary-1"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            {titulo}
          </motion.h2>

          {/* Párrafos */}
          <motion.div
            className="flex flex-col gap-3 w-full md:max-w-xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            {parrafos.map((p, i) => (
              <p key={i} className="parrafo text-neutral-3">
                {p}
              </p>
            ))}
            <p className="titulo3 text-secondary-1 font-semibold pt-1">
              {firma}
            </p>
          </motion.div>
        </div>

        {/* === COLUMNA DERECHA: IMAGEN PRINCIPAL === */}
        <motion.div
          className="w-full flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <img
            src={imagen}
            alt="Pareja de Gaby's Bagels elaborando bagels"
            className="w-full max-w-xl rounded-[12px] object-cover shadow-md"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default NuestraEsencia1;
