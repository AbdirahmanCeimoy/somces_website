<?php
require_once __DIR__ . '/../config/auth.php';
requireLogin();

function projectImage(string $path): string {
    if (str_starts_with($path, '/images/')) {
        return '/public' . $path;
    }
    return $path;
}

function csrfField(): string {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return '<input type="hidden" name="_token" value="' . htmlspecialchars($_SESSION['csrf_token']) . '">';
}

function verifyCsrf(): void {
    $token = $_POST['_token'] ?? '';
    if (!hash_equals($_SESSION['csrf_token'] ?? '', $token)) {
        http_response_code(403);
        die('Invalid or expired security token. Please go back and try again.');
    }
}

function renderHeader(string $title): void {
    $currentPage = basename($_SERVER['PHP_SELF'], '.php');
    ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($title) ?> — SOMCES Admin</title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body>
    <aside class="sidebar" id="sidebar">
        <div class="sidebar-brand">
            <div class="sidebar-logo">
                <img src="assets/images/logo.png" alt="SOMCES" class="sidebar-logo-img">
            </div>
        </div>
        <button class="sidebar-toggle" id="sidebarToggle" title="Toggle sidebar">
            <svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <ul class="sidebar-nav">
            <li>
                <a href="dashboard.php" class="<?= $currentPage === 'dashboard' ? 'active' : '' ?>">
                    <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                    <span class="nav-label">Dashboard</span>
                </a>
            </li>
            <li>
                <a href="projects.php" class="<?= in_array($currentPage, ['projects','add-project','edit-project']) ? 'active' : '' ?>">
                    <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>
                    <span class="nav-label">Projects</span>
                </a>
            </li>
            <li>
                <a href="clients.php" class="<?= $currentPage === 'clients' ? 'active' : '' ?>">
                    <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4-4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
                    <span class="nav-label">Clients</span>
                </a>
            </li>
            <li>
                <a href="messages.php" class="<?= $currentPage === 'messages' ? 'active' : '' ?>">
                    <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                    <span class="nav-label">Messages</span>
                </a>
            </li>
            <li>
                <a href="cv-applications.php" class="<?= $currentPage === 'cv-applications' ? 'active' : '' ?>">
                    <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                    <span class="nav-label">CV Applications</span>
                </a>
            </li>
            <li>
                <a href="logout.php">
                    <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                    <span class="nav-label">Sign Out</span>
                </a>
            </li>
        </ul>
    </aside>

    <main class="main-content">
    <script>
    (function() {
        var sb = document.getElementById('sidebar');
        var saved = localStorage.getItem('sidebar_collapsed');
        if (saved === '1') {
            sb.classList.add('collapsed');
            document.body.classList.add('sidebar-is-collapsed');
        }
    })();
    </script>
    <?php
}

function renderFooter(): void {
    ?>
    </main>
    <script>
    (function() {
        var sb = document.getElementById('sidebar');
        function toggle() {
            sb.classList.toggle('collapsed');
            document.body.classList.toggle('sidebar-is-collapsed');
            localStorage.setItem('sidebar_collapsed', sb.classList.contains('collapsed') ? '1' : '0');
        }
        document.getElementById('sidebarToggle').addEventListener('click', toggle);
        document.querySelector('.sidebar-logo').addEventListener('click', function() {
            if (sb.classList.contains('collapsed')) toggle();
        });
    })();
    </script>
</body>
</html>
    <?php
}
