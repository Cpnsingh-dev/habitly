

const STORAGE_KEY = 'habitly_habits_v1';
const QUOTE_API_URL = 'https://dummyjson.com/quotes/random';

const DEFAULT_HABITS = [
  {
    id: 'habit-meditation',
    name: 'Morning Meditation',
    emoji: '🧘',
    description: '15 minutes mindful breathing & mental clarity',
    tag: 'Mindfulness',
    schedule: 'Daily • Morning',
    completedDates: []
  },
  {
    id: 'habit-water',
    name: 'Drink 2.5L Water',
    emoji: '💧',
    description: 'Stay energized and hydrated throughout the day',
    tag: 'Health',
    schedule: 'Daily • All day',
    completedDates: []
  },
  {
    id: 'habit-code',
    name: 'Code 1 Hour',
    emoji: '💻',
    description: 'CodGen frontend internship task & web projects',
    tag: 'Career',
    schedule: 'Daily • Afternoon',
    completedDates: []
  },
  {
    id: 'habit-workout',
    name: '30-Min Workout',
    emoji: '🏃',
    description: 'Core resistance exercises and evening stretching',
    tag: 'Fitness',
    schedule: 'Daily • Evening',
    completedDates: []
  },
  {
    id: 'habit-read',
    name: 'Read 20 Pages',
    emoji: '📚',
    description: 'Read non-fiction, psychology, or technical books',
    tag: 'Learning',
    schedule: 'Daily • Night',
    completedDates: []
  },
  {
    id: 'habit-sleep',
    name: 'Sleep by 11 PM',
    emoji: '🌙',
    description: 'Screen off 30m prior for deep restorative sleep',
    tag: 'Wellness',
    schedule: 'Daily • Bedtime',
    completedDates: []
  }
];

const FALLBACK_QUOTES = [
  {
    quote: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.',
    author: 'Will Durant'
  },
  {
    quote: 'Success is the sum of small efforts, repeated day in and day out.',
    author: 'Robert Collier'
  },
  {
    quote: 'Small daily improvements over time lead to stunning results.',
    author: 'Robin Sharma'
  },
  {
    quote: 'Motivation is what gets you started. Habit is what keeps you going.',
    author: 'Jim Ryun'
  },
  {
    quote: 'You do not rise to the level of your goals. You fall to the level of your systems.',
    author: 'James Clear'
  }
];

let habits = [];
let selectedEmoji = '🧘';
let lastFallbackIndex = -1;

const headerDateEl = document.getElementById('header-date');
const quoteTextEl = document.getElementById('quote-text');
const quoteAuthorEl = document.getElementById('quote-author');
const quoteRefreshBtn = document.getElementById('quote-refresh');

const doneTodayValueEl = document.getElementById('done-today-value');
const doneTodayBadgeEl = document.getElementById('done-today-badge');
const doneTodayProgressEl = document.getElementById('done-today-progress');
const totalHabitsPillEl = document.getElementById('total-habits-pill');

const addHabitForm = document.getElementById('add-habit-form');
const habitNameInput = document.getElementById('habit-name-input');
const emojiPicker = document.getElementById('emoji-picker');
const formErrorEl = document.getElementById('form-error');
const habitsGridEl = document.getElementById('habits-grid');

/**
 * Return today's local date in YYYY-MM-DD format.
 */
function getTodayDate() {
  return new Date().toLocaleDateString('en-CA');
}

/**
 * Format today's date for the header pill (e.g., "Monday, 30 November").
 */
function renderHeaderDate() {
  const now = new Date();
  const formatted = now.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
  headerDateEl.textContent = formatted;
  headerDateEl.setAttribute('datetime', getTodayDate());
}

