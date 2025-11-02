const express = require('express');
const router = express.Router();
const agendaController = require('../controllers/agendaController');

router.get('/', agendaController.obtenerAgenda);
router.post('/', agendaController.crearAgenda);

module.exports = router;