// Dark/Light toggle
const toggleBtn = document.getElementById('toggle-theme');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  if(document.body.classList.contains('light-mode')){
    document.body.style.background = '#f1f5f9';
    document.body.style.color = '#0f172a';
  } else {
    document.body.style.background = '#0f172a';
    document.body.style.color = '#e5e7eb';
  }
});

// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
  anchor.addEventListener('click', function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior:'smooth'
    });
    if(navLinks.classList.contains('show')) navLinks.classList.remove('show');
  });
});

// ----------------------
// ScrollReveal Animations
// ----------------------
ScrollReveal().reveal('header', { origin: 'top', distance: '50px', duration: 1000, delay: 200 });
ScrollReveal().reveal('.about', { origin: 'left', distance: '50px', duration: 1000, delay: 200 });
ScrollReveal().reveal('.skills', { origin: 'bottom', distance: '50px', duration: 1000, delay: 200, interval: 200 });
ScrollReveal().reveal('.projects .project', { origin: 'bottom', distance: '50px', duration: 1000, delay: 200, interval: 200 });
ScrollReveal().reveal('.contact', { origin: 'right', distance: '50px', duration: 1000, delay: 200 });
ScrollReveal().reveal('footer', { origin: 'bottom', distance: '20px', duration: 800, delay: 100 });
// ----------------------
// tsParticles Animation
// ----------------------
tsParticles.load("particles-js", {
  particles: {
    number: { value: 60 },
    color: { value: "#38bdf8" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: { min: 1, max: 4 } },
    move: { enable: true, speed: 1, direction: "none", outMode: "out" }
  },
  interactivity: {
    events: { onhover: { enable: true, mode: "repulse" } }
  },
  detectRetina: true
});
// Back to Top Button
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

