<?php
require_once __DIR__ . '/db.php';

$db = getDB();

// Add 'type' column to projects table (Construction / Consultancy)
try {
    $db->exec("ALTER TABLE projects ADD COLUMN IF NOT EXISTS type ENUM('Construction','Consultancy') NOT NULL DEFAULT 'Consultancy' AFTER category");
    echo "Added 'type' column to projects table.\n";
} catch (PDOException $e) {
    if (str_contains($e->getMessage(), 'Duplicate column')) {
        echo "'type' column already exists.\n";
    } else {
        throw $e;
    }
}

// Create contact_messages table
$db->exec("CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    organization VARCHAR(255) DEFAULT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(100) DEFAULT NULL,
    subject VARCHAR(255) DEFAULT NULL,
    message TEXT NOT NULL,
    is_read TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
echo "Created contact_messages table.\n";

// Create cv_applications table
$db->exec("CREATE TABLE IF NOT EXISTS cv_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(100) NOT NULL,
    discipline VARCHAR(100) NOT NULL,
    experience_years INT DEFAULT 0,
    cv_file VARCHAR(500) DEFAULT NULL,
    cover_note TEXT DEFAULT NULL,
    status ENUM('new','reviewed','shortlisted','rejected') NOT NULL DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
echo "Created cv_applications table.\n";

echo "\nMigration complete!\n";
