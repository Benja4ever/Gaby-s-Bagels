import { useState, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

const NavtabAdmin = () => {
  const [scrolling, setScrolling] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const { user, logout } = useUser();
  const navigate = useNavigate();
  const userLoggedIn = !!user;
  const defaultProfileImg = "/img_webp/perfilDefault.png";
  const profileImage = user?.imagen || defaultProfileImg;

  const handleScroll = () => setScrolling(window.scrollY > 50);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const toggleProfileMenu = () => setShowProfileMenu(!showProfileMenu);
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  const adminMenuItems = [
    {
      label: 'Vista Cliente',
      link: '/admin',
      submenu: [
        { label: 'Inicio', link: '/home' },
        { label: 'Servicios', link: '/servicios' },
        { label: 'Proyectos', link: '/proyectos' },
        { label: 'Contacto', link: '/contacto' },
        { label: 'Nosotros', link: '/nosotros' },
      ],
    },
    {
      label: 'Panel',
      link: '/admin',
    },
    {
      label: 'Gestión de Clientes',
      link: '/admin/clientes',
      submenu: [
        { label: 'Ver Clientes', link: '/admin/clientes' },
        { label: 'Registrar Nuevo', link: '/admin/clients/new' },
      ],
    },
    {
      label: 'Briefs',
      link: '/admin/briefs',
      submenu: [
        { label: 'Ver Briefs', link: '/admin/brief-inicial' },
        { label: 'Seleccionar para gestión', link: '/admin/briefs/gestionar' },
      ],
    },
    {
      label: 'Figma',
      link: '/admin/figma',
      submenu: [
        { label: 'Diseños pendientes', link: '/admin/figma' },
        { label: 'Enviar a cliente', link: '/admin/figma/enviar' },
      ],
    },
    {
      label: 'Sitios',
      link: '/admin/sites',
      submenu: [
        { label: 'Verificar pruebas', link: '/admin/sites/pruebas' },
        { label: 'Autorizar publicación', link: '/admin/sites/publicar' },
      ],
    },
  ];

  return (
    <nav className={`fixed w-full z-50 bg-[#010104] transition-all duration-300 ${scrolling ? "py-3 shadow-xl" : "py-5"}`}>
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="font-h1h2 text-xl font-bold text-white hover:text-secondary2-300 transition-colors">
            NeoDigital Crea
          </Link>

          {/* Menú escritorio */}
          <ul className="hidden md:flex items-center space-x-8">
            {adminMenuItems.map((item) => (
              <li
                key={item.label}
                className="relative group"
                onMouseEnter={() => setActiveMenu(item.label)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  to={item.link}
                  className={`font-h3 px-3 py-2 ${activeMenu === item.label ? 'text-[#433BFF]' : 'text-neutral-300 hover:text-secondary2-100'} transition-colors`}
                >
                  {item.label}
                </Link>

                {/* Submenú */}
                {item.submenu && (
                  <ul className={`absolute top-full left-0 bg-neutral-800 rounded-lg p-2 min-w-[200px] shadow-xl
                    ${activeMenu === item.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'} 
                    transition-all duration-200`}
                  >
                    {item.submenu.map((subItem) => (
                      <li key={subItem.label}>
                        <Link
                          to={subItem.link}
                          className="block px-4 py-2.5 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300 rounded-md transition-colors"
                        >
                          {subItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Perfil */}
          <div className="relative flex items-center ml-4">
            <button onClick={toggleProfileMenu} className="flex items-center focus:outline-none">
              <img
                src={profileImage}
                className="rounded-full h-12 w-12 object-cover border border-white cursor-pointer"
                alt="Profile"
              />
            </button>

            {/* Submenú perfil */}
            {showProfileMenu && (
              <div className="absolute right-0 top-11 mt-2 w-56 bg-white text-black rounded shadow-lg z-50">
                {!userLoggedIn ? (
                  <>
                    <Link to="/Login" className="block px-4 py-2 hover:bg-gray-200">Iniciar sesión</Link>
                    <Link to="/Register" className="block px-4 py-2 hover:bg-gray-200">Registrarse</Link>
                  </>
                ) : user?.role === 'admin' ? (
                  <>
                    <Link to="/admin" className="block font-semibold px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300">Dashboard</Link>
                    <Link to="/admin/clientes" className="block font-semibold px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300">Clientes</Link>
                    <Link to="/admin/brief-inicial" className="block font-semibold px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300">Briefs</Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left font-semibold px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300 border-t border-gray-300 cursor-pointer">
                      Cerrar sesión
                    </button>
                  </>
                ) : null}
              </div>
            )}

            {/* Botón móvil */}
            <button
              className="md:hidden text-white focus:outline-none ml-4"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        <div className={`md:hidden ${isMobileMenuOpen ? "block" : "hidden"}`}>
          <ul className="bg-gray-900 rounded-lg mt-4 py-2">
            {adminMenuItems.map((item, index) => (
              <li key={index} className="border-b border-gray-800 last:border-0">
                <Link
                  to={item.link}
                  className="px-4 py-3 hover:bg-gray-800 block"
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavtabAdmin;