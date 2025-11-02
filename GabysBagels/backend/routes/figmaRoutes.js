const express = require('express');
const router = express.Router();
const { crearFigma, obtenerFigma } = require('../controllers/figmaController');

router.post('/', crearFigma);
router.get('/', obtenerFigma);

module.exports = router;
