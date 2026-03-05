# Git And GitHub Workflow

This document sets the default expectations for commits, branches, and pull requests.

## Change Scope
- Keep each branch and PR focused on one coherent goal.
- Do not bundle unrelated cleanup, refactors, and feature work unless they are inseparable.
- Prefer reviewable increments over large opaque dumps of change.
- When a larger milestone includes multiple clear sub-parts, split them into separate commits with purpose-specific messages.

## Commit Expectations
- Write commit messages that explain intent and value, not just file churn.
- Keep commits coherent enough that each one tells a clear story.
- Avoid committing generated files, local scratch artifacts, or secrets.
- If the repository develops a house style, follow it consistently.
- Use `npm run commit:ready` as the default pre-commit local validation step.
- Avoid "bundle commits" that combine docs, tooling, UI, refactors, and behavior changes unless that grouping is genuinely inseparable.

## Recommended Commit Shape
- Good: `build memo route for end-to-end prototype flow`
- Good: `refine demo state model for reusable investigation data`
- Bad: `updates`
- Bad: `fix stuff`

## Pull Request Expectations
- Summarize what changed and why it matters.
- Include validation performed, such as `npm run validate`, tests, or manual flow checks.
- Call out risk areas, follow-up work, and any deliberate scope cuts.
- Keep the PR description understandable without forcing the reviewer to infer intent from the diff.
- Use the repository pull request template for consistency.

## CI Expectation
- Keep the GitHub Actions validation workflow passing.
- Treat broken CI as a release blocker, not a cleanup task for later.
- Use `npm run push:ready` as the default local pre-push validation step.

## Git Safety
- Do not rewrite history or use destructive commands unless explicitly requested and safe.
- If unexpected changes appear in the working tree, stop and ask before touching them.
- Do not commit secrets, credentials, or environment-specific values.

## Default Review Mindset
- Prioritize correctness, regressions, UX breakage, security concerns, and missing validation.
- Treat code review as product-quality review, not style-only review.
