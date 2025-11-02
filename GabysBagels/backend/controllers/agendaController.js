const Agenda = require('../models/AgendaModel');

exports.obtenerAgenda = async (req, res) => {
  try {
    const reuniones = await Agenda.find().sort({ fechaReunion: -1 });
    res.status(200).json(reuniones);
  } catch (error) {
    console.error("❌ Error en obtenerAgenda:", error);
    res.status(500).json({ message: 'Error al obtener agenda', error });
  }
};

exports.crearAgenda = async (req, res) => {
  try {
    const nueva = new Agenda(req.body);
    await nueva.save();
    res.status(201).json({ message: 'Reunión agendada correctamente' });
  } catch (error) {
    console.error("❌ Error en crearAgenda:", error);
    res.status(500).json({ message: 'Error al agendar reunión', error });
  }
};
