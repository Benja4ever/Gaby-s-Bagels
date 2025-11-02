const Mantenimiento = require('../models/MantenimientoModel');

exports.crearMantenimiento = async (req, res) => {
  try {
    const mantenimiento = new Mantenimiento(req.body);
    await mantenimiento.save();
    res.status(201).json(mantenimiento);
  } catch (error) {
    res.status(500).json({ message: 'Error al registrar el mantenimiento', error });
  }
};

exports.obtenerMantenimientosPorCliente = async (req, res) => {
  try {
    const mantenimientos = await Mantenimiento.find({ cliente: req.params.id });
    res.status(200).json(mantenimientos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener mantenimientos del cliente', error });
  }
};
