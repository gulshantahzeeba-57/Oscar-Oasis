/* ===== Oscar Oasis - Dark / Light Mode Toggle ===== */

(function () {
    function applyIcon(theme) {
        document.querySelectorAll('.theme-toggle i').forEach(function (icon) {
            icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        var current = document.documentElement.getAttribute('data-theme') || 'light';
        applyIcon(current);

        document.querySelectorAll('.theme-toggle').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                document.documentElement.setAttribute('data-theme', newTheme);
                try {
                    localStorage.setItem('oscarTheme', newTheme);
                } catch (e) {}
                applyIcon(newTheme);
            });
        });
    });
})();
