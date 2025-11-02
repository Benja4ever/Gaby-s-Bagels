const Contacto = require('../models/ContactoModel');

const crearContacto = async (req, res) => {
  try {
    const nuevoContacto = new Contacto(req.body);
    const contactoGuardado = await nuevoContacto.save();
    res.status(201).json(contactoGuardado);
  } catch (error) {
    res.status(500).json({ message: 'Error al guardar el contacto', error });
  }
};

const obtenerContactos = async (req, res) => {
  try {
    const contactos = await Contacto.find().sort({ createdAt: -1 });
    res.status(200).json(contactos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener contactos', error });
  }
};

module.exports = {
  crearContacto,
  obtenerContactos,
};
