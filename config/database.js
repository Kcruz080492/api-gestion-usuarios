// Importar mysql2 para conectar con la base de datos
const mysql = require('mysql2');
require('dotenv').config();

// Crear el pool de conexiones (permite múltiples conexiones simultáneas)
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Convertir el pool a promesas para usar async/await
const promisePool = pool.promise();

// Probar la conexión
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Error al conectar con la base de datos:', err.message);
    } else {
        console.log('✅ Conexión exitosa a la base de datos MySQL');
        connection.release();
    }
});

module.exports = promisePool;