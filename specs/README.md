# Specifications (`specs/`)

Each non-trivial feature lives in a zero-padded numbered directory under `specs/`:

```text
specs/
├── _templates/          # Starter spec.md and plan.md templates
└── 001-example-feature/
    ├── spec.md          # What & why (approved before planning)
    └── plan.md          # How, trade-offs & atomic TDD tasks (approved before coding)
```

## Conventions
- **Directory**: `NNN-<kebab-slug>` (e.g., `001-agent-chat-api`)
- **Branch**: `feat/NNN-<kebab-slug>`
- **Statuses**: `Draft` -> `Approved` -> `In Progress` -> `Done`
