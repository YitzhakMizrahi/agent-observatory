# Architecture Notes

This file stores the current system shape, constraints, and technical tradeoffs.

## Product Loop
1. User submits a strategic question or decision to investigate.
2. A planner agent decomposes the work into tracks.
3. Specialist agents gather evidence, critique weak spots, and synthesize findings.
4. The system pauses at key approval checkpoints.
5. The human approves, redirects, or overrides.
6. The system generates a final artifact such as a strategy memo.

## Initial System Slices
- App shell: landing, workspace, run timeline, evidence panel, final artifact view.
- Orchestration layer: planner, researcher, critic, synthesizer, and approval checkpoints.
- State model: run, step, evidence item, approval event, artifact.
- Persistence: store runs and decisions so sessions are inspectable and replayable.

## Current Prototype Stack
- Next.js App Router with TypeScript
- Tailwind CSS v4 for the visual system
- Framer Motion for cinematic transitions and state emphasis
- Seeded demo state standing in for the future orchestration layer
- Shared UI primitives for page shells, headers, surfaces, actions, and section labels
- Vitest + Testing Library for the first automated flow and state checks

## Current Implemented Routes
- `/` landing page that frames the product and previews the memo artifact
- `/investigation/new` intake route that frames the strategic question and seeded context
- `/run/demo` live-run prototype with visible agent activity, approval checkpoint, evidence band, and memo preview
- `/memo/demo` final memo route with recommendation, evidence, risks, and next actions

## Current Demo State Model
- `DemoRun` contains the strategic question, seeded context, status, recommendation, and artifact summary
- `TimelineStep` models the visible run progression for planner, researcher, critic, approval, and synthesizer states
- `EvidenceItem` captures source, insight, and confidence for supporting material
- `MemoSection` models the final artifact as structured content rather than plain prose blobs
- Route and selection helpers make run navigation and critical state derivation explicit and testable

## Architectural Priorities
- Favor explicit state transitions over hidden agent behavior.
- Make citations and evidence first-class objects, not presentation details.
- Design the event model early because timeline, observability, and replay depend on it.
- Start simple enough to demo quickly, but avoid dead-end abstractions.

## Security Priorities
- Keep trust boundaries explicit as real persistence, auth, and agent actions are introduced.
- Design future approval and memo workflows so authorization can be enforced clearly.
- Avoid leaking sensitive or future user data through logs, client state, seeded examples, or debugging helpers.
- Treat integrations, credentials, and external data ingestion as high-discipline areas from the start.

## Early Constraints
- The first version should be impressive with limited moving parts.
- Human approval must affect the result in an observable way.
- The UX should not depend on fake complexity or unreadable dashboards.

## Expected Tradeoffs
- A believable orchestration UX may be more valuable early than maximum backend sophistication.
- Retrieval should only be introduced when it strengthens the narrative and demo quality.
- Rich motion and live system feedback must not compromise clarity or performance.
