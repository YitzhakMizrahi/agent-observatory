# Screen Architecture

This document translates the MVP concept into concrete UI regions, responsibilities, and component layers.

## Architecture Goals
- Keep the first read calm, cinematic, and premium.
- Preserve a strong center of gravity on the main narrative.
- Reveal depth progressively rather than exposing all system state at once.
- Make the human approval step visually and structurally central.

## Global Structure

### App Shell
- Persistent brand mark and minimal top navigation
- Shared atmospheric background and layout frame
- Responsive spacing system that preserves large-screen drama without breaking on laptop widths

### Primary Routes
- `/` landing experience
- `/run/demo` live run view for the first polished scenario
- Future routes: final memo detail, archived runs, replay mode

## Route 1: Landing

### Layout Zones
- Hero statement zone
- Product philosophy zone
- Featured strategy memo preview
- Transition call-to-action into the demo run

### Component Stack
- `HeroStatement`
- `PhilosophyStrip`
- `ArtifactPreviewCard`
- `PrimaryCta`

### Responsibilities
- Explain the product in under 20 seconds
- Establish the emotional and visual tone
- Preview that the output is a high-value memo, not just agent chatter

## Route 2: Live Run

### Layout Zones
- Left rail: run metadata and active agents
- Center stage: timeline and approval moments
- Right rail: contextual detail for the selected step
- Lower evidence band: citations, signals, and source fragments

### Component Stack
- `RunHeader`
- `AgentPresenceRail`
- `RunTimeline`
- `ApprovalCheckpointCard`
- `StepDetailPanel`
- `EvidenceBand`
- `MemoPreviewPanel`

### Responsibilities
- Make the orchestration feel alive without crowding the screen
- Keep the timeline as the narrative backbone
- Let evidence feel inspectable but secondary until invited
- Make approval feel like a pause in momentum, not a modal interruption

## Route 3: Final Memo

### Layout Zones
- Executive framing header
- Memo body
- Linked supporting evidence
- Risks and dissent summary
- Suggested next moves

### Component Stack
- `MemoHero`
- `RecommendationBlock`
- `EvidenceLinks`
- `RisksPanel`
- `NextActionsList`

### Responsibilities
- Deliver the strongest portfolio artifact in the flow
- Prove that the system creates something concrete and valuable
- Preserve traceability back to evidence and dissent

## Hierarchy Rules
- Only one primary focus area should dominate the screen at a time.
- Secondary panels should support the current narrative moment, not compete with it.
- Visual escalation should occur at approval checkpoints and final artifact moments.
- Dense metadata should be hidden behind interaction until needed.

## Responsive Intent
- Desktop and laptop are the primary target for the portfolio presentation.
- Tablet should preserve the central narrative by stacking side panels below the timeline.
- Mobile can be deferred or handled as a reduced narrative presentation if needed.
