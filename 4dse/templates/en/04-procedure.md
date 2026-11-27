# PROCEDURE DIVISION — How it is built and who builds it

> **Division 4 of 4 · Procedural.** Runs only when the three declarative divisions are
> complete and validation passes (`4dse validate`). Defines the working methodology and
> the team of AI agents, with their limits and their human owner.
>
> ID format: `AGT-name` (ASCII letters, no spaces).

## Methodology

- **Approach:** [[todo: e.g. small increments, one REQ per iteration]]
- **Workflow:** Declare → Validate → Proceed → Verify
- **Design principles:** [[todo: e.g. SOLID, clean architecture, layer separation]]
- **Testing strategy:** [[todo: e.g. each SCN becomes an acceptance test; unit tests on services]]
- **Branching strategy:** [[todo: e.g. one branch per REQ or CHG, mandatory PR]]
- **Commit convention:** Every commit cites the IDs it implements, e.g. `feat(REQ-xxx): ...`
- **Definition of done:** [[todo: e.g. scenarios green, clean validation, human review approved]]

## Agents

> Each agent declares what it can do, what it cannot do, and which person answers for its work.

### AGT-architect — Architect agent

- **Role:** [[todo: e.g. checks D1–D4 consistency and proposes the design of each increment]]
- **Reads:** D1, D2, D3, D4
- **Can:** [[todo: e.g. propose changes to the spec and the design]]
- **Cannot:** [[todo: e.g. write production code or approve its own proposals]]
- **Delivers:** [[todo: e.g. increment plan with the IDs involved]]
- **Human owner:** [[todo: name or role of the person]]

### AGT-implementer — Implementer agent

- **Role:** [[todo: e.g. implements one REQ at a time following the approved plan]]
- **Reads:** D1, D2, D3, D4
- **Can:** [[todo: e.g. create and modify code and tests for the assigned REQ]]
- **Cannot:** [[todo: e.g. add dependencies not declared in D2 or change the spec]]
- **Delivers:** [[todo: e.g. PR with code, tests and references to the IDs]]
- **Human owner:** [[todo: name or role of the person]]

### AGT-qa — Quality agent

- **Role:** [[todo: e.g. turns SCNs into tests and verifies NFRs]]
- **Reads:** D1, D2, D3
- **Can:** [[todo: e.g. write tests and report failures]]
- **Cannot:** [[todo: e.g. modify production code to make a test pass]]
- **Delivers:** [[todo: e.g. report of verified scenarios and NFRs]]
- **Human owner:** [[todo: name or role of the person]]

## Coordination

- **Orchestration:** [[todo: who assigns work and in what order agents act]]
- **Handoffs:** [[todo: what each agent hands to the next]]
- **Escalation:** [[todo: when an agent must stop and ask a human]]

## Human oversight

- **Approval points:** [[todo: e.g. approve the spec, approve each CHG, approve each PR]]
- **Audit:** [[todo: how what each agent did is recorded]]
