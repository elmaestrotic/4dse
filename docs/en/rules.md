# Validation rules

`4dse validate [folder]` applies these rules. **Errors** close the gate (exit code 1);
**warnings** do not, unless `--strict` is used.

| Rule | Type | Checks | Fix |
|---|---|---|---|
| R01 | Error | `01-identification.md`, `02-environment.md`, `03-data.md` and `04-procedure.md` exist | `4dse init` or create the missing file |
| R02 | Error | No `[[todo: ...]]` / `[[pendiente: ...]]` remain | Replace every pending item with real content |
| R03 | Error | Every ID is declared only once | Renumber or remove the duplicate |
| R04 | Error | Every referenced ID is declared | Declare the item or fix the reference |
| R05 | Error | Every `REQ` is covered by at least one `SCN` | Add a scenario with `Covers: REQ-xxx` |
| R06 | Error | Every `SCN` has `Covers` with at least one `REQ` and a Given/When/Then block | Complete the field and the `gherkin` block |
| R07 | Warning | Every `RN` is referenced by some `REQ`, `SCN`, `API` or `CHG` | Reference it or remove it |
| R08 | Error | Every `NFR` has `Verification` | State the test or tool that checks it |
| R09 | Warning | Every `ENT` is used by a scenario, contract or other entity | Use it or remove it |
| R10 | Error | Every `API` has `Covers` (with a `REQ`) and `Uses` (with an `ENT`) | Complete both fields |
| R11 | Error | D4 declares at least one `AGT`, each with `Role`, `Can`, `Cannot` and `Human owner` | Complete the agent's fields |
| R12 | Error | D4 has a `## Methodology` section with at least one filled field | Declare the methodology |
| R13 | Error | Every `CHG` has `Status` and `Affected divisions` | Complete both fields |
| R14 | Error | Every ID lives in its division (`REQ/RN/SCN` D1, `NFR/RES` D2, `ENT/API` D3, `AGT` D4, `CHG` in `changes/`) | Move the item to its file |

Use `4dse validate spec --json` for machine-readable output.
