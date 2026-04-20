<?php
include "config.php";

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data['user_id'];
$pyq_id = $data['pyq_id'];

$stmt = $conn->prepare("DELETE FROM bookmarks WHERE user_id=? AND pyq_id=?");
$stmt->bind_param("ii", $user_id, $pyq_id);

if ($stmt->execute()) {
    echo json_encode(["status" => "removed"]);
} else {
    echo json_encode(["error" => $stmt->error]);
}
$stmt->close();
?>