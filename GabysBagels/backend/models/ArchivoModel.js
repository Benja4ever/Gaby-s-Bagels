const mongoose = require('mongoose');

const ArchivoSubidoSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tipo: String,
  urlArchivo: String,
  descripcion: String,
  fechaSubida: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ArchivoSubido', ArchivoSubidoSchema);
