<?php
include "config.php";

// Insert sample users
$conn->query("
INSERT IGNORE INTO users (name, email, password, branch, year, role) VALUES
('Admin User', 'admin@pyq.com', '" . password_hash('admin123', PASSWORD_DEFAULT) . "', 'CSE', '3', 'admin'),
('John Doe', 'john@pyq.com', '" . password_hash('password', PASSWORD_DEFAULT) . "', 'CSE', '2', 'user'),
('Jane Smith', 'jane@pyq.com', '" . password_hash('password', PASSWORD_DEFAULT) . "', 'ECE', '3', 'user')
");

// Insert sample PYQs
$conn->query("
INSERT IGNORE INTO pyqs (title, subject, branch, exam, year, course_name, course_code, file_path, user_id, likes, dislikes, downloads, size, pages) VALUES
('Data Structures PYQ 2023', 'Data Structures & Algorithms', 'CSE', 'MidSem', '2023', 'DSA', 'CS201', 'sample.pdf', 1, 67, 3, 195, '1.4 MB', 12),
('DBMS Mid Sem Paper', 'Database Systems', 'CSE', 'MidSem', '2022', 'Database Systems', 'CS301', 'sample.pdf', 2, 218, 14, 621, '2.8 MB', 32),
('Operating System Notes', 'Operating Systems', 'CSE', 'GATE', '2021', 'Operating Systems', 'CS202', 'sample.pdf', 1, 88, 4, 231, '1.9 MB', 36),
('GATE CS 2023 — Full Paper', 'Computer Science', 'CSE', 'GATE', '2023', 'Computer Science', 'CS101', 'gate_cs_2023.pdf', 1, 142, 8, 389, '4.2 MB', 56),
('JEE Advanced Physics 2023', 'Physics', 'JEE', 'JEE', '2023', 'Physics', 'PHY101', 'jee_adv_phy_2023.pdf', 3, 176, 5, 512, '3.5 MB', 24),
('Thermodynamics End-Term 2022', 'Engineering Thermodynamics', 'Mech', 'EndTerm', '2022', 'Thermodynamics', 'MECH201', 'thermo_2022.pdf', 2, 53, 7, 142, '2.2 MB', 20)
");

// Insert sample notifications
$conn->query("
INSERT IGNORE INTO notifications (user_id, title, message, read_status) VALUES
(1, 'Welcome!', 'Welcome to PYQ Portal. Start exploring papers!', 0),
(2, 'New PYQ Uploaded', 'A new Data Structures paper has been uploaded.', 0),
(3, 'Bookmark Reminder', 'You have 5 bookmarked papers waiting for you.', 1)
");

echo json_encode(["status" => "Sample data inserted"]);
?>