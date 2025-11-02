// src/routes/ClientRoutes.tsx
import { Routes, Route } from 'react-router-dom';

/* Páginas públicas y de usuario */
import Home from '../../pages/home/home';
import Servicios from '../../pages/services/servicios';
import Proyectos from '../../pages/proyect/proyectos';
import Nosotros from '../../pages/aboutUs/nosotros';
import Blog from '../../pages/blog';
import Contacto from '../../pages/contact/contacto';
import Login from '../Form/login';
import Register from '../Form/register';
import ContratarServicio from '../panelUser/contratarServicio';
import UserplanesContratados from '../panelUser/UserplanesContratados';

const ClientRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Home" element={<Home />} />
      <Route path="/Servicios" element={<Servicios />} />
      <Route path="/Proyectos" element={<Proyectos />} />
      <Route path="/Nosotros" element={<Nosotros />} />
      <Route path="/Blog" element={<Blog />} />
      <Route path="/Contacto" element={<Contacto />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Register" element={<Register />} />
      <Route path="/ContratarServicio" element={<ContratarServicio />} />
      <Route path="/UserplanesContratados" element={<UserplanesContratados />} />
    </Routes>
  );
};

export default ClientRoutes;
