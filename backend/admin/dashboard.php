<?php
require_once 'layout.php';
require_once __DIR__ . '/../config/db.php';

$db = getDB();
$projectCount = $db->query('SELECT COUNT(*) FROM projects WHERE is_active = 1')->fetchColumn();
$clientCount = $db->query('SELECT COUNT(*) FROM clients WHERE is_active = 1')->fetchColumn();
$constructionCount = $db->query("SELECT COUNT(*) FROM projects WHERE type = 'Construction' AND is_active = 1")->fetchColumn();
$consultancyCount = $db->query("SELECT COUNT(*) FROM projects WHERE type = 'Consultancy' AND is_active = 1")->fetchColumn();

$unreadMessages = 0;
try {
    $unreadMessages = $db->query('SELECT COUNT(*) FROM contact_messages WHERE is_read = 0')->fetchColumn();
} catch (PDOException $e) {}

$newApplications = 0;
try {
    $newApplications = $db->query("SELECT COUNT(*) FROM cv_applications WHERE status = 'new'")->fetchColumn();
} catch (PDOException $e) {}

$recentProjects = $db->query('SELECT * FROM projects WHERE is_active = 1 ORDER BY created_at DESC LIMIT 5')->fetchAll();

renderHeader('Dashboard');
?>

<div class="page-header">
    <h1>Dashboard</h1>
    <div class="page-header-actions">
        <a href="add-project.php" class="btn btn-primary">+ New Project</a>
    </div>
</div>

<div class="stats-grid">
    <div class="stat-card">
        <div class="stat-value"><?= $projectCount ?></div>
        <div class="stat-label">Total Projects</div>
    </div>
    <div class="stat-card">
        <div class="stat-value"><?= $clientCount ?></div>
        <div class="stat-label">Clients</div>
    </div>
    <div class="stat-card">
        <div class="stat-value"><?= $consultancyCount ?></div>
        <div class="stat-label">Consultancy</div>
    </div>
    <div class="stat-card">
        <div class="stat-value"><?= $constructionCount ?></div>
        <div class="stat-label">Construction</div>
    </div>
    <?php if ($unreadMessages > 0): ?>
    <div class="stat-card" style="border-color:var(--danger); background:#FFF5F5;">
        <div class="stat-value" style="color:var(--danger);"><?= $unreadMessages ?></div>
        <div class="stat-label"><a href="messages.php" style="color:var(--danger); text-decoration:none;">Unread Messages &rsaquo;</a></div>
    </div>
    <?php endif; ?>
    <?php if ($newApplications > 0): ?>
    <div class="stat-card" style="border-color:var(--indigo); background:#EEF2FF;">
        <div class="stat-value" style="color:var(--indigo);"><?= $newApplications ?></div>
        <div class="stat-label"><a href="cv-applications.php" style="color:var(--indigo); text-decoration:none;">New CV Applications &rsaquo;</a></div>
    </div>
    <?php endif; ?>
</div>

<div class="card">
    <div class="card-header">
        <h2>Recent Projects</h2>
        <a href="projects.php" class="btn btn-secondary btn-sm">View All &rsaquo;</a>
    </div>
    <table>
        <thead>
            <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Client</th>
                <th>Category</th>
                <th>Type</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($recentProjects as $p): ?>
            <tr>
                <td>
                    <?php if ($p['image']): ?>
                        <img src="<?= htmlspecialchars(projectImage($p['image'])) ?>" alt="" class="project-thumb">
                    <?php else: ?>
                        <div class="project-thumb" style="background:var(--indigo-50);"></div>
                    <?php endif; ?>
                </td>
                <td><strong><?= htmlspecialchars($p['title']) ?></strong></td>
                <td><?= htmlspecialchars($p['client']) ?></td>
                <td><span class="badge badge-<?= strtolower($p['category']) ?>"><?= $p['category'] ?></span></td>
                <td><span class="badge badge-<?= strtolower($p['type'] ?? 'consultancy') ?>"><?= $p['type'] ?? 'Consultancy' ?></span></td>
            </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</div>

<?php renderFooter(); ?>
