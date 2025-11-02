const mongoose = require('mongoose');

const AgendaSchema = new mongoose.Schema({
  cliente: {
    nombre: { type: String, required: true },
    apellido: { type: String, required: true }
  },
  fechaReunion: { type: Date, required: true },
  estado: { type: String, enum: ['pendiente', 'completada'], default: 'pendiente' },
  notas: { type: String }
});

module.exports = mongoose.model('Agenda', AgendaSchema);