<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$fullName   = trim($_POST['fullName'] ?? '');
$email      = trim($_POST['email'] ?? '');
$phone      = trim($_POST['phone'] ?? '');
$discipline = trim($_POST['discipline'] ?? '');
$experience = trim($_POST['experience'] ?? '');
$message    = trim($_POST['message'] ?? '');

if ($fullName === '' || $email === '' || $phone === '' || $discipline === '') {
    http_response_code(422);
    echo json_encode(['error' => 'Full name, email, phone, and discipline are required.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['error' => 'Invalid email address.']);
    exit;
}

$cvPath = null;
if (isset($_FILES['cv']) && $_FILES['cv']['error'] === UPLOAD_ERR_OK) {
    $allowed = ['application/pdf', 'application/msword',
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime  = $finfo->file($_FILES['cv']['tmp_name']);

    if (!in_array($mime, $allowed, true)) {
        http_response_code(422);
        echo json_encode(['error' => 'Only PDF and DOC/DOCX files are allowed.']);
        exit;
    }

    if ($_FILES['cv']['size'] > 5 * 1024 * 1024) {
        http_response_code(422);
        echo json_encode(['error' => 'File size must be under 5 MB.']);
        exit;
    }

    $cvDir = __DIR__ . '/../uploads/cv';
    if (!is_dir($cvDir)) {
        mkdir($cvDir, 0755, true);
    }

    $ext      = pathinfo($_FILES['cv']['name'], PATHINFO_EXTENSION);
    $safeName = preg_replace('/[^a-zA-Z0-9_-]/', '_', $fullName);
    $filename = $safeName . '_' . date('Ymd_His') . '.' . $ext;
    $dest     = $cvDir . '/' . $filename;

    if (!move_uploaded_file($_FILES['cv']['tmp_name'], $dest)) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to save uploaded file.']);
        exit;
    }

    $cvPath = 'uploads/cv/' . $filename;
}

require_once __DIR__ . '/../config/db.php';
$db = getDB();

$stmt = $db->prepare(
    'INSERT INTO cv_applications (full_name, email, phone, discipline, experience_years, cv_file, cover_note)
     VALUES (?, ?, ?, ?, ?, ?, ?)'
);
$stmt->execute([$fullName, $email, $phone, $discipline, (int)$experience, $cvPath, $message]);

$to = 'info@somces.org';
$headers  = "From: $fullName <$email>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$body  = "New CV Application\n";
$body .= "==================\n\n";
$body .= "Name: $fullName\n";
$body .= "Email: $email\n";
$body .= "Phone: $phone\n";
$body .= "Discipline: $discipline\n";
$body .= "Experience: $experience years\n";
if ($cvPath) $body .= "CV File: $cvPath\n";
if ($message) $body .= "\nCover Note:\n$message\n";

@mail($to, "SOMCES CV Application: $fullName — $discipline", $body, $headers);

echo json_encode(['success' => true, 'message' => 'Application submitted successfully.']);
