# Roadmap

This file tracks the active phase, near-term milestones, and intentionally deferred work.

## Current Phase
- Phase: prototype
- Goal: turn the strategy-memo concept into a polished portfolio prototype with a premium landing experience and a believable end-to-end demo flow.

## Active Milestones
- Replace seeded demo state with real persisted run data.
- Define how approval choices change the downstream memo state.
- Introduce reusable UI primitives for the investigation, run, and memo surfaces.
- Decide how real the MVP backend should be: simulation, lightweight orchestration, or durable workflow.
- Apply the new engineering-quality and Git/GitHub standards as the baseline for all future work.
- Apply the security baseline to auth, persistence, data handling, and integration design from the start.
- Expand automated test coverage beyond the first flow/state baseline.

## MVP Target
- One strategy investigation workflow that produces a decision memo.
- Three visible agents: planner, researcher, critic.
- Evidence panel with citations and confidence signals.
- Human approval gate before final synthesis.
- Premium interface language with motion, hierarchy, and replayable run state.
- Landing and demo-run experience polished enough to function as a portfolio proof-of-concept.
- End-to-end prototype loop: landing, intake, live run, and final memo.

## Flagship Expansion
- Multi-source ingestion for URLs, PDFs, notes, and transcripts.
- Searchable evidence graph and workspace memory.
- Branching runs for comparing alternate strategies.
- Evaluation layer for citation quality and hallucination risk.
- Collaboration features such as roles, approvals, and replay.

## Deferred Until Needed
- Auth and multi-user complexity.
- Worker infrastructure for long-running jobs.
- Broad general-purpose assistant behavior.

## Scope Discipline
- Prefer a narrow, unforgettable demo over a broad but shallow platform.
- Treat any feature that weakens visual clarity or the human-guided story as a cut candidate.
- Do not let speed erode the production-minded engineering bar or reviewability of changes.
- Do not accept prototype shortcuts that create security debt we would have to unwind later.
