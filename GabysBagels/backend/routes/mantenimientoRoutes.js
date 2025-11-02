const express = require('express');
const router = express.Router();
const mantenimientoController = require('../controllers/mantenimientoController');

router.post('/mantenimiento', mantenimientoController.crearMantenimiento);
router.get('/mantenimiento/cliente/:id', mantenimientoController.obtenerMantenimientosPorCliente);

module.exports = router;
