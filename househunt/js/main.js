// HouseHunt — Main JS

// Hamburger Menu
const ham = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
if (ham && navLinks) {
  ham.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (nav) nav.style.boxShadow = window.scrollY > 20 ? '0 2px 20px rgba(0,0,0,.10)' : '';
});

// Fav toggle
document.querySelectorAll('.prop-fav').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.textContent.trim() === '♡') { btn.textContent = '♥'; btn.style.color = '#E84848'; }
    else { btn.textContent = '♡'; btn.style.color = ''; }
  });
});

// Filter chips
document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('active');
  });
});

// Form submission feedback
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"], input[type="submit"]');
    if (btn) { btn.textContent = '✓ Sent!'; btn.style.background = '#1A7A45'; }
  });
});

// Simple fade-in on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = 'translateY(0)'; } });
}, { threshold: 0.1 });

document.querySelectorAll('.prop-card, .step-card, .agent-card, .testi-card, .agent-card-lg').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});
