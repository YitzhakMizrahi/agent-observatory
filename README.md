# Agent Observatory

A cinematic human-guided AI strategy memo workspace prototype.

## Requirements
- Node.js 18+
- npm 11+

## Development
```bash
npm install
npm run dev
```

The dev server defaults to `http://localhost:3001`.

## Validation
```bash
npm run validate
```

This runs:
- lint
- tests
- typecheck
- production build

## Git Workflow
```bash
npm run commit:ready
npm run push:ready
```

- Run `npm run commit:ready` before creating a commit.
- Run `npm run push:ready` before pushing.
- See `CONTRIBUTING.md` for the default commit and PR workflow.

## Current Demo Flow
- `/`
- `/investigation/new`
- `/run/demo`
- `/memo/demo`

## Environment
No runtime environment variables are required yet.
If that changes, add safe example values to `.env.example` before introducing them in code.
