# Mini Admin Dashboard

This project is a technical assessment representing a minimal version of an Admin Dashboard built with modern React for CBN Company.

## Features Scope

- **Login Page**: Secured authentication flow governed by Zod validations and React Hook form. Form state dictates real-time errors, blocking UI submissions until fields conform to specifications.
- **Remote Datatable Data Handling**: Generic remote datatable implementing loading, failure and success states gracefully.
- **Server-Side API Mocking Simulation**: Client-side mocking wrapper effectively reproducing server-side processing mechanics (limit pagination, ascending/descending data sorts, debounce text searches).

## Architecture & Technical Decisions

- **Vite & React (TypeScript)**: Employs a robust unbundled toolchain enabling rapid HMR feedback and type safety.
- **`pnpm`**: A fast, disk-space efficient package manager used per requirement.
- **Tailwind CSS & Shadcn UI**: Tailwind allows rapid prototyping whereas manually composed Shadcn generic elements bypass heavy install scripts allowing cleaner, isolated abstractions.
- **Custom Services**: Extracted logic away from Views (`src/services/*`) into isolated Service Objects ensuring components remain unaware of underlying fetch implementations or localStorage transactions.
- **React Router Dom (v6.4+ Data API Layouts)**: Establishes `ProtectedRoute` architectures rendering `Dashboard` specifically for authorized instances while falling back `/login` flows contextually.
- **BiomeJS Linter & Formatter**: Used `pnpm biome check` to check for typings and formatting conventions instead of slower Eslint/Prettier stacks. Set out config files enforcing stricter syntax standards globally.
- **Zod & Resolvers**: Used statically inferred scheme typings mitigating the risk of unknown payload injections inside Auth scopes.
- **Hooks Abstraction**: Abstracted repetitive `setTimeout` logics inside a `useDebounce` hook.

## Prerequisites

Before setting up the project, make sure you have the following installed on your machine:
- **Node.js** (v18.x or higher recommended)
- **pnpm** (Required package manager) - `npm install -g pnpm`

## Default Credentials

The application uses a simulated backend for authentication. To log in, you can use any valid email address and password, EXCEPT the password **`wrongpassword`**, which will trigger an "Invalid credentials" error.

**Suggested dummy credentials:**
- **Email**: `admin@example.com`
- **Password**: `password123`

## Running Guidelines

Follow these steps to run the application locally:

1. Clone or download the repository logic.
2. Initialize and align Node module dependencies.
   ```bash
   pnpm install
   ```
3. Startup development server bounds
   ```bash
   pnpm run dev
   ```
4. Navigate locally to the displayed host URL. (e.g., `http://localhost:5173`)

### Verification Scripts

To audit linting rules via BiomeJS, trigger:
```bash
pnpm biome check
```

To test strict type build compatibility:
```bash
pnpm run build
```

## Project Structure

```text
src/
├── components/   # Reusable UI elements (Shadcn components, generic Table, etc.)
├── features/     # Feature-based domains (auth, dashboard)
├── hooks/        # Custom React hooks (e.g., useDebounce)
├── layouts/      # Application layout wrappers
├── router/       # React Router setup & logic
├── services/     # API mocking and isolated data logic
└── types/        # Global TypeScript typings
```
