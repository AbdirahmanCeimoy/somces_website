<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

session_start();
if (!isset($_SESSION['admin_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_FILES['image'])) {
    http_response_code(400);
    echo json_encode(['error' => 'No file uploaded']);
    exit;
}

$file = $_FILES['image'];
$allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];

if (!in_array($file['type'], $allowed)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid file type. Allowed: JPEG, PNG, WebP, SVG']);
    exit;
}

if ($file['size'] > 5 * 1024 * 1024) {
    http_response_code(400);
    echo json_encode(['error' => 'File too large. Max 5MB']);
    exit;
}

$ext = match ($file['type']) {
    'image/jpeg' => '.jpeg',
    'image/png' => '.png',
    'image/webp' => '.webp',
    'image/svg+xml' => '.svg',
};

$filename = uniqid('proj_') . $ext;
$uploadDir = __DIR__ . '/../uploads/';
$destination = $uploadDir . $filename;

if (move_uploaded_file($file['tmp_name'], $destination)) {
    echo json_encode([
        'success' => true,
        'path' => '/backend/uploads/' . $filename,
        'filename' => $filename,
    ]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Upload failed']);
}
