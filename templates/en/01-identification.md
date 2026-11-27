# IDENTIFICATION DIVISION — What the client needs

> **Division 1 of 4 · Declarative.** Defines the *what* and the *why* of the system.
> No agent implements anything that cannot be traced back to a `REQ` in this division.
>
> Replace every `[[todo: ...]]`. The gate stays closed while any remain.
> ID format: `REQ-001`, `RN-001`, `SCN-001` (three or more digits). `RN` = business rule.

## Project

- **Name:** [[todo: project name]]
- **Purpose:** [[todo: what problem it solves and for whom, in one or two sentences]]
- **Scope:** [[todo: what this version includes]]
- **Out of scope:** [[todo: what this version will NOT do]]
- **Actors:** [[todo: users and systems that interact, e.g. teacher, student, academic system]]
- **Success indicators:** [[todo: how the client will know the system works, with numbers if possible]]

## Requirements

### REQ-001 — [[todo: short requirement title]]

- **Description:** As a [[todo: actor]], I want [[todo: capability]], so that [[todo: benefit]].
- **Priority:** [[todo: High | Medium | Low]]
- **Rules:** RN-001

## Business rules

### RN-001 — [[todo: rule title]]

- **Description:** [[todo: condition or policy the system must always respect]]

## Acceptance scenarios (BDD)

> Every `REQ` needs at least one scenario that covers it. Scenarios are the acceptance
> criteria and the source of the automated tests.

### SCN-001 — [[todo: scenario title]]

- **Covers:** REQ-001

```gherkin
Scenario: [[todo: scenario name]]
  Given [[todo: initial context]]
  When [[todo: action]]
  Then [[todo: observable outcome]]
```
