lucide.createIcons();

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroHeading = document.querySelector('.hero-copy h1');
if (heroHeading && !prefersReducedMotion) {
  heroHeading.innerHTML = heroHeading.textContent.trim().split(/\s+/).map((word, index) => `<span class="word"><span class="word-inner" style="--word-index:${index}">${word === 'Raza' ? `<em>${word}</em>` : word}</span></span>`).join(' ');
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const root = document.documentElement;
const pageWipe = document.createElement('div');
pageWipe.className = 'page-wipe';
pageWipe.setAttribute('aria-hidden', 'true');
document.body.appendChild(pageWipe);
const themeToggle = document.getElementById('theme-toggle');
const setTheme = (isDark) => {
  root.classList.toggle('dark', isDark);
  root.dataset.theme = isDark ? 'dark' : 'light';
  const icon = themeToggle?.querySelector('svg');
  if (icon) icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
  lucide.createIcons();
};

themeToggle?.addEventListener('click', () => setTheme(!root.classList.contains('dark')));

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
menuToggle?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.querySelector('svg')?.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
  lucide.createIcons();
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    if (!prefersReducedMotion) {
      pageWipe.classList.remove('is-active');
      void pageWipe.offsetWidth;
      pageWipe.classList.add('is-active');
      window.setTimeout(() => pageWipe.classList.remove('is-active'), 720);
    }
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    mobileMenu?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.2 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const progressBar = document.getElementById('scroll-progress');
const header = document.querySelector('.site-header');
const portrait = document.querySelector('.hero-portrait');
const portraitImage = portrait?.querySelector('img');
const parallaxLayers = document.querySelectorAll('.feature-card, .signal-card');
let scrollTicking = false;
const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable ? window.scrollY / scrollable : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
  document.body.classList.toggle('is-scrolled', window.scrollY > 24);
  root.style.setProperty('--scroll-shift', `${Math.min(window.scrollY / 90, 18)}deg`);
  root.style.setProperty('--hero-glow', `${Math.min(window.scrollY * -0.08, 42)}px`);
  if (portrait) portrait.style.transform = `translate3d(0, ${Math.min(window.scrollY * 0.08, 38)}px, 0)`;
  if (portraitImage) portraitImage.style.transform = `translate3d(0, ${Math.min(window.scrollY * -0.12, 50)}px, 0) scale(1.04)`;
  parallaxLayers.forEach((layer, index) => {
    const speed = index % 2 ? 0.8 : 1.2;
    const offset = Math.sin((window.scrollY + index * 80) / 500) * speed;
    layer.style.transform = `translate3d(0, ${offset}px, 0)`;
  });
  scrollTicking = false;
};
window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(updateProgress);
}, { passive: true });
updateProgress();

const sections = document.querySelectorAll('main section[id]');
const navigationLinks = document.querySelectorAll('.nav-links .nav-link');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navigationLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

document.querySelectorAll('[data-count]').forEach((counter) => {
  const target = Number(counter.dataset.count);
  const counterObserver = new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting) return;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / 900, 1);
      counter.textContent = Math.floor((1 - Math.pow(1 - progress, 3)) * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    observer.disconnect();
  }, { threshold: 0.8 });
  counterObserver.observe(counter);
});

const soundControl = document.getElementById('floating-sound-control');
let audioContext;
let soundEnabled = true;
const playUiTone = (frequency = 540) => {
  if (!soundEnabled) return;
  audioContext ??= new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.025, audioContext.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.08);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.09);
};
soundControl?.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundControl.classList.toggle('is-muted', !soundEnabled);
  soundControl.setAttribute('aria-pressed', String(soundEnabled));
  soundControl.setAttribute('aria-label', soundEnabled ? 'Turn sound off' : 'Turn sound on');
  soundControl.title = soundEnabled ? 'Sound on, click to mute' : 'Sound off, click to enable';
  soundControl.querySelector('svg')?.setAttribute('data-lucide', soundEnabled ? 'volume-2' : 'volume-x');
  lucide.createIcons();
  if (soundEnabled) playUiTone(430);
});
document.querySelectorAll('a, button').forEach((element) => {
  if (element.dataset.noClickSound === 'true') return;
  element.addEventListener('click', () => playUiTone(560));
});

if (!prefersReducedMotion) {
  document.querySelectorAll('.project-card, .panel, .feature-card, .certification-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 5}deg) translate3d(0, -4px, 0)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  document.querySelectorAll('.button, .social-links a').forEach((control) => {
    control.addEventListener('pointermove', (event) => {
      const bounds = control.getBoundingClientRect();
      const x = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
      const y = (event.clientY - bounds.top - bounds.height / 2) * 0.12;
      control.style.transform = `translate3d(${x}px, ${y - 2}px, 0) scale(1.03)`;
    });
    control.addEventListener('pointerleave', () => { control.style.transform = ''; });
  });
}

const contactForm = document.getElementById('contact-form');
const toast = document.getElementById('toast');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  toast?.classList.remove('hidden');
  contactForm.reset();
  window.setTimeout(() => toast?.classList.add('hidden'), 4000);
});

setTheme(false);
