import { motion } from "framer-motion";

// IMPORTA AQUÍ TUS IMÁGENES REALES
import esencia2 from "../../../public/Home/esencia2.png";
import esencia3 from "../../../public/Home/esencia3.png";
import esencia4 from "../../../public/Home/esencia4.png";
import esencia5 from "../../../public/Home/esencia5.png";
import esencia6 from "../../../public/Home/esencia6.png";
import esencia7 from "../../../public/Home/esencia7.png";

const NuestraEsencia2 = () => {

  const items = [
    {
      title: "Calidad Artesanal",
      img1: esencia2,
      img2: esencia5,
      hoverText: "Bagels de masa madre y fermentación lenta.",
    },
    {
      title: "Innovación Natural",
      img1: esencia3,
      img2: esencia6,
      hoverText: "Matcha y sabores modernos que inspiran.",
    },
    {
      title: "Cercanía Humana",
      img1: esencia4,
      img2: esencia7,
      hoverText: "Historias compartidas con cariño y comunidad.",
    },
  ];

  return (
    <section className="w-full bg-neutral-1 py-20 flex flex-col items-center">
      
      {/* 🟠 BLOQUE DE TÍTULOS */}
      <motion.div
        className="w-[80%] max-w-6xl flex flex-col gap-4 text-left"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="titulo2 text-primary-1">“La historia detrás del Horno”</h2>

        <p className="titulo3 text-neutral-3">Todo empieza con una masa madre.</p>
        <p className="titulo3 text-neutral-3">
          48 horas de fermentación lenta, paciencia y pasión.
        </p>
      </motion.div>

      {/* 🟢 GRID DE 3 ELEMENTOS */}
      <div className="mt-14 w-[80%] max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        
        {items.map((item, index) => (
          <motion.div
            key={index}
            className="w-full flex flex-col items-center text-center group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >

            {/* 🟤 CONTENEDOR DE IMÁGENES */}
            <div className="relative w-full h-[380px] overflow-hidden">

              {/* Imagen base */}
              <img
                src={item.img1}
                className="
                  w-full h-full object-cover
                  transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
                  group-hover:opacity-0 group-hover:scale-105
                "
              />

              {/* Imagen hover */}
              <img
                src={item.img2}
                className="
                  absolute top-0 left-0 w-full h-full object-cover
                  opacity-0 
                  transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
                  group-hover:opacity-100 group-hover:scale-105
                "
              />

              {/* TEXTO SUPERPUESTO*/}
              <div
                className="
                  absolute inset-0 flex items-end justify-center pb-12
                  opacity-0 group-hover:opacity-100
                  transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
                "
              >
                <p className="parrafo text-neutral-2 px-6 text-center">
                  {item.hoverText}
                </p>
              </div>
            </div>

            {/* 🟢 TÍTULO DEBAJO */}
            <p className="titulo3 text-secondary-1 mt-4">{item.title}</p>

          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default NuestraEsencia2;
