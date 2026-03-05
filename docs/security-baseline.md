# Security Baseline

This document defines the secure-by-default standards for the project so security does not become deferred cleanup work.

## Core Principle
- Security is part of product quality, not a separate future phase.
- Prefer reducing attack surface early over retrofitting controls after behavior spreads through the codebase.
- Any deferred security gap should be named explicitly in project memory with a clear follow-up path.

## Secrets And Configuration
- Never commit secrets, credentials, tokens, private keys, or real environment values.
- Keep example environment files sanitized and clearly fake.
- Document environment-sensitive behavior so deployments do not depend on hidden assumptions.

## Data Handling
- Minimize collection and persistence of sensitive data.
- Do not expose sensitive values in client state, logs, seeded demo data, or UI surfaces.
- Treat evidence, user submissions, approvals, and future agent outputs as data that may eventually require retention and access controls.

## Input Validation And Trust Boundaries
- Validate inputs at trust boundaries instead of trusting client-provided values.
- Prefer server-side enforcement for privileged actions and sensitive state transitions.
- Keep domain contracts explicit so unsafe data movement is easy to spot.

## Auth, Authorization, And Sessions
- Treat authentication and authorization as architecture decisions, not implementation details.
- Use least-privilege assumptions for future roles, approvals, admin actions, and integrations.
- If auth is deferred for scope reasons, document what protections must exist before production exposure.

## Dependencies And Supply Chain
- Prefer mature, maintained dependencies with clear value.
- Avoid adding packages when platform or existing utilities already solve the need.
- Review dependency additions with the same seriousness as code additions.

## Logging And Observability
- Do not log secrets, tokens, raw credentials, or unnecessary sensitive payloads.
- Make operational logs useful without leaking private information.
- If telemetry or external monitoring is introduced later, define redaction and access rules first.

## Frontend Security Basics
- Avoid unsafe HTML injection and do not introduce bypasses casually.
- Keep navigation, external links, and user-provided content handling intentional.
- Treat client code as observable and untrusted; never rely on it as the only security boundary.

## API And Workflow Security
- Design approval flows, memo generation, and future agent actions so authorization can be enforced clearly.
- Make state transitions auditable where they affect user-visible outcomes or access.
- Keep privileged actions explicit rather than hidden inside broad utility helpers.

## Production-Readiness Security Checklist
- Secrets are excluded from version control.
- Trust boundaries are identified and validated.
- Sensitive data exposure in logs and UI has been reviewed.
- Deferred security work is documented rather than forgotten.
- Auth and authorization requirements are explicit before shipping real user access.
