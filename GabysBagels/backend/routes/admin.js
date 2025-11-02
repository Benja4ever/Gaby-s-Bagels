const express = require('express');
const router = express.Router();
const { getAdminStats, getContactosTrend, getServiciosDistribucion } = require('../controllers/adminController');
const isAdmin = require('../middlewares/isAdmin');
const { getAllUsers } = require('../controllers/userController');

router.get('/servicios-distribucion', isAdmin, getServiciosDistribucion)
router.get('/stats', isAdmin, getAdminStats);   
router.get('/contactos-trend', isAdmin, getContactosTrend);
router.get('/users', async (req, res) => { /*Obtener usuarios*/ });
router.get('/users', getAllUsers);
router.get('/contactos', async (req, res) => { /*Obtener los formularios de contacto*/ });
router.get('/plancontratados', async (req, res) => { /*Obtener planes contratados*/ });

module.exports = router;