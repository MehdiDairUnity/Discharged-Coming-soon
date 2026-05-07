/* ============================================
   DISCHARGED — Interactive Scripts
   ============================================ */

// Wait for DOM
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  initPageLoader();
  initCustomCursor();
  initParticles();
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initRevealAnimations();
  initGallery();
  initChargeModeAnimation();
  initParallax();
});

/* ============================================
   Page Loader
   ============================================ */
function initPageLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  const fill = loader.querySelector('.loader-fill');
  if (fill) {
    fill.style.animation = 'loaderFill 2s ease-in-out forwards';
  }

  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    // Trigger hero animations
    setTimeout(() => {
      document.querySelectorAll('.hero-section .reveal-up, .hero-section .reveal-left, .hero-section .reveal-right').forEach(el => {
        el.classList.add('revealed');
      });
    }, 300);
  }, 2400);
}

/* ============================================
   Custom Cursor
   ============================================ */
function initCustomCursor() {
  const dot = document.getElementById('custom-cursor');
  const glow = document.getElementById('cursor-glow');
  if (!dot || !glow) return;

  // Disable on touch devices
  if ('ontouchstart' in window) {
    dot.style.display = 'none';
    glow.style.display = 'none';
    document.body.style.cursor = 'auto';
    return;
  }

  let mouseX = 0, mouseY = 0;
  let dotX = 0, dotY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animate() {
    dotX += (mouseX - dotX) * 0.35;
    dotY += (mouseY - dotY) * 0.35;
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;

    dot.style.left = dotX + 'px';
    dot.style.top = dotY + 'px';
    glow.style.left = glowX + 'px';
    glow.style.top = glowY + 'px';

    requestAnimationFrame(animate);
  }
  animate();

  // Hover effects on interactive elements
  const interactives = document.querySelectorAll('a, button, input, .gallery-item, .feature-card, .world-card, .feature-block');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      glow.style.width = '60px';
      glow.style.height = '60px';
      glow.style.borderColor = 'rgba(255, 122, 0, 0.6)';
      dot.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
      glow.style.width = '40px';
      glow.style.height = '40px';
      glow.style.borderColor = 'rgba(255, 122, 0, 0.3)';
      dot.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });
}

/* ============================================
   Particle System
   ============================================ */
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  const particles = [];
  const PARTICLE_COUNT = 60;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#ff7a00', '#5cff00', '#00aeff', '#ffd500'];

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3 - 0.1;
      this.size = Math.random() * 2 + 0.5;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = Math.random() * 0.5 + 0.1;
      this.life = Math.random() * 200 + 100;
      this.maxLife = this.life;
      this.pulse = Math.random() * Math.PI * 2;
      this.pulseSpeed = Math.random() * 0.02 + 0.01;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life--;
      this.pulse += this.pulseSpeed;

      if (this.life <= 0 || this.x < -10 || this.x > width + 10 || this.y < -10 || this.y > height + 10) {
        this.reset();
        this.y = height + 5;
        this.vy = -(Math.random() * 0.5 + 0.2);
      }
    }

    draw() {
      const lifeRatio = this.life / this.maxLife;
      const a = this.alpha * lifeRatio * (0.5 + 0.5 * Math.sin(this.pulse));
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = a;
      ctx.fill();

      // Glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = a * 0.15;
      ctx.fill();

      ctx.globalAlpha = 1;
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(loop);
  }
  loop();
}

/* ============================================
   Navbar
   ============================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 150;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
}

/* ============================================
   Mobile Menu
   ============================================ */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
    const spans = toggle.querySelectorAll('span');
    if (menu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '1';
      spans[2].style.transform = '';
    }
  });

  // Close on link click
  menu.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      const spans = toggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '1';
      spans[2].style.transform = '';
    });
  });
}

/* ============================================
   Smooth Scroll
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 60;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ============================================
   Reveal Animations (Intersection Observer)
   ============================================ */
function initRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger delay
        const delay = entry.target.style.getPropertyValue('--delay') || '0s';
        entry.target.style.transitionDelay = delay;
        entry.target.classList.add('revealed');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });
}

/* ============================================
   Gallery / Carousel
   ============================================ */
