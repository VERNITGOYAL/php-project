<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
include "config.php";

$data = json_decode(file_get_contents("php://input"), true);

$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$password = trim($data['password'] ?? '');
$branch = trim($data['branch'] ?? '');
$year = intval($data['year'] ?? 0);
$semester = intval($data['semester'] ?? 0);

if (!$name || !$email || !$password) {
    echo json_encode(["error" => "Name, email, and password are required"]);
    exit;
}

// Check if email already exists
$check = $conn->prepare("SELECT id FROM users WHERE email=?");
$check->bind_param("s", $email);
$check->execute();
if ($check->get_result()->num_rows > 0) {
    echo json_encode(["error" => "Email already registered"]);
    $check->close();
    exit;
}
$check->close();

// Hash the password
$hashed_password = password_hash($password, PASSWORD_DEFAULT);

$stmt = $conn->prepare("INSERT INTO users (name,email,password,branch,year,semester) VALUES (?,?,?,?,?,?)");
$stmt->bind_param("ssssii", $name, $email, $hashed_password, $branch, $year, $semester);

if ($stmt->execute()) {
    echo json_encode(["status" => "registered", "message" => "Account created successfully"]);
} else {
    echo json_encode(["error" => $stmt->error]);
}
$stmt->close();
?>