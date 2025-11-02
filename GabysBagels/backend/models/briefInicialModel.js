const mongoose = require('mongoose');

const BriefInicialSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false }, // opcional si es anónimo
  nombre: { type: String, required: true },
  empresa: { type: String },
  telefono: { type: String, required: true },
  correo: { type: String, required: true },
  origen: { type: String },
  necesidad: { type: String },
  mensaje: { type: String, required: true },
  consentimiento: { type: Boolean, required: true },
  servicioInteresado: { type: String },  // puedes mantenerlo si se usa en otro lado
  objetivo: { type: String },
  comentariosAdicionales: { type: String },
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('BriefInicial', BriefInicialSchema);