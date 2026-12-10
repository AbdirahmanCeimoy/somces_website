<?php
require_once 'layout.php';
require_once __DIR__ . '/../config/db.php';

$db = getDB();
$error = '';
$id = $_GET['id'] ?? null;

if (!$id || !is_numeric($id)) {
    header('Location: projects.php');
    exit;
}

$stmt = $db->prepare('SELECT * FROM projects WHERE id = ? AND is_active = 1');
$stmt->execute([$id]);
$project = $stmt->fetch();

if (!$project) {
    header('Location: projects.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verifyCsrf();
    $title = trim($_POST['title'] ?? '');
    $client = trim($_POST['client'] ?? '');
    $year = trim($_POST['year'] ?? '');
    $value = trim($_POST['value'] ?? '');
    $category = $_POST['category'] ?? '';
    $type = $_POST['type'] ?? 'Consultancy';
    $location = trim($_POST['location'] ?? '');
    $summary = trim($_POST['summary'] ?? '');
    $image = $project['image'];

    if (!$title || !$client || !$category) {
        $error = 'Title, Client and Category are required.';
    } else {
        if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
            $file = $_FILES['image'];
            $allowed = ['image/jpeg', 'image/png', 'image/webp'];

            if (in_array($file['type'], $allowed) && $file['size'] <= 5 * 1024 * 1024) {
                $ext = match ($file['type']) {
                    'image/jpeg' => '.jpeg',
                    'image/png' => '.png',
                    'image/webp' => '.webp',
                };
                $filename = uniqid('proj_') . $ext;
                $uploadDir = __DIR__ . '/../uploads/';
                if (move_uploaded_file($file['tmp_name'], $uploadDir . $filename)) {
                    $image = '/backend/uploads/' . $filename;
                }
            }
        }

        if (!$error) {
            $stmt = $db->prepare('UPDATE projects SET title=?, client=?, year=?, value=?, category=?, type=?, location=?, summary=?, image=? WHERE id=?');
            $stmt->execute([$title, $client, $year ?: null, $value ?: null, $category, $type, $location, $summary, $image, $id]);
            header('Location: projects.php?msg=updated');
            exit;
        }
    }

    $project = array_merge($project, $_POST);
}

renderHeader('Edit Project');
?>

<div class="page-header">
    <h1>Edit: <?= htmlspecialchars($project['title']) ?></h1>
    <a href="projects.php" class="btn btn-secondary">&lsaquo; Back</a>
</div>

<?php if ($error): ?>
    <div class="alert alert-error"><?= htmlspecialchars($error) ?></div>
<?php endif; ?>

<div class="card" style="padding:28px;">
    <form method="POST" enctype="multipart/form-data">
        <?= csrfField() ?>
        <div class="form-grid">
            <div class="form-group">
                <label for="title">Title <span class="required">*</span></label>
                <input type="text" id="title" name="title" class="form-control"
                       value="<?= htmlspecialchars($project['title']) ?>"
                       placeholder="Official project name or contract title" required>
            </div>
            <div class="form-group">
                <label for="client">Client <span class="required">*</span></label>
                <input type="text" id="client" name="client" class="form-control"
                       value="<?= htmlspecialchars($project['client']) ?>"
                       placeholder="Organization or company name" required>
            </div>
            <div class="form-group">
                <label for="year">Year / Dates</label>
                <input type="text" id="year" name="year" class="form-control"
                       value="<?= htmlspecialchars($project['year'] ?? '') ?>"
                       placeholder="Start and end dates or year">
            </div>
            <div class="form-group">
                <label for="category">Category <span class="required">*</span></label>
                <select id="category" name="category" class="form-control" required>
                    <?php
                    $cats = ['Water', 'Buildings', 'Energy', 'Infrastructure', 'Health', 'Aviation', 'Flood'];
                    foreach ($cats as $c):
                        $sel = $project['category'] === $c ? 'selected' : '';
                    ?>
                        <option value="<?= $c ?>" <?= $sel ?>><?= $c ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div class="form-group">
                <label for="type">Service Type <span class="required">*</span></label>
                <select id="type" name="type" class="form-control" required>
                    <option value="Consultancy" <?= ($project['type'] ?? '') === 'Consultancy' ? 'selected' : '' ?>>Consultancy</option>
                    <option value="Construction" <?= ($project['type'] ?? '') === 'Construction' ? 'selected' : '' ?>>Construction</option>
                </select>
            </div>
            <div class="form-group">
                <label for="location">Location</label>
                <input type="text" id="location" name="location" class="form-control"
                       value="<?= htmlspecialchars($project['location'] ?? '') ?>"
                       placeholder="City, region or district name">
            </div>
            <div class="form-group full-width">
                <label for="summary">Summary</label>
                <textarea id="summary" name="summary" class="form-control"
                          placeholder="Describe the project scope, deliverables and objectives"><?= htmlspecialchars($project['summary'] ?? '') ?></textarea>
            </div>
            <div class="form-group full-width">
                <label>Project Image</label>
                <?php if ($project['image']): ?>
                    <div style="margin-bottom:12px;">
                        <img src="<?= htmlspecialchars(projectImage($project['image'])) ?>" style="max-width:200px; border-radius:8px;">
                        <p style="font-size:12px; color:var(--ink-muted); margin-top:4px;">Current image. Upload a new one to replace it.</p>
                    </div>
                <?php endif; ?>
                <div class="file-upload" onclick="document.getElementById('image').click()">
                    <input type="file" id="image" name="image" accept="image/jpeg,image/png,image/webp">
                    <div class="upload-icon">📸</div>
                    <p>Click to upload a new image (JPEG, PNG, WebP — max 5MB)</p>
                    <div class="file-preview" id="preview"></div>
                </div>
            </div>
        </div>

        <div style="display:flex; gap:12px; margin-top:20px;">
            <button type="submit" class="btn btn-primary">Update Project</button>
            <a href="projects.php" class="btn btn-secondary">Cancel</a>
        </div>
    </form>
</div>

<script>
document.getElementById('image').addEventListener('change', function(e) {
    var file = e.target.files[0];
    if (file) {
        var reader = new FileReader();
        reader.onload = function(ev) {
            document.getElementById('preview').innerHTML =
                '<img src="' + ev.target.result + '" style="max-width:200px; border-radius:8px; margin-top:12px;">';
        };
        reader.readAsDataURL(file);
    }
});
</script>

<?php renderFooter(); ?>
