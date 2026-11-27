---
description: Completa o actualiza la especificación 4D-SE en spec/ conversando con el usuario
---

Vas a ayudar a completar la especificación 4D-SE de este proyecto. Enfoque pedido: $ARGUMENTS

1. Lee `spec/01-identification.md`, `spec/02-environment.md`, `spec/03-data.md` y `spec/04-procedure.md`.
2. Ejecuta `npx 4dse validate spec --json` y toma la lista de pendientes y errores.
3. Trabaja en orden: D1 → D2 → D3 → D4. No pases a una división mientras la anterior tenga
   `[[pendiente: ...]]` sin resolver, salvo que el usuario lo pida.
4. Para cada pendiente, haz preguntas concretas y breves (máximo tres a la vez).
   No inventes datos del cliente: si el usuario no sabe, deja el pendiente y anótalo.
5. Al escribir, respeta el formato: encabezados `### ID — Título`, campos `- **Campo:** valor`,
   escenarios en bloques `gherkin` con Dado / Cuando / Entonces, y `- **Cubre:**` con los REQ.
6. Mantén la especificación mínima suficiente: lo necesario para construir, nada más.
7. Al final, ejecuta `npx 4dse validate spec` y muestra el estado de la compuerta.

No escribas código de la aplicación en este comando.
