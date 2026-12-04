# SDD Template for Antigravity CLI

A minimal, production-ready template repository for **Spec-Driven Development (SDD)** with **Google Antigravity CLI (`agy`)**. It pairs a multi-stack **Python (`backend/`) + TypeScript (`web/`)** layout with isolated environments, strict TDD, a cooperative-yet-critical low-cost agent stance, automated branch-protection hooks, and GitHub Actions CI.

## What's Included

```text
├── AGENTS.md                        # Always-on Antigravity rules & engineering stance
├── docs/
│   ├── project-overview.md          # Internal living vision, architecture, roadmap & decisions
│   └── constitution.md              # Lasting engineering & cost-efficiency principles
├── specs/                           # Feature specs, plans & templates (NNN-slug/)
├── .agents/
│   ├── hooks.json                   # SessionStart status/SDD guide + PreToolUse branch guard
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

## Quick Start: Starting a New Project

### Prerequisites
- [Antigravity CLI (`agy`)](https://antigravity.google)
- [Git](https://git-scm.com/)
- [uv](https://docs.astral.sh/uv/) (manages Python & `.venv` automatically)
- [Node.js](https://nodejs.org/) (>= 22) & `npm`

### 1. Create & Configure Your Repo
1. Click **Use this template** on GitHub and clone your new repository.
2. *(Optional)* Rename packages in `backend/pyproject.toml` and `web/package.json`, copy `.env.example` to `.env` if needed, and enable a GitHub branch ruleset protecting `main`.
3. Verify both workspaces locally:

```bash
# Backend (Python)
cd backend && uv sync --frozen && uv run ruff check . && uv run ruff format --check . && uv run pytest

# Web (TypeScript)
cd web && npm ci && npm run check && npm run build
```

4. Replace this `README.md` with your project's public-facing documentation as your app grows (keep `docs/project-overview.md` for internal vision and decisions).

### 2. Develop with Antigravity CLI (SDD Flow)

Run `agy` at the repository root. On startup, the `SessionStart` hook prints live repo status and guides you to the right phase:

0. **Seed Project Overview (`docs/project-overview.md`)** — *once per new project*
   - Prompt example: *"Seed `docs/project-overview.md` from these notes: ..."*
   - Captures your global goal, architecture, roadmap, and decision log; kept up to date as major decisions are made.
1. **Specify (`sdd-specify`)** — *what & why*
   - Prompt example: *"Use `sdd-specify` to specify an agent chat endpoint."*
   - Clarifies requirements, challenges unnecessary scope, opens `feat/NNN-<slug>`, drafts `specs/NNN-<slug>/spec.md`, and waits for approval.
2. **Plan (`sdd-plan`)** — *how & trade-offs*
   - Prompt example: *"Run `sdd-plan`."*
   - Designs the simplest low-cost architecture, evaluates vetted MCP servers from trusted registries when relevant, breaks work into atomic TDD tasks in `plan.md`, and waits for approval.
3. **Implement (`sdd-implement`)** — *strict TDD & local commits*
   - Prompt example: *"Run `sdd-implement`."*
   - Loops through each task using Red → Green → Refactor, runs lint/typecheck/tests, checks off `[x]`, and auto-commits each validated task locally with Conventional Commits.
4. **Ship (`sdd-ship`)** — *CI parity, push & PR*
   - Prompt example: *"Run `sdd-ship`."*
   - Audits `spec.md`/`plan.md`, runs full `backend/` + `web/` validation (`ruff`, `pytest`, `npm run check`, `npm run build`), updates `docs/project-overview.md`, pushes the feature branch, and outputs a ready-to-paste PR summary.

## Built-In Guardrails

- **Hooks ([.agents/hooks.json](.agents/hooks.json))**: Automatically displays live project status on `SessionStart` and blocks `git commit`/`git push` on `main`/`master`, `git push --force`/`-f`, and `git reset --hard` via `PreToolUse`. *(Make any one-off setup commits on a `chore/` branch/PR, or run them manually in your terminal.)*
- **Engineering Stance ([AGENTS.md](AGENTS.md))**: Instructs the agent to be cooperative yet constructively critical, prefer low-cost/standard-library options, and back recommendations with concrete technical trade-offs.

## Optional: Enabling Workspace MCP Servers

Repo-scoped MCP servers live in [.agents/plugins/mcp-template/](.agents/plugins/mcp-template/) and ship disabled by default (`"disabled": true`).

1. Edit `.agents/plugins/mcp-template/mcp_config.json` (or accept suggestions made during `sdd-plan`).
2. Enable the plugin:
   ```bash
   agy plugin enable mcp-template
   ```

## Trimming to a Single Stack

Each workspace is self-contained:
- **Python-only**: Delete `web/`, remove the `web` job from `.github/workflows/ci.yml` (keep the hook syntax check if Node stays installed, or port hooks to `uv run --no-project python`), and remove `web/` references from `AGENTS.md`.
- **Web-only**: Delete `backend/`, remove the `backend` job from `.github/workflows/ci.yml`, and remove `backend/` references from `AGENTS.md`.
