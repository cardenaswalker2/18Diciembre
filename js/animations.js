/**
 * Animaciones sutiles:
 * - Partículas doradas y nieve ligera en Canvas (optimizado y respetuoso de prefers-reduced-motion)
 * - Aparición progresiva al hacer scroll (IntersectionObserver)
 * - Barra de progreso de lectura
 * - Navegación de capítulos y botón volver arriba
 */

export function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initAmbientParticles(prefersReducedMotion);
  initScrollReveal(prefersReducedMotion);
  initReadingProgress();
  initChapterNavigation();
  initBackToTop();
}

export function init3DTilt(prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  if (prefersReducedMotion) return;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (!isFinePointer) return;

  const targets = document.querySelectorAll('.welcome-envelope, .note-envelope');
  targets.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      if (el.classList.contains('is-open')) {
        el.style.transform = '';
        return;
      }
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = x * 14;
      const rotateX = -y * 12;
      el.style.transform = `translateY(-5px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

function initAmbientParticles(prefersReducedMotion) {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let animationId = null;

  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 24 : 42;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  const particles = Array.from({ length: particleCount }, (_, idx) => {
    const isGold = idx % 3 === 0;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: isGold ? Math.random() * 1.8 + 0.8 : Math.random() * 2.1 + 0.9,
      vy: Math.random() * 0.35 + 0.16,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.45 + 0.2,
      isGold
    };
  });

  const render = () => {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.y += p.vy;
      p.x += p.vx;

      if (p.y > height + 10) {
        p.y = -10;
        p.x = Math.random() * width;
      }
      if (p.x > width + 10) p.x = -10;
      if (p.x < -10) p.x = width + 10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.isGold
        ? `rgba(216, 193, 154, ${p.alpha})`
        : `rgba(255, 253, 248, ${p.alpha * 0.75})`;
      ctx.fill();
    }

    animationId = requestAnimationFrame(render);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    } else if (!document.hidden && !animationId) {
      render();
    }
  });

  render();
}

function initScrollReveal(prefersReducedMotion) {
  const elements = document.querySelectorAll('.reveal-up');
  if (!elements.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  elements.forEach((el) => observer.observe(el));
}

function initReadingProgress() {
  const bar = document.getElementById('reading-progress-bar');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    bar.style.width = `${progress}%`;
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initChapterNavigation() {
  const dots = Array.from(document.querySelectorAll('.chapter-nav__dot'));
  if (!dots.length || !('IntersectionObserver' in window)) return;

  const map = new Map();
  dots.forEach((dot) => {
    const targetId = dot.getAttribute('href')?.replace('#', '');
    const section = targetId ? document.getElementById(targetId) : null;
    if (section) {
      map.set(section, dot);
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          dots.forEach((d) => d.classList.remove('is-active'));
          const activeDot = map.get(entry.target);
          if (activeDot) activeDot.classList.add('is-active');
        }
      });
    },
    { threshold: 0.38 }
  );

  map.forEach((_, section) => observer.observe(section));
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const toggleVisibility = () => {
    const show = window.scrollY > 520;
    btn.hidden = !show;
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
