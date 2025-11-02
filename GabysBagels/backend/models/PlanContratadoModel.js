// models/PlanContratado.js
const mongoose = require('mongoose');

const planContratadoSchema = new mongoose.Schema({
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  nombrePlan: { type: String, enum: ['Basic', 'Pro', 'Premium'], required: true },
  imagen: { type: String, default: '/img_webp/default_plan.png' },
  fechaContratacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PlanContratado', planContratadoSchema);

