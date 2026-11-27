---
description: Revisa la compuerta 4D-SE e implementa el siguiente incremento según la PROCEDURE DIVISION
---

Objetivo de este incremento (si se indica): $ARGUMENTS

1. Ejecuta `npx 4dse validate spec`. Si la compuerta está CERRADA, **detente**:
   muestra los errores y sugiere usar `/validar` o `/declarar`. No escribas código.
2. Lee `spec/04-procedure.md` y aplica su metodología, principios de diseño, estrategia de
   pruebas, ramas y definición de terminado.
3. Elige el incremento: el indicado arriba o, si no hay, el siguiente `REQ` de mayor prioridad
   que no esté implementado. Confirma con el usuario el REQ elegido antes de empezar.
4. Presenta un plan breve: IDs involucrados (REQ, SCN, ENT, API, NFR), archivos a crear o
   modificar y pruebas que se escribirán.
5. Implementa respetando D2 (stack y dependencias) y D3 (entidades y contratos). Escribe primero
   las pruebas derivadas de los `SCN` que cubren el REQ.
6. Si descubres que algo necesario no está en la especificación, detente y propone un `CHG`.
7. Al terminar: ejecuta las pruebas, vuelve a validar y resume qué IDs quedaron implementados.
   Usa commits con el formato `feat(REQ-xxx): ...`.
