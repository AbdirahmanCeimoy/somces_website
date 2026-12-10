<?php
require_once 'layout.php';
require_once __DIR__ . '/../config/db.php';

$db = getDB();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id']) && is_numeric($_POST['delete_id'])) {
    verifyCsrf();
    $stmt = $db->prepare('DELETE FROM contact_messages WHERE id = ?');
    $stmt->execute([$_POST['delete_id']]);
    header('Location: messages.php?msg=deleted');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['mark_read']) && is_numeric($_POST['mark_read'])) {
    verifyCsrf();
    $stmt = $db->prepare('UPDATE contact_messages SET is_read = 1 WHERE id = ?');
    $stmt->execute([$_POST['mark_read']]);
    header('Location: messages.php');
    exit;
}

$messages = $db->query('SELECT * FROM contact_messages ORDER BY created_at DESC')->fetchAll();
$unreadCount = $db->query('SELECT COUNT(*) FROM contact_messages WHERE is_read = 0')->fetchColumn();

renderHeader('Messages');
?>

<div class="page-header">
    <div>
        <h1>Messages</h1>
        <p class="page-subtitle"><?= count($messages) ?> total<?php if ($unreadCount > 0): ?> · <span style="color:var(--indigo); font-weight:600;"><?= $unreadCount ?> unread</span><?php endif; ?></p>
    </div>
</div>

<?php if (isset($_GET['msg'])): ?>
    <div class="alert alert-success" style="background:#ECFDF5; border:1px solid #A7F3D0; color:#065F46; padding:12px 16px; border-radius:10px; font-size:13px; margin-bottom:16px;">
        <svg style="width:16px;height:16px;vertical-align:-3px;margin-right:6px;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        Message deleted successfully.
    </div>
<?php endif; ?>

<?php if (empty($messages)): ?>
    <div class="card" style="padding:64px 32px; text-align:center;">
        <svg style="width:48px; height:48px; color:var(--ink-muted); margin-bottom:16px;" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>
        <h3 style="font-size:16px; font-weight:600; color:var(--ink); margin-bottom:6px;">No messages yet</h3>
        <p style="font-size:13px; color:var(--ink-muted); max-width:360px; margin:0 auto;">Messages submitted through the website contact form will appear here.</p>
    </div>
<?php else: ?>
    <div class="messages-list">
        <?php foreach ($messages as $i => $m): ?>
        <div class="msg-card <?= $m['is_read'] ? 'read' : 'unread' ?>">
            <div class="msg-top">
                <div class="msg-sender">
                    <div class="msg-avatar"><?= strtoupper(mb_substr($m['name'], 0, 1)) ?></div>
                    <div class="msg-sender-info">
                        <div class="msg-name">
                            <?= htmlspecialchars($m['name']) ?>
                            <?php if (!$m['is_read']): ?>
                                <span class="msg-new-badge">NEW</span>
                            <?php endif; ?>
                        </div>
                        <?php if ($m['organization']): ?>
                            <div class="msg-org"><?= htmlspecialchars($m['organization']) ?></div>
                        <?php endif; ?>
                    </div>
                </div>
                <div class="msg-date">
                    <svg style="width:14px;height:14px;vertical-align:-2px;margin-right:3px;opacity:0.5;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                    <?= date('M j, Y', strtotime($m['created_at'])) ?>
                    <span class="msg-time"><?= date('g:i A', strtotime($m['created_at'])) ?></span>
                </div>
            </div>

            <?php if ($m['subject']): ?>
                <div class="msg-subject"><?= htmlspecialchars($m['subject']) ?></div>
            <?php endif; ?>

            <div class="msg-body"><?= nl2br(htmlspecialchars($m['message'])) ?></div>

            <div class="msg-contact-row">
                <?php if ($m['email']): ?>
                <a href="mailto:<?= htmlspecialchars($m['email']) ?>" class="msg-contact-item">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/></svg>
                    <?= htmlspecialchars($m['email']) ?>
                </a>
                <?php endif; ?>
                <?php if ($m['phone']): ?>
                <a href="tel:<?= htmlspecialchars($m['phone']) ?>" class="msg-contact-item">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                    <?= htmlspecialchars($m['phone']) ?>
                </a>
                <?php endif; ?>
            </div>

            <div class="msg-actions">
                <?php if (!$m['is_read']): ?>
                <form method="POST" style="display:inline;">
                    <?= csrfField() ?>
                    <input type="hidden" name="mark_read" value="<?= $m['id'] ?>">
                    <button type="submit" class="msg-btn msg-btn-read">
                        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/></svg>
                        Mark Read
                    </button>
                </form>
                <?php endif; ?>
                <?php if ($m['email']): ?>
                <a href="mailto:<?= htmlspecialchars($m['email']) ?>?subject=Re: <?= urlencode($m['subject'] ?: 'Your inquiry') ?>&from=info@somces.org" class="msg-btn msg-btn-reply">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 00-4-4H4"/></svg>
                    Reply
                </a>
                <?php endif; ?>
                <form method="POST" style="display:inline;" onsubmit="return confirm('Are you sure you want to delete this message?')">
                    <?= csrfField() ?>
                    <input type="hidden" name="delete_id" value="<?= $m['id'] ?>">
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
