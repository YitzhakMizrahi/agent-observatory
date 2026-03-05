# Engineering Standards

This document defines the quality bar for moving the project from prototype toward enterprise-grade and production-ready.

## Core Principles
- Prefer clear, typed, maintainable code over clever one-off implementations.
- Optimize for safe iteration: explicit state, understandable boundaries, and low-risk refactors.
- Treat reliability, accessibility, performance, and observability as first-class product concerns.

## Code Quality
- Keep modules focused and avoid mixing presentation, state, and domain logic unnecessarily.
- Reuse shared primitives before duplicating UI patterns or state transformations.
- Name things for intent and domain meaning, not for implementation trivia.
- Add comments only when the reasoning is non-obvious and worth preserving.

## State And Data Modeling
- Prefer structured domain models over ad hoc object shapes spread across components.
- Keep client-facing state serializable and traceable.
- Design state transitions so approval, replay, persistence, and auditability are possible later.
- When introducing backend behavior, define input and output contracts clearly.

## UX Quality
- Handle loading, empty, success, and error states for important flows.
- Keep responsive behavior intentional rather than accidental.
- Meet a basic accessibility bar: semantic markup, keyboard-friendly interactions, readable contrast, and clear labels.
- Preserve the calm editorial visual language while still making system state legible.

## Validation Bar
- After substantive changes, run relevant linting, type checks, and build verification.
- Use `npm run validate` as the default local validation path unless a more targeted check is needed.
- Add tests when behavior becomes important enough that regressions would be costly or embarrassing.
- Prefer targeted tests around domain behavior, state transitions, and critical UI flows.
- Record known risks or deferred hardening work instead of hiding it.

## Security Expectations
- Build with secure defaults instead of assuming hardening will happen later.
- Validate inputs at trust boundaries and prefer server-side enforcement for sensitive actions.
- Minimize sensitive data exposure in logs, demo content, client state, and UI surfaces.
- Treat auth, authorization, session handling, and dependency additions as explicit engineering decisions.
- Follow the standards in `docs/security-baseline.md` whenever security-relevant behavior is touched.

## Production-Readiness Checklist
- Configuration is explicit and environment-sensitive behavior is documented.
- Secrets stay out of the repo and out of committed examples.
- Failure paths and degraded states are considered for key workflows.
- Major technical shortcuts are logged in project memory with a follow-up plan.
- The app can be built, run, and reasoned about by someone other than the original author.
