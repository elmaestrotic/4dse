# DATA DIVISION — With what information

> **Division 3 of 4 · Declarative.** Defines *what information* the system manages and *how* it is handled.
> Every entity mentioned by a scenario or a contract must be declared here.
>
> ID format: `ENT-Name` (ASCII letters, no spaces), `API-001`.

## Domain model

- **Summary:** [[todo: the main entities and how they relate, in a few lines]]

### ENT-Example — [[todo: readable entity name]]

- **Description:** [[todo: what it represents]]
- **Relations:** [[todo: e.g. belongs to ENT-Other (N:1)]]
- **Integrity rules:** [[todo: uniqueness, required fields, cascade deletes, etc.]]

| Attribute | Type | Required | Notes |
|---|---|---|---|
| id | UUID | Yes | Primary key |
| [[todo: attribute]] | [[todo: type]] | [[todo: Yes/No]] | |

## API contracts

### API-001 — [[todo: METHOD /path]]

- **Covers:** REQ-001
- **Uses:** ENT-Example
- **Input:** [[todo: parameters or request body]]
- **Output:** [[todo: successful response and HTTP status]]
- **Errors:** [[todo: error codes and when they happen]]

## Privacy and governance

- **Sensitive data:** [[todo: which data is personal or sensitive and how it is protected]]
- **Retention:** [[todo: how long it is kept and how it is deleted]]
- **Access:** [[todo: who can see or modify what]]
- **Regulations:** [[todo: e.g. GDPR, local data protection law, institutional policies]]
