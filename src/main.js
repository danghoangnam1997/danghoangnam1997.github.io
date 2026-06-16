import './style.css';

/* ========================================
   GAME ARTIST PORTFOLIO — Main JS
   Animations · Interactivity · Portfolio Data
   ======================================== */

// ─── Portfolio Data ─────────────────────────
const portfolioItems = [
  {
    id: 1,
    title: 'Lost Citadel',
    category: 'environment',
    description: 'A crumbling ancient fortress perched on volcanic cliffs — part of a fantasy RPG environment kit.',
    tags: ['Unreal Engine', 'Environment Art', 'Lighting'],
    color: '#7c5cff',
  },
  {
    id: 2,
    title: 'Neon Ronin',
    category: 'character',
    description: 'Cyberpunk samurai character design for a near-future action game. Fully rigged and game-ready.',
    tags: ['ZBrush', 'Character Design', 'Substance Painter'],
    color: '#ff6b9d',
  },
  {
    id: 3,
    title: 'Abyssal Depths',
    category: 'concept',
    description: 'Underwater concept art exploring bioluminescent cave systems for a survival exploration game.',
    tags: ['Photoshop', 'Concept Art', 'Mood Painting'],
    color: '#5ce1e6',
  },
  {
    id: 4,
    title: 'Starforge UI',
    category: 'ui',
    description: 'Complete game UI system for a sci-fi strategy game — menus, HUD, and inventory screens.',
    tags: ['Figma', 'Game UI', 'Icon Design'],
    color: '#ffd700',
  },
  {
    id: 5,
    title: 'Verdant Ruins',
    category: 'environment',
    description: 'Overgrown temple ruins reclaimed by nature — modular environment pieces for an open-world RPG.',
    tags: ['Blender', 'Environment Art', 'Foliage'],
    color: '#22c55e',
  },
  {
    id: 6,
    title: 'The Hollow Knight',
    category: 'character',
    description: 'Dark fantasy knight character sheet with full armor breakdown and material callouts.',
    tags: ['Photoshop', 'Character Sheet', 'Armor Design'],
    color: '#a855f7',
  },
  {
    id: 7,
    title: 'Skyward Ascent',
    category: 'concept',
    description: 'Vertical city concept — a civilization built into the side of an impossible mountain.',
    tags: ['Photoshop', 'World Building', 'Vista Painting'],
    color: '#f97316',
  },
  {
    id: 8,
    title: 'Mech Commander HUD',
    category: 'ui',
    description: 'In-cockpit HUD design for a mech combat simulator — holographic and diegetic interfaces.',
    tags: ['After Effects', 'HUD Design', 'Motion Graphics'],
    color: '#06b6d4',
  },
];

// ─── Generate gradient placeholder for portfolio cards ────────
function generateArtPlaceholder(item) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 440;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, item.color + '33');
  grad.addColorStop(0.5, item.color + '11');
  grad.addColorStop(1, '#0a0a0f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Decorative shapes
  ctx.globalAlpha = 0.08;
  for (let i = 0; i < 6; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const r = 40 + Math.random() * 120;
    const shapeGrad = ctx.createRadialGradient(x, y, 0, x, y, r);
    shapeGrad.addColorStop(0, item.color);
    shapeGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = shapeGrad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Grid lines
  ctx.globalAlpha = 0.03;
  ctx.strokeStyle = item.color;
  ctx.lineWidth = 1;
  for (let i = 0; i < canvas.width; i += 40) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, canvas.height);
    ctx.stroke();
  }
  for (let i = 0; i < canvas.height; i += 40) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(canvas.width, i);
    ctx.stroke();
  }

  // Center icon text
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = item.color;
  ctx.font = 'bold 64px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const icons = { environment: '🏔', character: '⚔', concept: '🎨', ui: '◈' };
  ctx.fillText(icons[item.category] || '◆', canvas.width / 2, canvas.height / 2);

  return canvas.toDataURL();
}

