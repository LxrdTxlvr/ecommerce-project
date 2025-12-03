<?php
class Orden {
    private $conn;
    private $table = 'ordenes';
    
    public $id;
    public $usuario_id;
    public $total;
    public $estado;
    public $direccion_envio;
    public $notas;
    
    public function __construct($db) {
        $this->conn = $db;
    }
    
    // Crear orden con transacción atómica
    public function create($items) {
        try {
            // Iniciar transacción
            $this->conn->beginTransaction();
            
            // 1. Crear la orden
            $query = "INSERT INTO " . $this->table . " 
                      (usuario_id, total, estado, direccion_envio, notas) 
                      VALUES (:usuario_id, :total, :estado, :direccion_envio, :notas)";
            
            $stmt = $this->conn->prepare($query);
            
            $stmt->bindParam(':usuario_id', $this->usuario_id);
            $stmt->bindParam(':total', $this->total);
            $stmt->bindParam(':estado', $this->estado);
            $stmt->bindParam(':direccion_envio', $this->direccion_envio);
            $stmt->bindParam(':notas', $this->notas);
            
            if(!$stmt->execute()) {
                throw new Exception("Error al crear la orden");
            }
            
            $this->id = $this->conn->lastInsertId();
            
            // 2. Insertar detalles de la orden y actualizar stock
            foreach ($items as $item) {
                // Verificar stock disponible
                $queryStock = "SELECT stock FROM productos WHERE id = :producto_id AND activo = 1 FOR UPDATE";
                $stmtStock = $this->conn->prepare($queryStock);
                $stmtStock->bindParam(':producto_id', $item['producto_id']);
                $stmtStock->execute();
                $producto = $stmtStock->fetch(PDO::FETCH_ASSOC);
                
                if (!$producto || $producto['stock'] < $item['cantidad']) {
                    throw new Exception("Stock insuficiente para el producto ID: " . $item['producto_id']);
                }
                
                // Insertar detalle de orden
                $queryDetalle = "INSERT INTO detalle_ordenes 
                                (orden_id, producto_id, cantidad, precio_unitario, subtotal) 
                                VALUES (:orden_id, :producto_id, :cantidad, :precio_unitario, :subtotal)";
                
                $stmtDetalle = $this->conn->prepare($queryDetalle);
                
                $subtotal = $item['cantidad'] * $item['precio_unitario'];
                
                $stmtDetalle->bindParam(':orden_id', $this->id);
                $stmtDetalle->bindParam(':producto_id', $item['producto_id']);
                $stmtDetalle->bindParam(':cantidad', $item['cantidad']);
                $stmtDetalle->bindParam(':precio_unitario', $item['precio_unitario']);
                $stmtDetalle->bindParam(':subtotal', $subtotal);
                
                if(!$stmtDetalle->execute()) {
                    throw new Exception("Error al insertar detalle de orden");
                }
                
                // Actualizar stock del producto
                $queryUpdateStock = "UPDATE productos 
                                    SET stock = stock - :cantidad 
                                    WHERE id = :producto_id";
                
                $stmtUpdateStock = $this->conn->prepare($queryUpdateStock);
                $stmtUpdateStock->bindParam(':cantidad', $item['cantidad']);
                $stmtUpdateStock->bindParam(':producto_id', $item['producto_id']);
                
                if(!$stmtUpdateStock->execute()) {
                    throw new Exception("Error al actualizar stock");
                }
            }
            
            // Confirmar transacción
            $this->conn->commit();
            return true;
            
        } catch (Exception $e) {
            // Revertir transacción en caso de error
            $this->conn->rollBack();
            error_log("Error en transacción de orden: " . $e->getMessage());
            return false;
        }
    }
    
    // Obtener órdenes de un usuario
    public function getByUserId() {
        $query = "SELECT * FROM " . $this->table . " 
                  WHERE usuario_id = :usuario_id 
                  ORDER BY fecha_orden DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':usuario_id', $this->usuario_id);
        $stmt->execute();
        
        return $stmt;
    }
    
    // Obtener detalle de una orden
    public function getDetails() {
        $query = "SELECT do.*, p.nombre as producto_nombre, p.imagen as producto_imagen 
                  FROM detalle_ordenes do 
                  JOIN productos p ON do.producto_id = p.id 
                  WHERE do.orden_id = :orden_id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':orden_id', $this->id);
        $stmt->execute();
        
        return $stmt;
    }
    
    // Obtener orden por ID
    public function getById() {
        $query = "SELECT o.*, u.nombre as usuario_nombre, u.email as usuario_email 
                  FROM " . $this->table . " o 
                  JOIN usuarios u ON o.usuario_id = u.id 
                  WHERE o.id = :id 
                  LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();
        
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    // Actualizar estado de la orden
    public function updateStatus() {
        $query = "UPDATE " . $this->table . " 
                  SET estado = :estado 
                  WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':estado', $this->estado);
        $stmt->bindParam(':id', $this->id);
        
        return $stmt->execute();
    }
}
?>
