// Rutas de usuarios (CRUD)
const express = require('express');
const router = express.Router();
const { verificarToken } = require('../middlewares/authMiddleware');
const {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    actualizarUsuario,
    eliminarUsuario
} = require('../controllers/userController');

// Todas estas rutas requieren autenticación
router.use(verificarToken);

// GET /api/users - Obtener todos los usuarios
router.get('/', obtenerUsuarios);

// GET /api/users/:id - Obtener un usuario por ID
router.get('/:id', obtenerUsuarioPorId);

// PUT /api/users/:id - Actualizar usuario
router.put('/:id', actualizarUsuario);

// DELETE /api/users/:id - Eliminar usuario
router.delete('/:id', eliminarUsuario);

module.exports = router;