# Decision Log

This file records durable project decisions so settled context does not need to be repeated.

## Decision Template
- ID:
- Date:
- Status:
- Decision:
- Why:
- Alternatives considered:
- Follow-up:

## Decisions

### D-001
- Date: 2026-03-05
- Status: accepted
- Decision: Build `Agent Observatory` as the flagship portfolio concept.
- Why: It best combines strong visual identity, advanced frontend craft, full-stack architecture, and visible human-in-the-loop AI orchestration.
- Alternatives considered: `Signal Studio`, `Taste Foundry`
- Follow-up: Define the first narrow use case for the MVP.

### D-002
- Date: 2026-03-05
- Status: accepted
- Decision: Use a taste-led collaboration model where the user owns creative direction and the agent owns structure, continuity, and execution support.
- Why: This keeps the product authored and intentional while allowing fast progress with low supervision.
- Alternatives considered: ad hoc collaboration without durable rules
- Follow-up: Keep the rule set and living docs updated after important work.

### D-003
- Date: 2026-03-05
- Status: accepted
- Decision: The first `Agent Observatory` MVP use case is a strategy memo workflow.
- Why: It provides a narrow, high-signal demo that naturally showcases research, critique, human approval, and a strong final artifact.
- Alternatives considered: market scan, product decision review, brand research dossier
- Follow-up: Explore multiple visual directions before locking the design language.

### D-004
- Date: 2026-03-05
- Status: accepted
- Decision: Explore the visual language through three clearly distinct style directions before selecting a primary design system.
- Why: Taste is a high-impact part of the portfolio value, and distinct studies make it easier to judge what actually feels authored instead of settling too early.
- Alternatives considered: one base direction with minor variants, a references-only phase before design exploration
- Follow-up: Evaluate the three directions and choose one to refine into the product UI.

### D-005
- Date: 2026-03-05
- Status: accepted
- Decision: Use `Editorial Noir` as the leading visual territory for the first UI concept.
- Why: It gives the project a stronger premium and portfolio-worthy point of view while keeping the interface calm, cinematic, and authored.
- Alternatives considered: `Observatory Core`, `Brutalist Intelligence`, hybrid approach
- Follow-up: Define the right interaction density and voice so the UI stays alive without losing restraint.

### D-006
- Date: 2026-03-05
- Status: accepted
- Decision: Make the interface spacious and cinematic, with a studio-like voice.
- Why: This keeps the product elegant and taste-led while reinforcing that the system is a creative strategic instrument, not a technical operations console.
- Alternatives considered: balanced layered density, richly instrumented density, research-lab voice, command-center voice
- Follow-up: Shape the UX flow and screen hierarchy around calm first-read clarity and strong artifact presentation.

### D-007
- Date: 2026-03-05
- Status: accepted
- Decision: Scaffold the MVP as a Next.js application with a polished landing page and a demo live-run route before building real orchestration.
- Why: This creates a high-quality portfolio shell quickly, proves the product direction visually, and leaves room to replace static demo content with real workflow state later.
- Alternatives considered: build orchestration first, defer visual implementation until after backend work
- Follow-up: Define the data model and replace the demo run with real persisted state.

### D-008
- Date: 2026-03-05
- Status: accepted
- Decision: Extend the prototype into a complete narrative loop with a seeded investigation intake, live run, and final memo route backed by a reusable demo state model.
- Why: The project now reads more like a real product journey, and the typed state layer creates a clearer bridge toward real persistence and orchestration.
- Alternatives considered: keep the prototype as a landing plus isolated run screen
- Follow-up: Replace the seeded state with real persisted runs and interactive approval outcomes.

### D-009
- Date: 2026-03-05
- Status: accepted
- Decision: Raise the default project bar to enterprise-quality engineering, production-readiness, and explicit Git/GitHub hygiene.
- Why: The project should demonstrate not only taste and product thinking, but also disciplined engineering and collaboration practices that would hold up in a serious team environment.
- Alternatives considered: keeping standards informal or implicit
- Follow-up: Apply these standards to future implementation, testing, commit structure, and review prep.

### D-010
- Date: 2026-03-05
- Status: accepted
- Decision: Treat security as a non-negotiable baseline from the beginning and codify secure-by-default standards in persistent rules and project docs.
- Why: Retrofitting security later creates unnecessary rework, blind spots, and inconsistent engineering habits. The project should be able to grow toward production without needing a philosophical reset.
- Alternatives considered: handling security as a later hardening phase
- Follow-up: Apply the security baseline to future auth, persistence, integrations, data handling, and deployment decisions.

### D-011
- Date: 2026-03-05
- Status: accepted
- Decision: Align the current repository with the newly established operating rules by adding Git hygiene, environment hygiene, onboarding docs, and CI validation now rather than later.
- Why: Standards are only real if the current codebase already follows them. Adding these basics now avoids drift between documented expectations and actual project state.
- Alternatives considered: documenting the gaps and fixing them later
- Follow-up: Add the first automated tests so validation covers behavior as well as lint, typecheck, and build.

### D-012
- Date: 2026-03-05
- Status: accepted
- Decision: Establish a default local Git workflow based on `commit:ready`, `push:ready`, contributor guidance, and a PR template instead of Git-config-dependent hooks.
- Why: This creates a consistent, low-friction hygiene habit without violating the rule against changing Git configuration, while still reinforcing small commits, validation, and reviewable pushes.
- Alternatives considered: relying on informal habits, forcing local hook configuration
- Follow-up: Use this workflow consistently and add automated tests so pre-push validation grows stronger over time.

### D-013
- Date: 2026-03-05
- Status: accepted
- Decision: Start the enterprise-hardening pass by extracting shared UI primitives, splitting landing/demo state into clearer domain modules, and adding the first automated tests for critical flow behavior.
- Why: This reduces duplication, makes future changes safer, and turns validation into a real engineering practice instead of a manual promise.
- Alternatives considered: continuing to build directly on duplicated page-level code without tests
- Follow-up: Expand automated coverage as real persistence, approval branching, and reusable app primitives are introduced.

### D-014
- Date: 2026-03-05
- Status: accepted
- Decision: Use smaller, purpose-specific commits as the default habit going forward instead of large bundled commits.
- Why: Reviewability, rollback safety, and project clarity all improve when commits map to distinct concerns with explicit intent.
- Alternatives considered: occasional catch-all commits for convenience
- Follow-up: Split future work by concern whenever the changes naturally separate.

### D-015
- Date: 2026-03-05
- Status: accepted
- Decision: Standardize the project on `pnpm` instead of `npm` for local development, validation, and CI.
- Why: The project should use one package manager consistently across lockfiles, scripts, contributor workflow, and CI to avoid drift and tool confusion.
- Alternatives considered: continuing with `npm`, mixed package-manager usage
- Follow-up: Keep future docs, scripts, and automation aligned with `pnpm`.
