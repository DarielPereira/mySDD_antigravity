# SDD Template for Antigravity CLI

A minimal, production-ready template repository for **Spec-Driven Development (SDD)** with **Google Antigravity CLI (`agy`)**, supporting a multi-stack **Python (`backend/`) + TypeScript (`web/`)** workflow with isolated environments, strict TDD, automated validation, branch protection hooks, and GitHub Actions CI.

## What's Included

```text
├── AGENTS.md                        # Always-on Antigravity CLI invariants
├── docs/
│   ├── project-overview.md          # Living project vision, architecture summary, roadmap & decision log
│   └── constitution.md              # Engineering & quality principles
├── specs/                           # Feature specs, plans & templates (NNN-slug/)
├── .agents/
│   ├── hooks.json                   # SessionStart status/SDD guide + PreToolUse branch safety guard
│   ├── scripts/
│   │   ├── session-status.mjs
│   │   └── guard-main-branch.mjs
│   ├── skills/                      # Lean 4-phase SDD skills (progressive disclosure)
│   │   ├── sdd-specify/SKILL.md
│   │   ├── sdd-plan/SKILL.md
│   │   ├── sdd-implement/SKILL.md
│   │   └── sdd-ship/SKILL.md
│   └── plugins/mcp-template/        # Opt-in workspace MCP plugin (disabled by default)
├── backend/                         # Python workspace (uv + .venv + ruff + pytest)
├── web/                             # TypeScript workspace (npm + eslint + tsc + vitest)
└── .github/
    ├── pull_request_template.md
    └── workflows/ci.yml             # Parallel backend + web CI with lockfile caching
```

## Quick Start

### Prerequisites
- [Antigravity CLI (`agy`)](https://antigravity.google)
- [Git](https://git-scm.com/)
- [uv](https://docs.astral.sh/uv/) (manages Python & `.venv` automatically)
- [Node.js](https://nodejs.org/) (>= 22) & `npm`

### 1. Set Up Environments & Run Checks

**Backend (Python):**
```bash
cd backend
uv sync --frozen
uv run ruff check .
uv run ruff format --check .
uv run pytest
```

**Web (TypeScript):**
```bash
cd web
npm ci
npm run check
npm run build
```

### 2. Develop a Feature with Antigravity CLI (4-Phase SDD)

Launch `agy` at the repository root (the `SessionStart` hook automatically reports project status and the recommended next step):

0. **Project Overview (`docs/project-overview.md`)**: When starting a new project from this template, share your initial notes/vision with `agy` to populate `docs/project-overview.md` and change its status to `Active`. Keep it updated as major decisions are made.
1. **Specify (`sdd-specify`)**: Ask `agy` to specify a new feature. It creates `feat/NNN-<slug>`, asks clarifying questions if needed, writes `specs/NNN-<slug>/spec.md`, and waits for your approval.
2. **Plan (`sdd-plan`)**: Ask `agy` to plan the approved spec. It writes `specs/NNN-<slug>/plan.md` with architecture, TDD test plan, atomic tasks, and (when relevant) vetted MCP server suggestions from trusted registries — then waits for your approval.
3. **Implement (`sdd-implement`)**: Ask `agy` to implement the plan. For each task it follows strict TDD (Red -> Green -> Refactor), runs lint/typecheck/tests, marks the task `[x]`, and auto-commits locally using Conventional Commits.
4. **Ship (`sdd-ship`)**: Ask `agy` to ship the feature. It audits the spec & plan, runs full CI-parity checks across both stacks, pushes your feature branch to `origin`, and outputs a ready-to-paste PR summary.

## Optional: Enabling Workspace MCP Servers

Repo-scoped MCP servers live in [.agents/plugins/mcp-template/](.agents/plugins/mcp-template/) and ship disabled by default (`"disabled": true`).

1. Edit `.agents/plugins/mcp-template/mcp_config.json` with your desired servers.
2. Enable the plugin:
   ```bash
   agy plugin enable mcp-template
   ```

## Trimming to a Single Stack

Each workspace is completely self-contained:
- **Python-only project**: Delete `web/`, remove the `web` job from `.github/workflows/ci.yml` (keep the hook syntax check if you keep Node, or port the hook to `uv run --no-project python`), and remove `web/` references from `AGENTS.md`.
- **Web-only project**: Delete `backend/`, remove the `backend` job from `.github/workflows/ci.yml`, and remove `backend/` references from `AGENTS.md`.
