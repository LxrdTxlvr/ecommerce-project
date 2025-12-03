<?php
require_once '../config/database.php';
require_once '../models/Categoria.php';

$database = new Database();
$db = $database->connect();
$categoria = new Categoria($db);

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            // Obtener una categoría específica
            $categoria->id = $_GET['id'];
            $result = $categoria->getById();
            
            if ($result) {
                jsonResponse([
                    'success' => true,
                    'data' => $result
                ]);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Categoría no encontrada'
                ], 404);
            }
        } else {
            // Obtener todas las categorías
            $stmt = $categoria->getAll();
            $categorias = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            jsonResponse([
                'success' => true,
                'data' => $categorias
            ]);
        }
        break;
        
    case 'POST':
        // Verificar que sea administrador
        if (!isAdmin()) {
            jsonResponse([
                'success' => false,
                'message' => 'No autorizado'
            ], 403);
        }
        
        $data = json_decode(file_get_contents("php://input"));
        
        if (!empty($data->nombre)) {
            $categoria->nombre = $data->nombre;
            $categoria->descripcion = $data->descripcion ?? '';
            
            if ($categoria->create()) {
                jsonResponse([
                    'success' => true,
                    'message' => 'Categoría creada exitosamente',
                    'id' => $categoria->id
                ], 201);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Error al crear categoría'
                ], 500);
            }
        } else {
            jsonResponse([
                'success' => false,
                'message' => 'El nombre es requerido'
            ], 400);
        }
        break;
        
    case 'PUT':
        // Verificar que sea administrador
        if (!isAdmin()) {
            jsonResponse([
                'success' => false,
                'message' => 'No autorizado'
            ], 403);
        }
        
        $data = json_decode(file_get_contents("php://input"));
        
        if (!empty($data->id) && !empty($data->nombre)) {
            $categoria->id = $data->id;
            $categoria->nombre = $data->nombre;
            $categoria->descripcion = $data->descripcion ?? '';
            
            if ($categoria->update()) {
                jsonResponse([
                    'success' => true,
                    'message' => 'Categoría actualizada exitosamente'
                ]);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Error al actualizar categoría'
                ], 500);
            }
        } else {
            jsonResponse([
                'success' => false,
                'message' => 'ID y nombre son requeridos'
            ], 400);
        }
        break;
        
    case 'DELETE':
        // Verificar que sea administrador
        if (!isAdmin()) {
            jsonResponse([
                'success' => false,
                'message' => 'No autorizado'
            ], 403);
        }
        
        if (isset($_GET['id'])) {
            $categoria->id = $_GET['id'];
            
            // Verificar si tiene productos asociados
            $productCount = $categoria->countProducts();
            if ($productCount > 0) {
                jsonResponse([
                    'success' => false,
                    'message' => 'No se puede eliminar. Hay ' . $productCount . ' producto(s) asociado(s)'
                ], 400);
            }
            
            if ($categoria->delete()) {
                jsonResponse([
                    'success' => true,
                    'message' => 'Categoría eliminada exitosamente'
                ]);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Error al eliminar categoría'
                ], 500);
            }
        } else {
            jsonResponse([
                'success' => false,
                'message' => 'ID es requerido'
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
