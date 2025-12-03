<?php
require_once 'config/database.php';

$database = new Database();
$db = $database->connect();

$email = 'admin@ecommerce.com';
$query = "SELECT * FROM usuarios WHERE email = :email";
$stmt = $db->prepare($query);
$stmt->bindParam(':email', $email);
$stmt->execute();
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if ($user) {
    echo "User found: " . $user['email'] . "\n";
    echo "Stored Hash: " . $user['password'] . "\n";
    
    $test_pass = 'admin123';
    if (password_verify($test_pass, $user['password'])) {
        echo "Password '$test_pass' matches!\n";
    } else {
        echo "Password '$test_pass' DOES NOT match.\n";
        echo "New hash for '$test_pass': " . password_hash($test_pass, PASSWORD_BCRYPT) . "\n";
    }
} else {
    echo "User not found.\n";
}
?>
