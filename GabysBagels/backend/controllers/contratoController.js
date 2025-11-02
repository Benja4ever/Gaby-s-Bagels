const Contrato = require('../models/ContratoModel');

exports.crearContrato = async (req, res) => {
  try {
    const contrato = new Contrato(req.body);
    await contrato.save();
    res.status(201).json(contrato);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear el contrato', error });
  }
};

exports.obtenerContratosPorCliente = async (req, res) => {
  try {
    const contratos = await Contrato.find({ cliente: req.params.id });
    res.status(200).json(contratos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener contratos del cliente', error });
  }
};
