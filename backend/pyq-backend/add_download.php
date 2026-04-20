<?php
include "config.php";
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data['user_id'] ?? null;
$pyq_id  = $data['pyq_id'] ?? null;

if (!$user_id || !$pyq_id) {
    echo json_encode(["status"=>"error"]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO downloads (user_id, pyq_id) VALUES (?, ?)");
$stmt->bind_param("ii", $user_id, $pyq_id);
$stmt->execute();

echo json_encode(["status"=>"success"]);

$stmt->close();
$conn->close();
?>