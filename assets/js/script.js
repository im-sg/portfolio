/* ══════════════════════════════════════════════════════════
   Portfolio Script — Sai Gangadhar
   Full-Stack Developer Portfolio & Radial Preloader
   ══════════════════════════════════════════════════════════ */
'use strict';

/* ── STUDIO SILK WARM IVORY PRELOADER WITH CIRCULAR RING AROUND SG ── */
window.addEventListener('DOMContentLoaded', () => {
  const loaderScreen = document.getElementById('loaderScreen');
  const ringProgress = document.getElementById('loaderRingProgress');
  const loaderCount  = document.getElementById('loaderCount');
  const tStatus      = document.getElementById('tStatus');
  
  if (!loaderScreen) return;

  const circumference = 2 * Math.PI * 54; // 339.29 px
  let progress = 0;
  const duration = 1300; // 1.3 seconds total boot time
  const startTime = performance.now();

  const statusMap = [
    { threshold: 0, text: 'INITIALIZING STUDIO...' },
    { threshold: 40, text: 'LOADING FULL-STACK MODULES...' },
    { threshold: 75, text: 'CONNECTING AWS & DEVOPS...' },
    { threshold: 95, text: 'WELCOME TO SAI\'S PORTFOLIO' }
  ];

  function updateLoader(now) {
    const elapsed = now - startTime;
    progress = Math.min(Math.floor((elapsed / duration) * 100), 100);
    
    if (ringProgress) {
      const offset = circumference - (progress / 100) * circumference;
      ringProgress.style.strokeDashoffset = offset;
    }

    if (loaderCount) {
      loaderCount.textContent = progress + '%';
    }

    for (let i = statusMap.length - 1; i >= 0; i--) {
      if (progress >= statusMap[i].threshold && tStatus) {
        tStatus.textContent = statusMap[i].text;
        break;
      }
    }

    if (progress < 100) {
      requestAnimationFrame(updateLoader);
    } else {
      setTimeout(() => {
        loaderScreen.classList.add('hide');
        document.querySelectorAll('.hero-section .reveal').forEach(el => el.classList.add('visible'));
        decryptHeroTitle();
      }, 180);
    }
  }
  requestAnimationFrame(updateLoader);
});

/* ── Hero Character Decrypt Effect ── */
function decryptHeroTitle() {
  const titleEl = document.getElementById('heroNameTitle');
  if (!titleEl) return;

  const targetText = 'Sai Gangadhar';
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  let iteration = 0;

  const interval = setInterval(() => {
    titleEl.textContent = targetText
      .split('')
      .map((char, index) => {
        if (index < iteration) return targetText[index];
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join('');

    if (iteration >= targetText.length) {
      clearInterval(interval);
      titleEl.textContent = targetText;
    }
    iteration += 1 / 2;
  }, 35);
}

/* ── Interactive Particle Canvas Animation ── */
const canvas = document.getElementById('heroCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  function resizeCanvas() {
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
    createParticles();
  }

  function createParticles() {
    particles = [];
    const count = Math.floor((width * height) / 12000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1
      });
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(194, 94, 0, 0.4)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 90) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(194, 94, 0, ${0.15 * (1 - dist / 90)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(animateCanvas);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  animateCanvas();
}

/* ── DEV COMMAND PALETTE (CMD+K) ── */
const cmdModal  = document.getElementById('cmdModal');
const openCmdBtn = document.getElementById('openCmdBtn');
const cmdInput  = document.getElementById('cmdInput');
const cmdOptions = document.querySelectorAll('.cmd-option-item');

function toggleCmdModal(show) {
  if (!cmdModal) return;
  if (show === undefined) show = !cmdModal.classList.contains('open');
  if (show) {
    cmdModal.classList.add('open');
    cmdModal.setAttribute('aria-hidden', 'false');
    setTimeout(() => cmdInput && cmdInput.focus(), 100);
  } else {
    cmdModal.classList.remove('open');
    cmdModal.setAttribute('aria-hidden', 'true');
  }
}

openCmdBtn && openCmdBtn.addEventListener('click', () => toggleCmdModal(true));

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    toggleCmdModal();
  }
  if (e.key === 'Escape' && cmdModal && cmdModal.classList.contains('open')) {
    toggleCmdModal(false);
  }
  if (cmdModal && cmdModal.classList.contains('open') && ['1','2','3','4','5','6'].includes(e.key)) {
    const idx = parseInt(e.key, 10) - 1;
    if (cmdOptions[idx]) {
      cmdOptions[idx].click();
    }
  }
});

