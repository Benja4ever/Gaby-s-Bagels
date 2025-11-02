const express = require('express');
const router = express.Router();
const briefController = require('../controllers/briefController');

router.post('/brief-inicial', briefController.crearBriefInicial); //Brief Inicial
router.post('/brief-detallado', briefController.crearBriefDetallado); //Brief Detallado

router.get('/brief-iniciales', briefController.obtenerBriefsIniciales);

module.exports = router;
