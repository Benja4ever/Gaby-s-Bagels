const BriefInicial = require('../models/briefInicialModel');
const BriefDetallado = require('../models/BriefDetalladoModel');

//Crear el Brief Inicial
exports.crearBriefInicial = async (req, res) => {
  try {
    const brief = new BriefInicial(req.body);
    await brief.save();
    res.status(201).json(brief);
  } catch (error) {
    res.status(500).json({ message: 'Error al guardar el brief inicial', error });
  }
};
//
exports.obtenerBriefsIniciales = async (req, res) => {
  try {
    const briefs = await BriefInicial.find().sort({ fecha: -1 });
    res.status(200).json(briefs);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener briefs iniciales', error });
  }
};

//Crear el Brief Detallado
exports.crearBriefDetallado = async (req, res) => {
  try {
    const brief = new BriefDetallado(req.body);
    await brief.save();
    res.status(201).json(brief);
  } catch (error) {
    res.status(500).json({ message: 'Error al guardar el brief detallado', error });
  }
};
