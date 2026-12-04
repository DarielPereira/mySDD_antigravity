# Plan NNN: <Feature Title>

- **Spec**: [spec.md](./spec.md)
- **Status**: Draft

## 1. Technical Design & Trade-offs
Briefly describe the chosen architecture, interfaces, and data flow aligned with [docs/constitution.md](../../docs/constitution.md). Note any simpler/lower-cost alternatives considered and why this approach is technically justified.

## 2. Affected Files
- `backend/`: (list modules/tests to create or modify, or "None")
- `web/`: (list modules/tests to create or modify, or "None")

## 3. TDD Test Strategy
List the key unit tests to write **before** implementation and how external dependencies will be mocked.

- `backend/tests/...`: ...
- `web/tests/...`: ...

## 4. Atomic Task Breakdown
Each task must be small enough to implement with TDD, validate, and commit independently.

- [ ] **T1**: <concise task description>
- [ ] **T2**: <concise task description>
- [ ] **T3**: <concise task description>

## 5. Recommended MCP Servers (Optional)
*Remove this table and write "None needed" if the feature does not benefit from external MCP tools.*

| Server | Source / Publisher | Transport | Why Useful | Env / Auth |
| :--- | :--- | :--- | :--- | :--- |
| `<name>` | `<registry / official URL>` | `Stdio` / `Streamable HTTP` | `<value for this feature>` | `<ENV_VAR or None>` |
