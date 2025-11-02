const mongoose = require('mongoose');

const MantenimientoSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  descripcion: String,
  estado: String,
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Mantenimiento', MantenimientoSchema);
