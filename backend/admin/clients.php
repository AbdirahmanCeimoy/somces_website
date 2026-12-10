<?php
require_once 'layout.php';
require_once __DIR__ . '/../config/db.php';

$db = getDB();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id']) && is_numeric($_POST['delete_id'])) {
    verifyCsrf();
    $stmt = $db->prepare('UPDATE clients SET is_active = 0 WHERE id = ?');
    $stmt->execute([$_POST['delete_id']]);
    header('Location: clients.php?msg=deleted');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'add') {
    verifyCsrf();
    $name = trim($_POST['name'] ?? '');
    $logo = null;

    if ($name) {
        if (isset($_FILES['logo']) && $_FILES['logo']['error'] === UPLOAD_ERR_OK) {
            $file = $_FILES['logo'];
            $allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
            if (in_array($file['type'], $allowed) && $file['size'] <= 2 * 1024 * 1024) {
                $ext = match ($file['type']) {
                    'image/jpeg' => '.jpeg',
                    'image/png' => '.png',
                    'image/webp' => '.webp',
                    'image/svg+xml' => '.svg',
                };
                $filename = 'client_' . uniqid() . $ext;
                $uploadDir = __DIR__ . '/../uploads/';
                if (move_uploaded_file($file['tmp_name'], $uploadDir . $filename)) {
                    $logo = '/backend/uploads/' . $filename;
                }
            }
        }

        $maxSort = $db->query('SELECT COALESCE(MAX(sort_order), 0) FROM clients WHERE is_active = 1')->fetchColumn();
        $stmt = $db->prepare('INSERT INTO clients (name, logo, sort_order) VALUES (?, ?, ?)');
        $stmt->execute([$name, $logo, $maxSort + 1]);
        header('Location: clients.php?msg=added');
        exit;
    }
}

$clients = $db->query('SELECT * FROM clients WHERE is_active = 1 ORDER BY sort_order ASC')->fetchAll();

renderHeader('Clients');
?>

<div class="page-header">
    <h1>Clients (<?= count($clients) ?>)</h1>
    <button class="btn btn-primary" onclick="document.getElementById('addModal').style.display='flex'">+ Add Client</button>
</div>

<?php if (isset($_GET['msg'])): ?>
    <div class="alert alert-success">
        <?php
        $msgs = ['added' => 'Client added successfully!', 'deleted' => 'Client removed.'];
        echo $msgs[$_GET['msg']] ?? 'Done!';
        ?>
    </div>
<?php endif; ?>

<div class="card">
    <table>
        <thead>
            <tr>
                <th>Logo</th>
                <th>Name</th>
                <th>Order</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($clients as $c): ?>
            <tr>
                <td>
                    <?php if ($c['logo']): ?>
                        <img src="<?= htmlspecialchars(projectImage($c['logo'])) ?>" alt="" style="height:32px; max-width:80px; object-fit:contain;">
                    <?php else: ?>
                        <div style="width:48px; height:32px; background:var(--indigo-50); border-radius:6px; display:flex; align-items:center; justify-content:center; font-size:10px; color:var(--ink-muted);">No logo</div>
                    <?php endif; ?>
                </td>
                <td><strong style="font-size:13px;"><?= htmlspecialchars($c['name']) ?></strong></td>
                <td style="font-size:13px;"><?= $c['sort_order'] ?></td>
                <td>
                    <form method="POST" style="display:inline;" onsubmit="return confirm('Remove this client?')">
                        <?= csrfField() ?>
                        <input type="hidden" name="delete_id" value="<?= $c['id'] ?>">
                        <button type="submit" class="btn btn-danger btn-sm">Remove</button>
                    </form>
                </td>
            </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</div>

<!-- Add Client Modal -->
<div id="addModal" class="modal-overlay" style="display:none;">
    <div class="modal-card">
        <h2 style="font-size:18px; font-weight:700; margin-bottom:16px;">Add Client</h2>
        <form method="POST" enctype="multipart/form-data">
            <?= csrfField() ?>
            <input type="hidden" name="action" value="add">
            <div class="form-group">
                <label for="name">Client Name <span class="required">*</span></label>
                <input type="text" id="name" name="name" class="form-control" placeholder="Organization name" required>
            </div>
            <div class="form-group">
                <label>Logo</label>
                <div class="file-upload" onclick="document.getElementById('logo').click()">
                    <input type="file" id="logo" name="logo" accept="image/jpeg,image/png,image/webp,image/svg+xml">
                    <div class="upload-icon">🏢</div>
                    <p>Click to upload logo (max 2MB)</p>
                </div>
            </div>
            <div style="display:flex; gap:12px; margin-top:16px;">
                <button type="submit" class="btn btn-primary">Add Client</button>
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('addModal').style.display='none'">Cancel</button>
            </div>
        </form>
    </div>
</div>

<?php renderFooter(); ?>
