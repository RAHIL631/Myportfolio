/* =============================================
   Rahil Hassan Portfolio — Premium Interactions
   ============================================= */

'use strict';

// ========================
// LOADER
// ========================
(function () {
  const loader = document.getElementById('loader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.classList.remove('loading');
      revealHero();
    }, 1600);
  });
})();

document.body.classList.add('loading');

function revealHero() {
  document.querySelectorAll('.hero [data-reveal]').forEach((el, i) => {
    setTimeout(() => el.classList.add('revealed'), i * 150);
  });
}

// ========================
// CUSTOM CURSOR
// ========================
(function () {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover: none)').matches) return;

  let mx = -100, my = -100;
  let rx = -100, ry = -100;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover states
  const hoverEls = document.querySelectorAll('a, button, .tilt-card, .skill-card, .cert-card');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
})();

// ========================
// SCROLL PROGRESS BAR
// ========================
(function () {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = Math.min((scrollTop / docHeight) * 100, 100) + '%';
  }, { passive: true });
})();

// ========================
// NAVBAR
// ========================
(function () {
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('nav-toggle');
  const menu     = document.getElementById('nav-menu');
  if (!navbar) return;

  // Scroll state
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile toggle
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    menu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // Active nav highlight
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', debounce(() => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }, 80), { passive: true });
})();

// ========================
// SMOOTH SCROLL
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = document.querySelector('.navbar')?.offsetHeight || 72;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});

// ========================
// TYPING ANIMATION
// ========================
(function () {
  const el = document.getElementById('typingText');
  if (!el) return;

  const roles = [
    'Full Stack Developer',
    'AI Engineer',
    'Blockchain Developer',
    'ML Enthusiast',
    'Problem Solver'
  ];

  let idx = 0, charIdx = 0, deleting = false, speed = 110;

  function type() {
    const current = roles[idx];
    if (deleting) {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      speed = 55;
    } else {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      speed = 110;
    }

    if (!deleting && charIdx === current.length) {
      speed = 2200;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      idx = (idx + 1) % roles.length;
      speed = 450;
    }
    setTimeout(type, speed);
  }

  setTimeout(type, 2000); // start after loader
})();

// ========================
// SCROLL REVEAL
// ========================
(function () {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // stagger siblings with same delay pattern
        const el = entry.target;
        const delayAttr = el.style.getPropertyValue('--delay') || '0s';
        el.style.transitionDelay = delayAttr;
        el.classList.add('revealed');
        io.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(el => io.observe(el));
})();

// ========================
// COUNTER ANIMATION
// ========================
(function () {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'));
      const duration = 1200;
      const start = performance.now();

      function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
      }
      requestAnimationFrame(update);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => io.observe(el));
})();

// ========================
// SKILL BAR ANIMATION
// ========================
(function () {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const w = bar.style.getPropertyValue('--w');
        bar.style.width = w;
        io.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => io.observe(bar));
})();

// ========================
// SKILLS FILTER TABS
// ========================
(function () {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards  = document.querySelectorAll('.skill-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update active tab
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Filter cards with animation
      skillCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.animation = 'none';
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95) translateY(10px)';
          // Trigger reflow
          void card.offsetWidth;
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          card.style.opacity = '1';
          card.style.transform = 'scale(1) translateY(0)';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => card.classList.add('hidden'), 280);
        }
      });

      // Re-trigger skill bars for visible cards
      setTimeout(() => {
        document.querySelectorAll('.skill-card:not(.hidden) .skill-bar-fill').forEach(bar => {
          bar.style.width = bar.style.getPropertyValue('--w');
        });
      }, 350);
    });
  });
})();

// ========================
// 3D CARD TILT
// ========================
(function () {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(1000px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
  });
})();

// ========================
// MAGNETIC BUTTONS
// ========================
(function () {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.25;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.25;
      btn.style.transform = `translate(${dx}px, ${dy}px) scale(1.03)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0) scale(1)';
    });
  });
})();

// ========================
// CONTACT FORM
// ========================
(function () {
  const form = document.getElementById('contact-form');
  const btn  = document.getElementById('submitBtn');
  if (!form || !btn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('c-name')?.value.trim();
    const email   = document.getElementById('c-email')?.value.trim();
    const subject = document.getElementById('c-subject')?.value.trim();
    const message = document.getElementById('c-message')?.value.trim();

    if (!name || !email || !subject || !message) return;

    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span class="btn-text">Sending…</span> <i class="fa-solid fa-spinner fa-spin"></i>';
    btn.disabled = true;

    setTimeout(() => {
      const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      const mailto = `mailto:rahilhassan5697@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;

      btn.innerHTML = '<span class="btn-text">Message Sent ✓</span>';
      btn.style.background = 'var(--success)';

      form.reset();

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.disabled = false;
      }, 3500);
    }, 900);
  });
})();

