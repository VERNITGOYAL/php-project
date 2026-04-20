<?php
include "config.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data['id'];
$name = $data['name'];
$branch = $data['branch'];
$year = $data['year'];

$stmt = $conn->prepare("UPDATE users SET name=?, branch=?, year=? WHERE id=?");
$stmt->bind_param("ssii", $name, $branch, $year, $id);

if ($stmt->execute()) {
    echo json_encode(["status" => "updated"]);
} else {
    echo json_encode(["error" => $stmt->error]);
}
$stmt->close();
?>