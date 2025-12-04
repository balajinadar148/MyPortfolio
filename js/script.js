// Mobile nav toggle
const toggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Typing animation
const typingEl = document.querySelector('.typing');
const words = ['Developer', 'Designer', 'Freelancer', 'Innovator'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const word = words[wordIndex];
    typingEl.textContent = word.substring(0, charIndex);

    if (!isDeleting && charIndex < word.length) {
        charIndex++;
        setTimeout(type, 150);
    } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(type, 50);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 500);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Trigger typing
    type();

    // Animate hero text on load
    document.querySelectorAll('.fade-in').forEach((el, i) => {
        el.style.animationDelay = `${i * 0.4}s`;
        el.classList.add('fade-in');
    });
});

// Download CV
document.getElementById('downloadBtn').addEventListener('click', () => {
    window.open('C:\Users\SURYA PRAKASH\Desktop\MyPotfolio\assets\pdf\BalajisResume1.1.pdf', '_blank');
});

// Contact Form submit
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent.');
});
