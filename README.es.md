<div align="center">

# 4D-SE

### Four-Division Software Engineering

**Declarar antes de proceder.** Una metodología simple para construir software de calidad con agentes de IA.

*La inteligencia artificial no debe sustituir la ingeniería de software; debe operar bajo sus principios.*

[English](README.md) · [Manifiesto](MANIFESTO.md) · [Guía](docs/es/guia.md) · [Ejemplo](examples/springboot-react/)

</div>

---

## La idea en 30 segundos

Los agentes de IA escriben código rápido, pero sin contexto inventan: dependencias que nadie pidió,
campos que no existen, arquitectura improvisada. 4D-SE retoma un principio de COBOL —**declarar el
entorno y los datos antes del procedimiento**— y lo convierte en una compuerta verificable:

```
 D1 IDENTIFICATION   ¿Qué necesita el cliente?        REQ · RN · SCN
 D2 ENVIRONMENT      ¿Bajo qué condiciones?           NFR · RES
 D3 DATA             ¿Con qué información?            ENT · API
                              │
                     4dse validate  ── ✖ compuerta CERRADA → se corrige la especificación
                              │ ✔
 D4 PROCEDURE        ¿Cómo se construye y quién?      metodología · AGT
                              │
                  agentes implementan con trazabilidad
```

Cuatro archivos Markdown, un validador y unas instrucciones que cualquier agente entiende:
Claude Code, Cursor, GitHub Copilot o el que uses.

## Empieza en 5 minutos

```bash
# en la carpeta de tu proyecto (nuevo o existente)
npx github:elmaestrotic/4dse init --all     # crea spec/, AGENTS.md e integraciones

# completa las cuatro divisiones en spec/ y valida
npx github:elmaestrotic/4dse validate
```

> Cuando el paquete esté publicado en npm, basta con `npx 4dse init` y `npx 4dse validate`.

Con la compuerta **ABIERTA**, pon a trabajar a tus agentes. En Claude Code:

```
/declarar      → te entrevista para completar la especificación
/validar       → explica los errores y cómo corregirlos
/proceder      → revisa la compuerta e implementa el siguiente REQ según D4
```

Opciones de `init`: `--lang en`, `--dir docs/spec`, `--claude`, `--cursor`, `--copilot`, `--all`, `--force`.

## Qué se ve cuando algo no cuadra

```
4D-SE · validación de la especificación · spec

  ! D1 IDENTIFICATION  3 REQ · 3 RN · 5 SCN
  ✔ D2 ENVIRONMENT     3 NFR · 2 RES
  ! D3 DATA            4 ENT · 3 API
  ✔ D4 PROCEDURE       4 AGT
  ✔ Cambios            1 CHG

2 error(es), 0 advertencia(s)
  E [R05] 01-identification.md:22  REQ-002 no está cubierto por ningún escenario (agrega un SCN con "Cubre: REQ-002")
  E [R04] 03-data.md:76  ENT-Justificacion se referencia pero no está declarado en ninguna división

Compuerta CERRADA · no proceder a implementar hasta corregir los errores.
```

El agente no escribe código hasta que la especificación sea coherente. Ese es el punto.

## Qué valida

| Regla | Comprueba |
|---|---|
| R01–R03 | Existen las cuatro divisiones, no quedan `[[pendiente: ...]]` y los IDs no se repiten |
| R04 | Todo ID referenciado está declarado (entidades, requerimientos, reglas…) |
| R05–R06 | Cada `REQ` tiene al menos un escenario BDD, y cada `SCN` dice qué cubre y tiene Dado/Cuando/Entonces |
| R08 | Cada requisito no funcional dice cómo se verifica |
| R10 | Cada contrato de API dice qué `REQ` cubre y qué `ENT` usa |
| R11–R12 | D4 declara la metodología y agentes con rol, permisos, límites y responsable humano |
| R13–R14 | Los cambios tienen estado y divisiones afectadas; cada ID está en su división |

Detalle completo en [docs/es/reglas.md](docs/es/reglas.md).

## Estructura del repositorio

```
templates/        plantillas de las cuatro divisiones (es, en)
integrations/     AGENTS.md, CLAUDE.md, comandos de Claude Code, Cursor, Copilot
cli/              4dse init · 4dse validate (Node.js, sin dependencias)
examples/         proyecto completo Spring Boot + React que pasa la validación
docs/             guía, reglas de validación y preguntas frecuentes
```

## En CI

La compuerta también protege los PR:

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

## ¿Y OpenSpec, Spec Kit o Kiro?

4D-SE no compite con ellos. Esas herramientas gestionan especificaciones de funcionalidades y
cambios; 4D-SE agrega lo que casi nunca se declara: **el entorno, la metodología y el equipo de
agentes**, y una compuerta que verifica que todo cuadra antes de construir. Puedes usarlo solo o
junto con ellas. Más en las [preguntas frecuentes](docs/es/faq.md).

## Estado

**v0.1 · borrador abierto.** Los principios, las reglas y el formato se están validando con
proyectos reales. Las opiniones, los issues y los PR son bienvenidos: lee [CONTRIBUTING.md](CONTRIBUTING.md).

## Licencia

[MIT](LICENSE) © Alexander Narváez Berrío
