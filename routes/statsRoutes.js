// Rutas de estadísticas
const express = require('express');
const router = express.Router();
const { verificarToken } = require('../middlewares/authMiddleware');
const { obtenerEstadisticas } = require('../controllers/statsController');

// GET /api/stats - Obtener estadísticas (requiere autenticación)
router.get('/', verificarToken, obtenerEstadisticas);

module.exports = router;