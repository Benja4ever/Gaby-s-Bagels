import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

// RUTAS DESDE PUBLIC
const fondo = "/assets/fondo.png";
const arco = "/assets/arcoSin.png";
const muneca = "/assets/muñeSin.png";

const SPLASH_DURATION = 3000; // 3 segundos antes de empezar fade-out

const SplashScreen = () => {
  const [visible, setVisible] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Espera 3s → inicia fade-out → después navega
    const timer = setTimeout(() => {
      setVisible(false);

      // Espera la animación de salida (0.7s)
      setTimeout(() => {
        navigate("/home");
      }, 700);

    }, SPLASH_DURATION);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{
            backgroundImage: `url(${fondo})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {/* LOGO */}
          <div className="relative w-[280px] h-[280px] flex items-center justify-center">

            {/* MUÑECA */}
            <motion.img
              src={muneca}
              alt="muñeca"
              className="absolute w-[160px]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />

            {/* ARCO */}
            <motion.img
              src={arco}
              alt="arco"
              className="absolute w-[260px]"
              initial={{ opacity: 0, rotate: 0 }}
              animate={{
                opacity: 1,
                rotate: [0, 25, -10, 360],
              }}
              transition={{
                duration: 2.2,
                ease: "easeInOut",
                times: [0, 0.2, 0.4, 1],
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
