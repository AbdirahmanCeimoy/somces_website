<?php
require_once 'layout.php';
require_once __DIR__ . '/../config/db.php';

$db = getDB();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id']) && is_numeric($_POST['delete_id'])) {
    verifyCsrf();
    $app = $db->prepare('SELECT cv_file FROM cv_applications WHERE id = ?');
    $app->execute([$_POST['delete_id']]);
    $row = $app->fetch();
    if ($row && $row['cv_file'] && file_exists(__DIR__ . '/../' . $row['cv_file'])) {
        unlink(__DIR__ . '/../' . $row['cv_file']);
    }
    $stmt = $db->prepare('DELETE FROM cv_applications WHERE id = ?');
    $stmt->execute([$_POST['delete_id']]);
    header('Location: cv-applications.php?msg=deleted');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['update_status']) && is_numeric($_POST['update_status'])) {
    verifyCsrf();
    $newStatus = $_POST['status'] ?? 'new';
    $allowed = ['new', 'reviewed', 'shortlisted', 'rejected'];
    if (in_array($newStatus, $allowed, true)) {
        $stmt = $db->prepare('UPDATE cv_applications SET status = ? WHERE id = ?');
        $stmt->execute([$newStatus, $_POST['update_status']]);
    }
    header('Location: cv-applications.php');
    exit;
}

$filter = $_GET['status'] ?? '';
$query = 'SELECT * FROM cv_applications';
if ($filter && in_array($filter, ['new', 'reviewed', 'shortlisted', 'rejected'], true)) {
    $query .= " WHERE status = '$filter'";
}
$query .= ' ORDER BY created_at DESC';
$applications = $db->query($query)->fetchAll();

$totalCount = $db->query('SELECT COUNT(*) FROM cv_applications')->fetchColumn();
$newCount = $db->query("SELECT COUNT(*) FROM cv_applications WHERE status = 'new'")->fetchColumn();

renderHeader('CV Applications');
?>

<div class="page-header">
    <div>
        <h1>CV Applications</h1>
        <p class="page-subtitle"><?= $totalCount ?> total<?php if ($newCount > 0): ?> · <span style="color:var(--indigo); font-weight:600;"><?= $newCount ?> new</span><?php endif; ?></p>
    </div>
</div>

<div style="display:flex; gap:8px; margin-bottom:20px; flex-wrap:wrap;">
    <a href="cv-applications.php" class="btn <?= !$filter ? 'btn-primary' : 'btn-secondary' ?> btn-sm">All (<?= $totalCount ?>)</a>
    <a href="cv-applications.php?status=new" class="btn <?= $filter === 'new' ? 'btn-primary' : 'btn-secondary' ?> btn-sm">New (<?= $newCount ?>)</a>
    <a href="cv-applications.php?status=reviewed" class="btn <?= $filter === 'reviewed' ? 'btn-primary' : 'btn-secondary' ?> btn-sm">Reviewed</a>
    <a href="cv-applications.php?status=shortlisted" class="btn <?= $filter === 'shortlisted' ? 'btn-primary' : 'btn-secondary' ?> btn-sm">Shortlisted</a>
    <a href="cv-applications.php?status=rejected" class="btn <?= $filter === 'rejected' ? 'btn-primary' : 'btn-secondary' ?> btn-sm">Rejected</a>
</div>

<?php if (isset($_GET['msg'])): ?>
    <div class="alert alert-success" style="background:#ECFDF5; border:1px solid #A7F3D0; color:#065F46; padding:12px 16px; border-radius:10px; font-size:13px; margin-bottom:16px;">
        <svg style="width:16px;height:16px;vertical-align:-3px;margin-right:6px;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        Application deleted successfully.
    </div>
<?php endif; ?>

<?php if (empty($applications)): ?>
    <div class="card" style="padding:64px 32px; text-align:center;">
        <svg style="width:48px; height:48px; color:var(--ink-muted); margin-bottom:16px;" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>
        <h3 style="font-size:16px; font-weight:600; color:var(--ink); margin-bottom:6px;">No applications yet</h3>
        <p style="font-size:13px; color:var(--ink-muted); max-width:360px; margin:0 auto;">CV applications submitted through the careers page will appear here.</p>
    </div>
