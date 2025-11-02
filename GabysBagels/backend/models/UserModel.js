const mongoose = require('mongoose');

// Definición del schema de usuario
const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    apellido: { type: String, required: true },
    apellido2: { type: String, default: "" },
    correo: { type: String, required: true, unique: true },
    birthDate: { type: Date, required: true },
    telefono: { type: String, default: "" },
    pass: { type: String, required: true },
    consentimiento: { type: Boolean, required: true },
    imagen: { type: String, default: "/img_webp/defaultUser.webp" },

    // NUEVO: Rol del usuario
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    }
}, {
    timestamps: true
});

// Se crea el modelo de usuario
const User = mongoose.model('User', usuarioSchema);

module.exports = User;
