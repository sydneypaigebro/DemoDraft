// DemoDraft - Add your JavaScript here

// Example: highlight active nav link on scroll
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
        document.querySelectorAll('.nav-links a').forEach(l => l.style.color = '');
        this.style.color = 'var(--color-accent)';
    });
});
