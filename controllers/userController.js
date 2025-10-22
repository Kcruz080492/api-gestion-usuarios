// Controlador para operaciones CRUD de usuarios
const db = require('../config/database');
const bcrypt = require('bcryptjs');

// Obtener todos los usuarios
const obtenerUsuarios = async (req, res) => {
    try {
        const [usuarios] = await db.query(
            'SELECT id, nombre, email, fecha_registro, fecha_actualizacion FROM usuarios'
        );

        res.json({
            success: true,
            message: 'Usuarios obtenidos exitosamente',
            data: usuarios
        });

    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener usuarios',
            error: error.message
        });
    }
};

// Obtener un usuario por ID
const obtenerUsuarioPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const [usuarios] = await db.query(
            'SELECT id, nombre, email, fecha_registro, fecha_actualizacion FROM usuarios WHERE id = ?',
            [id]
        );

        if (usuarios.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }

        res.json({
            success: true,
            message: 'Usuario encontrado',
            data: usuarios[0]
        });

    } catch (error) {
        console.error('Error al obtener usuario:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener usuario',
            error: error.message
        });
    }
};

// Actualizar usuario
const actualizarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email, password } = req.body;

        // Verificar que el usuario existe
        const [usuarioExiste] = await db.query('SELECT * FROM usuarios WHERE id = ?', [id]);

        if (usuarioExiste.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }

        // Construir la consulta de actualización dinámicamente
        let query = 'UPDATE usuarios SET ';
        let params = [];

        if (nombre) {
            query += 'nombre = ?, ';
            params.push(nombre);
        }

        if (email) {
            // Verificar que el email no esté siendo usado por otro usuario
            const [emailExiste] = await db.query(
                'SELECT * FROM usuarios WHERE email = ? AND id != ?',
                [email, id]
            );

            if (emailExiste.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'El email ya está siendo usado por otro usuario'
                });
            }

            query += 'email = ?, ';
            params.push(email);
        }

        if (password) {
            const passwordHash = await bcrypt.hash(password, 10);
            query += 'password = ?, ';
            params.push(passwordHash);
        }

        // Remover la última coma y espacio
        query = query.slice(0, -2);
        query += ' WHERE id = ?';
        params.push(id);

        await db.query(query, params);

        res.json({
            success: true,
            message: 'Usuario actualizado exitosamente'
        });

    } catch (error) {
        console.error('Error al actualizar usuario:', error);
        res.status(500).json({
            success: false,
            message: 'Error al actualizar usuario',
            error: error.message
        });
    }
};

// Eliminar usuario
const eliminarUsuario = async (req, res) => {
    try {
        const { id } = req.params;

        // Verificar que el usuario existe
        const [usuarioExiste] = await db.query('SELECT * FROM usuarios WHERE id = ?', [id]);

        if (usuarioExiste.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }

        await db.query('DELETE FROM usuarios WHERE id = ?', [id]);

        res.json({
            success: true,
            message: 'Usuario eliminado exitosamente'
        });

    } catch (error) {
        console.error('Error al eliminar usuario:', error);
        res.status(500).json({
            success: false,
            message: 'Error al eliminar usuario',
            error: error.message
        });
    }
};

module.exports = {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    actualizarUsuario,
    eliminarUsuario
};