/**
 * Escape HTML special characters before rendering dynamic text into templates.
 */
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };
  return String(text).replace(/[&<>"']/g, (char) => map[char]);
}

/**
 * Normalize a habit object so required properties always exist with safe types.
 */
function normalizeHabit(raw) {
  return {
    id: String(raw.id || `habit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`),
    name: String(raw.name || '').trim(),
    emoji: String(raw.emoji || '✨'),
    description: raw.description ? String(raw.description) : 'Custom daily habit',
    tag: raw.tag ? String(raw.tag) : 'Personal',
    schedule: raw.schedule ? String(raw.schedule) : 'Daily',
    completedDates: Array.isArray(raw.completedDates)
      ? raw.completedDates.filter((d) => typeof d === 'string')
      : []
  };
}

/**
 * Load habits from localStorage; seed default habits on first visit.
 */
function loadHabits() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      const seeded = DEFAULT_HABITS.map((item) => ({
        ...item,
        completedDates: [...item.completedDates]
      }));
      saveHabits(seeded);
      return seeded;
    }

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .filter((item) => item && typeof item.name === 'string' && item.name.trim() !== '')
      .map(normalizeHabit);
  } catch (error) {
    console.error('Failed to load habits from localStorage:', error);
    return DEFAULT_HABITS.map((item) => ({
      ...item,
      completedDates: [...item.completedDates]
    }));
  }
}

/**
 * Persist habits array to localStorage safely.
 */
function saveHabits(list = habits) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (error) {
    console.error('Failed to save habits to localStorage:', error);
  }
}

/**
 * Build the HTML markup for a single habit card.
 */
function createHabitCard(habit) {
  const today = getTodayDate();
  const isCompletedToday = habit.completedDates.includes(today);
  const safeId = escapeHtml(habit.id);
  const safeName = escapeHtml(habit.name);
  const safeEmoji = escapeHtml(habit.emoji);
  const safeDesc = escapeHtml(habit.description || 'Custom daily habit');
  const safeTag = escapeHtml(habit.tag || 'Personal');
  const safeSchedule = escapeHtml(habit.schedule || 'Daily');

  const cardClass = isCompletedToday ? 'habit-card is-completed' : 'habit-card';
  const statusClass = isCompletedToday ? 'streak-pill is-done' : 'streak-pill';
  const statusLabel = isCompletedToday ? '✓ Done today' : 'Pending';
  const buttonClass = isCompletedToday ? 'btn-complete is-done' : 'btn-complete';
  const buttonText = isCompletedToday ? '✓ Completed' : 'Complete';

  return `
    <article class="${cardClass}" data-id="${safeId}">
      <div class="card-header">
        <div class="habit-icon-wrapper">
          <span class="habit-emoji" aria-hidden="true">${safeEmoji}</span>
        </div>
        <div class="card-header-actions">
          <span class="${statusClass}">${statusLabel}</span>
          <button
            type="button"
            class="btn-delete"
            data-action="delete"
            data-id="${safeId}"
            aria-label="Delete ${safeName}"
            title="Delete habit"
          >
            🗑️
          </button>
        </div>
      </div>
      <div class="card-body">
        <h3 class="habit-name">${safeName}</h3>
        <p class="habit-description">${safeDesc}</p>
        <div class="card-meta">
          <span class="tag-pill">${safeTag}</span>
          <span class="schedule-pill">${safeSchedule}</span>
        </div>
      </div>
      <div class="card-footer">
        <button
          type="button"
          class="${buttonClass}"
          data-action="toggle"
          data-id="${safeId}"
          aria-pressed="${isCompletedToday ? 'true' : 'false'}"
        >
          ${buttonText}
        </button>
      </div>
    </article>
  `;
}

/**
 * Update the live summary stats ('Done today' and active count pill).
 */
function updateSummary() {
  const today = getTodayDate();
  const total = habits.length;
  const doneCount = habits.filter((habit) => habit.completedDates.includes(today)).length;
  const percent = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  doneTodayValueEl.textContent = `${doneCount}/${total}`;
  doneTodayBadgeEl.textContent = `${percent}% Done`;
  doneTodayProgressEl.style.width = `${percent}%`;
  totalHabitsPillEl.textContent = `${total} Total Active`;
}

/**
 * Render all habit cards (or friendly empty state) and refresh summary stats.
 */
