import { Link } from "react-router-dom";
import logoAdmin from "../../public/assets/Logos/logo5.png";

const HeaderAdmin = () => {
  return (
    <div className="bg-neutral-1 text-xl font-bold pl-10 py-4 shadow-sm flex items-center">
      <Link to="/">
        <img 
          src={logoAdmin}
          alt="Gaby's Bagels Logo" 
          className="h-10 w-auto object-contain hover:opacity-80 transition-opacity" 
        />
      </Link>
    </div>
  );
};

export default HeaderAdmin;