// ─── Render Portfolio Grid ─────────────────
function renderPortfolio(filter = 'all') {
  const grid = document.getElementById('portfolio-grid');
  grid.innerHTML = '';

  const items = filter === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === filter);

  items.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'portfolio-card fade-in';
    card.style.animationDelay = `${index * 0.08}s`;
    card.dataset.id = item.id;

    const imgSrc = generateArtPlaceholder(item);

    card.innerHTML = `
      <img class="portfolio-card__image" src="${imgSrc}" alt="${item.title}" loading="lazy" />
      <div class="portfolio-card__overlay">
        <span class="portfolio-card__category">${item.category}</span>
        <h3 class="portfolio-card__title">${item.title}</h3>
        <p class="portfolio-card__desc">${item.description}</p>
      </div>
      <div class="portfolio-card__expand">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
        </svg>
      </div>
    `;

    card.addEventListener('click', () => openLightbox(item, imgSrc));
    grid.appendChild(card);
  });
}

// ─── Portfolio Filters ─────────────────────
document.getElementById('portfolio-filters').addEventListener('click', (e) => {
  if (!e.target.classList.contains('filter-btn')) return;

  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');

  const filter = e.target.dataset.filter;
  renderPortfolio(filter);
});

// ─── Lightbox ──────────────────────────────
function openLightbox(item, imgSrc) {
  const lightbox = document.getElementById('lightbox');
  document.getElementById('lightbox-title').textContent = item.title;
  document.getElementById('lightbox-desc').textContent = item.description;

  const imageEl = document.getElementById('lightbox-image');
  imageEl.innerHTML = `<img src="${imgSrc}" alt="${item.title}" />`;

  const tagsEl = document.getElementById('lightbox-tags');
  tagsEl.innerHTML = item.tags.map(tag => `<span class="lightbox__tag">${tag}</span>`).join('');

  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
document.getElementById('lightbox').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ─── Navigation ────────────────────────────
const nav = document.getElementById('main-nav');
const hamburger = document.getElementById('nav-hamburger');
const mobileMenu = document.getElementById('mobile-menu');

// Scroll state
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// Hamburger toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav__link');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 200) {
      current = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.nav === current);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// ─── Scroll Reveal (IntersectionObserver) ──
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
);

revealElements.forEach(el => revealObserver.observe(el));

// ─── Animated Stat Counters ────────────────
const statNumbers = document.querySelectorAll('.stat-card__number[data-count]');

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

statNumbers.forEach(el => counterObserver.observe(el));

function animateCounter(el, target) {
  const duration = 1500;
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

// ─── Cursor Glow Effect ────────────────────
const cursorGlow = document.getElementById('cursor-glow');
let mouseX = 0, mouseY = 0;
let glowX = 0, glowY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorGlow.classList.add('active');
});

document.addEventListener('mouseleave', () => {
  cursorGlow.classList.remove('active');
});

function animateGlow() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  cursorGlow.style.left = glowX + 'px';
  cursorGlow.style.top = glowY + 'px';
  requestAnimationFrame(animateGlow);
}

animateGlow();

// ─── Hero Particles ────────────────────────
function createParticles() {
  const container = document.getElementById('hero-particles');
  const count = 40;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = 1 + Math.random() * 3;
    const x = Math.random() * 100;
    const duration = 8 + Math.random() * 15;
    const delay = Math.random() * 15;

    const colors = ['var(--accent-primary)', 'var(--accent-secondary)', 'var(--accent-warm)', 'rgba(255,255,255,0.5)'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      bottom: -10px;
      background: ${color};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      box-shadow: 0 0 ${size * 3}px ${color};
    `;

    container.appendChild(particle);
  }
}

createParticles();

// ─── Contact Form ──────────────────────────
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = document.getElementById('form-submit');
  const originalContent = btn.innerHTML;

  btn.innerHTML = `<span>Message Sent! ✨</span>`;
  btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
  btn.style.boxShadow = '0 4px 20px rgba(34, 197, 94, 0.3)';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalContent;
    btn.style.background = '';
    btn.style.boxShadow = '';
    btn.disabled = false;
    e.target.reset();
  }, 3000);
});

// ─── Smooth Scroll for anchor links ────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ─── Initialize ────────────────────────────
renderPortfolio();
updateActiveNav();
