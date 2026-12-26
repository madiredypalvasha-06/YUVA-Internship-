const root = document.documentElement;
const header = document.getElementById('site-header');
const themeToggle = document.getElementById('theme-toggle');
const themeLabel = themeToggle.querySelector('.theme-label');
const themeColor = document.querySelector('meta[name="theme-color"]');
const backToTop = document.getElementById('back-to-top');
const form = document.getElementById('contact-form');
const formError = document.getElementById('form-error');
const formStatus = document.getElementById('form-status');
const emailField = document.getElementById('email');

function applyTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  themeToggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeLabel.textContent = dark ? 'Dark' : 'Light';
  themeColor.setAttribute('content', dark ? '#161815' : '#f6f3ee');
  try { localStorage.setItem('portfolio-theme', theme); } catch (e) {}
}

const savedTheme = (() => {
  try { return localStorage.getItem('portfolio-theme'); } catch (e) { return null; }
})();
applyTheme(savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});

function updateScrollUI() {
  header.classList.toggle('scrolled', window.scrollY > 20);
  backToTop.classList.toggle('visible', window.scrollY > 400);
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
function closeMenu() {
  navLinks.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
}
toggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

function showError(message, field) {
  formError.textContent = message;
  formError.hidden = false;
  formStatus.hidden = true;
  document.querySelectorAll('.contact-form .invalid').forEach(el => el.classList.remove('invalid'));
  if (field) field.classList.add('invalid');
  field.focus();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = emailField.value.trim();
  const subject = document.getElementById('subject').value.trim() || 'Portfolio inquiry';
  const message = document.getElementById('message').value.trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!name) { showError('Please enter your name.', document.getElementById('name')); return; }
  if (!email) { showError('Please enter your email address.', emailField); return; }
  if (!validEmail.test(email)) { showError('Please enter a valid email address (for example, jane@example.com).', emailField); return; }
  if (!message) { showError('Please write a message before sending.', document.getElementById('message')); return; }

  formError.hidden = true;
  document.querySelectorAll('.contact-form .invalid').forEach(el => el.classList.remove('invalid'));
  const body = `Hi Palvasha,%0D%0A%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0A— ${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
  formStatus.textContent = 'Thanks! Opening your email app with the message ready to send.';
  formStatus.hidden = false;
  window.location.href = `mailto:madireddypalvasha@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  form.reset();
});

emailField.addEventListener('input', () => {
  if (!formError.hidden) { formError.hidden = true; emailField.classList.remove('invalid'); }
});
