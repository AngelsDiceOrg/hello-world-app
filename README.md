# Hello World App

> Managed by [AI SDLC Platform](https://github.com/AngelsDiceOrg/ai-sdlc-platform) | Jira: `HWA`

Final E2E test with full Vercel-GitHub integration

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Type checking
pnpm typecheck

# Linting
pnpm lint
```

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Package Manager**: pnpm

## Project Structure

```
hello-world-app/
├── app/              # Next.js App Router pages and layouts
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles (Tailwind)
├── components/       # Reusable React components
├── lib/              # Utility functions and shared logic
├── migrations/       # Database migrations
└── public/           # Static assets
```
