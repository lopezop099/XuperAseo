-- 1. Creación de la Base de Datos
CREATE DATABASE IF NOT EXISTS xuper_aseo_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE xuper_aseo_db;

-- 2. Tabla de Usuarios
-- Almacena clientes y administradores. Las contraseñas se guardarán cifradas desde Node.js.
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- Almacenará el hash de bcrypt
    direccion VARCHAR(255) NOT NULL,
    rol ENUM('cliente', 'administrador') DEFAULT 'cliente',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Tabla de Categorías
-- Permite organizar los productos de aseo (ej: Detergentes, Desinfectantes, Utensilios)
CREATE TABLE IF NOT EXISTS categorias (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion TEXT
) ENGINE=InnoDB;

-- 4. Tabla de Productos
-- Incluye control de stock y se relaciona con una categoría
CREATE TABLE IF NOT EXISTS productos (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    id_categoria INT,
    nombre VARCHAR(120) NOT NULL,
    descripcion TEXT,
    precio INT NOT NULL, -- Guardado en enteros para pesos colombianos (ej: 25000)
    imagen_url VARCHAR(255) DEFAULT 'https://via.placeholder.com/200',
    stock INT DEFAULT 0,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 5. Tabla de Pedidos (Ordenes de Compra)
-- Registra cuando un usuario da "Click en comprar" y el pago es exitoso
CREATE TABLE IF NOT EXISTS pedidos (
    id_pedido INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_pedido INT NOT NULL,
    estado_pago ENUM('pendiente', 'completado', 'fallido') DEFAULT 'completado', -- Refleja el estado en la pasarela
    direccion_entrega VARCHAR(255) NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 6. Tabla Detalle del Pedido (Relación Muchos a Muchos)
-- Rompe la relación N:M entre Pedidos y Productos, guardando el histórico de precios y cantidades compradas
CREATE TABLE IF NOT EXISTS pedido_detalles (
    id_detalle INT AUTO_INCREMENT PRIMARY KEY,
    id_pedido INT NOT NULL,
    id_producto INT,
    cantidad INT NOT NULL,
    precio_unitario INT NOT NULL, -- Mantiene el precio histórico del momento de compra
    FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido) ON DELETE CASCADE,
    FOREIGN KEY (id_producto) REFERENCES productos(id_producto) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Insertar Categorías básicas
INSERT INTO categorias (nombre, descripcion) VALUES 
('Líquidos de Limpieza', 'Detergentes, cloros, desinfectantes y suavizantes.'),
('Utensilios de Aseo', 'Escobas, traperos, esponjas y guantes.');

-- Insertar los Productos iniciales que ya usamos en el Frontend
INSERT INTO productos (id_categoria, nombre, descripcion, precio, imagen_url, stock) VALUES 
(1, 'Detergente Líquido Xuper 3L', 'Fórmula ultra concentrada diseñada especialmente para remover las manchas más difíciles en ropa blanca y de color.', 25000, 'https://via.placeholder.com/200', 50),
(1, 'Desinfectante Lavanda Xuper 1L', 'Limpiador líquido desinfectante ideal para todo tipo de pisos y superficies duras. Elimina el 99.9% de virus y bacterias.', 12500, 'https://via.placeholder.com/200', 100);