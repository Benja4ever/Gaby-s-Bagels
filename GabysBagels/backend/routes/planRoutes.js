const express = require('express');
const router = express.Router();
const PlanContratado = require('../models/PlanContratadoModel');

router.get('/', async (req, res) => {
  try {
    const planes = await PlanContratado.find().populate('usuario', 'nombre apellido');
    res.json(planes);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener planes contratados', error });
  }
});

module.exports = router;
