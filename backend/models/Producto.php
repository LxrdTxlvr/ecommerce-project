<?php
class Producto {
    private $conn;
    private $table = 'productos';
    
    public $id;
    public $nombre;
    public $descripcion;
    public $descripcion_html;
    public $precio;
    public $stock;
    public $categoria_id;
    public $imagen;
    public $activo;
    
    public function __construct($db) {
        $this->conn = $db;
    }
    
    // Obtener todos los productos
    public function getAll($categoria_id = null, $search = null) {
        $query = "SELECT p.*, c.nombre as categoria_nombre 
                  FROM " . $this->table . " p 
                  LEFT JOIN categorias c ON p.categoria_id = c.id 
                  WHERE p.activo = 1";
        
        if ($categoria_id) {
            $query .= " AND p.categoria_id = :categoria_id";
        }
        
        if ($search) {
            $query .= " AND p.nombre LIKE :search";
        }
        
        $query .= " ORDER BY p.fecha_creacion DESC";
        
        $stmt = $this->conn->prepare($query);
        
        if ($categoria_id) {
            $stmt->bindParam(':categoria_id', $categoria_id);
        }
        
        if ($search) {
            $searchTerm = "%{$search}%";
            $stmt->bindParam(':search', $searchTerm);
        }
        
        $stmt->execute();
        return $stmt;
    }
    
    // Obtener producto por ID
    public function getById() {
        $query = "SELECT p.*, c.nombre as categoria_nombre 
                  FROM " . $this->table . " p 
                  LEFT JOIN categorias c ON p.categoria_id = c.id 
                  WHERE p.id = :id 
                  LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();
        
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    // Crear nuevo producto
    public function create() {
        $query = "INSERT INTO " . $this->table . " 
                  (nombre, descripcion, descripcion_html, precio, stock, categoria_id, imagen) 
                  VALUES (:nombre, :descripcion, :descripcion_html, :precio, :stock, :categoria_id, :imagen)";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(':nombre', $this->nombre);
        $stmt->bindParam(':descripcion', $this->descripcion);
        $stmt->bindParam(':descripcion_html', $this->descripcion_html);
        $stmt->bindParam(':precio', $this->precio);
        $stmt->bindParam(':stock', $this->stock);
        $stmt->bindParam(':categoria_id', $this->categoria_id);
        $stmt->bindParam(':imagen', $this->imagen);
        
        if($stmt->execute()) {
            $this->id = $this->conn->lastInsertId();
            return true;
        }
        return false;
    }
    
    // Actualizar producto
    public function update() {
        $query = "UPDATE " . $this->table . " 
                  SET nombre = :nombre, 
                      descripcion = :descripcion, 
                      descripcion_html = :descripcion_html, 
                      precio = :precio, 
                      stock = :stock, 
                      categoria_id = :categoria_id";
        
        if ($this->imagen) {
            $query .= ", imagen = :imagen";
        }
        
        $query .= " WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(':nombre', $this->nombre);
        $stmt->bindParam(':descripcion', $this->descripcion);
        $stmt->bindParam(':descripcion_html', $this->descripcion_html);
        $stmt->bindParam(':precio', $this->precio);
        $stmt->bindParam(':stock', $this->stock);
        $stmt->bindParam(':categoria_id', $this->categoria_id);
        $stmt->bindParam(':id', $this->id);
        
        if ($this->imagen) {
            $stmt->bindParam(':imagen', $this->imagen);
        }
        
        return $stmt->execute();
    }
    
    // Eliminar producto (soft delete)
    public function delete() {
        $query = "UPDATE " . $this->table . " 
                  SET activo = 0 
                  WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        
        return $stmt->execute();
    }
    
    // Actualizar stock
    public function updateStock($cantidad) {
        $query = "UPDATE " . $this->table . " 
                  SET stock = stock - :cantidad 
                  WHERE id = :id AND stock >= :cantidad";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':cantidad', $cantidad);
        $stmt->bindParam(':id', $this->id);
        
        return $stmt->execute() && $stmt->rowCount() > 0;
    }
    
    // Verificar disponibilidad de stock
    public function checkStock($cantidad) {
        $query = "SELECT stock FROM " . $this->table . " 
                  WHERE id = :id AND activo = 1 
                  LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();
        
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row && $row['stock'] >= $cantidad;
    }
}
?>
