Total Effort: **18 hours**

Date | Time | Core Focus & Deliverables |

2026-08-06 | 1.5h | Architecture & Setup: Project initialization, Vite + React + TypeScript configuration, Tailwind CSS setup, folder structure design, and schema definitions (`inbox.schema.ts`, `ai.schema.ts`). |

2026-08-09 | 2.5h | Core UI & Data Table: Implemented generic `Table` component with keyboard navigation (<kbd>j</kbd>/<kbd>k</kbd> focus shifting, <kbd>Enter</kbd> trigger), custom badges (`StatusBadge`, `PriorityBadge`), and responsive container wrapper. common component `dropdown, search input, table` |

2026-08-10 || 5h | Core UI & Data Table: Implemented all common component that works a s a generic component like `dropdown, SearchInput, Modal, Tabs`. write resusable compnent for `detailstab, aitab`. Implement servce file, loader of table.

2026-08-11 | 2.5h | Accessible Modal & Controls: Built `ItemModal` with WCAG focus trap, ESC key dismissal, focus restoration, and accessible filters (`Dropdown`, `SearchInput`, `Tabs`). |

2026-08-11 | 2.5h | Accessibility Audit & Polishing: Ran Lighthouse accessibility audits, resolved ARIA label & `aria-labelledby` mismatches, tuned color contrast ratios to 7:1+ (WCAG AA compliant), and finalized documentation. |

2026-08-12 | 2.0h | AI Integration & Schema Validation: Refactored AI service to functional architecture (`ai.service.ts`), added Zod runtime schema validation (`AiTriageResponseSchema`), simulated network latency/failures, and built Debug Mode toggle with raw JSON inspector.

2026-08-12 | 2.0h | Error Handling & Async States: Created unified `ErrorPage` (404, 500, 503 support) with `ApiError` handling, added Skeleton loader UI for inbox table, and built actionable empty filter states. |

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
