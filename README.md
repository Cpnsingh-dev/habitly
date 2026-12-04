# Habitly — Daily Habit Tracker 🎯

> **CodGen Frontend Internship | Week 3 Task Submission**  
> **Topic:** Streaks, Chart & Filters (Streaks & Insights)  
> **Student:** Chandra Pratap Narayan Singh  
> **Repository:** [https://github.com/Cpnsingh-dev/habitly](https://github.com/Cpnsingh-dev/habitly)  
> **Live Site (GitHub Pages):** [https://cpnsingh-dev.github.io/habitly/](https://cpnsingh-dev.github.io/habitly/)

---

## 📋 Week 3 Requirements Checklist

| Requirement | Implementation | Status |
|-------------|----------------|--------|
| **Streak Counter** | Pure `calculateStreak(completedDates)` counts consecutive days (stepping back from yesterday if today isn't completed yet); displayed on every habit card | ✅ Verified |
| **Weekly Chart** | Pure HTML + CSS 7-day bar chart (`renderWeeklyChart`) showing daily completion % with weekday labels and today highlighted | ✅ Verified |
| **Live Summary Stats** | Live `Done today` (`X/Y`), `Best streak` (highest current streak across habits), and `This week` (7-day completion rate) | ✅ Verified |
| **Filters** | `All`, `Done today`, and `Pending` buttons with active states; active filter stays applied after add, complete, or delete | ✅ Verified |
| **Edge Cases** | Zero-habit state renders `0/0`, `0 days`, `0%`, and `0%` bars with zero divide-by-zero errors | ✅ Verified |
| **Week 2 Features** | Add/complete/delete habits, inline validation, `localStorage` (`try/catch`), and async daily quote with fallback | ✅ Verified |

---

## 🎨 Design Guide Compliance
- **Navy (`#0B1F3A`)**: Header, headings, active filter pills, and completed button states.
- **Teal (`#14B8A6`)**: Primary buttons, progress bars, today's chart highlight, and links.
- **Background (`#F8FAFC`)**: Page background.
- **Cards**: White (`#FFFFFF`) with soft shadow and `12px` border-radius.
- **Font**: Google Fonts **Inter** with system font fallbacks.
- **Spacing**: Multiples of 8px (`8px`, `16px`, `24px`, `32px`, `40px`, `48px`).

---

## 🚀 How to Run Locally or Deploy on GitHub Pages
1. Open `index.html` directly in a browser or serve the folder with any static HTTP server.
2. Commit and push changes to the `main` branch of `Cpnsingh-dev/habitly`.
3. Access live URL: [https://cpnsingh-dev.github.io/habitly/](https://cpnsingh-dev.github.io/habitly/)
