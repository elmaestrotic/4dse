---
description: Check the 4D-SE gate and implement the next increment following the PROCEDURE DIVISION
---

Goal for this increment (if given): $ARGUMENTS

1. Run `npx 4dse validate spec`. If the gate is CLOSED, **stop**: show the errors and
   suggest `/validate` or `/declare`. Do not write code.
2. Read `spec/04-procedure.md` and apply its methodology, design principles, testing
   strategy, branching and definition of done.
3. Choose the increment: the one given above or, if none, the next highest-priority `REQ`
   not yet implemented. Confirm the chosen REQ with the user before starting.
4. Present a short plan: IDs involved (REQ, SCN, ENT, API, NFR), files to create or modify
   and the tests to be written.
5. Implement respecting D2 (stack and dependencies) and D3 (entities and contracts). Write the
   tests derived from the `SCN`s covering the REQ first.
6. If something needed is not in the spec, stop and propose a `CHG`.
7. When done: run the tests, validate again and summarize which IDs were implemented.
   Use commits formatted as `feat(REQ-xxx): ...`.
