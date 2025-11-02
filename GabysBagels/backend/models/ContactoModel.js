const mongoose = require('mongoose');

const contactoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  empresa: { type: String },
  telefono: { type: String, required: true },
  correo: { type: String, required: true },
  origen: { type: String },
  mensaje: { type: String, required: true },
  consentimiento: { type: Boolean, required: true }
}, {
  timestamps: true
});

module.exports = mongoose.model('Contacto', contactoSchema);