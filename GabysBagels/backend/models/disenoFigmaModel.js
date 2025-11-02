const mongoose = require('mongoose');

const figmaSchema = new mongoose.Schema({
  cliente: {
    nombre: { type: String, required: true },
    apellido: { type: String, required: true }
  },
  urlFigma: { type: String, required: true },
  modificaciones: { type: Number, default: 0 },
  estado: {
    type: String,
    enum: ['pendiente', 'en revisión', 'aprobado', 'entregado'],
    default: 'pendiente'
  },
  fechaEntrega: { type: Date, required: true }
}, {
  timestamps: true
});

module.exports = mongoose.model('FigmaDiseno', figmaSchema);