function render() {
  if (habits.length === 0) {
    habitsGridEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon" aria-hidden="true">🌱</div>
        <h3 class="empty-state-title">No habits yet</h3>
        <p class="empty-state-desc">
          Your habit list is empty. Pick an emoji and add your first daily habit above to start building momentum!
        </p>
      </div>
    `;
  } else {
    habitsGridEl.innerHTML = habits.map(createHabitCard).join('');
  }

  updateSummary();
}

/**
 * Display or clear inline form validation feedback.
 */
function setFormError(message) {
  formErrorEl.textContent = message;
  habitNameInput.classList.toggle('is-error', Boolean(message));
}

/**
 * Handle adding a new habit from the form.
 */
function handleAddHabit(event) {
  event.preventDefault();
  const trimmedName = habitNameInput.value.trim();

  if (!trimmedName) {
    setFormError('Please enter a habit name before adding.');
    habitNameInput.focus();
    return;
  }

  const isDuplicate = habits.some(
    (habit) => habit.name.toLowerCase() === trimmedName.toLowerCase()
  );
  if (isDuplicate) {
    setFormError(`"${trimmedName}" is already in your habit list.`);
    habitNameInput.focus();
    return;
  }

  const newHabit = normalizeHabit({
    id: `habit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: trimmedName,
    emoji: selectedEmoji,
    completedDates: []
  });

  habits.unshift(newHabit);
  saveHabits();
  render();

  habitNameInput.value = '';
  setFormError('');
  habitNameInput.focus();
}

/**
 * Toggle today's completion status for a habit by ID.
 */
function toggleHabitToday(habitId) {
  const habit = habits.find((item) => item.id === habitId);
  if (!habit) {
    return;
  }

  const today = getTodayDate();
  if (habit.completedDates.includes(today)) {
    habit.completedDates = habit.completedDates.filter((date) => date !== today);
  } else {
    habit.completedDates.push(today);
  }

  saveHabits();
  render();
}

/**
 * Confirm and delete a habit by ID.
 */
function deleteHabit(habitId) {
  const habit = habits.find((item) => item.id === habitId);
  if (!habit) {
    return;
  }

  const confirmed = window.confirm(`Delete "${habit.name}"?`);
  if (!confirmed) {
    return;
  }

  habits = habits.filter((item) => item.id !== habitId);
  saveHabits();
  render();
}

/**
 * Pick a fallback quote different from the previously shown fallback when possible.
 */
function getFallbackQuote() {
  let index = Math.floor(Math.random() * FALLBACK_QUOTES.length);
  if (FALLBACK_QUOTES.length > 1 && index === lastFallbackIndex) {
    index = (index + 1) % FALLBACK_QUOTES.length;
  }
  lastFallbackIndex = index;
  return FALLBACK_QUOTES[index];
}

/**
 * Fetch a random quote using async/await, falling back to local quotes on error.
 */
async function loadDailyQuote() {
  quoteTextEl.textContent = 'Loading...';
  quoteAuthorEl.textContent = '';
  quoteRefreshBtn.disabled = true;

  try {
    const response = await fetch(QUOTE_API_URL);
    if (!response.ok) {
      throw new Error(`Quote API responded with status ${response.status}`);
    }

    const data = await response.json();
    if (!data || typeof data.quote !== 'string' || !data.quote.trim()) {
      throw new Error('Invalid quote payload');
    }

    quoteTextEl.textContent = `“${data.quote.trim()}”`;
    quoteAuthorEl.textContent = data.author ? `— ${data.author.trim()}` : '';
  } catch (error) {
    console.warn('Using fallback quote:', error);
    const fallback = getFallbackQuote();
    quoteTextEl.textContent = `“${fallback.quote}”`;
    quoteAuthorEl.textContent = `— ${fallback.author}`;
  } finally {
    quoteRefreshBtn.disabled = false;
  }
}

/**
 * Wire up event listeners and initialize the app.
 */
function init() {
  renderHeaderDate();
  habits = loadHabits();
  render();
  loadDailyQuote();

  emojiPicker.addEventListener('click', (event) => {
    const button = event.target.closest('.emoji-option');
    if (!button) {
      return;
    }

    selectedEmoji = button.dataset.emoji || '🧘';
    const options = emojiPicker.querySelectorAll('.emoji-option');
    options.forEach((opt) => {
      const isSelected = opt === button;
      opt.classList.toggle('is-selected', isSelected);
      opt.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  });

  habitNameInput.addEventListener('input', () => {
    if (formErrorEl.textContent) {
      setFormError('');
    }
  });

  addHabitForm.addEventListener('submit', handleAddHabit);

  habitsGridEl.addEventListener('click', (event) => {
    const actionBtn = event.target.closest('button[data-action]');
    if (!actionBtn) {
      return;
    }

    const { action, id } = actionBtn.dataset;
    if (action === 'toggle') {
      toggleHabitToday(id);
    } else if (action === 'delete') {
      deleteHabit(id);
    }
  });

  quoteRefreshBtn.addEventListener('click', loadDailyQuote);
}

init();
