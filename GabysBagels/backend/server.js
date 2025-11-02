/* File: Punto de entrada principal */
// server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/conection');
const path = require('path');

const app = express();

// Cargar variables de entorno desde .env
dotenv.config();

// Conectar con MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Servir archivos estáticos
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));
app.use('/img_webp', express.static(path.join(__dirname, 'public/img_webp')));

// Rutas de usuarios y administración
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/empleados', require('./routes/empleadoRoutes'));
app.use('/api/planes', require('./routes/planRoutes'));
app.use('/api/contacto', require('./routes/contactoRoutes'));
app.use('/api/admin', require('./routes/admin'));

// Rutas nuevas con prefijos específicos para claridad
app.use('/api/briefs', require('./routes/briefRoutes'));
app.use('/api/figma', require('./routes/figmaRoutes'));
app.use('/api/agenda', require('./routes/agendaRoutes'));
app.use('/api/archivos', require('./routes/archivoRoutes'));
app.use('/api/facturas', require('./routes/facturaRoutes'));
app.use('/api/mantenimiento', require('./routes/mantenimientoRoutes'));
app.use('/api/contratos', require('./routes/contratoRoutes'));

// Endpoint raíz
app.get('/', (req, res) => {
  res.send('API funcionando correctamente 🚀');
});

// Iniciar el servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
