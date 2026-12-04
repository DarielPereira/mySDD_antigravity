---
name: sdd-plan
description: >-
  Translate an approved feature specification (specs/NNN-slug/spec.md) into a
  concrete technical blueprint, atomic TDD task checklist, and (when relevant)
  vetted MCP server recommendations in specs/NNN-slug/plan.md. Use after a spec
  is approved and before implementing code.
---

# SDD Phase 2: Plan

Design the simplest, most cost-effective technical solution that satisfies the approved spec and break it into atomic TDD tasks.

## Steps

1. **Verify Prerequisites & Inspect Code**
   - Confirm current branch is `feat/NNN-<slug>` (never `main`), `specs/NNN-<slug>/spec.md` is `Approved`, and open questions are resolved.
   - Read [docs/project-overview.md](../../../docs/project-overview.md), [docs/constitution.md](../../../docs/constitution.md), and relevant files in `backend/` / `web/`.

2. **Critically Evaluate Design & Cost Trade-offs**
   - Favor existing code, standard libraries, and low-cost/open-source options over new dependencies or paid services.
   - When introducing a new dependency, external service, or non-trivial abstraction, evaluate at least one simpler/lower-cost alternative and document the technical justification.

3. **Evaluate Relevant MCP Servers (When Applicable)**
   - Skip (write `None needed` in `plan.md`) for purely local features or when active MCPs already cover the need.
   - Otherwise, read [references/mcp-discovery.md](./references/mcp-discovery.md), search trusted registries, and shortlist 1–3 vetted, Antigravity-compatible (`Stdio` or `Streamable HTTP`) servers. Never enable or modify MCP configs without user approval.

4. **Draft `specs/NNN-<slug>/plan.md`**
   - Use [specs/_templates/plan.md](../../../specs/_templates/plan.md) covering: technical design & trade-offs, affected files, TDD test strategy (with mock boundaries), ordered atomic tasks (`T1`, `T2`, ...), and optional MCP recommendations.

5. **Approve & Commit Plan**
   - Present the plan, key trade-offs, and any MCP suggestions for review.
   - If the user approves any MCP servers, add them to `.agents/plugins/mcp-template/mcp_config.json` (plus any env vars to `.env.example`) and note `agy plugin enable mcp-template`.
   - Once approved, set `plan.md` to `Approved` (`spec.md` to `In Progress`), log significant architectural decisions in `docs/project-overview.md`, and commit locally: `docs: add plan for NNN-<slug>`.

## Verification
- Every Acceptance Criterion in `spec.md` maps to at least one test and atomic task.
- Added dependencies/services are technically justified against lower-cost alternatives.
- Any recommended MCPs are vetted from trusted registries and opt-in only.
