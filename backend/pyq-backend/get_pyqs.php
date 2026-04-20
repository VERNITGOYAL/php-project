<?php
header("Content-Type: application/json");

// SHOW ERRORS (for debugging — remove later)
ini_set('display_errors', 1);
error_reporting(E_ALL);

include "config.php";

if (!$conn) {
    echo json_encode(["error" => "DB connection failed"]);
    exit;
}

$user_id = $_GET['user_id'] ?? null;

$query = "";
$params = [];
$types = "";

// 🔹 Build query
if ($user_id) {

    $user_stmt = $conn->prepare("SELECT branch, year FROM users WHERE id = ?");
    if (!$user_stmt) {
        echo json_encode(["error" => $conn->error]);
        exit;
    }

    $user_stmt->bind_param("i", $user_id);
    $user_stmt->execute();

    // ⚠️ FIX: avoid get_result()
    $user_stmt->bind_result($branch, $year);

    if ($user_stmt->fetch()) {
        $query = "
            SELECT pyqs.*, users.name as uploader, users.rank as uploader_rank, users.points as uploader_points
            FROM pyqs
            JOIN users ON pyqs.user_id = users.id
            WHERE pyqs.branch = ? AND pyqs.year = ?
            ORDER BY pyqs.id DESC
        ";
        $params = [$branch, $year];
        $types = "ss";
    } else {
        $query = "
            SELECT pyqs.*, users.name as uploader, users.rank as uploader_rank, users.points as uploader_points
            FROM pyqs
            JOIN users ON pyqs.user_id = users.id
            ORDER BY pyqs.id DESC
        ";
    }

    $user_stmt->close();

} else {
    $query = "
        SELECT pyqs.*, users.name as uploader, users.rank as uploader_rank, users.points as uploader_points
        FROM pyqs
        JOIN users ON pyqs.user_id = users.id
        ORDER BY pyqs.id DESC
    ";
}

// 🔹 Prepare main query
$stmt = $conn->prepare($query);

if (!$stmt) {
    echo json_encode(["error" => $conn->error]);
    exit;
}

// 🔹 Bind if needed
if (!empty($params)) {
    $stmt->bind_param($types, ...$params);
}

$stmt->execute();

// ⚠️ FIX: manual fetch instead of get_result()
$result = $stmt->get_result();

$data = [];

if ($result) {
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}

echo json_encode($data);

$stmt->close();
$conn->close();
?>