const mongoose = require('mongoose');

const ContratoSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  plan: { type: mongoose.Schema.Types.ObjectId, ref: 'PlanContratado', required: true },
  urlContrato: String,
  firmado: Boolean,
  fechaFirma: Date,
  observaciones: String
});

module.exports = mongoose.model('Contrato', ContratoSchema);
