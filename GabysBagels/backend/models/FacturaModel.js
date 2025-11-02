const mongoose = require('mongoose');

const FacturaSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  plan: { type: mongoose.Schema.Types.ObjectId, ref: 'PlanContratado', required: true },
  urlFactura: String,
  monto: Number,
  fecha: { type: Date, default: Date.now },
  estadoPago: String
});

module.exports = mongoose.model('Factura', FacturaSchema);
