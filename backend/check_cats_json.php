<?php
require_once 'config/database.php';
header('Content-Type: application/json; charset=utf-8');
$database = new Database();
$db = $database->connect();
$stmt = $db->query("SELECT * FROM categorias");
$cats = $stmt->fetchAll(PDO::FETCH_ASSOC);
echo json_encode($cats, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
?>
