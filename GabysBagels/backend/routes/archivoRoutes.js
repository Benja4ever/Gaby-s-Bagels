const express = require('express');
const router = express.Router();
const archivoController = require('../controllers/archivoController');

router.post('/archivos', archivoController.subirArchivo);
router.get('/archivos/cliente/:id', archivoController.obtenerArchivosPorCliente);

module.exports = router;
