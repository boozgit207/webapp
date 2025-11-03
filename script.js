// ========== THEME (light by default) ==========
const htmlRoot = document.documentElement;
const body = document.body;
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

// Init theme: prefer stored choice else light
const stored = localStorage.getItem('site-theme');
const initial = stored || 'light';
setTheme(initial);

function setTheme(name) {
  body.setAttribute('data-theme', name);
  body.dataset.theme = name;
  if (name === 'dark') {
    themeIcon.className = 'fa-solid fa-sun';
  } else {
    themeIcon.className = 'fa-regular fa-moon';
  }
  localStorage.setItem('site-theme', name);
}
themeToggle.addEventListener('click', () => {
  const next = body.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
});

// ========== PROGRESS BARS ANIMATION ON SCROLL ==========
const progressBars = document.querySelectorAll('.skill-progress');

function animateProgress() {
  progressBars.forEach(bar => {
    const target = parseInt(bar.getAttribute('data-target') || '0', 10);
    // already animated?
    if (bar.dataset.animated === 'true') return;
    // check visibility
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      bar.style.width = target + '%';
      bar.dataset.animated = 'true';
      // update the percent text just after anim
      const percentEl = bar.closest('.skill-card').querySelector('.percent');
      if (percentEl) percentEl.textContent = target + '%';
    }
  });
}

// initial check + on scroll
window.addEventListener('scroll', animateProgress);
window.addEventListener('load', () => {
  // if stored theme present, reapply to body attribute (keeps classes consistent)
  const st = localStorage.getItem('site-theme') || 'light';
  setTheme(st);
  animateProgress();
});

// ========== SIMPLE CONTACT FORM (client-only) ==========
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name').value || 'ami';
    const email = document.getElementById('email').value || '';
    alert(`Merci ${name} — ton message a été reçu. Je te contacterai bientôt à ${email}.`);
    form.reset();
  });
}

// ========== SMOOTH NAV LINK SCROLL OFFSET (header height) ==========
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    const id = this.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
