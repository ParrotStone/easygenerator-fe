# EasyGenerator Auth App (Frontend)

## What it is

React + Vite + TypeScript frontend for the Full Stack Test Task. Uses:

- React + Vite
- TypeScript
- TailwindCSS + shadcn/ui
- React Hook Form + Zod (validation)
- Wouter (routing)
- Vitest for tests
- Docker support

#### Tech Choice Rationale

> For this assignment, I opted for a React + TypeScript + Vite setup rather than a full framework like Next.js. This decision was driven by the need for simplicity, speed, and focus on the core authentication functionality. Using Vite keeps the project lightweight and improves development experience with faster builds without the overhead of server-side rendering or additional Next.js features.

## Setup

#### 1. Install

```
npm ci
```

#### 2. Copy env

```
cp .env.example .env
```

#### 3. Run dev

```
npm start
```

## Environment

Set `VITE_API_BASE_URL` to point to your backend (e.g. http://localhost:3000)

## Security notes

- Fetcher throws on non-OK responses and does not leak backend internals to UI.
- client-side Zod validation used & the backend server enforces validation.

## Docker

Build & run:

```
docker build -t frontend .
docker run -p 4173:4173 -e VITE_API_BASE_URL=http://backend:3000
```

## Tests & CI

- Run tests: `npm test`

## What I added (high-value)

- Central AuthProvider + `useAuth`
- ProtectedRoute
- Zod schemas + RHF
- Secure fetcher pattern
- Docker + tests + GitHub Actions CI skeleton

#### Token Storage Strategy

> Because the backend currently returns a JWT (without HttpOnly cookies), the frontend stores it in memory, with a localStorage fallback to enable persistent login across refreshes. This balances usability and security. A future improvement would be migrating to HttpOnly Set-Cookie tokens from the backend.
