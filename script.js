// Create Stars
function createStars() {
  const stars = document.getElementById('stars');
  const count = 150;

  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    star.style.left = `${Math.random() * 100}vw`;
    star.style.top = `${Math.random() * 100}vh`;
    star.style.width = `${Math.random() * 3 + 0.5}px`;
    star.style.height = star.style.width;
    star.style.setProperty('--duration', `${Math.random() * 4 + 2}s`);
    stars.appendChild(star);
  }
}


// Mobile Menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
      navMenu.classList.remove('active');
    }
  });
});

// Fade-in on scroll
document.querySelectorAll('.section-title, .project-card, .skill-item')
  .forEach(el => {
    el.classList.add('fade-in');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.1 });
    obs.observe(el);
  });

// Initialize
window.addEventListener('load', () => {
  createStars();
});