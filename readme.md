# Bizyl Tech Challenge – Enhanced Solution

## Why this approach?
Instead of patching bugs inline, I approached this as if I were extending a real production system:
- **Backend** → Middleware-driven validation, clean utils, extensible routes.
- **Frontend** → Hook-based data fetching (`useJobs`), separation of concerns, error handling like production apps.

## What’s Done
- **Sorting Fix:** Jobs sorted by `postedDate` (newest first).
- **Validation:** Middleware ensures `title` is present and `salary` is numeric.
- **Frontend Bugs Fixed:** Spinner clears on error, proper error UI added.
- **Filtering:** Users can filter by job type (`full-time`, `part-time`, `remote`).
- **Refactor:** Extracted `useJobs`, `JobItem`, and `JobFilter` for modularity.

## Assumptions
- Jobs data is small enough to filter client-side.
- Only standard job types are expected (full-time, part-time, remote).
- API always returns ISO date strings.

## If Given More Time
- Add **unit tests** (Jest + React Testing Library for frontend, Supertest for backend).
- Move mock data to a mock DB layer for future persistence.
- Add **pagination & search** for scalability.
- Improve UI with accessibility & empty states.

---