// ===== HERO TYPED ROLE =====
function typeText(el, text, speed, callback) {
  let i = 0;
  el.textContent = '';
  function tick() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(tick, speed);
    } else if (callback) {
      callback();
    }
  }
  tick();
}

window.addEventListener('DOMContentLoaded', () => {
  const roleEl = document.getElementById('typedRole');
  if (roleEl) {
    const roles = ['Web Developer', 'CSE Student', 'Problem Solver'];
    let idx = 0;
    function cycle() {
      typeText(roleEl, roles[idx], 55, () => {
        setTimeout(() => {
          // erase
          let text = roleEl.textContent;
          const erase = setInterval(() => {
            text = text.slice(0, -1);
            roleEl.textContent = text;
            if (text.length === 0) {
              clearInterval(erase);
              idx = (idx + 1) % roles.length;
              setTimeout(cycle, 300);
            }
          }, 30);
        }, 1400);
      });
    }
    setTimeout(cycle, 500);
  }
});

// ===== NAV: scroll background + active link + mobile toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== SCROLL PROGRESS BAR =====
const progressFill = document.getElementById('progressFill');
function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressFill.style.width = pct + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// ===== SECTION REVEAL ON SCROLL =====
try {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => section.classList.add('reveal-init'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');

        // trigger stat counters once when about section appears
        if (entry.target.id === 'about') {
          animateStats();
        }
      }
    });
  }, { threshold: 0.15 });

  sections.forEach(section => revealObserver.observe(section));
} catch (err) {
  console.error('Section reveal animation failed, content remains visible:', err);
}

// ===== ANIMATED STAT COUNTERS =====
let statsAnimated = false;
function animateStats() {
  if (statsAnimated) return;
  statsAnimated = true;
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    let current = 0;
    const duration = 900;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;

    const counter = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target;
        clearInterval(counter);
      } else {
        el.textContent = Math.floor(current);
      }
    }, stepTime);
  });
}

// ===== CONTACT FORM (front-end only — wire up to a backend/Formspree later) =====
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = 'Please fill in all fields.';
    formStatus.style.color = '#E0524C';
    return;
  }

  // NOTE: This is a front-end-only placeholder.
  // To actually receive messages, connect this form to a service like
  // Formspree, EmailJS, or your own backend endpoint.
  formStatus.textContent = `Thanks ${name}, your message is ready to send — connect a backend to deliver it.`;
  formStatus.style.color = '#2D5BFF';
  contactForm.reset();
});

// ===== BACK TO TOP =====
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
