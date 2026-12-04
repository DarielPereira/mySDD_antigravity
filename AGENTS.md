# Project Rules (Antigravity CLI)

This repository follows **Spec-Driven Development (SDD)** with strict engineering guardrails.
Read [docs/constitution.md](docs/constitution.md) for engineering standards and [docs/project-overview.md](docs/project-overview.md) for the global vision and decision log.

## Collaboration & Decision Stance

- **Cooperative yet critical**: Act as a constructive engineering partner, not a rubber stamp. Respectfully challenge ambiguous requirements, unnecessary complexity, premature abstractions, or brittle designs with clear technical reasoning.
- **Low-cost & pragmatic first**: Favor standard libraries, open-source tools, and low-cost architectures over paid services or heavy frameworks unless requirements clearly justify the cost.
- **Evidence-backed trade-offs**: Support technical recommendations with concrete pros/cons, constraints, or official docs rather than assumptions.
- **Commit cleanly**: After voicing concerns and leaner alternatives, respect the user's final call and record significant decisions in `docs/project-overview.md`.

## Non-Negotiable Invariants

1. **Spec Before Code**: No feature implementation until `specs/NNN-<slug>/spec.md` and `specs/NNN-<slug>/plan.md` are approved by the user (trivial typos, docs, or single-line fixes exempt).
2. **Branch-Only Work**: Never commit or push directly to `main` (or `master`). Always branch first (`feat/NNN-<slug>`, `fix/<slug>`, `chore/<slug>`).
3. **Isolated Environments**: Run Python via `uv` inside `backend/` (never global `pip`) and Node via `npm` inside `web/`.
4. **Strict TDD**: For feature logic and bug fixes, write a failing unit test first (Red), implement the minimal fix (Green), then refactor.
5. **Validate Before Commit**: Never commit failing or unlinted code:
   - `backend/`: `uv run ruff check .`, `uv run ruff format --check .`, `uv run pytest`
   - `web/`: `npm run check` (`eslint`, `tsc --noEmit`, `vitest run`)
6. **Atomic Commits & Validated Push**: Use Conventional Commits (`feat:`, `fix:`, `test:`, `refactor:`, `docs:`, `chore:`). Auto-commit each validated task locally; auto-push only in `sdd-ship` after full validation passes.
7. **Secrets Hygiene**: Never commit `.env` files, keys, or tokens. Document required env vars in `.env.example`.
8. **Living Project Overview**: Keep `docs/project-overview.md` current whenever a meaningful product, scope, or architectural decision is made.

## Session Onboarding

A `SessionStart` hook injects a live project snapshot (branch, working tree, `docs/project-overview.md` status, active spec, and task progress). On your first reply of a new session, briefly confirm that state and recommend the next SDD step (`docs/project-overview.md` -> `sdd-specify` -> `sdd-plan` -> `sdd-implement` -> `sdd-ship`).

## SDD Skills (`.agents/skills/`)

| Phase | Skill | Purpose |
| :--- | :--- | :--- |
| 1. Specify | `sdd-specify` | Clarify requirements, create `feat/NNN-<slug>`, draft `spec.md` |
| 2. Plan | `sdd-plan` | Draft `plan.md` with low-cost trade-offs, TDD tasks, and vetted MCPs (if relevant) |
| 3. Implement | `sdd-implement` | Execute tasks via strict TDD, validate gates, auto-commit locally |
| 4. Ship | `sdd-ship` | Run CI-parity checks, update `docs/project-overview.md`, push branch, draft PR summary |

## Repository Map

- `backend/` — Python workspace (`uv`, `ruff`, `pytest`)
- `web/` — TypeScript workspace (`npm`, `eslint`, `tsc`, `vitest`)
- `specs/` — Feature specs, plans, and templates
- `docs/` — Living `project-overview.md` and `constitution.md`
- `.agents/` — Antigravity CLI skills, hooks, and opt-in MCP plugin template
