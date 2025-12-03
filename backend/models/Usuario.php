<?php
class Usuario {
    private $conn;
    private $table = 'usuarios';
    
    public $id;
    public $nombre;
    public $email;
    public $password;
    public $rol;
    public $telefono;
    public $direccion;
    
    public function __construct($db) {
        $this->conn = $db;
    }
    
    // Registrar nuevo usuario
    public function register() {
        $query = "INSERT INTO " . $this->table . " 
                  (nombre, email, password, rol, telefono, direccion) 
                  VALUES (:nombre, :email, :password, :rol, :telefono, :direccion)";
        
        $stmt = $this->conn->prepare($query);
        
        // Hash del password
        $this->password = password_hash($this->password, PASSWORD_BCRYPT);
        
        $stmt->bindParam(':nombre', $this->nombre);
        $stmt->bindParam(':email', $this->email);
        $stmt->bindParam(':password', $this->password);
        $stmt->bindParam(':rol', $this->rol);
        $stmt->bindParam(':telefono', $this->telefono);
        $stmt->bindParam(':direccion', $this->direccion);
        
        if($stmt->execute()) {
            return true;
        }
        return false;
    }
    
    // Login de usuario
    public function login() {
        $query = "SELECT id, nombre, email, password, rol 
                  FROM " . $this->table . " 
                  WHERE email = :email AND activo = 1 
                  LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':email', $this->email);
        $stmt->execute();
        
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if($row && password_verify($this->password, $row['password'])) {
            $this->id = $row['id'];
            $this->nombre = $row['nombre'];
            $this->rol = $row['rol'];
            return true;
        }
        return false;
    }
    
    // Obtener usuario por ID
    public function getById() {
        $query = "SELECT id, nombre, email, rol, telefono, direccion, fecha_registro 
                  FROM " . $this->table . " 
                  WHERE id = :id 
                  LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();
        
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    // Actualizar perfil
    public function update() {
        $query = "UPDATE " . $this->table . " 
                  SET nombre = :nombre, telefono = :telefono, direccion = :direccion 
                  WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(':nombre', $this->nombre);
        $stmt->bindParam(':telefono', $this->telefono);
        $stmt->bindParam(':direccion', $this->direccion);
        $stmt->bindParam(':id', $this->id);
        
        return $stmt->execute();
    }
    
    // Cambiar contraseña
    public function changePassword($newPassword) {
        $query = "UPDATE " . $this->table . " 
                  SET password = :password 
                  WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        
        $hashedPassword = password_hash($newPassword, PASSWORD_BCRYPT);
        $stmt->bindParam(':password', $hashedPassword);
        $stmt->bindParam(':id', $this->id);
        
        return $stmt->execute();
    }
    
    // Verificar si el email ya existe
    public function emailExists() {
        $query = "SELECT id FROM " . $this->table . " 
                  WHERE email = :email 
                  LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':email', $this->email);
        $stmt->execute();
        
        return $stmt->rowCount() > 0;
    }
}
?>
