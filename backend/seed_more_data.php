<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

$_SERVER['REQUEST_METHOD'] = 'CLI'; // Mock for CLI execution

include_once 'config/database.php';

$database = new Database();
$db = $database->connect();

$categories = [
    'Juguetes' => [
        ['nombre' => 'LEGO Star Wars', 'precio' => 1200.00, 'descripcion' => 'Set de construcción de nave espacial.', 'imagen' => 'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Muñeca de Trapo', 'precio' => 350.00, 'descripcion' => 'Muñeca suave y lavable para niños.', 'imagen' => 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Juego de Mesa Monopoly', 'precio' => 500.00, 'descripcion' => 'El clásico juego de compra y venta de propiedades.', 'imagen' => 'https://images.unsplash.com/photo-1610890716271-e7466f9987a1?auto=format&fit=crop&w=300&q=80']
    ],
    'Belleza' => [
        ['nombre' => 'Labial Rojo Intenso', 'precio' => 250.00, 'descripcion' => 'Larga duración y acabado mate.', 'imagen' => 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Crema Hidratante Facial', 'precio' => 450.00, 'descripcion' => 'Hidratación profunda para todo tipo de piel.', 'imagen' => 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Perfume Floral', 'precio' => 1500.00, 'descripcion' => 'Fragancia fresca con notas de jazmín.', 'imagen' => 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=300&q=80']
    ],
    'Automotriz' => [
        ['nombre' => 'Cera para Autos', 'precio' => 180.00, 'descripcion' => 'Brillo intenso y protección duradera.', 'imagen' => 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Aceite de Motor Sintético', 'precio' => 800.00, 'descripcion' => 'Máximo rendimiento para tu motor.', 'imagen' => 'https://images.unsplash.com/photo-1635437246245-f937d2e48272?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Aspiradora para Auto', 'precio' => 600.00, 'descripcion' => 'Potente y portátil, conecta al encendedor.', 'imagen' => 'https://images.unsplash.com/photo-1558317374-a3545eca46f2?auto=format&fit=crop&w=300&q=80']
    ],
    'Mascotas' => [
        ['nombre' => 'Alimento para Perro Premium', 'precio' => 900.00, 'descripcion' => 'Nutrición balanceada para adultos.', 'imagen' => 'https://images.unsplash.com/photo-1589924691195-41432c84c161?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Juguete para Gato', 'precio' => 120.00, 'descripcion' => 'Ratón de juguete con catnip.', 'imagen' => 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Cama para Mascotas', 'precio' => 750.00, 'descripcion' => 'Suave y cómoda, tamaño mediano.', 'imagen' => 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=300&q=80']
    ],
    'Salud' => [
        ['nombre' => 'Multivitamínico Diario', 'precio' => 300.00, 'descripcion' => 'Vitaminas y minerales esenciales.', 'imagen' => 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Kit de Primeros Auxilios', 'precio' => 400.00, 'descripcion' => 'Completo para emergencias en casa.', 'imagen' => 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Termómetro Digital', 'precio' => 250.00, 'descripcion' => 'Lectura rápida y precisa.', 'imagen' => 'https://images.unsplash.com/photo-1584036561566-b93a90a6b262?auto=format&fit=crop&w=300&q=80']
    ],
    'Bebés' => [
        ['nombre' => 'Pañales Talla M', 'precio' => 350.00, 'descripcion' => 'Paquete de 40 unidades, ultra absorbentes.', 'imagen' => 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Monitor de Bebé', 'precio' => 1800.00, 'descripcion' => 'Con cámara y visión nocturna.', 'imagen' => 'https://images.unsplash.com/photo-1555252333-9f8e92e65df4?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Cocheola Ligera', 'precio' => 2500.00, 'descripcion' => 'Fácil de plegar y transportar.', 'imagen' => 'https://images.unsplash.com/photo-1591027480007-a42f6ef886c3?auto=format&fit=crop&w=300&q=80']
    ],
    'Herramientas' => [
        ['nombre' => 'Taladro Inalámbrico', 'precio' => 1500.00, 'descripcion' => 'Batería de larga duración, incluye brocas.', 'imagen' => 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Juego de Martillos', 'precio' => 400.00, 'descripcion' => 'Mango ergonómico y acero resistente.', 'imagen' => 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=300&q=80'],
        ['nombre' => 'Llave Inglesa Ajustable', 'precio' => 200.00, 'descripcion' => 'Acero cromado, 10 pulgadas.', 'imagen' => 'https://images.unsplash.com/photo-1542838686-37da4a9fd1b3?auto=format&fit=crop&w=300&q=80']
    ]
];

foreach ($categories as $catName => $products) {
    // 1. Check/Insert Category
    $query = "SELECT id FROM categorias WHERE nombre = :nombre";
    $stmt = $db->prepare($query);
    $stmt->bindParam(":nombre", $catName);
    $stmt->execute();

    if ($stmt->rowCount() > 0) {
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        $catId = $row['id'];
        echo "Category '$catName' exists (ID: $catId).\n";
    } else {
        $query = "INSERT INTO categorias (nombre, descripcion) VALUES (:nombre, :descripcion)";
        $stmt = $db->prepare($query);
        $desc = "Productos de " . $catName;
        $stmt->bindParam(":nombre", $catName);
        $stmt->bindParam(":descripcion", $desc);
        if ($stmt->execute()) {
            $catId = $db->lastInsertId();
            echo "Category '$catName' created (ID: $catId).\n";
        } else {
            echo "Error creating category '$catName'.\n";
            continue;
        }
    }

    // 2. Insert Products
    foreach ($products as $prod) {
        $query = "INSERT INTO productos (nombre, descripcion, precio, stock, categoria_id, imagen) VALUES (:nombre, :descripcion, :precio, :stock, :categoria_id, :imagen)";
        $stmt = $db->prepare($query);
        $stock = 50; // Default stock
        
        $stmt->bindParam(":nombre", $prod['nombre']);
        $stmt->bindParam(":descripcion", $prod['descripcion']);
        $stmt->bindParam(":precio", $prod['precio']);
        $stmt->bindParam(":stock", $stock);
        $stmt->bindParam(":categoria_id", $catId);
        $stmt->bindParam(":imagen", $prod['imagen']);

        if ($stmt->execute()) {
            echo "  Product '{$prod['nombre']}' created.\n";
        } else {
            echo "  Error creating product '{$prod['nombre']}'.\n";
        }
    }
}

echo "Seeding completed.\n";
?>
