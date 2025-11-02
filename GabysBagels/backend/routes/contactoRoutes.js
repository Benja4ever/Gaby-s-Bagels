const express = require('express');
const router = express.Router();
const { crearContacto, obtenerContactos } = require('../controllers/contactoController');

router.post('/', crearContacto);
router.get('/', obtenerContactos);

module.exports = router;
