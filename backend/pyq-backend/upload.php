<?php
include "config.php";

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

/* ===== GET DATA ===== */
$title       = $_POST['title'] ?? '';
$subject     = $_POST['subject'] ?? '';
$courseName  = $_POST['courseName'] ?? '';
$courseCode  = $_POST['courseCode'] ?? '';
$branch      = $_POST['branch'] ?? '';
$year        = $_POST['year'] ?? '';
$semester    = $_POST['semester'] ?? '';
$type        = $_POST['type'] ?? '';
$user_id     = $_POST['user_id'] ?? '';

/* ===== VALIDATION ===== */
if (!$title || !$courseName || !$courseCode || !$user_id) {
    echo json_encode(["status"=>"error","message"=>"Missing required fields"]);
    exit;
}

/* ===== FILE CHECK ===== */
if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
    echo json_encode(["status"=>"error","message"=>"File upload failed"]);
    exit;
}

$file = $_FILES['file'];

/* Only PDF allowed */
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
if ($ext !== "pdf") {
    echo json_encode(["status"=>"error","message"=>"Only PDF allowed"]);
    exit;
}

/* Max size 10MB */
if ($file['size'] > 10 * 1024 * 1024) {
    echo json_encode(["status"=>"error","message"=>"File too large"]);
    exit;
}

/* ===== SAVE FILE ===== */
$uploadDir = __DIR__ . "/uploads/";

if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

$fileName   = time() . "_" . uniqid() . ".pdf";
$serverPath = $uploadDir . $fileName;   // real path
$dbPath     = "uploads/" . $fileName;   // for frontend

if (!move_uploaded_file($file['tmp_name'], $serverPath)) {
    echo json_encode(["status"=>"error","message"=>"Failed to save file"]);
    exit;
}

/* ===== INSERT DB ===== */
$stmt = $conn->prepare("
INSERT INTO pyqs 
(title, subject, courseName, courseCode, branch, year, semester, type, file_path, user_id) 
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
");

$stmt->bind_param(
    "sssssssssi",
    $title,
    $subject,
    $courseName,
    $courseCode,
    $branch,
    $year,
    $semester,
    $type,
    $dbPath,
    $user_id
);

if ($stmt->execute()) {
    echo json_encode([
        "status" => "success",
        "message" => "Uploaded successfully",
        "file" => $dbPath
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => $stmt->error
    ]);
}

$stmt->close();
$conn->close();
?>