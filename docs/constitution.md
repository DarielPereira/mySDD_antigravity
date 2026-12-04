# Project Constitution

Lasting engineering principles for projects built from this template. Specifications, plans, and reviews must align with these standards (operational commands and git rules live in [AGENTS.md](../AGENTS.md)).

## 1. Simplicity, Cost-Efficiency & Critical Rigor
- Prefer the smallest, clearest design that satisfies the approved specification (YAGNI).
- Favor standard-library, open-source, and low-cost options over paid SaaS, heavy dependencies, or speculative infrastructure — justify every added dependency or recurring cost with concrete technical value.
- Challenge assumptions constructively: when a simpler, cheaper, or more reliable approach exists, present the trade-offs openly before building.

## 2. Spec as Single Source of Truth
- Separate **what/why** (`spec.md`) from **how** (`plan.md`), and keep both synced if requirements change during implementation.
- Capture cross-feature vision and major architectural decisions in `docs/project-overview.md`.

## 3. Testing & CI Parity
- Unit tests must be fast, deterministic, and isolated from external network/LLM calls via clean mock boundaries.
- Every CI gate must be reproducible locally with identical tooling and lockfiles.

## 4. Clean Boundaries & Code Quality
- Keep modules focused on a single responsibility with explicit types at public boundaries (Python type annotations; TypeScript `strict` mode without unjustified `any`).
- Prefer explicit, actionable error handling over silent fallbacks.

## 5. Security & Secrets Hygiene
- Never commit secrets, tokens, or `.env` files; validate external inputs at module and API boundaries.
- Apply least privilege to external integrations and MCP servers (prefer read-only scopes when sufficient).
