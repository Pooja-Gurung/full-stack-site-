/* ============================================
   CET138 ePortfolio — script.js
   Puja Gurung
   ============================================ */

// ─── Navbar: scroll shadow + mobile toggle ───────────────────────────
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});


// ─── Profile: typewriter role rotation ───────────────────────────────
const typedRoleEl = document.getElementById('typedRole');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typedRoleEl && !prefersReducedMotion) {
  const roles = ['Full Stack Developer', 'Problem Solver', 'Web Craft Enthusiast', 'Lifelong Learner'];
  let roleIndex = 0;
  let charIndex = roles[0].length; // matches the text already shown in the markup
  let deleting  = false;

  function tickRole() {
    const word = roles[roleIndex];

    if (deleting) {
      charIndex--;
      typedRoleEl.textContent = `"${word.slice(0, charIndex)}"`;
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tickRole, 300);
        return;
      }
      setTimeout(tickRole, 40);
    } else {
      charIndex++;
      const nextWord = roles[roleIndex];
      typedRoleEl.textContent = `"${nextWord.slice(0, charIndex)}"`;
      if (charIndex === nextWord.length) {
        setTimeout(() => { deleting = true; tickRole(); }, 1800);
        return;
      }
      setTimeout(tickRole, 70);
    }
  }

  setTimeout(() => { deleting = true; tickRole(); }, 1800);
}


// ─── Smooth active nav highlight ────────────────────────────────────
const sections = document.querySelectorAll('section[id]');

const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -50% 0px',
  threshold: 0
};

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (!link) return;
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-links a').forEach(l => l.removeAttribute('style'));
      link.style.color = 'var(--clr-text)';
    }
  });
}, observerOptions);

sections.forEach(s => navObserver.observe(s));


// ─── Scroll Reveal ───────────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings slightly
      const siblings = [...entry.target.parentElement.children];
      const delay = siblings.indexOf(entry.target) * 80;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.card, .js-demo-card, .stack-layer, .two-col, .section-header, .section-intro, .bs-grid-demo, .profile-grid'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});


// ─── CSS Demo: interactive box ───────────────────────────────────────
const cssTarget = document.getElementById('cssTarget');
const colors    = ['#6c63ff', '#22d3a5', '#f97316', '#ec4899', '#facc15'];
let colorIndex  = 0;
let hasRadius   = true;
let hasShadow   = false;

function cycleColor() {
  colorIndex = (colorIndex + 1) % colors.length;
  cssTarget.style.background = colors[colorIndex];
}

function toggleRadius() {
  hasRadius = !hasRadius;
  cssTarget.style.borderRadius = hasRadius ? '8px' : '50%';
}

function toggleShadow() {
  hasShadow = !hasShadow;
  cssTarget.style.boxShadow = hasShadow
    ? '0 0 30px rgba(108,99,255,0.6)'
    : 'none';
}


// ─── JavaScript Demo 1: DOM Manipulation ─────────────────────────────
function updateDOM() {
  const input  = document.getElementById('domInput');
  const output = document.getElementById('domOutput');
  const val    = input.value.trim();

  if (!val) {
    output.textContent = '⚠ Please type something first.';
    output.style.color = 'var(--clr-orange)';
    return;
  }

  output.textContent = `✅ DOM updated! You typed: "${val}"`;
  output.style.color = 'var(--clr-green)';
  input.value = '';
}

// Allow pressing Enter in DOM input
document.getElementById('domInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') updateDOM();
});


// ─── JavaScript Demo 2: Events ───────────────────────────────────────
let clickCount = 0;

function handleEvent() {
  clickCount++;
  const output = document.getElementById('eventOutput');
  const btn    = document.getElementById('eventBtn');

  const msgs = [
    'First click! Event listener fired. 🎉',
    'Click #2 — same listener, new call. 🔁',
    'Click #3 — event.target captured. 🎯',
    'Click #4 — you\'re on a roll! 🚀',
  ];

  output.textContent = clickCount <= 4
    ? msgs[clickCount - 1]
    : `Click #${clickCount} — addEventListener keeps counting! 🔢`;

  output.style.color = 'var(--clr-accent2)';
  btn.style.transform = 'scale(0.96)';
  setTimeout(() => btn.style.transform = '', 100);
}


// ─── JavaScript Demo 3: Functions & Logic ────────────────────────────
function checkNumber() {
  const input  = document.getElementById('numInput');
  const output = document.getElementById('numOutput');
  const n      = parseFloat(input.value);

  if (isNaN(n)) {
    output.textContent = '⚠ Enter a valid number.';
    output.style.color = 'var(--clr-orange)';
    return;
  }

  let result = '';

  if (n === 0)       result = '0️⃣ Zero!';
  else if (n < 0)    result = `🔻 Negative — absolute value: ${Math.abs(n)}`;
  else if (n > 1000) result = `🚀 Greater than 1000 — that\'s huge!`;
  else if (n % 2 === 0) result = `✅ ${n} is even.`;
  else               result = `🔢 ${n} is odd.`;

  if (Number.isInteger(n) && n > 1) {
    result += isPrime(n) ? ' Also a prime! ⭐' : '';
  }

  output.textContent = result;
  output.style.color = 'var(--clr-green)';
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

document.getElementById('numInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') checkNumber();
});


// ─── JavaScript Demo 4: Fetch API simulation ─────────────────────────
const fakeData = [
  { id: 1, user: 'Ada Lovelace',   role: 'Mathematician' },
  { id: 2, user: 'Grace Hopper',   role: 'Computer Scientist' },
  { id: 3, user: 'Linus Torvalds', role: 'Software Engineer' },
];

async function simulateFetch() {
  const output = document.getElementById('fetchOutput');
  output.textContent = '⏳ Fetching data…';
  output.style.color = 'var(--clr-muted)';

  // Simulate network delay
  await delay(900);

  const item = fakeData[Math.floor(Math.random() * fakeData.length)];
  output.textContent =
    `✅ Received: { id: ${item.id}, user: "${item.user}", role: "${item.role}" }`;
  output.style.color = 'var(--clr-green)';
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


// ─── Bootstrap progress bar animation on scroll ──────────────────────
const progressBar = document.querySelector('.bs-progress-bar');
if (progressBar) {
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        progressBar.style.width = '70%';
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  progressBar.style.width = '0%';
  barObserver.observe(progressBar);
}