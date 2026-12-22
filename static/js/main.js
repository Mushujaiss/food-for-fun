/* ── Food for Fun — main.js ─────────────────────────────────────────────── */

/* ── Page Load Progress Bar ─────────────────────────────────────────────── */
(function () {
  const bar = document.createElement('div');
  bar.id = 'page-progress';
  document.body.prepend(bar);
  let w = 0;
  const iv = setInterval(() => {
    w = Math.min(w + Math.random() * 15, 90);
    bar.style.width = w + '%';
  }, 100);
  window.addEventListener('load', () => {
    clearInterval(iv);
    bar.style.width = '100%';
    setTimeout(() => { bar.style.opacity = '0'; }, 300);
  });
})();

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

/* ── Hero: Time-Based Greeting & Role Badge ─────────────────────────────── */
(function () {
  const greetEl = document.getElementById('heroGreeting');
  const roleEl  = document.getElementById('heroRoleBadge');
  if (greetEl) {
    const h = new Date().getHours();
    const greeting = h < 12 ? '☀️ Good morning' : h < 17 ? '🌤️ Good afternoon' : '🌙 Good evening';
    greetEl.textContent = greeting + '!';
  }
  if (roleEl) {
    const role = sessionStorage.getItem('fff_role') || 'Trainee';
    const icons = { Admin: '🛡️', Trainee: '💪', 'New User': '✨' };
    roleEl.textContent = (icons[role] || '💪') + ' Signed in as ' + role;
  }
})();

/* ── Navbar scroll effect ───────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);

  const sections = ['dashboard', 'tracker', 'meals', 'schedule', 'experts'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

/* ── Mobile Drawer ──────────────────────────────────────────────────────── */
function openDrawer() {
  document.getElementById('mobileDrawer')?.classList.add('open');
  document.getElementById('drawerOverlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  document.getElementById('mobileDrawer')?.classList.remove('open');
  document.getElementById('drawerOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('menuBtn')?.addEventListener('click', openDrawer);
window.openDrawer  = openDrawer;
window.closeDrawer = closeDrawer;

/* ── Saved Meals (localStorage) ─────────────────────────────────────────── */
const SAVE_KEY = 'fff_saved';
function getSaved() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || []; }
  catch { return []; }
}
function setSaved(arr) { localStorage.setItem(SAVE_KEY, JSON.stringify(arr)); }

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
  const idx   = saved.indexOf(id);
  const icon  = btn.querySelector('.save-icon');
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
function showToast(msg, color) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.style.borderColor = color || 'var(--green)';
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}
window.showToast = showToast;

/* ── Calorie Tracker ─────────────────────────────────────────────────────── */
const TRACKER_KEY  = 'fff_tracker';
const RING_RADIUS  = 70;
const RING_CIRC    = +(2 * Math.PI * RING_RADIUS).toFixed(2); // ≈ 439.82
let trackerGoal    = 2000;
let trackerMeals   = [];

function loadTracker() {
  try {
    const saved = JSON.parse(localStorage.getItem(TRACKER_KEY));
    if (saved && saved.date === new Date().toDateString()) {
      trackerGoal  = saved.goal  || 2000;
      trackerMeals = saved.meals || [];
    }
  } catch {}
  const goalInput = document.getElementById('trackerGoal');
  if (goalInput) goalInput.value = trackerGoal;
  renderTracker();
}

function saveTracker() {
  localStorage.setItem(TRACKER_KEY, JSON.stringify({
    date:  new Date().toDateString(),
    goal:  trackerGoal,
    meals: trackerMeals,
  }));
}

