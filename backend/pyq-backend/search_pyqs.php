<?php
include "config.php";

$q = $_GET['q'];

$stmt = $conn->prepare("SELECT * FROM pyqs WHERE title LIKE ? OR subject LIKE ? OR branch LIKE ? ORDER BY id DESC");
$search_term = "%$q%";
$stmt->bind_param("sss", $search_term, $search_term, $search_term);
$stmt->execute();
$result = $stmt->get_result();

$data = [];

while ($row = $result->fetch_assoc()) {
  $data[] = $row;
}

echo json_encode($data);
$stmt->close();
?>