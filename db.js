const mysql = require('mysql2/promise'); // Importamos la versión directa de promesas
require('dotenv').config();

console.log('🔄 Intentando conectar a MySQL con los siguientes datos:');
console.log(`   Host: ${process.env.DB_HOST}`);
console.log(`   Usuario: ${process.env.DB_USER}`);
console.log(`   Base de Datos: ${process.env.DB_NAME}`);

// Creamos una función asíncrona para intentar conectar inmediatamente
async function probarConexionDirecta() {
    try {
        const conexion = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            connectTimeout: 5000 // Si en 5 segundos no conecta, rompe el ciclo y da el error
        });

        console.log('🛢️  ¡CONEXIÓN EXITOSA EN DIRECTO A MYSQL!');
        return conexion;
    } catch (error) {
        console.error('\n❌ ERROR DE CONEXIÓN DETECTADO:');
        console.error(`👉 Código de error: ${error.code}`);
        console.error(`👉 Mensaje: ${error.message}\n`);
    }
}

// Ejecutamos la prueba e igual exportamos un pool para cuando funcione
const mysqlNormal = require('mysql2');
const pool = mysqlNormal.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

probarConexionDirecta();

module.exports = pool.promise();