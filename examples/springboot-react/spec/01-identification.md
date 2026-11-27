# IDENTIFICATION DIVISION — Qué necesita el cliente

> **División 1 de 4 · Declarativa.** Ejemplo completo: sistema de asistencia para un colegio.

## Proyecto

- **Nombre:** AsistenciaLite
- **Propósito:** Permitir que los docentes registren la asistencia de sus clases desde el navegador y que coordinación consulte las inasistencias de cada estudiante sin planillas en papel.
- **Alcance:** Registro de asistencia por clase, justificación de inasistencias y reporte por estudiante.
- **Fuera de alcance:** Notas académicas, mensajería con acudientes, aplicación móvil nativa.
- **Actores:** Docente, coordinador académico.
- **Indicadores de éxito:** El 90 % de las clases con asistencia registrada el mismo día; registrar una clase de 40 estudiantes toma menos de 2 minutos.

## Requerimientos

### REQ-001 — Registrar la asistencia de una clase

- **Descripción:** Como docente, quiero marcar presente, ausente o tarde a cada estudiante de mi clase, para dejar constancia de la asistencia del día.
- **Prioridad:** Alta
- **Reglas:** RN-001, RN-002

### REQ-002 — Justificar una inasistencia

- **Descripción:** Como coordinador académico, quiero marcar una inasistencia como justificada con un motivo, para que no cuente como falla injustificada.
- **Prioridad:** Media
- **Reglas:** RN-003

### REQ-003 — Consultar el reporte de un estudiante

- **Descripción:** Como coordinador académico, quiero ver las inasistencias de un estudiante en un rango de fechas, para hacer seguimiento y alertar a tiempo.
- **Prioridad:** Alta
- **Reglas:** RN-003

## Reglas de negocio

### RN-001 — Una sola asistencia por clase y fecha

- **Descripción:** Para cada clase y fecha existe un único registro por estudiante; registrar de nuevo actualiza el existente.

### RN-002 — Edición limitada para el docente

- **Descripción:** El docente puede modificar la asistencia hasta las 23:59 del mismo día; después solo el coordinador puede cambiarla.

### RN-003 — Las inasistencias justificadas no cuentan como fallas

- **Descripción:** Una inasistencia justificada aparece en el reporte, pero no suma al total de fallas injustificadas.

## Escenarios de aceptación (BDD)

### SCN-001 — Registro completo de una clase

- **Cubre:** REQ-001

```gherkin
Escenario: El docente registra la asistencia de su clase
  Dado que la docente "Ana" tiene asignada la clase "Matemáticas 10A" con 3 estudiantes
  Cuando marca presente a 2 estudiantes y ausente a 1 para la fecha de hoy
  Entonces quedan 3 registros de ENT-Asistencia para esa clase y fecha
  Y el resumen muestra 2 presentes y 1 ausente
```

### SCN-002 — Registrar dos veces actualiza en lugar de duplicar

- **Cubre:** REQ-001

```gherkin
Escenario: Corrección el mismo día
  Dado que la docente ya registró ausente a "Luis" hoy en "Matemáticas 10A"
  Cuando lo marca como tarde
  Entonces existe un solo registro de "Luis" para esa clase y fecha, con estado "TARDE"
```

### SCN-003 — El docente no puede editar días anteriores

- **Cubre:** REQ-001

```gherkin
Escenario: Edición fuera de plazo
  Dado que la asistencia de "Matemáticas 10A" se registró ayer
  Cuando la docente intenta modificarla
  Entonces el sistema responde con error 403
  Y el registro no cambia
```

### SCN-004 — Justificar una inasistencia

- **Cubre:** REQ-002, REQ-003

```gherkin
Escenario: El coordinador justifica una falla
  Dado que "Luis" tiene 2 inasistencias injustificadas este mes
  Cuando el coordinador justifica una con el motivo "Cita médica"
  Entonces el reporte de "Luis" muestra 2 inasistencias, 1 justificada y 1 injustificada
```

### SCN-005 — Reporte por rango de fechas

- **Cubre:** REQ-003

```gherkin
Escenario: Consulta del reporte de un estudiante
  Dado que "Luis" tiene registros de asistencia entre el 1 y el 30 de marzo
  Cuando el coordinador consulta su reporte del 1 al 15 de marzo
  Entonces solo ve los registros de ese rango, con totales por estado
```
