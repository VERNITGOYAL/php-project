<?php
include "config.php";

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

/* ── GET USER ID (SAFE) ───────────────────────── */
$user_id = null;

if (isset($_GET['user_id'])) {
    $user_id = (int) $_GET['user_id'];
} else {
    $input = json_decode(file_get_contents("php://input"), true);
    if (!empty($input['user_id'])) {
        $user_id = (int) $input['user_id'];
    }
}

if (!$user_id) {
    echo json_encode([]);
    exit;
}

/* ── QUERY WITH LIKES/DISLIKES ───────────────── */
$stmt = $conn->prepare("
SELECT 
    pyqs.*,

    -- Likes count
    (SELECT COUNT(*) FROM reactions 
        WHERE reactions.pyq_id = pyqs.id AND reactions.type = 'like') AS likes_count,

    -- Dislikes count
    (SELECT COUNT(*) FROM reactions 
        WHERE reactions.pyq_id = pyqs.id AND reactions.type = 'dislike') AS dislikes_count

FROM pyqs
WHERE pyqs.user_id = ?
ORDER BY pyqs.id DESC
");

$stmt->bind_param("i", $user_id);
$stmt->execute();

$result = $stmt->get_result();
$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);

$stmt->close();
?>