function renderTracker() {
  const totalCal  = trackerMeals.reduce((s, m) => s + m.calories, 0);
  const totalProt = trackerMeals.reduce((s, m) => s + m.protein,  0);
  const totalCarb = trackerMeals.reduce((s, m) => s + m.carbs,    0);
  const totalFat  = trackerMeals.reduce((s, m) => s + m.fat,      0);

  const ratio    = Math.min(totalCal / trackerGoal, 1);
  const offset   = RING_CIRC * (1 - ratio);
  const ringFill = document.getElementById('ringFill');
  if (ringFill) {
    ringFill.style.strokeDashoffset = offset;
    const hue = Math.max(0, 140 - ratio * 180);
    ringFill.style.stroke = `hsl(${hue}, 75%, 52%)`;
  }

  // Calories remaining badge
  const remEl = document.getElementById('trackerRemaining');
  if (remEl) {
    const rem = trackerGoal - totalCal;
    remEl.textContent = rem >= 0 ? `${rem} kcal remaining` : `${Math.abs(rem)} kcal over goal`;
    remEl.style.color = rem >= 0 ? 'var(--green)' : 'var(--red)';
  }

  const consumed = document.getElementById('trackerConsumed');
  if (consumed) consumed.textContent = totalCal;
  const goalDisplay = document.getElementById('trackerGoalDisplay');
  if (goalDisplay) goalDisplay.textContent = trackerGoal;

  const tProt = document.getElementById('tProtein');
  const tCarb = document.getElementById('tCarbs');
  const tFat  = document.getElementById('tFat');
  if (tProt) tProt.textContent = totalProt + 'g';
  if (tCarb) tCarb.textContent = totalCarb + 'g';
  if (tFat)  tFat.textContent  = totalFat  + 'g';

  const loggedEl = document.getElementById('trackerLogged');
  if (loggedEl) {
    if (trackerMeals.length === 0) {
      loggedEl.innerHTML = '<p class="tracker-empty">No meals logged yet — add from the Meal Explorer below ↓</p>';
    } else {
      loggedEl.innerHTML = trackerMeals.map((m, i) => `
        <div class="tracker-chip" id="chip-${i}">
          <span class="chip-emoji">${m.emoji}</span>
          <span class="chip-name">${m.name}</span>
          <span class="chip-cal">${m.calories} kcal</span>
          <button class="chip-remove" onclick="removeFromTracker(${i})" aria-label="Remove meal">✕</button>
        </div>`
      ).join('');
    }
  }

  // Sync Add buttons
  document.querySelectorAll('.btn-add').forEach(btn => {
    const id = parseInt(btn.dataset.mealId);
    const count = trackerMeals.filter(m => m.id === id).length;
    btn.classList.toggle('added', count > 0);
    btn.innerHTML = count > 0
      ? `<span>✅</span> Added${count > 1 ? ` ×${count}` : ''}`
      : '<span>➕</span> Add';
  });
}

function addToTracker(mealId, name, calories, protein, carbs, fat, emoji) {
  trackerMeals.push({ id: mealId, name, calories, protein, carbs, fat, emoji });
  saveTracker();
  renderTracker();
  showToast(`➕ ${name} added to tracker!`, 'var(--green)');
  // Animate ring
  const ring = document.getElementById('ringFill');
  if (ring) {
    ring.style.transition = 'stroke-dashoffset 0.7s cubic-bezier(0.34,1.56,0.64,1), stroke 0.4s ease';
  }
}
window.addToTracker = addToTracker;

function removeFromTracker(index) {
  const meal = trackerMeals[index];
  trackerMeals.splice(index, 1);
  saveTracker();
  renderTracker();
  if (meal) showToast(`🗑️ ${meal.name} removed`, 'var(--red)');
}
window.removeFromTracker = removeFromTracker;

function resetTracker() {
  trackerMeals = [];
  saveTracker();
  renderTracker();
  showToast('🗑️ Tracker reset for today');
  const ring = document.getElementById('ringFill');
  if (ring) ring.style.transition = 'stroke-dashoffset 0.6s ease, stroke 0.4s ease';
}
window.resetTracker = resetTracker;

document.getElementById('trackerGoal')?.addEventListener('input', function () {
  const val = parseInt(this.value);
  if (val >= 500 && val <= 5000) {
    trackerGoal = val;
    saveTracker();
    renderTracker();
  }
});

// Init ring & load
(function () {
  const ring = document.getElementById('ringFill');
  if (ring) {
    ring.style.strokeDasharray  = RING_CIRC;
    ring.style.strokeDashoffset = RING_CIRC;
    ring.style.transition = 'stroke-dashoffset 0.8s ease, stroke 0.4s ease';
  }
  loadTracker();
})();

/* ── Meal Filtering ─────────────────────────────────────────────────────── */
let activeCategory = 'all';
let activeGoal     = 'all';
let searchQuery    = '';
let showOnlySaved  = false;

const searchInput  = document.getElementById('searchInput');
const clearBtn     = document.getElementById('clearSearch');
const noResults    = document.getElementById('noResults');
const resultsCount = document.getElementById('resultsCount');
const mealsGrid    = document.getElementById('mealsGrid');

