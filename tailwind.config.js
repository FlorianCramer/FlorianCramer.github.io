/** @type {import('tailwindcss').Config} */
export default {
    content: ['./*.html', './**/*.html', './assets/js/**/*.js'],
    darkMode: ['class', '[data-theme="dark"]'],
    theme: {
        extend: {
            colors: { brand: '#2563eb' },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
            },
        },
    },
    plugins: [],
};
