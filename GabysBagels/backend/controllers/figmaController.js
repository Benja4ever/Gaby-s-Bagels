const FigmaDiseno = require('../models/disenoFigmaModel');

const crearFigma = async (req, res) => {
  try {
    const nuevo = new FigmaDiseno(req.body);
    const guardado = await nuevo.save();
    res.status(201).json(guardado);
  } catch (err) {
    res.status(500).json({ message: 'Error al guardar diseño Figma', error: err.message });
  }
};

const obtenerFigma = async (req, res) => {
  try {
    const figmas = await FigmaDiseno.find().populate('cliente', 'nombre apellido');
    res.status(200).json(figmas);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener diseños Figma', error: err.message });
  }
};

module.exports = {
  crearFigma,
  obtenerFigma
};
