## Specification
- **Spec**: `specs/NNN-<slug>/spec.md`
- **Plan**: `specs/NNN-<slug>/plan.md`

## Summary
- What changed and why?

## Verification Checklist
- [ ] All Acceptance Criteria in `spec.md` are satisfied
- [ ] All tasks in `plan.md` are marked `[x]`
- [ ] `docs/project-overview.md` updated (roadmap & key decisions, if applicable)
- [ ] Unit tests added/updated following TDD
- [ ] Backend passes (`cd backend && uv run ruff check . && uv run ruff format --check . && uv run pytest`)
- [ ] Web passes (`cd web && npm run check && npm run build`)
- [ ] No secrets, `.env` files, or unintended artifacts committed
