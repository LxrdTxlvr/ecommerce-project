<?php
require_once '../config/database.php';
require_once '../models/Orden.php';

$database = new Database();
$db = $database->connect();
$orden = new Orden($db);

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        // Verificar autenticación
        if (!isAuthenticated()) {
            jsonResponse([
                'success' => false,
                'message' => 'No autenticado'
            ], 401);
        }
        
        $user = getCurrentUser();
        
        if (isset($_GET['id'])) {
            // Obtener una orden específica con su detalle
            $orden->id = $_GET['id'];
            $ordenData = $orden->getById();
            
            if ($ordenData) {
                // Verificar que el usuario sea dueño de la orden o sea admin
                if ($ordenData['usuario_id'] != $user['id'] && $user['rol'] !== 'admin') {
                    jsonResponse([
                        'success' => false,
                        'message' => 'No autorizado'
                    ], 403);
                }
                
                // Obtener detalles de la orden
                $stmtDetalle = $orden->getDetails();
                $detalles = $stmtDetalle->fetchAll(PDO::FETCH_ASSOC);
                
                $ordenData['items'] = $detalles;
                
                jsonResponse([
                    'success' => true,
                    'data' => $ordenData
                ]);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Orden no encontrada'
                ], 404);
            }
        } else {
            // Obtener todas las órdenes del usuario
            $orden->usuario_id = $user['id'];
            $stmt = $orden->getByUserId();
            $ordenes = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            jsonResponse([
                'success' => true,
                'data' => $ordenes
            ]);
        }
        break;
        
    case 'POST':
        // Verificar autenticación
        if (!isAuthenticated()) {
            jsonResponse([
                'success' => false,
                'message' => 'No autenticado'
            ], 401);
        }
        
        $data = json_decode(file_get_contents("php://input"));
        $user = getCurrentUser();
        
        if (!empty($data->items) && is_array($data->items) && count($data->items) > 0) {
            $orden->usuario_id = $user['id'];
            $orden->total = $data->total ?? 0;
            $orden->estado = 'completada';
            $orden->direccion_envio = $data->direccion_envio ?? '';
            $orden->notas = $data->notas ?? '';
            
            // Validar y preparar items
            $items = [];
            foreach ($data->items as $item) {
                if (isset($item->producto_id) && isset($item->cantidad) && isset($item->precio_unitario)) {
                    $items[] = [
                        'producto_id' => $item->producto_id,
                        'cantidad' => $item->cantidad,
                        'precio_unitario' => $item->precio_unitario
                    ];
                }
            }
            
            if (count($items) === 0) {
                jsonResponse([
                    'success' => false,
                    'message' => 'Items inválidos'
                ], 400);
            }
            
            // Crear orden con transacción
            if ($orden->create($items)) {
                jsonResponse([
                    'success' => true,
                    'message' => 'Orden creada exitosamente',
                    'orden_id' => $orden->id
                ], 201);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Error al crear orden. Verifica el stock disponible.'
                ], 500);
            }
        } else {
            jsonResponse([
                'success' => false,
                'message' => 'Items son requeridos'
            ], 400);
        }
        break;
        
    case 'PUT':
        // Actualizar estado de orden (solo admin)
        if (!isAdmin()) {
            jsonResponse([
                'success' => false,
                'message' => 'No autorizado'
            ], 403);
        }
        
        $data = json_decode(file_get_contents("php://input"));
        
        if (!empty($data->id) && !empty($data->estado)) {
            $orden->id = $data->id;
            $orden->estado = $data->estado;
            
            if ($orden->updateStatus()) {
                jsonResponse([
                    'success' => true,
                    'message' => 'Estado actualizado exitosamente'
                ]);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Error al actualizar estado'
                ], 500);
            }
        } else {
            jsonResponse([
                'success' => false,
                'message' => 'ID y estado son requeridos'
            ], 400);
        }
        break;
        
    default:
        jsonResponse([
            'success' => false,
            'message' => 'Método no permitido'
        ], 405);
        break;
}
?>
