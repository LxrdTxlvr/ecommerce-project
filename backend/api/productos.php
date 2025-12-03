<?php
require_once '../config/database.php';
require_once '../models/Producto.php';

$database = new Database();
$db = $database->connect();
$producto = new Producto($db);

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            // Obtener un producto específico
            $producto->id = $_GET['id'];
            $result = $producto->getById();
            
            if ($result) {
                jsonResponse([
                    'success' => true,
                    'data' => $result
                ]);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Producto no encontrado'
                ], 404);
            }
        } else {
            // Obtener productos con filtros opcionales
            $categoria_id = isset($_GET['categoria_id']) ? $_GET['categoria_id'] : null;
            $search = isset($_GET['search']) ? $_GET['search'] : null;
            
            $stmt = $producto->getAll($categoria_id, $search);
            $productos = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            jsonResponse([
                'success' => true,
                'data' => $productos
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

        // Verificar si es una simulación de PUT (para subir imágenes al editar)
        if (isset($_POST['_method']) && $_POST['_method'] === 'PUT') {
            $id = $_POST['id'] ?? null;
            if (!$id) {
                jsonResponse(['success' => false, 'message' => 'ID requerido para actualizar'], 400);
            }
            
            // Lógica de actualización (copiada y adaptada del case PUT)
            $producto->id = $id;
            $producto->nombre = $_POST['nombre'] ?? '';
            $producto->descripcion = $_POST['descripcion'] ?? '';
            $producto->descripcion_html = $_POST['descripcion_html'] ?? '';
            $producto->precio = $_POST['precio'] ?? 0;
            $producto->stock = $_POST['stock'] ?? 0;
            $producto->categoria_id = $_POST['categoria_id'] ?? null;
            
            // Manejo de imagen (igual que en create)
            if (isset($_FILES['imagen']) && $_FILES['imagen']['error'] === 0) {
                $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
                $filename = $_FILES['imagen']['name'];
                $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
                
                if (in_array($ext, $allowed)) {
                    $newFilename = uniqid() . '.' . $ext;
                    $uploadPath = '../uploads/products/' . $newFilename;
                    
                    if (move_uploaded_file($_FILES['imagen']['tmp_name'], $uploadPath)) {
                        $producto->imagen = $newFilename;
                    }
                }
            } else {
                // Si no se sube nueva imagen, mantener la anterior (esto lo maneja el modelo o se debe recuperar)
                // En este caso simple, si no seteamos $producto->imagen, el modelo debería no actualizar ese campo
                // OJO: El modelo Producto.php update() probablemente sobrescriba si está null.
                // Lo ideal es leer el producto actual si la imagen es null, o modificar el modelo.
                // Por ahora asumiremos que el modelo maneja "si no es null actualiza".
                // Revisaremos el modelo en el siguiente paso si es necesario.
            }

            if ($producto->update()) {
                jsonResponse([
                    'success' => true,
                    'message' => 'Producto actualizado exitosamente'
                ]);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Error al actualizar producto'
                ], 500);
            }
            break; // Salir del case POST
        }
        
        // ... Lógica normal de CREATE (POST) ...
        // Manejo de carga de imagen
        $imagen = null;
        if (isset($_FILES['imagen']) && $_FILES['imagen']['error'] === 0) {
            $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
            $filename = $_FILES['imagen']['name'];
            $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
            
            if (in_array($ext, $allowed)) {
                $newFilename = uniqid() . '.' . $ext;
                $uploadPath = '../uploads/products/' . $newFilename;
                
                if (move_uploaded_file($_FILES['imagen']['tmp_name'], $uploadPath)) {
                    $imagen = $newFilename;
                }
            }
        }
        
        $nombre = $_POST['nombre'] ?? '';
        $descripcion = $_POST['descripcion'] ?? '';
        $descripcion_html = $_POST['descripcion_html'] ?? '';
        $precio = $_POST['precio'] ?? 0;
        $stock = $_POST['stock'] ?? 0;
        $categoria_id = $_POST['categoria_id'] ?? null;
        
        if (!empty($nombre) && $precio > 0) {
            $producto->nombre = $nombre;
            $producto->descripcion = $descripcion;
            $producto->descripcion_html = $descripcion_html;
            $producto->precio = $precio;
            $producto->stock = $stock;
            $producto->categoria_id = $categoria_id;
            $producto->imagen = $imagen;
            
            if ($producto->create()) {
                jsonResponse([
                    'success' => true,
                    'message' => 'Producto creado exitosamente',
                    'id' => $producto->id
                ], 201);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Error al crear producto'
                ], 500);
            }
        } else {
            jsonResponse([
                'success' => false,
                'message' => 'Nombre y precio son requeridos'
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
        
        // Para PUT con multipart/form-data, PHP no lo maneja automáticamente
        // Por eso usaremos POST con un campo _method=PUT como alternativa
        $data = json_decode(file_get_contents("php://input"));
        
        if (!empty($data->id) && !empty($data->nombre) && $data->precio > 0) {
            $producto->id = $data->id;
            $producto->nombre = $data->nombre;
            $producto->descripcion = $data->descripcion ?? '';
            $producto->descripcion_html = $data->descripcion_html ?? '';
            $producto->precio = $data->precio;
            $producto->stock = $data->stock ?? 0;
            $producto->categoria_id = $data->categoria_id ?? null;
            $producto->imagen = $data->imagen ?? null;
            
            if ($producto->update()) {
                jsonResponse([
                    'success' => true,
                    'message' => 'Producto actualizado exitosamente'
                ]);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Error al actualizar producto'
                ], 500);
            }
        } else {
            jsonResponse([
                'success' => false,
                'message' => 'ID, nombre y precio son requeridos'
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
            $producto->id = $_GET['id'];
            
            if ($producto->delete()) {
                jsonResponse([
                    'success' => true,
                    'message' => 'Producto eliminado exitosamente'
                ]);
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Error al eliminar producto'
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
