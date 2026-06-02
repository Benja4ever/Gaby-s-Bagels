import { Link } from "react-router-dom";

const HeaderAdmin = () => {
  return (
    <div className="bg-neutral-1 text-xl font-bold pl-10 py-4 shadow-sm flex items-center">
      <Link to="/">
        {/* Cambia "RUTA_DE_TU_LOGO_AQUI" por la ruta real de tu imagen (ej: "/logos/logo-muñeca1-sin.png") */}
        <img 
          src="../../public/assets/Logos/logo1.webp" 
          alt="Gaby's Bagels Logo" 
          className="h-10 w-auto object-contain hover:opacity-80 transition-opacity" 
        />
      </Link>
    </div>
  );
};

export default HeaderAdmin;