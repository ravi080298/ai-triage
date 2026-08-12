### 📊 Effort Summary

- **Total Time Spent:** 18 Hours (See [`TIMELOG.md`](./TIMELOG.md) for daily breakdown)
- **Core Architecture:** Functional React + TypeScript, Tailwind CSS, Zod Runtime Validation

### What Was Cut / De-Scoped (Pragmatic Engineering Decisions)

1. **Custom Select Dropdown replaced with Accessible Native Controls:**
   - **Why it was changed:** Custom ARIA listboxes can introduce keyboard and `aria-labelledby` reference mismatches. Replaced custom listbox overlays with high-contrast native `<select>` controls bound strictly to screen-reader `<label>` elements via `useId()`. This directly resolved Lighthouse accessibility issues and raised the score from **86 → 91 → 100**.

2. **Persistent Back-End /**
   - **Why it was de-scoped:** Prioritized in-memory state with strict **Zod runtime schema validation** to treat AI as an unreliable third-party dependency (handling schema drift, missing keys, and invalid confidence scales) rather than spending hours on browser storage persistence.

3. **Multi-Select Bulk Actions:**
   - **Why it was de-scoped:** Deferred batch operations ("Mark 5 items Done at once") to double-down on single-row keyboard productivity (<kbd>j</kbd>/<kbd>k</kbd> navigation, <kbd>Enter</kbd> modal inspect, <kbd>ESC</kbd> dismissal).

### 🚀 Future Enhancements (What I'd Do Next)

1. **Optimistic UI Updates with Toast Rollbacks:**
   - Implement immediate status UI transitions when a user marks an item "Done", accompanied by a 5-second **Undo Toast Banner** before committing the change to the background state.

2. **Virtual Scroll List Optimization:**
   - Integrate `@tanstack/react-virtual` into the main `Table` component to guarantee 60 FPS scrolling and low DOM memory footprints when handling 10,000+ inbox items.

3. **Expanded Keyboard Shortcut Overlay (`?` Key):**
   - Add a global shortcut listener (<kbd>?</kbd>) displaying a modal key map (<kbd>g</kbd> <kbd>i</kbd> for inbox, <kbd>/</kbd> for instant search focus, <kbd>r</kbd> for AI re-analysis).

4. **Automated Accessibility Testing in CI/CD:**
   - Add React Testing Library or jest automated E2E tests that always keep our code conssistent, bug free, avoid to fail any corner case and didn't get production bug.
