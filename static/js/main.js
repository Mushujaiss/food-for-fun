/* ── NutriSmart — main.js ──────────────────────────────────────────────── */

/* ── Live Clock ─────────────────────────────────────────────────────────── */
function updateClock() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const secStr  = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  const liveTime = document.getElementById('live-time');
  const heroTime = document.getElementById('hero-time');
  if (liveTime) liveTime.textContent = timeStr;
  if (heroTime) heroTime.textContent = secStr;
}
setInterval(updateClock, 1000);
updateClock();

/* ── Navbar scroll effect ───────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  // Active nav link highlighting
  const sections = ['dashboard','meals','schedule','experts'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

/* ── Saved Meals (localStorage) ─────────────────────────────────────────── */
const SAVE_KEY = 'nutrismart_saved';
function getSaved() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || []; }
  catch { return []; }
}
function setSaved(arr) { localStorage.setItem(SAVE_KEY, JSON.stringify(arr)); }

// Restore saved state on load
document.querySelectorAll('.btn-save').forEach(btn => {
  const id = parseInt(btn.id.replace('save-meal-', ''));
  if (getSaved().includes(id)) {
    btn.classList.add('saved');
    btn.querySelector('.save-icon').textContent = '❤️';
    btn.childNodes[btn.childNodes.length - 1].textContent = ' Saved';
  }
});

function toggleSave(btn, id) {
  const saved = getSaved();
  const idx = saved.indexOf(id);
  const icon = btn.querySelector('.save-icon');
  if (idx === -1) {
    saved.push(id);
    btn.classList.add('saved');
    icon.textContent = '❤️';
    btn.childNodes[btn.childNodes.length - 1].textContent = ' Saved';
    showToast('🍽️ Meal saved to your list!');
  } else {
    saved.splice(idx, 1);
    btn.classList.remove('saved');
    icon.textContent = '🤍';
    btn.childNodes[btn.childNodes.length - 1].textContent = ' Save';
    showToast('Removed from saved meals');
  }
  setSaved(saved);
}
window.toggleSave = toggleSave;

/* ── Toast ──────────────────────────────────────────────────────────────── */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}
window.showToast = showToast;

/* ── Meal Filtering ─────────────────────────────────────────────────────── */
let activeCategory = 'all';
let activeGoal = 'all';
let searchQuery = '';

const searchInput  = document.getElementById('searchInput');
const clearBtn     = document.getElementById('clearSearch');
const noResults    = document.getElementById('noResults');
const resultsCount = document.getElementById('resultsCount');
const mealsGrid    = document.getElementById('mealsGrid');

function filterMeals() {
  const cards = mealsGrid ? mealsGrid.querySelectorAll('.meal-card') : [];
  let visible = 0;

  cards.forEach(card => {
    const matchCat  = activeCategory === 'all' || card.dataset.category === activeCategory;
    const matchGoal = activeGoal === 'all' || card.dataset.goals.split(',').includes(activeGoal);
    const matchQ    = !searchQuery ||
      card.dataset.title.includes(searchQuery) ||
      card.dataset.desc.includes(searchQuery) ||
      card.dataset.tags.includes(searchQuery);

    const show = matchCat && matchGoal && matchQ;
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });

  if (resultsCount) {
    resultsCount.innerHTML = `Showing <strong>${visible}</strong> meal${visible !== 1 ? 's' : ''}`;
  }
  if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';
}

// Category pills
document.getElementById('categoryFilter')?.addEventListener('click', e => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  document.querySelectorAll('#categoryFilter .pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  activeCategory = pill.dataset.value;
  filterMeals();
});

// Goal pills
document.getElementById('goalFilter')?.addEventListener('click', e => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  document.querySelectorAll('#goalFilter .pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  activeGoal = pill.dataset.value;
  filterMeals();
});

// Search
searchInput?.addEventListener('input', e => {
  searchQuery = e.target.value.trim().toLowerCase();
  clearBtn?.classList.toggle('visible', searchQuery.length > 0);
  filterMeals();
});
clearBtn?.addEventListener('click', () => {
  searchInput.value = '';
  searchQuery = '';
  clearBtn.classList.remove('visible');
  filterMeals();
});

// Reset button
document.getElementById('resetFilters')?.addEventListener('click', resetAll);
function resetAll() {
  activeCategory = 'all'; activeGoal = 'all'; searchQuery = '';
  if (searchInput) { searchInput.value = ''; }
  clearBtn?.classList.remove('visible');
  document.querySelectorAll('#categoryFilter .pill').forEach((p,i) => p.classList.toggle('active', i===0));
  document.querySelectorAll('#goalFilter .pill').forEach((p,i) => p.classList.toggle('active', i===0));
  filterMeals();
}
window.resetAll = resetAll;

/* ── Timeline: highlight current schedule item ───────────────────────────── */
function highlightCurrentTime() {
  const now = new Date();
  const currentMins = now.getHours() * 60 + now.getMinutes();
  const items = document.querySelectorAll('.timeline-item');

  let bestIdx = -1;
  items.forEach((item, i) => {
    const timeEl = item.querySelector('.time-text');
    if (!timeEl) return;
    const [h, m] = timeEl.textContent.split(':').map(Number);
    const itemMins = h * 60 + m;
    if (itemMins <= currentMins) bestIdx = i;
  });

  items.forEach((item, i) => {
    item.style.opacity = i === bestIdx ? '1' : i < bestIdx ? '.5' : '.85';
    if (i === bestIdx) {
      item.querySelector('.timeline-dot')?.setAttribute('style', '--dot-glow: 1');
    }
  });
}
highlightCurrentTime();
setInterval(highlightCurrentTime, 60000);

/* ── Animate cards on scroll (IntersectionObserver) ──────────────────────── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.meal-card, .expert-card, .timeline-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});
