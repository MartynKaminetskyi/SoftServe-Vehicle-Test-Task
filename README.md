# SoftServe-Vehicle-Test-Task

Vehicle list application built with React, TypeScript, and Vite.

## Features

- Vehicle table with loading and error states
- Debounced filtering across make, model, year, and price
- Column sorting (make, model, year, price) with direction toggle
- Inline price editing with validation and simulated async save state
- Unit/component tests with Vitest and Testing Library

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

```bash
# Start development server
npm run dev

# Lint source files
npm run lint

# Run tests once
npm run test

# Run tests in watch mode
npm run test:watch

# Create production build
npm run build
```

## CI

GitHub Actions workflow is included and runs on push and pull requests.  
Pipeline steps:

1. Install dependencies with `npm ci`
2. Run `npm run lint`
3. Run `npm run test`
4. Run `npm run build`
