// Mobile menu toggle
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('open');
});
// Smooth scroll for nav links
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.hash !== '') {
            e.preventDefault();
            const target = document.querySelector(this.hash);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
                navLinks.classList.remove('active');
                menuToggle.classList.remove('open');
            }
        }
    });
});
// Animate on scroll
const revealElements = document.querySelectorAll('.about-content, .dest-card, .gallery-grid img, .story, .contact-info');
function revealOnScroll() {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 60) {
            el.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
// Add visible class CSS
// .visible { opacity: 1; transform: none; transition: all 0.7s cubic-bezier(.4,2,.3,1); }
// Add initial state in CSS for fade/slide in
