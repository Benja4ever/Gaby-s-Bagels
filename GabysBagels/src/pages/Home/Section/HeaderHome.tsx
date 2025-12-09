import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Button2 from "../../../componentes/Layout/Buttons/Button1";

// RUTAS CORRECTAS DESDE /public
const slides = [
  "/assets/header1.png",
  "/assets/header2.png",
  "/assets/header3.webp",
  "/assets/header4.webp",
];

const HeaderHomeBagels = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 8500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">

      {/* SLIDER */}
      {slides.map((img, i) => {
        const active = i === index;

        return (
          <motion.img
            key={i}
            src={img}
            className={`
              absolute top-0 left-0 w-full h-full object-cover
              ${active ? "z-20" : "z-0"}
            `}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{
              opacity: active ? 1 : 0,
              scale: active ? 1 : 1.02,
            }}
            transition={{ duration: 2.2, ease: "easeOut" }}
          />
        );
      })}

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/25 z-30"></div>

      {/* TEXTO */}
      <motion.div
        className="
          absolute z-40 text-neutral-1
          max-w-2xl
          flex flex-col gap-6
          px-6
          left-[8%]
          top-1/2 -translate-y-1/2
        "
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.3, ease: "easeOut" }}
      >
        <h1 className="titulo1 text-neutral-1">
          La auténtica experiencia<br />
          Bagel & Matcha de Madrid.
        </h1>

        <p className="titulo3 text-neutral-1 opacity-95">
          "Specialty Bagels and Matcha"
        </p>

        <div className="mt-2">
          <Button2 texto="Llévalo a Casa" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeaderHomeBagels;
