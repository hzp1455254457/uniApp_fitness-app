# Specification: Framework & Environment Setup

## Directory Structure
The project will adhere to the following structure:
```
src/
├── api/            # API request modules
├── components/     # Reusable Vue components
├── pages/          # Application pages (views)
├── static/         # Static assets (images, etc.)
├── store/          # Pinia state stores
├── utils/          # Utility functions
├── App.vue         # Root component
├── main.js         # Entry point
├── manifest.json   # uniApp configuration
└── pages.json      # Page routing configuration
```

## State Management (Pinia)
- **Library**: `pinia`
- **Configuration**: Installed as a plugin in `main.js`.
- **Stores**: Modular stores located in `src/store/*.js`.

## Testing Framework (Vitest)
- **Runner**: `vitest`
- **Environment**: `happy-dom` (to simulate browser environment for Vue components).
- **Configuration**:
  - `globals: true` (optional, for Jest-like API).
  - `environment: 'happy-dom'`.
- **Location**: Tests can be co-located or in a dedicated `tests/` directory. For this setup, we will use a `tests/` directory at the project root or `src/`.

## Build Tool (Vite)
- **Aliases**:
  - `@` -> `./src`
- **Plugins**: `@dcloudio/vite-plugin-uni` (Standard uniApp plugin).
