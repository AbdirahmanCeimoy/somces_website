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
            <div class="sidebar-brand-row">
                <div class="sidebar-logo">
                    <svg width="36" height="36" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="g-house" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#4A3AAB"/>
                                <stop offset="1" stop-color="#3BC9D3"/>
                            </linearGradient>
                        </defs>
                        <path d="M12 30 L32 10 L52 30 L52 52 Q52 56 48 56 L16 56 Q12 56 12 52 Z" stroke="url(#g-house)" stroke-width="3.5" fill="none" stroke-linejoin="round"/>
                        <circle cx="32" cy="36" r="12" fill="url(#g-house)"/>
                        <path d="M37 31 Q33 29 30 31 Q27 33 29.5 35.5 L34 37.5 Q36.5 39 34 41 Q31 43 27 41" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round"/>
                    </svg>
                    <div class="sidebar-brand-text">
                        <h2><span style="color:#a99ade">Som</span><span style="color:#3BC9D3">ces</span></h2>
                        <small>Admin Panel</small>
                    </div>
                </div>
                <button class="sidebar-toggle" id="sidebarToggle" title="Toggle sidebar">
                    <svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
            </div>
        </div>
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
                <a href="/" target="_blank">
                    <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    <span class="nav-label">View Website</span>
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
