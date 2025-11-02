// Create particles
function createParticles() {
    const particles = document.getElementById('particles');
    if (!particles) return;

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particles.appendChild(particle);
    }
}

// Show section function
function showSection(sectionId) {
    document.querySelectorAll('section').forEach(section => {
        section.classList.remove('active');
    });
    const target = document.getElementById(sectionId);
    if (target) target.classList.add('active');
}

// Initialize particles and slide-in profile image on load
window.addEventListener('load', () => {
    createParticles();
    const pic = document.querySelector('.profile-image-container');
    if (pic) {
        // small timeout to ensure CSS transition runs after paint
        setTimeout(() => pic.classList.add('enter'), 80);
    }
});