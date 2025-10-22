// Middleware para verificar el token JWT
const jwt = require('jsonwebtoken');
require('dotenv').config();

const verificarToken = (req, res, next) => {
    // Obtener el token del header Authorization
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    // Si no hay token, denegar acceso
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Acceso denegado. No se proporcionó token.'
        });
    }

    try {
        // Verificar y decodificar el token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = decoded; // Guardar la información del usuario en la request
        next(); // Continuar con la siguiente función
    } catch (error) {
        // Token inválido o expirado
        return res.status(403).json({
            success: false,
            message: 'Token inválido o expirado.'
        });
    }
};

module.exports = { verificarToken };