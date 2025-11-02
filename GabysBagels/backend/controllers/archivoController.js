const ArchivoSubido = require('../models/archivoModel');

exports.subirArchivo = async (req, res) => {
  try {
    const archivo = new ArchivoSubido(req.body);
    await archivo.save();
    res.status(201).json(archivo);
  } catch (error) {
    res.status(500).json({ message: 'Error al subir el archivo', error });
  }
};

exports.obtenerArchivosPorCliente = async (req, res) => {
  try {
    const archivos = await ArchivoSubido.find({ cliente: req.params.id });
    res.status(200).json(archivos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener archivos del cliente', error });
  }
};
