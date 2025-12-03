<?php
require_once 'config/database.php';

$database = new Database();
$db = $database->connect();

$email = 'admin@ecommerce.com';
$new_pass = 'admin123';
$new_hash = password_hash($new_pass, PASSWORD_BCRYPT);

$query = "UPDATE usuarios SET password = :password WHERE email = :email";
$stmt = $db->prepare($query);
$stmt->bindParam(':password', $new_hash);
$stmt->bindParam(':email', $email);

if ($stmt->execute()) {
    echo "Password updated successfully for $email to '$new_pass'\n";
} else {
    echo "Error updating password.\n";
}
?>
