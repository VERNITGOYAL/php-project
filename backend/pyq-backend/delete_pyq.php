<?php
include "config.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = !empty($data['id']) ? (int) $data['id'] : null;
$requester_id = !empty($data['user_id']) ? (int) $data['user_id'] : null;

if (!$id || !$requester_id) {
    echo json_encode(["status" => "error", "message" => "Missing id or user_id"]);
    exit;
}

$user_stmt = $conn->prepare("SELECT role FROM users WHERE id=?");
$user_stmt->bind_param("i", $requester_id);
$user_stmt->execute();
$user_result = $user_stmt->get_result();
$user = $user_result->fetch_assoc();
$user_stmt->close();

if (!$user) {
    echo json_encode(["status" => "error", "message" => "Requester not found"]);
    exit;
}

$stmt = $conn->prepare("SELECT file_path, user_id FROM pyqs WHERE id=?");
$stmt->bind_param("i", $id);
$stmt->execute();
$res = $stmt->get_result();
$row = $res->fetch_assoc();

if (!$row) {
    echo json_encode(["status" => "error", "message" => "Upload not found"]);
    exit;
}

$is_admin = isset($user['role']) && $user['role'] === 'admin';
$is_owner = (int) $row['user_id'] === $requester_id;

if (!$is_owner && !$is_admin) {
    echo json_encode(["status" => "error", "message" => "Unauthorized"]);
    exit;
}

if (!empty($row['file_path']) && file_exists($row['file_path'])) {
    unlink($row['file_path']);
}

$bookmark_delete = $conn->prepare("DELETE FROM bookmarks WHERE pyq_id=?");
$bookmark_delete->bind_param("i", $id);
$bookmark_delete->execute();
$bookmark_delete->close();

$delete_stmt = $conn->prepare("DELETE FROM pyqs WHERE id=?");
$delete_stmt->bind_param("i", $id);

if ($delete_stmt->execute()) {
    echo json_encode(["status" => "deleted"]);
} else {
    echo json_encode(["status" => "error", "message" => $delete_stmt->error]);
}

$stmt->close();
$delete_stmt->close();
?>