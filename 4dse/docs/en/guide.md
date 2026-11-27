# 4D-SE Guide

How to work with 4D-SE on a real project, from the first specification to later changes.
For the why, read the [manifesto](../../MANIFESTO.md). A more detailed Spanish guide is in
[docs/es/guia.md](../es/guia.md).

## 1. The cycle

```
Declare  →  Validate  →  Proceed  →  Verify
   ↑                                    │
   └───────────── change (CHG) ─────────┘
```

1. **Declare** the four divisions in `spec/`.
2. **Validate** with `4dse validate`. If there are errors, the gate is closed: go back and declare.
3. **Proceed**: with the gate open, agents implement one increment following the PROCEDURE DIVISION.
4. **Verify**: tests derived from scenarios and non-functional requirements confirm that what was
   built is what was declared.

## 2. The four divisions

| Division | File | Contents |
|---|---|---|
| D1 IDENTIFICATION | `01-identification.md` | Project, requirements `REQ`, business rules `RN`, BDD acceptance scenarios `SCN` |
| D2 ENVIRONMENT | `02-environment.md` | Infrastructure, software and architecture, non-functional requirements `NFR`, constraints `RES` |
| D3 DATA | `03-data.md` | Domain model `ENT`, API contracts `API`, privacy and governance |
| D4 PROCEDURE | `04-procedure.md` | Methodology, agents `AGT`, coordination, human oversight |

Scenarios are the acceptance criteria; they are not written twice. D4 is the only procedural
division and runs only when the three declarative ones are complete and consistent.

## 3. Format

```markdown
### REQ-001 — Title                ← declaration: heading with an ID
- **Covers:** REQ-001, REQ-002     ← field: bullet with bold name and colon
[[todo: text]]                     ← pending item: the gate stays closed while it exists
```

- **Numbered IDs:** `REQ`, `RN`, `SCN`, `NFR`, `RES`, `API`, `CHG` followed by three or more digits.
- **Named IDs:** `ENT-Name` and `AGT-name`, ASCII letters only.
- Any ID written outside its own heading is a **reference** and must exist. Blockquotes (`>`)
  and text inside `[[...]]` are not references.
- Field names are accepted in English or Spanish.

## 4. Working with agents

`4dse init` writes an `AGENTS.md` at the project root, plus optional integrations for Claude Code,
Cursor and Copilot. The instructions require the agent to read the four divisions, run
`4dse validate`, **write no code while the gate is closed**, implement only what is declared,
derive tests from scenarios, respect its D4 role and cite IDs in commits. Use
`4dse validate --json` for agents and pipelines.

## 5. Changes

Every relevant change is declared in `spec/changes/CHG-002-name.md` from `_template.md`:
propose → update the affected divisions → validate → human approval → implement. The spec changes
before the code.

## 6. When not to use full 4D-SE

A scoped bug with a failing test, a throwaway script, or a cosmetic change. 4D-SE pays off on new
features, whole projects and teams of several agents.

## FAQ

- **Is this waterfall?** No: the spec is minimal, lives in the repo and evolves through changes,
  in small increments. What is fixed is the order inside each increment.
- **OpenSpec, Spec Kit, Kiro?** Complementary. 4D-SE declares the environment, methodology and
  agent team, and verifies consistency before building.
- **Existing projects?** Yes. `init` never overwrites; declare what exists in D2 and D3, then
  bring improvements in as `CHG`s.
