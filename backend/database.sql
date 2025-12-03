-- Base de datos para E-Commerce
-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

-- Tabla de Usuarios
CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol ENUM('admin', 'cliente') DEFAULT 'cliente',
    telefono VARCHAR(20),
    direccion TEXT,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE
);

-- Tabla de Categorías
CREATE TABLE categorias (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE
);

-- Tabla de Productos
CREATE TABLE productos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    descripcion_html LONGTEXT,
    precio DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    categoria_id INT,
    imagen VARCHAR(255),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE SET NULL
);

-- Tabla de Órdenes
CREATE TABLE ordenes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    usuario_id INT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    estado ENUM('pendiente', 'procesando', 'completada', 'cancelada') DEFAULT 'completada',
    fecha_orden TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    direccion_envio TEXT,
    notas TEXT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Tabla de Detalle de Órdenes
CREATE TABLE detalle_ordenes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    orden_id INT NOT NULL,
    producto_id INT NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (orden_id) REFERENCES ordenes(id) ON DELETE CASCADE,
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE
);

-- Insertar usuario administrador por defecto
-- Password: admin123 (hasheado con password_hash de PHP)
INSERT INTO usuarios (nombre, email, password, rol) VALUES 
('Administrador', 'admin@ecommerce.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Insertar categorías de ejemplo
INSERT INTO categorias (nombre, descripcion) VALUES 
('Electrónica', 'Dispositivos electrónicos y accesorios'),
('Ropa', 'Vestimenta para hombre y mujer'),
('Hogar', 'Artículos para el hogar'),
('Deportes', 'Equipamiento deportivo'),
('Libros', 'Libros y material de lectura');

-- Insertar productos de ejemplo
INSERT INTO productos (nombre, descripcion, descripcion_html, precio, stock, categoria_id, imagen) VALUES 
('Laptop HP 15"', 'Laptop HP con procesador Intel i5', '<p>Laptop HP con las siguientes características:</p><ul><li>Procesador Intel Core i5</li><li>8GB RAM</li><li>256GB SSD</li><li>Pantalla 15.6"</li></ul>', 599.99, 10, 1, 'laptop.jpg'),
('iPhone 13', 'Smartphone Apple iPhone 13', '<p>iPhone 13 con:</p><ul><li>128GB almacenamiento</li><li>Cámara dual 12MP</li><li>Chip A15 Bionic</li></ul>', 799.99, 15, 1, 'iphone.jpg'),
('Camiseta Deportiva', 'Camiseta para actividades deportivas', '<p>Camiseta de alto rendimiento</p><ul><li>Material transpirable</li><li>Secado rápido</li><li>Disponible en varios colores</li></ul>', 29.99, 50, 2, 'camiseta.jpg'),
('Balón de Fútbol', 'Balón profesional de fútbol', '<p>Balón oficial:</p><ul><li>Tamaño 5</li><li>Material sintético de alta calidad</li><li>Certificado FIFA</li></ul>', 39.99, 30, 4, 'balon.jpg');

-- Índices para mejorar el rendimiento
CREATE INDEX idx_productos_categoria ON productos(categoria_id);
CREATE INDEX idx_ordenes_usuario ON ordenes(usuario_id);
CREATE INDEX idx_detalle_orden ON detalle_ordenes(orden_id);
CREATE INDEX idx_usuarios_email ON usuarios(email);
