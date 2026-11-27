# Ejemplo · AsistenciaLite (Spring Boot + React)

Especificación 4D-SE completa de un sistema de asistencia escolar pequeño. Pasa la validación, así que la
compuerta está **abierta**: un agente puede empezar a implementar desde aquí.

```bash
npx github:elmaestrotic/4dse validate examples/springboot-react/spec
```

| División | Qué declara |
|---|---|
| [D1 IDENTIFICATION](spec/01-identification.md) | 3 requerimientos, 3 reglas de negocio, 5 escenarios BDD |
| [D2 ENVIRONMENT](spec/02-environment.md) | Cloud Run + Cloud SQL, Java 21 / Spring Boot 3.3, React 18, 3 NFR verificables, 2 restricciones |
| [D3 DATA](spec/03-data.md) | 4 entidades con atributos y reglas de integridad, 3 contratos de API, gobernanza (Ley 1581) |
| [D4 PROCEDURE](spec/04-procedure.md) | Metodología por incrementos, 4 agentes con roles y límites, coordinación y supervisión humana |
| [Cambios](spec/changes/) | `CHG-001`: exportar el reporte a CSV (propuesto) |

## Pruébalo con un agente

Esta carpeta ya trae `AGENTS.md`, `CLAUDE.md` y los comandos de Claude Code. Copia la carpeta, ábrela
con tu agente y pide:

```
/proceder REQ-001
```

El agente debe validar, leer D4, presentar un plan con los IDs involucrados, escribir primero las pruebas
de `SCN-001`, `SCN-002` y `SCN-003` e implementar con el stack de D2 y los contratos de D3.

## Rompe algo a propósito

Cambia `- **Cubre:** REQ-002, REQ-003` por `- **Cubre:** REQ-003` en `SCN-004` y valida otra vez:
la compuerta se cierra porque `REQ-002` quedó sin escenario. Así se ve la regla en acción.
