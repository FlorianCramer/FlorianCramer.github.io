(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    function systemTheme() {
        return media.matches ? 'dark' : 'light';
    }

    function storedTheme() {
        try {
            const value = localStorage.getItem('theme');
            return value === 'dark' || value === 'light' ? value : null;
        } catch {
            return null;
        }
    }

    function applyTheme(theme) {
        document.documentElement.dataset.theme = theme;
        const isDark = theme === 'dark';
        const label = isDark ? 'Helles Design aktivieren' : 'Dunkles Design aktivieren';
        document
            .querySelectorAll('#theme-toggle, #mobile-theme-toggle, .theme-toggle')
            .forEach((button) => {
                button.setAttribute('aria-pressed', String(isDark));
                button.setAttribute('aria-label', label);
                button.setAttribute('title', label);
            });
    }

    function toggleTheme() {
        const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        try {
            if (next === systemTheme()) {
                localStorage.removeItem('theme');
            } else {
                localStorage.setItem('theme', next);
            }
        } catch {}
        applyTheme(next);
    }

    applyTheme(storedTheme() || systemTheme());

    document
        .querySelectorAll('#theme-toggle, #mobile-theme-toggle, .theme-toggle')
        .forEach((button) => {
            button.addEventListener('click', toggleTheme);
        });

    media.addEventListener('change', (event) => {
        if (!storedTheme()) {
            applyTheme(event.matches ? 'dark' : 'light');
        }
    });

    window.addEventListener('storage', (event) => {
        if (event.key === 'theme') {
            applyTheme(storedTheme() || systemTheme());
        }
    });
})();
