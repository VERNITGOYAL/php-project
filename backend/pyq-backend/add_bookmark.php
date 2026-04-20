<?php
include "config.php";

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data['user_id'];
$pyq_id = $data['pyq_id'];

// prevent duplicate
$stmt = $conn->prepare("SELECT * FROM bookmarks WHERE user_id=? AND pyq_id=?");
$stmt->bind_param("ii", $user_id, $pyq_id);
$stmt->execute();
$check = $stmt->get_result();

if ($check->num_rows == 0) {
  $insert = $conn->prepare("INSERT INTO bookmarks (user_id, pyq_id) VALUES (?,?)");
  $insert->bind_param("ii", $user_id, $pyq_id);
  $insert->execute();
  $insert->close();
}

echo json_encode(["status" => "added"]);
$stmt->close();
?>