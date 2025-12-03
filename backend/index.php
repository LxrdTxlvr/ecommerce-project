<?php
header('Content-Type: application/json');

$response = [
    'success' => true,
    'message' => 'API E-Commerce funcionando correctamente',
    'version' => '1.0',
    'endpoints' => [
        'auth' => '/api/auth.php',
        'categorias' => '/api/categorias.php',
        'productos' => '/api/productos.php',
        'ordenes' => '/api/ordenes.php'
    ]
];

echo json_encode($response, JSON_PRETTY_PRINT);
?>
