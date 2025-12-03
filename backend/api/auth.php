<?php
require_once '../config/database.php';
require_once '../models/Usuario.php';

$database = new Database();
$db = $database->connect();
$usuario = new Usuario($db);

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'POST':
        $data = json_decode(file_get_contents("php://input"));
        $action = isset($_GET['action']) ? $_GET['action'] : '';
        
        if ($action === 'login') {
            // Login
            if (!empty($data->email) && !empty($data->password)) {
                $usuario->email = $data->email;
                $usuario->password = $data->password;
                
                if ($usuario->login()) {
                    startSession();
                    $_SESSION['user_id'] = $usuario->id;
                    $_SESSION['nombre'] = $usuario->nombre;
                    $_SESSION['email'] = $usuario->email;
                    $_SESSION['rol'] = $usuario->rol;
                    
                    jsonResponse([
                        'success' => true,
                        'message' => 'Login exitoso',
                        'user' => [
                            'id' => $usuario->id,
                            'nombre' => $usuario->nombre,
                            'email' => $usuario->email,
                            'rol' => $usuario->rol
                        ]
                    ]);
                } else {
                    jsonResponse([
                        'success' => false,
                        'message' => 'Credenciales inválidas'
                    ], 401);
                }
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Email y contraseña son requeridos'
                ], 400);
            }
        } 
        else if ($action === 'register') {
            // Registro
            if (!empty($data->nombre) && !empty($data->email) && !empty($data->password)) {
                $usuario->email = $data->email;
                
                if ($usuario->emailExists()) {
                    jsonResponse([
                        'success' => false,
                        'message' => 'El email ya está registrado'
                    ], 400);
                }
                
                $usuario->nombre = $data->nombre;
                $usuario->password = $data->password;
                $usuario->rol = 'cliente';
                $usuario->telefono = $data->telefono ?? '';
                $usuario->direccion = $data->direccion ?? '';
                
                if ($usuario->register()) {
                    jsonResponse([
                        'success' => true,
                        'message' => 'Usuario registrado exitosamente'
                    ], 201);
                } else {
                    jsonResponse([
                        'success' => false,
                        'message' => 'Error al registrar usuario'
                    ], 500);
                }
            } else {
                jsonResponse([
                    'success' => false,
                    'message' => 'Nombre, email y contraseña son requeridos'
                ], 400);
            }
        }
        else if ($action === 'logout') {
            // Logout
            startSession();
            session_unset();
            session_destroy();
            
            jsonResponse([
                'success' => true,
                'message' => 'Sesión cerrada exitosamente'
            ]);
        }
        break;
        
    case 'GET':
        // Verificar sesión actual
        startSession();
        if (isAuthenticated()) {
            jsonResponse([
                'success' => true,
                'authenticated' => true,
                'user' => getCurrentUser()
            ]);
        } else {
            jsonResponse([
                'success' => true,
                'authenticated' => false
            ]);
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
