# Project Context

## Purpose
**Fitness App Framework** is a robust uniApp-based foundation designed for rapid development of cross-platform fitness applications.
It targets **WeChat Mini Programs** and **Mobile Apps (iOS/Android)**, providing out-of-the-box support for:
- Fitness training plan generation
- Global state management
- Unified network request handling

## Tech Stack
- **Core Framework**: [uni-app](https://uniapp.dcloud.net.cn/) (v3.0.0+)
- **UI Framework**: Vue.js 3 (Composition API, v3.4.21+)
- **Build Tool**: Vite (v5.2.8)
- **State Management**: [Pinia](https://pinia.vuejs.org/) (v2.1.7+)
- **CSS Preprocessor**: SCSS (Standard uni-app support)
- **Internationalization**: vue-i18n (v9.1.9)

## Project Conventions

### Directory Structure
- `src/api/`: Encapsulated network request modules (interceptor-based).
- `src/store/`: Global state management using Pinia stores.
- `src/pages/`: Application pages (mapped in `pages.json`).
- `src/static/`: Static assets (images, icons).
- `src/utils/`: Shared utility functions.
- `src/components/`: Global reusable components.

### Code Style
- **Script**: Use Vue 3 `<script setup>` syntax for all components.
- **Styling**: Scoped CSS/SCSS in `.vue` files; global styles in `uni.scss`.
- **Naming**: 
  - Components: PascalCase (e.g., `TrainingCard.vue`)
  - Files/Directories: kebab-case (e.g., `user-profile/`)
  - Variables/Functions: camelCase

### Configuration
- **Routing**: Defined in `pages.json`.
- **App Config**: Defined in `manifest.json`.

## Domain Context
### Fitness Module
- **User Goals**: 
  - `muscle` (Strength Training)
  - `weight_loss` (Cardio/HIIT)
  - `endurance` (Stamina Building)
- **Training Plan**: A generated weekly schedule containing specific exercises based on the selected goal.

## External Dependencies
- **uni-app Ecosystem**: Heavily relies on DCloud's plugin ecosystem for native capabilities.
