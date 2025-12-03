<?php
require_once 'config/database.php';
$database = new Database();
$db = $database->connect();
$stmt = $db->query("SELECT * FROM categorias");
$cats = $stmt->fetchAll(PDO::FETCH_ASSOC);
print_r($cats);
?>
