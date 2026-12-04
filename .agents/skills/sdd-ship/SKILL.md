---
name: sdd-ship
description: >-
  Finalize a completed feature branch: verify all spec criteria and plan tasks
  are complete, run full-repo CI-equivalent checks, auto-push the feature branch,
  and output a ready-to-paste PR summary. Use when implementation is finished and
  ready to ship.
---

# SDD Phase 4: Ship

Verify end-to-end quality, push the validated feature branch, and prepare the pull request summary.

## Steps

1. **Branch & Spec Audit**
   - Confirm current git branch is NOT `main` or `master`.
   - Read `specs/NNN-<slug>/spec.md` and `specs/NNN-<slug>/plan.md`:
     - Verify all tasks in `plan.md` are marked `[x]`.
     - Verify all Acceptance Criteria in `spec.md` are satisfied and checked `[x]`.
   - Review `git diff main...HEAD --stat` against [docs/constitution.md](../../../docs/constitution.md) (no stray files, no secrets, clean scope).

2. **Full-Repo Validation (CI Parity)**
   - Run full validation across every present workspace (matching `.github/workflows/ci.yml`):
     - If `backend/` exists: `uv run ruff check .`, `uv run ruff format --check .`, `uv run pytest`
     - If `web/` exists: `npm run check` and `npm run build`
   - If any check fails, fix the issue, re-run full validation, and commit the fix locally before proceeding.

3. **Mark Spec Complete & Update Project Overview**
   - Update **Status** in `specs/NNN-<slug>/spec.md` and `specs/NNN-<slug>/plan.md` to `Done` (if not already).
   - Update [docs/project-overview.md](../../../docs/project-overview.md): mark the feature `Done` in the roadmap, refresh the high-level architecture summary if components changed, and append any significant decisions made during implementation to the **Key Decisions Log**.
   - If modified, commit locally: `docs: mark spec NNN-<slug> done and update project overview`.

4. **Auto-Push Feature Branch**
   - Check if `origin` remote is configured (`git remote get-url origin`).
   - If configured, push the feature branch: `git push -u origin <branch-name>`.
   - If no remote is configured yet, report this clearly and provide the exact `git remote add origin ...` and `git push` commands.

5. **Output PR Summary**
   - Generate a ready-to-paste Pull Request description following [.github/pull_request_template.md](../../../.github/pull_request_template.md) (linking the spec, summarizing changes, listing verification results).
   - Only run `gh pr create` if the user explicitly asks to open the PR automatically.

## Verification
- Full `backend/` and `web/` checks exited with code `0`.
- Working tree is clean and branch is pushed to `origin` (when configured).
- PR summary links directly to `specs/NNN-<slug>/spec.md`.
