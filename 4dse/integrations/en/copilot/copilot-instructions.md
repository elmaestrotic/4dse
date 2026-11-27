# Instructions for AI agents · 4D-SE

This project is developed with **4D-SE (Four-Division Software Engineering)**.
The core rule is: **declare before you proceed**. The specification lives in `spec/`:

| File | Division | Question |
|---|---|---|
| `spec/01-identification.md` | D1 IDENTIFICATION | What does the client need? (`REQ`, `RN`, `SCN`) |
| `spec/02-environment.md` | D2 ENVIRONMENT | Under what conditions? (`NFR`, `RES`) |
| `spec/03-data.md` | D3 DATA | With what information? (`ENT`, `API`) |
| `spec/04-procedure.md` | D4 PROCEDURE | How is it built and by whom? (`AGT`) |
| `spec/changes/CHG-*.md` | Changes | Evolution of the specification |

## The gate (mandatory)

1. Before writing or modifying code, read all four divisions.
2. Run `npx 4dse validate spec`.
3. **If validation has errors, the gate is CLOSED: do not implement anything.**
   Report the errors and propose how to fix the specification.
4. Only with the gate OPEN may you proceed to implementation.

## Working rules

- **Traceability.** Everything you implement must map to a declared `REQ`.
  Cite IDs in commits, PRs and relevant comments: `feat(REQ-001): ...`.
- **Nothing outside the spec.** If a request is not in `spec/`, do not implement it directly:
  create a proposal in `spec/changes/CHG-xxx-name.md` (use `_template.md`), update the
  affected divisions, validate, and wait for human approval.
- **Declared environment.** Use only the stack, services and dependencies in D2.
  A new dependency requires a `CHG`.
- **Declared data.** Use the entities and contracts in D3 exactly as defined.
  Do not invent fields, endpoints or error codes.
- **Tests from scenarios.** Every `SCN` in D1 becomes at least one acceptance test.
  Every `NFR` in D2 is verified as its *Verification* field says.
- **D4 methodology.** Follow the approach, design principles, branching strategy and
  definition of done declared in D4.
- **Your role.** If D4 assigns you an `AGT`, respect its *Role*, what it *Can* and *Cannot* do.
  If a task falls outside your role, stop and escalate to the *Human owner*.
- **When in doubt, ask.** If the spec is ambiguous or contradictory, do not assume:
  point to the exact place (file and ID) and ask.

## When you finish a task

- Run `npx 4dse validate spec` again.
- Summarize which IDs you implemented, which tests cover them and what remains.
