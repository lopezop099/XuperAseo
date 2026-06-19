// ==========================================
// ARCHIVO: backend/server.js (Definitivo)
// ==========================================

console.log('🏁 Iniciando el proceso del servidor...');

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middlewares obligatorios
app.use(cors());
app.use(express.json());

console.log('⚙️  Middlewares cargados con éxito.');

// 🌟 IMPORTACIÓN DE ENRUTADORES (Una sola vez cada uno)
const productosRoutes = require(path.join(__dirname, 'routes', 'productos.js'));
const usuariosRoutes = require(path.join(__dirname, 'routes', 'usuarios.js'));

// 🌟 VINCULACIÓN DE RUTAS A LA API
app.use('/api/productos', productosRoutes);
app.use('/api/usuarios', usuariosRoutes); 

// Ruta base de prueba para verificar el navegador
app.get('/', (req, res) => {
    res.send('🚀 Servidor de Xuper Aseo funcionando con rutas de Productos y Usuarios.');
});

// Levantar el servidor en el puerto configurado
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo con éxito en http://localhost:${PORT}`);
    console.log('📌 Presiona Ctrl + cC en la terminal si deseas apagar el servidor.');
});

// Capturador de errores globales por seguridad
process.on('unhandledRejection', (reason) => {
    console.error('❌ Error no controlado detectado:', reason);
});