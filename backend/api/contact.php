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

$input = json_decode(file_get_contents('php://input'), true);

$name    = trim($input['name'] ?? '');
$email   = trim($input['email'] ?? '');
$phone   = trim($input['phone'] ?? '');
$org     = trim($input['org'] ?? '');
$subject = trim($input['subject'] ?? 'Project enquiry');
$message = trim($input['message'] ?? '');

if ($name === '' || $email === '' || $message === '') {
    http_response_code(422);
    echo json_encode(['error' => 'Name, email and message are required.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['error' => 'Invalid email address.']);
    exit;
}

require_once __DIR__ . '/../config/db.php';
$db = getDB();

$stmt = $db->prepare(
    'CREATE TABLE IF NOT EXISTS contact_messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        org VARCHAR(255),
        subject VARCHAR(255),
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )'
);
$stmt->execute();

$stmt = $db->prepare(
    'INSERT INTO contact_messages (name, email, phone, org, subject, message) VALUES (?, ?, ?, ?, ?, ?)'
);
$stmt->execute([$name, $email, $phone, $org, $subject, $message]);

$to = 'info@somces.org';
$headers  = "From: $name <$email>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$body = "New contact form submission\n";
$body .= "========================\n\n";
$body .= "Name: $name\n";
$body .= "Email: $email\n";
if ($phone) $body .= "Phone: $phone\n";
if ($org) $body .= "Organization: $org\n";
$body .= "\nMessage:\n$message\n";

@mail($to, "SOMCES Website: $subject", $body, $headers);

echo json_encode(['success' => true, 'message' => 'Message sent successfully.']);
