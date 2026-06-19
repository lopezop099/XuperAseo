// ==========================================
// ARCHIVO: backend/routes/productos.js
// ==========================================

const express = require('express');
// 🌟 Forzamos el uso del enrutador nativo de Express para solucionar el TypeError
const router = express.Router(); 

// Importamos el pool de conexiones a MySQL (sube un nivel a la carpeta backend)
const db = require('../db'); 

/**
 * 🛒 RUTA 1: Obtener todos los productos para el catálogo general
 * URL de prueba: http://localhost:3000/api/productos
 */
router.get('/', async (req, res) => {
    try {
        // Ejecutamos la consulta SQL en la base de datos xuper_aseo_db
        const [productos] = await db.query('SELECT * FROM productos');
        
        // Enviamos la respuesta en formato JSON al frontend
        res.json(productos);
    } catch (error) {
        console.error('❌ Error al obtener productos de la BD:', error);
        res.status(500).json({ error: 'Error interno del servidor al cargar el catálogo.' });
    }
});

/**
 * 🔍 RUTA 2: Obtener un solo producto por su ID (para la página de detalle)
 * URL de prueba: http://localhost:3000/api/productos/1
 */
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [producto] = await db.query('SELECT * FROM productos WHERE id_producto = ?', [id]);
        
        // Si el producto con ese ID no existe en XAMPP
        if (producto.length === 0) {
            return res.status(404).json({ error: 'Producto no encontrado.' });
        }
        
        // Retornamos únicamente el objeto del producto encontrado
        res.json(producto[0]);
    } catch (error) {
        console.error('❌ Error al obtener el producto por ID:', error);
        res.status(500).json({ error: 'Error interno del servidor.' });
    }
});

// ⚠️ ESTA LÍNEA ES VITAL: Exporta el enrutador para que server.js lo reciba correctamente
module.exports = router;