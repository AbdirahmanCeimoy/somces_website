<?php
require_once 'layout.php';
require_once __DIR__ . '/../config/db.php';

$db = getDB();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id']) && is_numeric($_POST['delete_id'])) {
    verifyCsrf();
    $stmt = $db->prepare('UPDATE projects SET is_active = 0 WHERE id = ?');
    $stmt->execute([$_POST['delete_id']]);
    header('Location: projects.php?msg=deleted');
    exit;
}

$projects = $db->query('SELECT * FROM projects WHERE is_active = 1 ORDER BY sort_order ASC, created_at DESC')->fetchAll();

renderHeader('Projects');
?>

<div class="page-header">
    <h1>Projects (<?= count($projects) ?>)</h1>
    <a href="add-project.php" class="btn btn-primary">+ New Project</a>
</div>

<?php if (isset($_GET['msg'])): ?>
    <div class="alert alert-success">
        <?php
        $msgs = ['added' => 'Project added successfully!', 'updated' => 'Project updated successfully!', 'deleted' => 'Project deleted.'];
        echo $msgs[$_GET['msg']] ?? 'Done!';
        ?>
    </div>
<?php endif; ?>

<div class="card">
    <table>
        <thead>
            <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Client</th>
                <th>Year</th>
                <th>Category</th>
                <th>Type</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($projects as $p): ?>
            <tr>
                <td>
                    <?php if ($p['image']): ?>
                        <img src="<?= htmlspecialchars(projectImage($p['image'])) ?>" alt="" class="project-thumb">
                    <?php else: ?>
                        <div class="project-thumb" style="background:var(--indigo-50); display:flex; align-items:center; justify-content:center; color:var(--ink-muted); font-size:10px;">No img</div>
                    <?php endif; ?>
                </td>
                <td><strong style="font-size:13px;"><?= htmlspecialchars($p['title']) ?></strong></td>
                <td style="font-size:13px;"><?= htmlspecialchars($p['client']) ?></td>
                <td style="font-size:13px;"><?= htmlspecialchars($p['year'] ?? '') ?></td>
                <td><span class="badge badge-<?= strtolower($p['category']) ?>"><?= $p['category'] ?></span></td>
                <td><span class="badge badge-<?= strtolower($p['type'] ?? 'consultancy') ?>"><?= $p['type'] ?? 'Consultancy' ?></span></td>
                <td>
                    <div style="display:flex; gap:6px;">
                        <a href="edit-project.php?id=<?= $p['id'] ?>" class="btn btn-secondary btn-sm">Edit</a>
                        <form method="POST" style="display:inline;" onsubmit="return confirm('Are you sure you want to delete this project?')">
                            <?= csrfField() ?>
                            <input type="hidden" name="delete_id" value="<?= $p['id'] ?>">
                            <button type="submit" class="btn btn-danger btn-sm">Delete</button>
                        </form>
                    </div>
                </td>
            </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</div>

<?php renderFooter(); ?>
