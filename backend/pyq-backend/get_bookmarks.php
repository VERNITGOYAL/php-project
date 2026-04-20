<?php
include "config.php";

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *"); // IMPORTANT for React
header("Access-Control-Allow-Methods: GET, POST");
header("Access-Control-Allow-Headers: Content-Type");

$user_id = null;

// ── Get user_id from GET / POST / JSON ─────────────────────────────
if (isset($_GET['user_id'])) {
    $user_id = (int) $_GET['user_id'];
} else {
    $input = json_decode(file_get_contents("php://input"), true);
    if (!empty($input['user_id'])) {
        $user_id = (int) $input['user_id'];
    } elseif (!empty($_POST['user_id'])) {
        $user_id = (int) $_POST['user_id'];
    }
}

// ── Validate ───────────────────────────────────────────────────────
if (!$user_id) {
    echo json_encode([
        "status" => "error",
        "message" => "Missing user_id"
    ]);
    exit;
}

// ── Query with likes/dislikes count ────────────────────────────────
$sql = "
SELECT 
    pyqs.id,
    pyqs.title,
    pyqs.file_path,
    pyqs.subject,
    pyqs.branch,
    pyqs.type,
    pyqs.created_at,
    users.name AS uploader,

    -- count likes
    (SELECT COUNT(*) FROM reactions 
        WHERE reactions.pyq_id = pyqs.id AND reactions.type = 'like') AS likes_count,

    -- count dislikes
    (SELECT COUNT(*) FROM reactions 
        WHERE reactions.pyq_id = pyqs.id AND reactions.type = 'dislike') AS dislikes_count

FROM bookmarks
JOIN pyqs ON bookmarks.pyq_id = pyqs.id
JOIN users ON pyqs.user_id = users.id
WHERE bookmarks.user_id = ?
ORDER BY bookmarks.id DESC
";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $user_id);
$stmt->execute();

$result = $stmt->get_result();

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

// ── Return clean JSON array ────────────────────────────────────────
echo json_encode($data);

$stmt->close();
$conn->close();
?>