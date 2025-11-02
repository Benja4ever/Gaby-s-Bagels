const express = require('express');
const router = express.Router();
const contratoController = require('../controllers/contratoController');

router.post('/contratos', contratoController.crearContrato);
router.get('/contratos/cliente/:id', contratoController.obtenerContratosPorCliente);

module.exports = router;
