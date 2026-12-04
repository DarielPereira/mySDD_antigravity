---
name: sdd-specify
description: >-
  Start a new feature following Spec-Driven Development: clarifies requirements,
  creates a numbered feature branch (feat/NNN-slug), and drafts
  specs/NNN-slug/spec.md for user approval. Use when the user asks to specify,
  propose, or start a new feature.
---

# SDD Phase 1: Specify

Create a clear, testable specification on a dedicated feature branch before any planning or coding.

## Steps

1. **Check Git State & Project Context**
   - Verify a clean working tree (`git status`) and find the next 3-digit spec number in `specs/` (starting at `001`).
   - Read [docs/project-overview.md](../../../docs/project-overview.md) and [docs/constitution.md](../../../docs/constitution.md).
   - If `docs/project-overview.md` is still `Status: Template`, offer to seed it from the user's project notes first.

2. **Clarify & Critically Scope Requirements**
   - If the request has ambiguities, hidden edge cases, or unnecessary scope/cost, ask 2–5 concise questions and suggest leaner alternatives before drafting.

3. **Create Feature Branch & Draft `specs/NNN-<slug>/spec.md`**
   - Create and switch to `feat/NNN-<slug>` from `main` (never work on `main`).
   - Draft `specs/NNN-<slug>/spec.md` from [specs/_templates/spec.md](../../../specs/_templates/spec.md), keeping it focused on **what/why** with concrete, testable Acceptance Criteria (`AC-1`, `AC-2`, ...).

4. **Approve & Commit Spec**
   - Present a concise summary of `spec.md` and wait for explicit user approval.
   - Once approved, set **Status** to `Approved`, add the feature to the roadmap in `docs/project-overview.md` (logging any key product decisions), and commit locally: `docs: add spec NNN-<slug>`.
   - Do **not** code yet; suggest `sdd-plan` next.

## Verification
- Branch is `feat/NNN-<slug>` (not `main`).
- `specs/NNN-<slug>/spec.md` has testable Acceptance Criteria and zero unresolved Open Questions.
