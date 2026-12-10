<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require_once __DIR__ . '/../config/db.php';

$db = getDB();
$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            $stmt = $db->prepare('SELECT * FROM projects WHERE id = ?');
            $stmt->execute([$_GET['id']]);
            $project = $stmt->fetch();
            echo json_encode($project ?: ['error' => 'Not found']);
        } else {
            $stmt = $db->query('SELECT id, title, client, year, category, type, location, summary, image, sort_order, created_at FROM projects WHERE is_active = 1 ORDER BY sort_order ASC, created_at DESC');
            echo json_encode($stmt->fetchAll());
        }
        break;

    case 'POST':
        session_start();
        if (!isset($_SESSION['admin_id'])) {
            http_response_code(401);
            echo json_encode(['error' => 'Unauthorized']);
            exit;
        }

        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $db->prepare('INSERT INTO projects (title, client, year, value, category, type, location, summary, image, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
        $stmt->execute([
            $data['title'], $data['client'], $data['year'],
            $data['value'] ?? null, $data['category'], $data['type'] ?? 'Consultancy',
            $data['location'], $data['summary'], $data['image'] ?? null,
            $data['sort_order'] ?? 0
        ]);
        echo json_encode(['id' => $db->lastInsertId(), 'success' => true]);
        break;

    case 'PUT':
        session_start();
        if (!isset($_SESSION['admin_id'])) {
            http_response_code(401);
            echo json_encode(['error' => 'Unauthorized']);
            exit;
        }

        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $db->prepare('UPDATE projects SET title=?, client=?, year=?, value=?, category=?, type=?, location=?, summary=?, image=?, sort_order=? WHERE id=?');
        $stmt->execute([
            $data['title'], $data['client'], $data['year'],
            $data['value'] ?? null, $data['category'], $data['type'] ?? 'Consultancy',
            $data['location'], $data['summary'], $data['image'] ?? null,
            $data['sort_order'] ?? 0, $data['id']
        ]);
        echo json_encode(['success' => true]);
        break;

    case 'DELETE':
        session_start();
        if (!isset($_SESSION['admin_id'])) {
            http_response_code(401);
            echo json_encode(['error' => 'Unauthorized']);
            exit;
        }

        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $db->prepare('UPDATE projects SET is_active = 0 WHERE id = ?');
        $stmt->execute([$data['id']]);
        echo json_encode(['success' => true]);
        break;
}
