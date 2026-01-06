# Tasks: Setup uniApp Base Framework & Test Environment

- [x] **Initialize Project Structure**
  - [x] Ensure standard directories exist (`src/pages`, `src/static`, `src/components`, `src/utils`, `src/store`, `src/api`).
  - [x] Create `manifest.json` and `pages.json` if missing or incomplete.

- [x] **Environment Configuration**
  - [x] Configure `vite.config.js` with path aliases (e.g., `@` for `src`).
  - [x] Setup `eslint` and `prettier` for code formatting (optional but recommended).

- [x] **State Management Setup**
  - [x] Verify Pinia installation.
  - [x] Ensure `src/main.js` correctly uses Pinia.

- [x] **Test Framework Setup**
  - [x] Install `vitest` and necessary dependencies (`@vue/test-utils`, `jsdom`).
  - [x] Create `vitest.config.js` or update `vite.config.js` for test configuration.
  - [x] Create a `tests` directory.

- [x] **Verification**
  - [x] Write a simple unit test (e.g., testing a utility function).
  - [x] Run `npm run test` to verify execution.
