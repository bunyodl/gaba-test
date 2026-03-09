# Users Catalog

React + TypeScript test task with a user catalog powered by the public
`DummyJSON` API.

## Features

- users list with avatar, name, email, company, location, and phone
- search by name
- pagination
- URL-driven state with `q` and `page` query params
- loading, empty, and error states
- global error boundary fallback

## Stack

- React 19
- TypeScript
- Vite
- ESLint

## API

- base URL is configured through `VITE_API_URL`
- default value in `.env.example`: `https://dummyjson.com`
- endpoints used:
  - `GET /users`
  - `GET /users/search`

## Run Locally

1. Install dependencies:

```bash
pnpm install
```

2. Create env file:

```bash
cp .env.example .env
```

3. Start the dev server:

```bash
pnpm dev
```

## Scripts

```bash
pnpm dev
pnpm build
pnpm lint
pnpm preview
```

## Project Structure

```text
src/
  features/users/
    api/        users requests
    model/      query state and typed models
    ui/         page and reusable UI blocks
    lib/        small user-specific helpers
  shared/
    api/        generic API helpers
    config/     env config
    ui/         app-level fallback UI
```

## Notes

- URL query params are the source of truth for search and pagination.
- Files are split by responsibility and kept intentionally small.
- The app has a global `ErrorBoundary`, while network errors are handled
  locally inside the catalog page.

## Verification

Project was verified with:

```bash
pnpm lint
pnpm build
```
