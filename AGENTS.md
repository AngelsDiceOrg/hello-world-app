# AGENTS.md - Hello World App

## Project Overview

- **Name**: Hello World App
- **Jira Key**: HWA
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Package Manager**: pnpm (required - do not use npm or yarn)
- **Styling**: Tailwind CSS

## Build Commands

```bash
pnpm install       # Install dependencies
pnpm dev           # Start development server
pnpm build         # Production build
pnpm start         # Start production server
pnpm typecheck     # Type checking
pnpm lint          # Linting
```

## Directory Structure

```
hello-world-app/
├── app/              # Next.js App Router pages and layouts
├── components/       # Reusable React components
├── lib/              # Utility functions and shared logic
├── migrations/       # Database migrations
└── public/           # Static assets
```

## Conventions

- Use Server Components by default; add `'use client'` only when interactivity is needed
- Use the Next.js 16 Metadata API for SEO
- Follow conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`
- Include `Closes HWA-XX` in commit messages to link to Jira
