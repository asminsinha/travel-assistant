// Run automatically when any page loads
window.addEventListener('DOMContentLoaded', () => {
    // 1. Check if dark mode was previously enabled
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }

    // 2. Automatically inject the Dark Mode Button so you don't have to write HTML for it on every page!
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'theme-btn';
    toggleBtn.innerHTML = '🌙 / ☀️';
    toggleBtn.onclick = toggleTheme;
    
    document.body.appendChild(toggleBtn);
});

// Toggle function
function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    // Save preference
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}