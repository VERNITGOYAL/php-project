<?php
include "config.php";
header('Content-Type: application/json');

$user_id = !empty($_GET['user_id']) ? (int) $_GET['user_id'] : null;

if (!$user_id) {
    echo json_encode(["status" => "error", "message" => "Missing user_id"]);
    exit;
}

$dashboard = [
    "recent_searches" => [],
    "recommended" => []
];

// Get user's most recent search
$recent_search_stmt = $conn->prepare("
    SELECT search_term FROM search_history 
    WHERE user_id = ? 
    ORDER BY created_at DESC 
    LIMIT 1
");
$recent_search_stmt->bind_param("i", $user_id);
$recent_search_stmt->execute();
$recent_search_result = $recent_search_stmt->get_result();
$recent_search = $recent_search_result->fetch_assoc();
$recent_search_stmt->close();

if ($recent_search && !empty($recent_search['search_term'])) {
    $search_term = $recent_search['search_term'];
    $search_pattern = "%$search_term%";
    
    // Get PDFs from recent search (recently searched)
    $search_stmt = $conn->prepare("
        SELECT pyqs.*, users.name as uploader, users.rank as uploader_rank, users.points as uploader_points
        FROM pyqs 
        JOIN users ON pyqs.user_id = users.id
        WHERE pyqs.title LIKE ? OR pyqs.subject LIKE ? OR pyqs.branch LIKE ?
        ORDER BY pyqs.id DESC
        LIMIT 10
    ");
    $search_stmt->bind_param("sss", $search_pattern, $search_pattern, $search_pattern);
    $search_stmt->execute();
    $search_result = $search_stmt->get_result();
    
    while ($row = $search_result->fetch_assoc()) {
        $dashboard["recent_searches"][] = $row;
    }
    $search_stmt->close();
    
    // Get recommended PDFs (split search terms and find related content)
    $keywords = explode(" ", $search_term);
    $keyword_filter = array_filter($keywords, function($k) { return strlen($k) > 2; });
    
    if (!empty($keyword_filter)) {
        $first_keyword = "%" . array_values($keyword_filter)[0] . "%";
        
        $recommend_stmt = $conn->prepare("
            SELECT pyqs.*, users.name as uploader, users.rank as uploader_rank, users.points as uploader_points
            FROM pyqs 
            JOIN users ON pyqs.user_id = users.id
            WHERE (pyqs.subject LIKE ? OR pyqs.course_code LIKE ? OR pyqs.course_name LIKE ?)
            AND pyqs.id NOT IN (
                SELECT pyqs.id FROM pyqs 
                WHERE pyqs.title LIKE ? OR pyqs.subject LIKE ? OR pyqs.branch LIKE ?
            )
            ORDER BY pyqs.likes DESC, pyqs.downloads DESC
            LIMIT 10
        ");
        $search_pattern = "%$search_term%";
        $recommend_stmt->bind_param("ssssss", $first_keyword, $first_keyword, $first_keyword, $search_pattern, $search_pattern, $search_pattern);
        $recommend_stmt->execute();
        $recommend_result = $recommend_stmt->get_result();
        
        while ($row = $recommend_result->fetch_assoc()) {
            $dashboard["recommended"][] = $row;
        }
        $recommend_stmt->close();
    }
}

echo json_encode($dashboard);
?>
