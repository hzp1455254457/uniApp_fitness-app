# Tasks: Setup uniApp Base Framework & Test Environment

- [ ] **Initialize Project Structure**
  - [ ] Ensure standard directories exist (`src/pages`, `src/static`, `src/components`, `src/utils`, `src/store`, `src/api`).
  - [ ] Create `manifest.json` and `pages.json` if missing or incomplete.

- [ ] **Environment Configuration**
  - [ ] Configure `vite.config.js` with path aliases (e.g., `@` for `src`).
  - [ ] Setup `eslint` and `prettier` for code formatting (optional but recommended).

- [ ] **State Management Setup**
  - [ ] Verify Pinia installation.
  - [ ] Ensure `src/main.js` correctly uses Pinia.

- [ ] **Test Framework Setup**
  - [ ] Install `vitest` and necessary dependencies (`@vue/test-utils`, `jsdom`).
  - [ ] Create `vitest.config.js` or update `vite.config.js` for test configuration.
  - [ ] Create a `tests` directory.

- [ ] **Verification**
  - [ ] Write a simple unit test (e.g., testing a utility function).
  - [ ] Run `npm run test` to verify execution.
