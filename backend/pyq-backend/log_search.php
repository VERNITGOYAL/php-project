<?php
include "config.php";
header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);
$user_id = !empty($data['user_id']) ? (int) $data['user_id'] : null;
$search_term = !empty($data['search_term']) ? trim($data['search_term']) : null;

if (!$user_id || !$search_term) {
    echo json_encode(["status" => "error", "message" => "Missing user_id or search_term"]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO search_history (user_id, search_term) VALUES (?, ?)");
$stmt->bind_param("is", $user_id, $search_term);

if ($stmt->execute()) {
    echo json_encode(["status" => "logged"]);
} else {
    echo json_encode(["status" => "error", "message" => $stmt->error]);
}
$stmt->close();
?>
