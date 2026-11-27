# IDENTIFICATION DIVISION — Qué necesita el cliente

> **División 1 de 4 · Declarativa.** Define el *qué* y el *para qué* del sistema.
> Ningún agente implementa algo que no se pueda rastrear hasta un `REQ` de esta división.
>
> Reemplaza cada `[[pendiente: ...]]`. La compuerta no abre mientras quede alguno.
> Formato de IDs: `REQ-001`, `RN-001`, `SCN-001` (tres dígitos o más).

## Proyecto

- **Nombre:** [[pendiente: nombre del proyecto]]
- **Propósito:** [[pendiente: qué problema resuelve y para quién, en una o dos frases]]
- **Alcance:** [[pendiente: qué incluye esta versión]]
- **Fuera de alcance:** [[pendiente: qué NO se hará en esta versión]]
- **Actores:** [[pendiente: usuarios y sistemas que interactúan, p. ej. docente, estudiante, sistema académico]]
- **Indicadores de éxito:** [[pendiente: cómo sabrá el cliente que el sistema cumple, con cifras si es posible]]

## Requerimientos

### REQ-001 — [[pendiente: título corto del requerimiento]]

- **Descripción:** Como [[pendiente: actor]], quiero [[pendiente: capacidad]], para [[pendiente: beneficio]].
- **Prioridad:** [[pendiente: Alta | Media | Baja]]
- **Reglas:** RN-001

## Reglas de negocio

### RN-001 — [[pendiente: título de la regla]]

- **Descripción:** [[pendiente: condición o política que el sistema debe respetar siempre]]

## Escenarios de aceptación (BDD)

> Cada `REQ` necesita al menos un escenario que lo cubra. Los escenarios son los criterios
> de aceptación y la fuente de las pruebas automatizadas.

### SCN-001 — [[pendiente: título del escenario]]

- **Cubre:** REQ-001

```gherkin
Escenario: [[pendiente: nombre del escenario]]
  Dado [[pendiente: contexto inicial]]
  Cuando [[pendiente: acción]]
  Entonces [[pendiente: resultado observable]]
```
