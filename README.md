# Agent Observatory

A cinematic human-guided AI strategy memo workspace prototype.

## Requirements
- Node.js 18+
- pnpm 10+

## Development
```bash
pnpm install
pnpm dev
```

The dev server defaults to `http://localhost:3001`.

## Validation
```bash
pnpm validate
```

This runs:
- lint
- tests
- typecheck
- production build

## Git Workflow
```bash
pnpm commit:ready
pnpm push:ready
```

- Run `pnpm commit:ready` before creating a commit.
- Run `pnpm push:ready` before pushing.
- See `CONTRIBUTING.md` for the default commit and PR workflow.

## Current Demo Flow
- `/`
- `/investigation/new`
- `/run/demo`
- `/memo/demo`

## Environment
No runtime environment variables are required yet.
If that changes, add safe example values to `.env.example` before introducing them in code.
