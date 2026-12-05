<?php
require_once 'layout.php';
require_once __DIR__ . '/../config/db.php';

$db = getDB();
$projectCount = $db->query('SELECT COUNT(*) FROM projects WHERE is_active = 1')->fetchColumn();
$clientCount = $db->query('SELECT COUNT(*) FROM clients WHERE is_active = 1')->fetchColumn();
$waterCount = $db->query("SELECT COUNT(*) FROM projects WHERE category = 'Water' AND is_active = 1")->fetchColumn();
$buildingCount = $db->query("SELECT COUNT(*) FROM projects WHERE category = 'Buildings' AND is_active = 1")->fetchColumn();

$recentProjects = $db->query('SELECT * FROM projects WHERE is_active = 1 ORDER BY created_at DESC LIMIT 5')->fetchAll();

renderHeader('Dashboard');
?>

<div class="page-header">
    <h1>Dashboard</h1>
    <div class="page-header-actions">
        <a href="/" target="_blank" class="btn btn-outline-cyan">View Website &rsaquo;</a>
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
        <div class="stat-value"><?= $waterCount ?></div>
        <div class="stat-label">Water Projects</div>
    </div>
    <div class="stat-card">
        <div class="stat-value"><?= $buildingCount ?></div>
        <div class="stat-label">Building Projects</div>
    </div>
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
                <th>Value</th>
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
                <td><?= $p['value'] ? htmlspecialchars($p['value']) : '—' ?></td>
            </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</div>

<?php renderFooter(); ?>
