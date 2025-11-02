const express = require('express');
const router = express.Router();
const facturaController = require('../controllers/facturaController');

router.post('/facturas', facturaController.crearFactura);
router.get('/facturas/cliente/:id', facturaController.obtenerFacturasPorCliente);

module.exports = router;
