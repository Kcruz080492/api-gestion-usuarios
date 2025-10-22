// Rutas de autenticación
const express = require('express');
const router = express.Router();
const { registrarUsuario, loginUsuario } = require('../controllers/authController');

// POST /api/auth/register - Registrar nuevo usuario
router.post('/register', registrarUsuario);

// POST /api/auth/login - Login de usuario
router.post('/login', loginUsuario);

module.exports = router;