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

### What Was Changed to Improve Performance

**DOM Node Reduction & Native Controls:**

- Replaced heavy custom dropdown overlays with lightweight native `<select>` controls styled via Tailwind. This reduced total DOM depth, eliminated unnecessary JS event listeners, and improved initial render times.

**CSS Hardware Acceleration:**

- Used composited Tailwind utilities (`transition-colors`, `will-change-transform`) for active button focus rings and modal backdrops, ensuring 60 FPS animations without triggering layout repaints.

### 🛑 What Was Intentionally NOT Optimized (And Why)

1. **Artificial Network Latency in Services (`300ms` / `800ms` Delays):**
   - _Why:_ The mock services deliberately retain artificial `setTimeout` delays to simulate real-world REST/AI API latency. This allows testing of UI Skeleton loaders, disabled button states, and `AbortController` signal handling.

2. **Virtual Scrolling (`@tanstack/react-virtual`):**
   - _Why:_ For the current dataset size (~50–100 items), standard DOM rendering yields instant paisnt times without memory overhead. Introducing virtualization premature optimization would add extra bundle weight for negligible gain.

### lighthouse screenshot: https://drive.google.com/file/d/1RROT7zedlRRK9unjNu5EFbYYCvtRVxMH/view?usp=drive_link

## 🚀 Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

Make sure you have the following installed on your machine:

- **Node.js**: `v18.x` or higher (recommended `v20+`)
- **npm**: `v9.x` or higher (or `pnpm` / `yarn`)

---

### 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ravi080298/ai-triage.git
   cd ai-triage-inbox
   ```
   npm install
