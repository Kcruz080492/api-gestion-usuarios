// Controlador para estadísticas de usuarios
const db = require('../config/database');

// Obtener estadísticas de usuarios registrados
const obtenerEstadisticas = async (req, res) => {
    try {
        // Usuarios registrados hoy
        const [hoy] = await db.query(`
            SELECT COUNT(*) as total 
            FROM usuarios 
            WHERE DATE(fecha_registro) = CURDATE()
        `);

        // Usuarios registrados esta semana
        const [semana] = await db.query(`
            SELECT COUNT(*) as total 
            FROM usuarios 
            WHERE YEARWEEK(fecha_registro, 1) = YEARWEEK(CURDATE(), 1)
        `);

        // Usuarios registrados este mes
        const [mes] = await db.query(`
            SELECT COUNT(*) as total 
            FROM usuarios 
            WHERE MONTH(fecha_registro) = MONTH(CURDATE()) 
            AND YEAR(fecha_registro) = YEAR(CURDATE())
        `);

        // Total de usuarios
        const [total] = await db.query('SELECT COUNT(*) as total FROM usuarios');

        // Usuarios por día (últimos 7 días)
        const [porDia] = await db.query(`
            SELECT 
                DATE(fecha_registro) as fecha,
                COUNT(*) as total
            FROM usuarios
            WHERE fecha_registro >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
            GROUP BY DATE(fecha_registro)
            ORDER BY fecha DESC
        `);

        res.json({
            success: true,
            message: 'Estadísticas obtenidas exitosamente',
            data: {
                total_usuarios: total[0].total,
                registrados_hoy: hoy[0].total,
                registrados_esta_semana: semana[0].total,
                registrados_este_mes: mes[0].total,
                ultimos_7_dias: porDia
            }
        });

    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener estadísticas',
            error: error.message
        });
    }
};

module.exports = {
    obtenerEstadisticas
};