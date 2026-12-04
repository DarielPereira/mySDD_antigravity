---
name: sdd-implement
description: >-
  Implement tasks from an approved specs/NNN-slug/plan.md using strict TDD
  (Red-Green-Refactor), running lint/typecheck/tests and auto-committing each
  validated task locally on the feature branch. Use when executing an approved plan.
---

# SDD Phase 3: Implement & Test

Execute the approved task checklist in `specs/NNN-<slug>/plan.md` one atomic task at a time using strict TDD.

## Steps

1. **Verify Guardrails**
   - Confirm current git branch is a feature branch (never `main` or `master`).
   - Confirm `specs/NNN-<slug>/plan.md` exists and is approved.

2. **Loop Over Unchecked Tasks (`[ ]`) in `plan.md`**
   For each task:
   - **Red (Failing Test First)**:
     - Write focused unit test(s) covering the task's acceptance criteria and edge cases.
     - Run the test command and verify the new test fails for the expected reason.
   - **Green (Minimal Implementation)**:
     - Write the simplest production code needed to make the test pass.
   - **Refactor & Validate**:
     - Clean up code while keeping tests green.
     - Run all validation gates for every touched stack:
       - `backend/`: `uv run ruff check .`, `uv run ruff format --check .`, `uv run pytest`
       - `web/`: `npm run check` (runs `eslint`, `tsc --noEmit`, `vitest run`)
   - **Update Plan & Auto-Commit Locally**:
     - Mark the completed task `[x]` in `specs/NNN-<slug>/plan.md`.
     - Check `git status` and `git diff --stat` to ensure no secrets, untracked junk, or unintended files are staged.
     - Commit locally using Conventional Commits (e.g., `feat: add greeting validation`, `test: cover empty input edge case`).
     - Do **not** push yet — pushing happens in `sdd-ship` after all tasks pass.

3. **Handle Spec Drift**
   - If implementation reveals a requirement gap or design change, pause, update `spec.md` / `plan.md`, and confirm significant scope changes with the user before continuing.

## Verification
- Every completed task in `plan.md` is marked `[x]`.
- All local tests, linters, and typechecks pass after the final task.
- Working tree is clean (`git status` shows no uncommitted changes).
