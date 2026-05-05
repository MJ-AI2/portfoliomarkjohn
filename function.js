document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // 1. Check for saved user preference in browser storage
    const savedTheme = localStorage.getItem('theme');
    
    // 2. Set the initial theme
    if (savedTheme) {
        body.className = savedTheme;
    } else {
        body.className = 'dark-mode'; // Default theme
    }

    // 3. Functional Theme Toggle
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            body.classList.replace('dark-mode', 'light-mode');
            localStorage.setItem('theme', 'light-mode');
        } else {
            body.classList.replace('light-mode', 'dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        }
    });

    // 4. Form Handling Logic
    const form = document.getElementById('inquiryForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! Mark John will get back to you soon.');
        form.reset();
    });
});