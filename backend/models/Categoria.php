<?php
class Categoria {
    private $conn;
    private $table = 'categorias';
    
    public $id;
    public $nombre;
    public $descripcion;
    public $activo;
    
    public function __construct($db) {
        $this->conn = $db;
    }
    
    // Obtener todas las categorías
    public function getAll() {
        $query = "SELECT * FROM " . $this->table . " 
                  WHERE activo = 1 
                  ORDER BY nombre ASC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        
        return $stmt;
    }
    
    // Obtener categoría por ID
    public function getById() {
        $query = "SELECT * FROM " . $this->table . " 
                  WHERE id = :id 
                  LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();
        
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    // Crear nueva categoría
    public function create() {
        $query = "INSERT INTO " . $this->table . " 
                  (nombre, descripcion) 
                  VALUES (:nombre, :descripcion)";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(':nombre', $this->nombre);
        $stmt->bindParam(':descripcion', $this->descripcion);
        
        if($stmt->execute()) {
            $this->id = $this->conn->lastInsertId();
            return true;
        }
        return false;
    }
    
    // Actualizar categoría
    public function update() {
        $query = "UPDATE " . $this->table . " 
                  SET nombre = :nombre, descripcion = :descripcion 
                  WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(':nombre', $this->nombre);
        $stmt->bindParam(':descripcion', $this->descripcion);
        $stmt->bindParam(':id', $this->id);
        
        return $stmt->execute();
    }
    
    // Eliminar categoría (soft delete)
    public function delete() {
        $query = "UPDATE " . $this->table . " 
                  SET activo = 0 
                  WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        
        return $stmt->execute();
    }
    
    // Contar productos por categoría
    public function countProducts() {
        $query = "SELECT COUNT(*) as total 
                  FROM productos 
                  WHERE categoria_id = :id AND activo = 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();
        
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row['total'];
    }
}
?>
