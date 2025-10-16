# Workflow repo for the CA

## This project is a Noroff Workflow course assignment focused on improving a website’s development workflow using testing and automation tools.

This project shows setup for ESLint, Prettier, Husky (pre-commit), Vitest (unit), and Playwright (e2e).

## Requirements fulfilled:

- ESLint configured (including support for test globals)
- Prettier configured
- Husky + lint-staged set up to run before each commit
- Vitest installed and configured
- Unit tests for isActivePath and getUserName (all passing)
- Playwright installed and configured
- End-to-end tests for login and navigation (all passing)
- .env added to .gitignore and .env.example included

## To get started

Install all dependencies:

```bash
npm install
```

## Local development server

This project uses static files.
To start a local server, run:

```bash
npx http-server -c-1 -p 5173 .
```

Then you can open http://localhost:5173 in your browser

## Lint and format

check your code style and fix formatting:

```bash
npm run lint
npm run format
```

## Unit tests (Vitest)

Run all unit tests:

```bash
npm run test
```

## e2e tests (Playwright)

Make sure your local server is running, then run:

```bash
npm run e2e
```

## Environment variables

Create a `.env` file in the project root.  
This file should be listed in `.gitignore` so it will not be committed to Git.
See .env.example for a template.
