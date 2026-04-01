/* ── Cursor glow ── */
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});

/* ── Navbar: scroll style + active link highlight ── */
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);

  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--white)' : '';
  });
});

/* ── Mobile menu ── */
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
function toggleMenu()  { document.getElementById('mobileMenu').classList.toggle('open'); }
function closeMenu()   { document.getElementById('mobileMenu').classList.remove('open'); }

/* ── Scroll reveal ── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── 3D tilt on cards ── */
document.querySelectorAll('.rule-card, .stat-card, .about-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2);
    const dy = (e.clientY - rect.top  - rect.height / 2) / (rect.height / 2);
    card.style.transform =
      `perspective(600px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) translateY(-10px) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ── Particle system ── */
const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');
let W, H;
const particles = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const COLORS = [
  'rgba(37,99,235,',
  'rgba(96,165,250,',
  'rgba(59,130,246,',
  'rgba(147,197,253,',
];

class Particle {
  constructor() { this.reset(); }

  reset() {
    this.x     = Math.random() * W;
    this.y     = Math.random() * H;
    this.r     = Math.random() * 2.5 + 0.5;
    this.vx    = (Math.random() - 0.5) * 0.4;
    this.vy    = (Math.random() - 0.5) * 0.4 - 0.08;
    this.col   = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.alpha = Math.random() * 0.55 + 0.1;
    this.life  = Math.random() * 300 + 200;
    this.age   = 0;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.age++;
    if (this.age > this.life || this.x < 0 || this.x > W || this.y < 0 || this.y > H) {
      this.reset();
    }
  }

  draw() {
    const fade = Math.sin((this.age / this.life) * Math.PI);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.col + (this.alpha * fade) + ')';
    ctx.fill();
  }
}

for (let i = 0; i < 100; i++) particles.push(new Particle());

(function animate() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
})();
