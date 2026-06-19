const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcryptjs'); // Asegúrate de tenerlo instalado, si no: npm install bcryptjs

// 📝 RUTA: Registrar un nuevo usuario
// URL: http://localhost:3000/api/usuarios/registrar
router.post('/registrar', async (req, res) => {
    const { nombre, email, password } = req.body;

    // Validación básica de campos vacíos
    if (!nombre || !email || !password) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
    }

    try {
        // 1. Verificar si el correo ya está registrado en MySQL
        const [usuarioExiste] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
        if (usuarioExiste.length > 0) {
            return res.status(400).json({ error: 'El correo electrónico ya está registrado.' });
        }

        // 2. Encriptar la contraseña (Seguridad)
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        // 3. Insertar el nuevo usuario en la base de datos (por defecto rol 'cliente')
        await db.query(
            'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, "cliente")',
            [nombre, email, hashPassword]
        );

        res.status(201).json({ message: 'Usuario registrado con éxito.' });

    } catch (error) {
        console.error('❌ Error al registrar usuario:', error);
        res.status(500).json({ error: 'Error interno del servidor al procesar el registro.' });
    }
});

module.exports = router;