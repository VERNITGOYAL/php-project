<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
include "config.php";

$rawInput = file_get_contents("php://input");
$data = json_decode($rawInput);

// Debug: Log what we received
error_log("Raw input: " . $rawInput);
error_log("Decoded data: " . json_encode($data));

$email = null;
$password = null;

if (is_object($data)) {
    $email = isset($data->email) ? $data->email : null;
    $password = isset($data->password) ? $data->password : null;
}

if (!$email && isset($_POST['email'])) {
    $email = $_POST['email'];
}
if (!$password && isset($_POST['password'])) {
    $password = $_POST['password'];
}

$email = trim((string) $email);
$password = trim((string) $password);

// Debug: Log final values
error_log("Final email: '$email', password: '$password'");

if ($email === '' || $password === '') {
    error_log("Email or password is empty");
    echo json_encode(["message" => "Email and password required"]);
    exit;
}

$stmt = $conn->prepare("SELECT * FROM users WHERE email=?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($row = $result->fetch_assoc()) {
    // Debug: Log user found
    error_log("User found: " . $row['email']);
    error_log("DB Password: " . substr($row['password'], 0, 20) . "...");
    error_log("Input password: $password");
    
    // Try both plain text (for existing records) and hashed passwords
    if ($row['password'] === $password || password_verify($password, $row['password'])) {
        error_log("Password match successful");
        // Successful login - return structured JSON response
        unset($row['password']);
        echo json_encode([
            "status" => "success",
            "user" => $row,
        ]);
    } else {
        error_log("Password mismatch");
        echo json_encode([
            "status" => "error",
            "message" => "Invalid credentials",
        ]);
    }
} else {
    error_log("User not found with email: $email");
    echo json_encode([
        "status" => "error",
        "message" => "Invalid credentials",
    ]);
}

$stmt->close();
?>