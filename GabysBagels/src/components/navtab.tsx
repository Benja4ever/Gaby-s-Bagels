import { useState, useEffect } from "react";
import { useLocation } from 'react-router-dom';
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

const Navtab = () => {
  const [scrolling, setScrolling] = useState(false);
  const [activeMenu, setActiveMenu] = useState<String | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const { user, logout } = useUser();
  const navigate = useNavigate();
  const userLoggedIn = !!user;
  const defaultProfileImg = "/img/defaultUser.webp";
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

  const menuItems = [
    { label: 'Inicio', link: '/' },
    {
      label: 'Servicios',
      link: '/servicios',
      submenu: [
        { label: 'Categorías Principales', link: '/servicios#categorias' },
        { label: 'Detalle del Servicio', link: '/servicios#detalle' },
        { label: 'Comparativa de Planes', link: '/servicios#planes' },
        { label: 'FAQ Técnicas', link: '/servicios#faq' },
      ]
    },
    {
      label: 'Proyectos',
      link: '/proyectos',
      submenu: [
        { label: 'Filtros Visuales', link: '/proyectos#filtros' },
        { label: 'Proyectos', link: '/proyectos#listado' },
        { label: 'Casos de Éxito', link: '/proyectos#exito' },
      ]
    },
    {
      label: 'Nosotros',
      link: '/nosotros',
      submenu: [
        { label: 'Storytelling Visual', link: '/nosotros#storytelling' },
        { label: 'Equipo de trabajo', link: '/nosotros#equipo' },
        { label: 'Filosofía de Acción', link: '/nosotros#filosofía' },
        { label: 'Clientes que Confían', link: '/nosotros#clientes' },
      ]
    },
    /*
    { label: 'Blog', link: '/Blog' },
    */
    { label: 'Contacto', link: '/Contacto' },
  ];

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
  const filteredMenuItems = user?.role === 'admin'
    ? menuItems.filter(item => !['Servicios', 'Proyectos', 'Nosotros', 'Blog', 'Contacto'].includes(item.label))
    : menuItems;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolling ? "bg-black/50 backdrop-blur-md py-3 shadow-xl" : "bg-[#010104] py-5"}`}>
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="font-h1h2 text-xl font-bold text-white hover:text-secondary2-300 transition-colors">
            NeoDigital Crea
          </Link>

          {/* Menú escritorio */}
          <ul className="font-h1h2 hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <li
                key={item.label}
                className="relative group"
                onMouseEnter={() => setActiveMenu(item.label)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  to={item.link}
                  className={`font-h3 font-semibold px-3 py-2 ${activeMenu === item.label ? 'text-[#433BFF]' : 'text-neutral-300 hover:text-secondary2-100'} transition-colors`}>
                  {item.label}
                </Link>
                {/* Submenú escritorio */}
                {item.submenu && (
                  <ul
                    className={`absolute top-full left-0 rounded-lg p-2 min-w-[200px] shadow-xl
                      ${activeMenu === item.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}
                      transition-all duration-200`}>
                    {item.submenu.map((subItem) => (
                      <li key={subItem.label}>
                        <Link
                          to={subItem.link}
                          className="font-parra text-base block rounded-md px-4 py-2.5 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300 transition-colors"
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

          {/* Perfil visible en todos los tamaños */}
          <div className="relative flex items-center ml-4">
            <button onClick={toggleProfileMenu} className="flex items-center focus:outline-none">
              <img
                src={profileImage}
                className="rounded-full h-12 w-12 object-cover border border-white cursor-pointer"
                alt="Profile"
              />
            </button>

            {/* Submenú de usuario */}
            {showProfileMenu && (
              <div className="absolute right-0 top-11 mt-2 w-56 bg-white text-black rounded shadow-lg z-50">
                {!userLoggedIn ? (
                  <>
                    <Link to="/Login" className="block font-semibold px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300">Iniciar sesión</Link>
                    <Link to="/Register" className="block font-semibold px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300">Registrarse</Link>
                  </>
                ) : user.role === 'admin' ? (
                  <>
                    <Link to="/admin/dashboard" className="block px-4 py-2 hover:bg-gray-200">Ir al Panel Admin</Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-gray-200 border-t border-gray-300">
                      Cerrar sesión
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/UserplanesContratados" className="block px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300 transition-colors">Ver servicios contratados</Link>
                    <Link to="/panel/actualizar-datos" className="block px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300 transition-colors">Actualizar datos</Link>
                    <Link to="/panel/facturas" className="block px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300 transition-colors">Descargar facturas</Link>
                    <Link to="/panel/modificar-datos" className="block px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300 transition-colors">Modificar sus datos</Link>
                    <Link to="/ContratarServicio" className="block px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300 transition-colors">Contratar servicios</Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300 transition-colors border-t border-gray-300 cursor-pointer">
                      Cerrar sesión
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Menú móvil botón */}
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

        {/* Menú móvil (sin submenús todavía) */}
        <div className={`md:hidden ${isMobileMenuOpen ? "block" : "hidden"}`}>
          <ul className="font-semibold text-[#010104] bg-[#C8C5FF] hover:text-[#F5F5FF] hover:bg-[#433BFF] transition-colors duration-300 rounded-lg mt-4 py-2">
            {menuItems.map((item, index) => (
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

export default Navtab;