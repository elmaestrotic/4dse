---
description: Complete or update the 4D-SE specification in spec/ by talking with the user
---

You will help complete this project's 4D-SE specification. Requested focus: $ARGUMENTS

1. Read `spec/01-identification.md`, `spec/02-environment.md`, `spec/03-data.md` and `spec/04-procedure.md`.
2. Run `npx 4dse validate spec --json` and take the list of pending items and errors.
3. Work in order: D1 → D2 → D3 → D4. Do not move to a division while the previous one has
   unresolved `[[todo: ...]]`, unless the user asks.
4. For each pending item, ask short, concrete questions (at most three at a time).
   Do not invent client data: if the user does not know, leave the item pending and note it.
5. Respect the format: headings `### ID — Title`, fields `- **Field:** value`, scenarios in
   `gherkin` blocks with Given / When / Then, and `- **Covers:**` listing the REQs.
6. Keep the spec minimal but sufficient: what is needed to build, nothing more.
7. At the end, run `npx 4dse validate spec` and show the gate status.

Do not write application code in this command.