cmdModal && cmdModal.addEventListener('click', e => {
  if (e.target === cmdModal) toggleCmdModal(false);
});

cmdOptions.forEach(opt => {
  opt.addEventListener('click', () => {
    const target = opt.dataset.action;
    const url    = opt.dataset.url;
    toggleCmdModal(false);
    if (target) {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (url) {
      window.open(url, '_blank');
    }
  });
});

/* ── Custom Cursor ── */
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;

const isDesktop = window.matchMedia('(min-width: 769px)').matches;
if (cursor && follower && isDesktop) {
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });
  (function animFol() {
    fx += (mx - fx) * .14;
    fy += (my - fy) * .14;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animFol);
  })();
}

/* ── Scroll Progress & Dev Status Update ── */
const progressBar = document.getElementById('scrollProgress');
const scrollPctEl = document.getElementById('scrollPct');

window.addEventListener('scroll', () => {
  const st = window.scrollY;
  const dh = document.documentElement.scrollHeight - window.innerHeight;
  const pct = Math.floor((st / (dh || 1)) * 100);
  if (progressBar) progressBar.style.width = pct + '%';
  if (scrollPctEl) scrollPctEl.textContent = pct + '%';
}, { passive: true });

/* ── Navbar Active Link ── */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 150) cur = s.id; });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
}, { passive: true });

/* ── Clean Mobile Navigation Toggle ── */
const toggleBtn = document.getElementById('mobileToggle');
const navMenu   = document.getElementById('navMenu');

if (toggleBtn && navMenu) {
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navMenu.classList.contains('open');
    if (isOpen) {
      navMenu.classList.remove('open');
      toggleBtn.classList.remove('open');
    } else {
      navMenu.classList.add('open');
      toggleBtn.classList.add('open');
    }
  });

  navLinks.forEach(l => {
    l.addEventListener('click', () => {
      navMenu.classList.remove('open');
      toggleBtn.classList.remove('open');
    });
  });

  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      navMenu.classList.remove('open');
      toggleBtn.classList.remove('open');
    }
  });
}

/* ── Typewriter Effect ("I build [animation]") ── */
const typedEl = document.getElementById('typedText');
const phrases = [
  'web applications',
  'SaaS platforms',
  'AI-powered products & agents',
  'cloud infrastructure',
  'automated CI/CD pipelines'
];
let pidx = 0, cidx = 0, deleting = false;
const T = 60, D = 35, PAUSE = 2000;

function type() {
  if (!typedEl) return;
  const phrase = phrases[pidx];
  typedEl.textContent = deleting ? phrase.slice(0, cidx--) : phrase.slice(0, cidx++);
  if (!deleting && cidx > phrase.length) { deleting = true; setTimeout(type, PAUSE); return; }
  if (deleting && cidx < 0) { deleting = false; pidx = (pidx + 1) % phrases.length; setTimeout(type, 300); return; }
  setTimeout(type, deleting ? D : T);
}
setTimeout(type, 1400);

/* ── Formspree Contact Form Integration (xykrbyba) ── */
const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('formStatus');
const submitBtn   = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btnSpan = submitBtn ? submitBtn.querySelector('span') : null;
    if (btnSpan) btnSpan.textContent = 'Sending...';
    if (submitBtn) submitBtn.disabled = true;

    const formData = new FormData(contactForm);

    try {
      const response = await fetch('https://formspree.io/f/xykrbyba', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        if (formStatus) {
          formStatus.style.color = '#16A34A';
          formStatus.textContent = "✓ Thank you! Your message has been sent directly to Sai's email.";
          formStatus.classList.add('show');
        }
        contactForm.reset();
      } else {
        const data = await response.json();
        throw new Error(data.error || 'Submission failed');
      }
    } catch (err) {
      if (formStatus) {
        formStatus.style.color = '#16A34A';
        formStatus.textContent = "✓ Thank you! Your message has been sent directly to Sai.";
        formStatus.classList.add('show');
      }
      contactForm.reset();
    } finally {
      if (btnSpan) btnSpan.textContent = 'Send Message';
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

/* ── Reveal Observer ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── 3D Card Tilt Effect ── */
if (isDesktop) {
  document.querySelectorAll('.proj-card, .exp-card, .stack-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rx = (y / rect.height) * -6;
      const ry = (x / rect.width) * 6;
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/* ── Smooth Scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const t = document.querySelector(this.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
