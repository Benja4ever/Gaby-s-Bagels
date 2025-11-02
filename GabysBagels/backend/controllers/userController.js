const bcrypt = require('bcrypt');
const User = require('../models/UserModel');
const jwt = require('jsonwebtoken');

// Crear nuevo usuario
const createUser = async (req, res) => {
  const { correo, pass } = req.body;

  try {
    const existingUser = await User.findOne({ correo });
    if (existingUser) {
      return res.status(400).json({ message: 'Este correo ya está registrado' });
    }

    const hashedPass = await bcrypt.hash(pass, 10);
    const imagen = req.file ? `/uploads/${req.file.filename}` : '/img_webp/defaultUser.webp';

    const user = new User({
      ...req.body,
      pass: hashedPass,
      imagen,
    });

    await user.save();

    res.status(201).json({
      message: 'Usuario creado exitosamente',
      user: {
        _id: user._id,
        nombre: user.nombre,
        apellido: user.apellido,
        correo: user.correo,
        imagen: user.imagen,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(400).json({ message: 'Error al crear el usuario', error: err.message });
  }
};

// Iniciar sesión (login) con generación de token
const loginUser = async (req, res) => {
  const { correo, pass } = req.body;

  try {
    const user = await User.findOne({ correo });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Usuario no encontrado' });
    }

    const isMatch = await bcrypt.compare(pass, user.pass);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Contraseña incorrecta' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );
    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        nombre: user.nombre,
        correo: user.correo,
        role: user.role, // IMPORTANTE
        imagen: user.imagen,
      },
    });
    res.status(200).json({
      success: true,
      message: 'Inicio de sesión exitoso',
      token,
      user: {
        _id: user._id,
        nombre: user.nombre,
        apellido: user.apellido,
        correo: user.correo,
        imagen: user.imagen,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error en el servidor', error: error.message });
  }
};

// Obtener todos los usuarios (admin)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Error fetching users' });
  }
};

module.exports = { createUser, loginUser, getAllUsers };
