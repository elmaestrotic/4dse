# ENVIRONMENT DIVISION — Under what conditions

> **Division 2 of 4 · Declarative.** Defines *where* and *with what* the system will run.
> Agents do not add technologies, services or dependencies not declared here;
> if a new one is needed, propose a change first (`spec/changes/`).
>
> ID format: `NFR-001` (non-functional requirement), `RES-001` (constraint).

## Physical and virtual infrastructure

- **Hardware:** [[todo: devices or minimum client requirements]]
- **Servers and cloud:** [[todo: provider, services (e.g. Cloud Run, RDS) or own servers]]
- **Network and access:** [[todo: domains, VPN, institutional network, access restrictions]]
- **Environments:** [[todo: development, staging, production and how each is deployed]]

## Software and architecture

- **Architectural style:** [[todo: e.g. layered MVC, hexagonal, microservices]]
- **Languages:** [[todo: languages and versions]]
- **Frameworks:** [[todo: frameworks and versions]]
- **Database:** [[todo: engine and version]]
- **Key dependencies:** [[todo: main allowed libraries]]
- **Tooling:** [[todo: build, version control, CI/CD, containers]]

## Non-functional requirements

> Every `NFR` must state how it is verified. A requirement that cannot be verified is not a requirement.

### NFR-001 — [[todo: title, e.g. Response time]]

- **Description:** [[todo: what is required]]
- **Metric:** [[todo: measurable value, e.g. p95 < 300 ms with 100 concurrent users]]
- **Verification:** [[todo: test or tool that checks it]]

## Constraints

### RES-001 — [[todo: constraint title]]

- **Description:** [[todo: limit that shapes the design]]
- **Type:** [[todo: technical | budget | legal | time | organizational]]
