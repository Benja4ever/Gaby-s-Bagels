const Factura = require('../models/FacturaModel');

exports.crearFactura = async (req, res) => {
  try {
    const factura = new Factura(req.body);
    await factura.save();
    res.status(201).json(factura);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la factura', error });
  }
};

exports.obtenerFacturasPorCliente = async (req, res) => {
  try {
    const facturas = await Factura.find({ cliente: req.params.id });
    res.status(200).json(facturas);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener facturas del cliente', error });
  }
};
