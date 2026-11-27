# Guía de 4D-SE

Esta guía explica cómo trabajar con 4D-SE en un proyecto real, de la primera especificación a los cambios
posteriores. Para el porqué, lee el [manifiesto](../../MANIFESTO.md).

## 1. El ciclo

```
Declarar  →  Validar  →  Proceder  →  Verificar
   ↑                                      │
   └────────────── cambio (CHG) ──────────┘
```

1. **Declarar.** Se completan las cuatro divisiones en `spec/`.
2. **Validar.** `4dse validate` revisa que estén completas y sean coherentes entre sí. Si hay
   errores, la compuerta queda cerrada y se vuelve a declarar.
3. **Proceder.** Con la compuerta abierta, los agentes implementan un incremento siguiendo la
   PROCEDURE DIVISION.
4. **Verificar.** Las pruebas que salen de los escenarios y de los requisitos no funcionales
   confirman que lo construido es lo declarado.

## 2. Las cuatro divisiones

### D1 IDENTIFICATION · ¿Qué necesita el cliente?

Archivo `spec/01-identification.md`. Contiene el proyecto (propósito, alcance, actores, indicadores),
los **requerimientos** (`REQ-001`), las **reglas de negocio** (`RN-001`) y los **escenarios de
aceptación** en BDD (`SCN-001`).

Los escenarios son los criterios de aceptación: no se escriben dos veces. Cada `SCN` indica qué
requerimientos cubre con el campo `Cubre` y describe el comportamiento con Dado / Cuando / Entonces.

### D2 ENVIRONMENT · ¿Bajo qué condiciones?

Archivo `spec/02-environment.md`. Infraestructura física y virtual (hardware, servidores, nube,
redes, entornos), software y arquitectura (estilo, lenguajes, frameworks, base de datos,
dependencias, herramientas), **requisitos no funcionales** (`NFR-001`) y **restricciones** (`RES-001`).

Esta división es la que más se omite en otras metodologías y la que más errores evita: un agente
que conoce el stack, los límites de presupuesto y las restricciones legales no improvisa.

### D3 DATA · ¿Con qué información?

Archivo `spec/03-data.md`. Modelo de dominio con **entidades** (`ENT-Estudiante`), sus atributos,
relaciones y reglas de integridad; **contratos de API** (`API-001`) con lo que cubren, las entidades
que usan, entradas, salidas y errores; y la política de privacidad y gobernanza de datos.

### D4 PROCEDURE · ¿Cómo se construye y quién lo hace?

Archivo `spec/04-procedure.md`. Es la única división procedimental:

- **Metodología:** enfoque, flujo, principios de diseño, estrategia de pruebas, ramas, commits y
  definición de terminado.
- **Agentes** (`AGT-backend`): rol, qué lee, qué puede, qué no puede, qué entrega y su
  responsable humano.
- **Coordinación:** orden de trabajo, traspasos y cuándo escalar.
- **Supervisión humana:** puntos de aprobación y auditoría.

## 3. Formato

La especificación es Markdown normal con tres convenciones:

```markdown
### REQ-001 — Título              ← declaración: encabezado con ID
- **Cubre:** REQ-001, REQ-002     ← campo: viñeta con nombre en negrita y dos puntos
[[pendiente: texto]]              ← pendiente: la compuerta no abre mientras exista
```

- **IDs numerados:** `REQ`, `RN`, `SCN`, `NFR`, `RES`, `API`, `CHG` seguidos de tres dígitos o más.
- **IDs con nombre:** `ENT-Nombre` y `AGT-nombre`, con letras ASCII (sin tildes ni espacios).
- Cualquier ID escrito fuera de su encabezado es una **referencia** y debe existir. Las citas
  (líneas que empiezan con `>`) y el texto dentro de `[[...]]` no cuentan como referencias.
- Los nombres de campos se aceptan en español o inglés, con o sin tildes (`Verificación` o `Verification`).

## 4. Trabajar con agentes

`4dse init` deja un `AGENTS.md` en la raíz del proyecto. La mayoría de agentes lo leen solos; para
Claude Code, Cursor y Copilot hay integraciones específicas (`--claude`, `--cursor`, `--copilot`).

Las instrucciones obligan al agente a:

1. leer las cuatro divisiones;
2. ejecutar `4dse validate` y **no escribir código si la compuerta está cerrada**;
3. implementar solo lo que esté declarado, con el stack de D2 y los datos de D3;
4. escribir las pruebas a partir de los escenarios;
5. respetar su rol de D4 y escalar al humano lo que quede fuera;
6. citar los IDs en commits y PR.

Para salidas que lea un agente o un pipeline, usa `4dse validate --json`.

## 5. Cambios: cuando el sistema ya existe

Cada cambio relevante se declara en `spec/changes/CHG-002-nombre.md` a partir de `_plantilla.md`:

1. Se propone el cambio (estado `propuesto`, divisiones afectadas, motivo, impacto).
2. Se actualizan las divisiones afectadas: nuevos `REQ`, `SCN`, `API`, etc.
3. `4dse validate`.
4. Un humano aprueba (estado `aprobado`).
5. Se implementa y se marca `implementado`.

Así la especificación cambia antes que el código, y el historial de cambios queda en el repositorio.

## 6. Cuándo no usar 4D-SE completo

- Un bug acotado con una prueba que lo reproduce: corrígelo y cita el `REQ` afectado.
- Un script desechable o una prueba de concepto de una tarde.
- Cambios cosméticos que no tocan comportamiento, datos ni entorno.

4D-SE rinde en funcionalidades nuevas, proyectos completos y equipos con varios agentes.

## 7. Especificación mínima suficiente

La pregunta para cada sección es: *¿un agente construiría algo distinto si esto no estuviera?*
Si la respuesta es no, sobra. Una especificación que no se puede llenar en una tarde es demasiado
pesada para empezar; se puede crecer después con cambios.
