<?php
include "config.php";

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data['user_id'];

$stmt = $conn->prepare("UPDATE notifications SET read_status=1 WHERE user_id=?");
$stmt->bind_param("i", $user_id);

if ($stmt->execute()) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["error" => $stmt->error]);
}
$stmt->close();
?>