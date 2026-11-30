# Habitly — Daily Habit Tracker 🎯

> **CodGen Frontend Internship | Week 2 Task Submission**  
> **Topic:** Make Habitly Work (State, DOM, `localStorage`, `fetch`)  
> **Student:** Chandra Pratap Narayan Singh  
> **Repository:** [https://github.com/Cpnsingh-dev/habitly](https://github.com/Cpnsingh-dev/habitly)  
> **Live Site (GitHub Pages):** [https://cpnsingh-dev.github.io/habitly/](https://cpnsingh-dev.github.io/habitly/)

---

## 📋 Week 2 Requirements Checklist

| Requirement | Implementation | Status |
|-------------|----------------|--------|
| **Data First** | Habits stored as an array of objects `{ id, name, emoji, completedDates: [] }` in `app.js`; no hard-coded cards in `index.html` | ✅ Verified |
| **Render Function** | `createHabitCard(habit)` + `render()` redraw all cards via `habits.map(createHabitCard).join('')` on every state change | ✅ Verified |
| **Add Habit** | Form with emoji picker row, text input (Enter key + Add button), and inline validation for empty or duplicate names | ✅ Verified |
| **Complete Today** | Toggles `new Date().toLocaleDateString('en-CA')` in `completedDates`; distinct completed styling on card & button | ✅ Verified |
| **Delete Habit** | Delete button on each card with confirmation dialog before removal | ✅ Verified |
| **Live Summary** | `Done today` stat (`X/Y`, `% Done`, progress bar) and active count pill update automatically | ✅ Verified |
| **Empty State** | Friendly empty-state card displayed when `habits` is empty | ✅ Verified |
| **`localStorage` Persistence** | Reads and writes wrapped in `try/catch` using `JSON.parse` / `JSON.stringify` | ✅ Verified |
| **Daily Quote Card** | Async/await fetch from `https://dummyjson.com/quotes/random` with `'Loading...'` state and local fallback quotes on error | ✅ Verified |

---

## 🎨 Design Guide Compliance
- **Navy (`#0B1F3A`)**: Header, brand name, headings, and completed states.
- **Teal (`#14B8A6`)**: Primary action buttons, progress bar, accents, and links.
- **Background (`#F8FAFC`)**: Page background.
- **Cards**: White (`#FFFFFF`) with soft shadow and `12px` border-radius.
- **Font**: Google Fonts **Inter** with system font fallbacks.
- **Spacing**: Multiples of 8px (`8px`, `16px`, `24px`, `32px`, `40px`, `48px`).

---

## 🚀 How to Run Locally or Deploy on GitHub Pages
1. Open `index.html` directly in a browser or serve the folder with any static HTTP server.
2. Push changes to the `main` branch of `Cpnsingh-dev/habitly`.
3. In repository **Settings** → **Pages**, deploy from `main` / `/ (root)`.
4. Access live URL: [https://cpnsingh-dev.github.io/habitly/](https://cpnsingh-dev.github.io/habitly/)
