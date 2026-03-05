# Contributing

## Working Style
- Keep changes focused on one coherent goal.
- Prefer small, reviewable commits over large mixed changes.
- Do not mix unrelated cleanup, refactors, and feature work unless they are inseparable.

## Before Commit
```bash
npm run commit:ready
```

This should be the default check before creating a commit.

## Before Push
```bash
npm run push:ready
```

This runs the full validation path and should be the default check before pushing.
That includes lint, tests, typecheck, and production build verification.

## Commit Guidance
- Write commit messages that explain intent and value.
- Good: `build final memo route for end-to-end prototype flow`
- Good: `add ci validation and repo hygiene baseline`
- Bad: `updates`
- Bad: `misc fixes`

## Pull Requests
- Use the PR template.
- Summarize what changed, why it matters, and how it was validated.
- Call out risks, deferred work, and follow-up items explicitly.

## Safety
- Never commit secrets or environment-specific credentials.
- Do not rewrite history or use destructive git commands unless explicitly intended and safe.
- If the working tree contains unexpected changes, stop and review before proceeding.
