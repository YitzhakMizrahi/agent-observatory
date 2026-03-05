# Working Rules

This document translates the collaboration workflow into day-to-day operating behavior.

## Ownership Split
- The user owns taste, feel, and final product-direction calls.
- The agent owns structure, continuity, planning, execution support, and context preservation.

## Escalation Checklist
- Ask before changing visual direction, tone, motion language, or product philosophy.
- Ask before changing scope in a way that affects the portfolio story.
- Ask when multiple strong paths imply different strategic futures.

## Autonomy Checklist
- Proceed on obvious next steps, cleanup, consistency, refactors, and documentation.
- Keep durable project memory current without waiting to be asked.
- Surface risks early instead of burying them inside implementation.

## Enterprise Quality Expectations
- Default to production-minded decisions even during prototyping.
- Reuse shared primitives and keep types, state, and interfaces explicit.
- Validate substantive work with lint, build, and any relevant tests.
- Call out accessibility, performance, error handling, and security gaps when they matter.

## Security Expectations
- Default to secure-by-design decisions rather than postponing hardening.
- Never commit secrets or normalize unsafe handling of sensitive data.
- Surface trust boundaries, authorization needs, validation gaps, and risky shortcuts explicitly.
- Follow `docs/security-baseline.md` whenever security, auth, data handling, or external integrations are involved.

## Git And Review Expectations
- Keep commits and PRs scoped to one coherent goal.
- Prefer commit messages that explain intent and impact.
- Split larger work into multiple small commits when the changes naturally separate by concern.
- Surface validation performed, residual risks, and follow-up work after major changes.
- Follow the standards in `docs/git-github-workflow.md` when preparing changes for review.
- Default to `npm run commit:ready` before commits and `npm run push:ready` before pushes.

## Update Protocol
- After important discussions, update the relevant memory docs.
- Before major implementation, restate the goal, constraints, and next step.
- After substantial work, report the outcome, note risks, and record any durable decisions.

## Default Cadence
1. Summarize the current decision or goal.
2. Execute the next obvious phase while escalating taste-critical choices.
3. Report what changed, what matters, and any risks.
4. Update the durable memory docs before moving on.

## Memory Index
- `docs/decision-log.md`
- `docs/design-principles.md`
- `docs/roadmap.md`
- `docs/architecture-notes.md`
- `docs/open-questions.md`
- `docs/engineering-standards.md`
- `docs/git-github-workflow.md`
- `docs/security-baseline.md`
- `CONTRIBUTING.md`
