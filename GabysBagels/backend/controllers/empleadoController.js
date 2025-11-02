const User = require('../models/UserModel');

const getEmpleados = async (req, res) => {
  try {
    const empleados = await User.find({ role: 'admin' });
    res.json(empleados);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener empleados', error });
  }
};

module.exports = { getEmpleados };
