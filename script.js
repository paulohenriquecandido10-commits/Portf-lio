// Reveal Animation
const cards = document.querySelectorAll('.card');

function reveal() {
    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        const trigger = window.innerHeight - 100;
        if (top < trigger) {
            card.classList.add('show');
        }
    });
}

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// Dark Mode
const toggle = document.getElementById('themeToggle');

toggle.addEventListener('click', () => {
    document.body.classList.toggle('light');

    toggle.textContent = 
        document.body.classList.contains('light') ? "🌞" : "🌙";
});
