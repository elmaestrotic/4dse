<div align="center">

# 4D-SE

### Four-Division Software Engineering

**Declare before you proceed.** A simple methodology for building quality software with AI agents.

*Artificial intelligence must not replace software engineering; it must operate under its principles.*

[Español](README.es.md) · [Manifesto](MANIFESTO.md) · [Guide](docs/en/guide.md) · [Example](examples/springboot-react/)

</div>

---

## The idea in 30 seconds

AI agents write code fast, but without context they invent: dependencies nobody asked for, fields
that do not exist, improvised architecture. 4D-SE takes a principle from COBOL — **declare the
environment and the data before the procedure** — and turns it into a verifiable gate:

```
 D1 IDENTIFICATION   What does the client need?      REQ · RN · SCN
 D2 ENVIRONMENT      Under what conditions?          NFR · RES
 D3 DATA             With what information?          ENT · API
                              │
                     4dse validate  ── ✖ gate CLOSED → fix the specification
                              │ ✔
 D4 PROCEDURE        How is it built, and by whom?   methodology · AGT
                              │
                  agents implement with traceability
```

Four Markdown files, a validator, and instructions any agent understands:
Claude Code, Cursor, GitHub Copilot or whatever you use.

## Start in 5 minutes

```bash
# in your project folder (new or existing)
npx github:elmaestrotic/4dse init --lang en --all   # creates spec/, AGENTS.md and integrations

# fill in the four divisions in spec/ and validate
npx github:elmaestrotic/4dse validate
```

> Once the package is published on npm, `npx 4dse init` and `npx 4dse validate` are enough.

With the gate **OPEN**, put your agents to work. In Claude Code:

```
/declare      → interviews you to complete the specification
/validate     → explains the errors and how to fix them
/proceed      → checks the gate and implements the next REQ following D4
```

`init` options: `--lang es|en`, `--dir docs/spec`, `--claude`, `--cursor`, `--copilot`, `--all`, `--force`.

## What you see when something does not add up

```
4D-SE · specification validation · spec

  ! D1 IDENTIFICATION  3 REQ · 3 RN · 5 SCN
  ✔ D2 ENVIRONMENT     3 NFR · 2 RES
  ! D3 DATA            4 ENT · 3 API
  ✔ D4 PROCEDURE       4 AGT
  ✔ Changes            1 CHG

2 error(s), 0 warning(s)
  E [R05] 01-identification.md:22  REQ-002 is not covered by any scenario (add an SCN with "Covers: REQ-002")
  E [R04] 03-data.md:76  ENT-Justificacion is referenced but not declared in any division

Gate CLOSED · do not proceed to implementation until the errors are fixed.
```

The agent writes no code until the specification is consistent. That is the point.

## What it validates

| Rule | Checks |
|---|---|
| R01–R03 | All four divisions exist, no `[[todo: ...]]` remain, IDs are unique |
| R04 | Every referenced ID is declared (entities, requirements, rules…) |
| R05–R06 | Every `REQ` has at least one BDD scenario; every `SCN` states what it covers and has Given/When/Then |
| R08 | Every non-functional requirement states how it is verified |
| R10 | Every API contract states which `REQ` it covers and which `ENT` it uses |
| R11–R12 | D4 declares the methodology and agents with role, permissions, limits and human owner |
| R13–R14 | Changes have status and affected divisions; every ID lives in its division |

Full detail in [docs/en/rules.md](docs/en/rules.md).

## Repository layout

```
templates/        templates for the four divisions (es, en)
integrations/     AGENTS.md, CLAUDE.md, Claude Code commands, Cursor, Copilot
cli/              4dse init · 4dse validate (Node.js, zero dependencies)
examples/         complete Spring Boot + React project that passes validation
docs/             guide, validation rules and FAQ
```

## In CI

The gate also protects pull requests:

```yaml
# .github/workflows/4dse.yml
name: 4D-SE
on: [pull_request]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npx -y github:elmaestrotic/4dse validate spec
```

## What about OpenSpec, Spec Kit or Kiro?

4D-SE does not compete with them. Those tools manage feature and change specifications; 4D-SE adds
what is almost never declared — **the environment, the methodology and the team of agents** — plus
a gate that verifies everything fits before building. Use it alone or alongside them.

## Status

**v0.1 · open draft.** The principles, rules and format are being validated with real projects.
Feedback, issues and PRs are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © Alexander Narváez Berrío