<?php else: ?>
    <div class="messages-list">
        <?php foreach ($applications as $app): ?>
        <div class="msg-card <?= $app['status'] === 'new' ? 'unread' : 'read' ?>">
            <div class="msg-top">
                <div class="msg-sender">
                    <div class="msg-avatar"><?= strtoupper(mb_substr($app['full_name'], 0, 1)) ?></div>
                    <div class="msg-sender-info">
                        <div class="msg-name">
                            <?= htmlspecialchars($app['full_name']) ?>
                            <?php if ($app['status'] === 'new'): ?>
                                <span class="msg-new-badge">NEW</span>
                            <?php endif; ?>
                        </div>
                        <div class="msg-org"><?= htmlspecialchars($app['discipline']) ?> · <?= (int)$app['experience_years'] ?> yrs experience</div>
                    </div>
                </div>
                <div class="msg-date">
                    <svg style="width:14px;height:14px;vertical-align:-2px;margin-right:3px;opacity:0.5;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                    <?= date('M j, Y', strtotime($app['created_at'])) ?>
                    <span class="msg-time"><?= date('g:i A', strtotime($app['created_at'])) ?></span>
                </div>
            </div>

            <div class="msg-subject">
                <?= htmlspecialchars($app['discipline']) ?>
                <?php
                $statusColors = [
                    'new' => 'background:#EEF2FF; color:#4338CA;',
                    'reviewed' => 'background:#FEF3C7; color:#92400E;',
                    'shortlisted' => 'background:#D1FAE5; color:#065F46;',
                    'rejected' => 'background:#FEE2E2; color:#991B1B;',
                ];
                $sc = $statusColors[$app['status']] ?? '';
                ?>
                <span style="display:inline-block; padding:2px 10px; border-radius:20px; font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:0.5px; margin-left:8px; <?= $sc ?>">
                    <?= htmlspecialchars($app['status']) ?>
                </span>
            </div>

            <?php if ($app['cover_note']): ?>
                <div class="msg-body"><?= nl2br(htmlspecialchars($app['cover_note'])) ?></div>
            <?php endif; ?>

            <div class="msg-contact-row">
                <a href="mailto:<?= htmlspecialchars($app['email']) ?>" class="msg-contact-item">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/></svg>
                    <?= htmlspecialchars($app['email']) ?>
                </a>
                <a href="tel:<?= htmlspecialchars($app['phone']) ?>" class="msg-contact-item">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                    <?= htmlspecialchars($app['phone']) ?>
                </a>
                <?php if ($app['cv_file']): ?>
                <a href="../<?= htmlspecialchars($app['cv_file']) ?>" target="_blank" class="msg-contact-item" style="color:var(--indigo); font-weight:600;">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                    Download CV
                </a>
                <?php endif; ?>
            </div>

            <div class="msg-actions">
                <form method="POST" style="display:inline;">
                    <?= csrfField() ?>
                    <input type="hidden" name="update_status" value="<?= $app['id'] ?>">
                    <select name="status" onchange="this.form.submit()" style="padding:5px 10px; border-radius:8px; border:1px solid #E2E8F0; font-size:12px; cursor:pointer; background:white;">
                        <option value="new" <?= $app['status'] === 'new' ? 'selected' : '' ?>>New</option>
                        <option value="reviewed" <?= $app['status'] === 'reviewed' ? 'selected' : '' ?>>Reviewed</option>
                        <option value="shortlisted" <?= $app['status'] === 'shortlisted' ? 'selected' : '' ?>>Shortlisted</option>
                        <option value="rejected" <?= $app['status'] === 'rejected' ? 'selected' : '' ?>>Rejected</option>
                    </select>
                </form>
                <a href="mailto:<?= htmlspecialchars($app['email']) ?>?subject=RE: Your SOMCES Application (<?= urlencode($app['discipline']) ?>)&from=info@somces.org" class="msg-btn msg-btn-reply">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 00-4-4H4"/></svg>
                    Reply
                </a>
                <form method="POST" style="display:inline;" onsubmit="return confirm('Delete this application?')">
                    <?= csrfField() ?>
                    <input type="hidden" name="delete_id" value="<?= $app['id'] ?>">
                    <button type="submit" class="msg-btn msg-btn-delete">
                        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                        Delete
                    </button>
                </form>
            </div>
        </div>
        <?php endforeach; ?>
    </div>
<?php endif; ?>

<?php renderFooter(); ?>
