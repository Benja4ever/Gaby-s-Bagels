const PlanContratado = require('../models/PlanContratadoModel');

const contratarPlan = async (req, res) => {
  const { usuario, nombrePlan } = req.body;
  try {
    const nuevoPlan = new PlanContratado({ usuario, nombrePlan });
    await nuevoPlan.save();
    res.status(201).json({ message: 'Plan contratado exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al contratar el plan', error: error.message });
  }
};

const obtenerPlanesUsuario = async (req, res) => {
  try {
    const planes = await PlanContratado.find({ usuario: req.params.usuarioId });
    res.json(planes);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los planes', error: error.message });
  }
};

module.exports = { contratarPlan, obtenerPlanesUsuario };