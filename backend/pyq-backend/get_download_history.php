<?php
include "config.php";

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$user_id = $_GET['user_id'] ?? '';

$sql = "SELECT p.* 
        FROM downloads d
        JOIN pyqs p ON d.pyq_id = p.id
        WHERE d.user_id = '$user_id'
        ORDER BY d.id DESC";

$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
?>