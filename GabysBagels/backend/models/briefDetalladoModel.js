const mongoose = require('mongoose');

const BriefDetalladoSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reunionProgramada: Date,
  resumenFinal: String,
  observaciones: String,
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('BriefDetallado', BriefDetalladoSchema);
