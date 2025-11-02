const User = require('../models/UserModel');
const Contacto = require('../models/ContactoModel');
const Plan = require('../models/PlanContratadoModel');

const getAdminStats = async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const contactCount = await Contacto.countDocuments();
    const planCount = await Plan.countDocuments();

    res.status(200).json({
      userCount,
      contactCount,
      planCount,
      conversionRate: ((contactCount / (userCount || 1)) * 100).toFixed(2), // Example metric
    });
  } catch (err) {
    console.error('Error fetching admin stats:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
const getContactosTrend = async (req, res) => {
  try {
    const trend = await Contacto.aggregate([
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          total: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json(trend);
  } catch (err) {
    console.error('Error fetching contactos trend:', err);
    res.status(500).json({ message: 'Error generating trend data' });
  }
};
const getServiciosDistribucion = async (req, res) => {
  try {
    const distribucion = await Plan.aggregate([
      {
        $group: {
          _id: '$servicio', // campo que agrupa (asegúrate que se llame así)
          total: { $sum: 1 }
        }
      },
      {
        $sort: { total: -1 }
      }
    ]);

    res.status(200).json(distribucion);
  } catch (error) {
    console.error('Error al obtener la distribución de servicios:', error);
    res.status(500).json({ message: 'Error al obtener la distribución de servicios' });
  }
};

module.exports = { getAdminStats, getContactosTrend, getServiciosDistribucion };