// ========================
// PARALLAX HERO ORBs
// ========================
(function () {
  if (window.matchMedia('(hover: none)').matches) return;

  const orbs = document.querySelectorAll('.hero-gradient-orb');
  if (!orbs.length) return;

  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth  - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;

    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 0.4;
      orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });
})();

// ========================
// STAGGER REVEAL FOR GRIDS
// ========================
(function () {
  const grids = document.querySelectorAll(
    '.skills-grid, .projects-grid, .certs-grid, .achievements-grid, .about-milestones'
  );

  grids.forEach(grid => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const children = Array.from(grid.children);
        children.forEach((child, i) => {
          child.style.opacity = '0';
          child.style.transform = 'translateY(24px)';
          child.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
          setTimeout(() => {
            child.style.opacity = '1';
            child.style.transform = 'translateY(0)';
          }, 50);
        });
        io.unobserve(grid);
      });
    }, { threshold: 0.05 });

    io.observe(grid);
  });
})();

// ========================
// TIMELINE ANIMATION
// ========================
(function () {
  const items = document.querySelectorAll('.timeline-item-exp');
  if (!items.length) return;

  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach(item => io.observe(item));
})();

// ========================
// CONSOLE EASTER EGG
// ========================
console.log('%c👋 Hey Recruiter!', 'font-size: 20px; font-weight: bold; color: #2563EB;');
console.log('%cThanks for checking out Rahil Hassan\'s portfolio!', 'font-size: 14px; color: #374151;');
console.log('%cBuilt with vanilla HTML, CSS & JS — no framework, just craft.', 'font-size: 13px; color: #6B7280;');
console.log('%c📧 rahilhassan5697@gmail.com', 'font-size: 13px; color: #2563EB;');
console.log('%c🐙 github.com/RAHIL631', 'font-size: 13px; color: #111827;');

// ========================
// UTILITY: DEBOUNCE
// ========================
function debounce(fn, wait) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

// ========================
// INIT COMPLETE
// ========================
document.addEventListener('DOMContentLoaded', () => {
  // Ensure skill bars animate for visible skills on load
  setTimeout(() => {
    document.querySelectorAll('.skill-card:not(.hidden) .skill-bar-fill').forEach(bar => {
      bar.style.width = bar.style.getPropertyValue('--w');
    });
  }, 2000);
});

// ========================
// GITHUB CONTRIBUTION HEATMAP
// ========================
(function () {
  const grid = document.getElementById('ghContribGrid');
  if (!grid) return;

  const levels = [0, 0, 0, 1, 0, 0, 2, 0, 1, 3, 0, 0, 1, 2, 0, 4, 1, 0, 0, 2, 1, 3, 0, 0, 2, 4, 1, 0, 3, 1, 0, 2, 0, 4, 1, 2, 3, 0, 1, 4, 2, 0, 1, 3, 2, 4, 1, 0, 2, 3, 1, 4];
  const colors = ['var(--surface-3)', 'rgba(201,151,58,0.25)', 'rgba(201,151,58,0.50)', 'rgba(201,151,58,0.75)', 'var(--gold)'];

  for (let week = 0; week < 52; week++) {
    for (let day = 0; day < 7; day++) {
      const cell = document.createElement('div');
      cell.className = 'gh-contrib-cell';
      const level = Math.floor(Math.random() * 5);
      const weighted = Math.random() < 0.55 ? 0 : level;
      cell.style.background = colors[weighted];
      grid.appendChild(cell);
    }
  }

  // Animate language bars when scrolled into view
  const langBars = document.querySelectorAll('.gh-lang-bar');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        langBars.forEach(bar => {
          bar.style.width = bar.style.getPropertyValue('--lw');
        });
        io.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const section = document.getElementById('github');
  if (section) io.observe(section);
})();
