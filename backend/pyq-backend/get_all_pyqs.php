<?php
include "config.php";

$result = $conn->query("SELECT pyqs.*, users.name as uploader, users.rank as uploader_rank, users.points as uploader_points FROM pyqs JOIN users ON pyqs.user_id = users.id ORDER BY pyqs.id DESC");

$data = [];

while ($row = $result->fetch_assoc()) {
  $data[] = $row;
}

echo json_encode($data);
?>