<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

$conn = new mysqli("localhost", "root", "", "pyq_portal");

$id = $data['id'];

$conn->query("UPDATE notifications SET read_status=1 WHERE id=$id");

echo json_encode(["status" => "ok"]);
?>