function initGallery() {
  const track = document.getElementById('gallery-track');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');
  const dotsContainer = document.getElementById('gallery-dots');

  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  const items = track.querySelectorAll('.gallery-item');
  let currentIndex = 0;
  let itemsPerView = getItemsPerView();

  function getItemsPerView() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 2;
  }

  function getTotalPages() {
    return Math.max(1, Math.ceil(items.length / itemsPerView));
  }

  function createDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < getTotalPages(); i++) {
      const dot = document.createElement('div');
      dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goTo(index) {
    const maxIndex = getTotalPages() - 1;
    currentIndex = Math.max(0, Math.min(index, maxIndex));

    const itemWidth = items[0].offsetWidth + 24; // gap
    const offset = currentIndex * itemsPerView * itemWidth;
    track.style.transform = `translateX(-${offset}px)`;

    // Update dots
    dotsContainer.querySelectorAll('.gallery-dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentIndex);
    });
  }

  prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

  // Touch/drag support
  let startX = 0;
  let isDragging = false;

  track.addEventListener('mousedown', e => {
    startX = e.clientX;
    isDragging = true;
    track.style.transition = 'none';
  });

  track.addEventListener('mousemove', e => {
    if (!isDragging) return;
    const diff = e.clientX - startX;
    track.style.transform = `translateX(${diff - currentIndex * itemsPerView * (items[0].offsetWidth + 24)}px)`;
  });

  track.addEventListener('mouseup', e => {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = '';
    const diff = e.clientX - startX;
    if (diff > 50) goTo(currentIndex - 1);
    else if (diff < -50) goTo(currentIndex + 1);
    else goTo(currentIndex);
  });

  track.addEventListener('mouseleave', () => {
    if (isDragging) {
      isDragging = false;
      track.style.transition = '';
      goTo(currentIndex);
    }
  });

  // Touch events
  let touchStartX = 0;
  track.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 50) goTo(currentIndex - 1);
    else if (diff < -50) goTo(currentIndex + 1);
  });

  // Resize handler
  window.addEventListener('resize', () => {
    itemsPerView = getItemsPerView();
    createDots();
    goTo(0);
  });

  createDots();
}

/* ============================================
   Charge Mode Animation
   ============================================ */
function initChargeModeAnimation() {
  const energyFill = document.getElementById('energy-fill');
  const stages = document.querySelectorAll('.stage');
  
  if (!energyFill || stages.length === 0) return;

  let phase = 0;
  const phases = [
    { width: '70%', active: 0, classList: '' },
    { width: '20%', active: 1, classList: '' },
    { width: '50%', active: 2, classList: 'stage-charge' },
    { width: '100%', active: 3, classList: 'stage-overcharge' }
  ];

  function setPhase(index) {
    const p = phases[index];
    energyFill.style.width = p.width;

    stages.forEach((s, i) => {
      s.classList.remove('active', 'stage-charge', 'stage-overcharge');
      if (i === p.active) {
        s.classList.add('active');
        if (p.classList) s.classList.add(p.classList);
      }
    });
  }

  // Use IntersectionObserver to only animate when visible
  const chargeSection = document.getElementById('chargemode');
  let isVisible = false;
  let animInterval = null;

  function startAnimation() {
    if (animInterval) return;
    phase = 0;
    setPhase(0);
    animInterval = setInterval(() => {
      phase = (phase + 1) % phases.length;
      setPhase(phase);
    }, 2000);
  }

  function stopAnimation() {
    if (animInterval) {
      clearInterval(animInterval);
      animInterval = null;
    }
  }

  if (chargeSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          isVisible = true;
          startAnimation();
        } else {
          isVisible = false;
          stopAnimation();
        }
      });
    }, { threshold: 0.2 });
    observer.observe(chargeSection);
  }
}

/* ============================================
   Parallax
   ============================================ */
function initParallax() {
  const elements = document.querySelectorAll('[data-parallax]');
  if (elements.length === 0) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    elements.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.1;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + scrollY - window.innerHeight / 2) * speed;
      el.style.transform = `translateY(${offset}px)`;
    });
  });

  // Apply parallax to hero background effects
  const heroEffects = document.querySelector('.hero-bg-effects');
  if (heroEffects) {
    heroEffects.dataset.parallax = '0.15';
    heroEffects.setAttribute('data-parallax', '0.15');
  }
}

/* ============================================
   Electric Spark Effect on Buttons
   ============================================ */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-arcade');
  if (!btn) return;

  for (let i = 0; i < 6; i++) {
    const spark = document.createElement('div');
    spark.className = 'spark';
    spark.style.left = e.clientX + (Math.random() - 0.5) * 30 + 'px';
    spark.style.top = e.clientY + (Math.random() - 0.5) * 30 + 'px';
    const colors = ['#ff7a00', '#5cff00', '#00aeff', '#ffd500'];
    spark.style.background = colors[Math.floor(Math.random() * colors.length)];
    spark.style.boxShadow = `0 0 4px ${spark.style.background}`;
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 1500);
  }
});

/* ============================================
   Title Flicker Effect
   ============================================ */
(function titleFlicker() {
  const title = document.querySelector('.title-glitch');
  if (!title) return;

  function flicker() {
    title.style.opacity = '0.85';
    setTimeout(() => {
      title.style.opacity = '1';
    }, 50);
    setTimeout(() => {
      title.style.opacity = '0.9';
    }, 100);
    setTimeout(() => {
      title.style.opacity = '1';
    }, 150);

    // Random next flicker
    const next = Math.random() * 8000 + 4000;
    setTimeout(flicker, next);
  }

  setTimeout(flicker, 3000);
})();

/* ============================================
   Newsletter Form
   ============================================ */
document.addEventListener('submit', (e) => {
  const form = e.target.closest('.newsletter-form');
  if (!form) return;
  e.preventDefault();

  const input = form.querySelector('.newsletter-input');
  const btn = form.querySelector('.newsletter-btn');

  if (input && input.value) {
    btn.textContent = 'SUBSCRIBED ✓';
    btn.style.background = '#00aeff';
    input.value = '';

    setTimeout(() => {
      btn.textContent = 'SUBSCRIBE ⚡';
      btn.style.background = '';
    }, 3000);
  }
});