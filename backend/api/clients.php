<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../config/db.php';

$db = getDB();
$stmt = $db->query('SELECT * FROM clients WHERE is_active = 1 ORDER BY sort_order ASC');
echo json_encode($stmt->fetchAll());