function filterMeals() {
  const cards = mealsGrid ? mealsGrid.querySelectorAll('.meal-card') : [];
  let visible = 0;
  const savedIds = getSaved();
  
  cards.forEach(card => {
    const mealId = parseInt(card.querySelector('.btn-add')?.dataset.mealId || 0);
    const matchCat  = activeCategory === 'all' || card.dataset.category === activeCategory;
    const matchGoal = activeGoal === 'all' || card.dataset.goals.split(',').includes(activeGoal);
    const matchQ    = !searchQuery ||
      card.dataset.title.includes(searchQuery) ||
      card.dataset.desc.includes(searchQuery)  ||
      card.dataset.tags.includes(searchQuery);
    const matchSaved = !showOnlySaved || savedIds.includes(mealId);
    
    const show = matchCat && matchGoal && matchQ && matchSaved;
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });
  if (resultsCount) resultsCount.innerHTML = `Showing <strong>${visible}</strong> meal${visible !== 1 ? 's' : ''}`;
  if (noResults)    noResults.style.display = visible === 0 ? 'block' : 'none';
}

document.getElementById('categoryFilter')?.addEventListener('click', e => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  document.querySelectorAll('#categoryFilter .pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  activeCategory = pill.dataset.value;
  filterMeals();
});

document.getElementById('goalFilter')?.addEventListener('click', e => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  document.querySelectorAll('#goalFilter .pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  activeGoal = pill.dataset.value;
  filterMeals();
});

document.getElementById('filterSaved')?.addEventListener('click', e => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  showOnlySaved = !showOnlySaved;
  pill.classList.toggle('active', showOnlySaved);
  filterMeals();
});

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

document.getElementById('resetFilters')?.addEventListener('click', resetAll);
function resetAll() {
  activeCategory = 'all'; activeGoal = 'all'; searchQuery = ''; showOnlySaved = false;
  if (searchInput) searchInput.value = '';
  clearBtn?.classList.remove('visible');
  document.getElementById('filterSaved')?.classList.remove('active');
  document.querySelectorAll('#categoryFilter .pill').forEach((p, i) => p.classList.toggle('active', i === 0));
  document.querySelectorAll('#goalFilter .pill').forEach((p, i) => p.classList.toggle('active', i === 0));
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
    if (h * 60 + m <= currentMins) bestIdx = i;
  });
  items.forEach((item, i) => {
    item.style.opacity = i === bestIdx ? '1' : i < bestIdx ? '.5' : '.85';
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

document.querySelectorAll('.meal-card, .expert-card, .timeline-item, .tracker-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});

/* ── Meal Details Modal ─────────────────────────────────────────────────── */
function openMealModal(card) {
  const ds = card.dataset;
  document.getElementById('modalEmoji').textContent  = card.querySelector('.meal-emoji').textContent;
  document.getElementById('modalCategory').textContent = ds.category;
  document.getElementById('modalDifficulty').textContent = card.querySelector('.meal-difficulty').textContent;
  document.getElementById('modalTitle').textContent  = card.querySelector('.meal-title').textContent;
  document.getElementById('modalDesc').textContent   = ds.desc.charAt(0).toUpperCase() + ds.desc.slice(1);
  
  document.getElementById('modalCal').textContent    = ds.calories;
  document.getElementById('modalProt').textContent   = ds.protein + 'g';
  document.getElementById('modalCarbs').textContent  = ds.carbs + 'g';
  document.getElementById('modalFat').textContent    = ds.fat + 'g';
  
  const ingList = ds.ingredients.split('|').filter(Boolean);
  const insList = ds.instructions.split('|').filter(Boolean);
  
  document.getElementById('modalIngredients').innerHTML = ingList.map(i => `<li>${i}</li>`).join('');
  document.getElementById('modalInstructions').innerHTML = insList.map(i => `<li>${i}</li>`).join('');
  
  document.getElementById('mealModal').classList.add('open');
  document.getElementById('mealModalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMealModal() {
  document.getElementById('mealModal').classList.remove('open');
  document.getElementById('mealModalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
window.closeMealModal = closeMealModal;

document.querySelectorAll('.meal-card').forEach(card => {
  card.addEventListener('click', e => {
    // Prevent modal from opening if user clicked add/save buttons
    if (e.target.closest('.btn-add') || e.target.closest('.btn-save')) return;
    openMealModal(card);
  });
});

/* ── 3D Tilt Hover Effect ───────────────────────────────────────────────── */
document.querySelectorAll('.meal-card, .expert-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const tiltX = (y - cy) / 15;
    const tiltY = (cx - x) / 15;
    card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.transition = 'transform 0.1s ease-out';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
    card.style.transition = 'transform 0.4s ease';
  });
});
