# DATA DIVISION — Con qué información

> **División 3 de 4 · Declarativa.**

## Modelo de dominio

- **Resumen:** Una ENT-Clase agrupa ENT-Estudiante; cada día se registra una ENT-Asistencia por estudiante y clase. ENT-Usuario representa a docentes y coordinadores.

### ENT-Usuario — Usuario del sistema

- **Descripción:** Docente o coordinador que inicia sesión.
- **Relaciones:** Un docente tiene asignadas varias ENT-Clase (1:N).
- **Reglas de integridad:** Correo único; rol obligatorio.

| Atributo | Tipo | Obligatorio | Notas |
|---|---|---|---|
| id | UUID | Sí | Clave primaria |
| nombre | VARCHAR(120) | Sí | |
| correo | VARCHAR(160) | Sí | Único |
| rol | ENUM(DOCENTE, COORDINADOR) | Sí | |

### ENT-Clase — Clase o grupo

- **Descripción:** Asignatura dictada a un grupo por un docente.
- **Relaciones:** Pertenece a un ENT-Usuario docente (N:1); tiene muchos ENT-Estudiante (N:M).
- **Reglas de integridad:** El docente asignado debe tener rol DOCENTE.

| Atributo | Tipo | Obligatorio | Notas |
|---|---|---|---|
| id | UUID | Sí | Clave primaria |
| nombre | VARCHAR(120) | Sí | p. ej. "Matemáticas 10A" |
| docenteId | UUID | Sí | FK a ENT-Usuario |

### ENT-Estudiante — Estudiante

- **Descripción:** Estudiante matriculado en una o varias clases.
- **Relaciones:** Pertenece a muchas ENT-Clase (N:M); tiene muchas ENT-Asistencia (1:N).
- **Reglas de integridad:** Documento único.

| Atributo | Tipo | Obligatorio | Notas |
|---|---|---|---|
| id | UUID | Sí | Clave primaria |
| nombre | VARCHAR(120) | Sí | |
| documento | VARCHAR(20) | Sí | Único |

### ENT-Asistencia — Registro de asistencia

- **Descripción:** Estado de un estudiante en una clase y fecha (RN-001).
- **Relaciones:** Pertenece a una ENT-Clase y a un ENT-Estudiante (N:1 cada una).
- **Reglas de integridad:** Única por (claseId, estudianteId, fecha); motivo obligatorio si justificada es verdadero.

| Atributo | Tipo | Obligatorio | Notas |
|---|---|---|---|
| id | UUID | Sí | Clave primaria |
| claseId | UUID | Sí | FK a ENT-Clase |
| estudianteId | UUID | Sí | FK a ENT-Estudiante |
| fecha | DATE | Sí | |
| estado | ENUM(PRESENTE, AUSENTE, TARDE) | Sí | |
| justificada | BOOLEAN | Sí | Por defecto false |
| motivo | VARCHAR(250) | No | Obligatorio si justificada |
| actualizadoPor | UUID | Sí | FK a ENT-Usuario |

## Contratos de API

### API-001 — PUT /api/clases/{claseId}/asistencias/{fecha}

- **Cubre:** REQ-001
- **Usa:** ENT-Clase, ENT-Estudiante, ENT-Asistencia
- **Entrada:** `[{ "estudianteId": "uuid", "estado": "PRESENTE|AUSENTE|TARDE" }]`
- **Salida:** 200 con el resumen `{ "presentes": n, "ausentes": n, "tardes": n }`. Es idempotente (RN-001).
- **Errores:** 400 datos inválidos; 403 si el docente no tiene la clase o la fecha está fuera de plazo (RN-002); 404 clase inexistente.

### API-002 — PATCH /api/asistencias/{id}/justificacion

- **Cubre:** REQ-002
- **Usa:** ENT-Asistencia
- **Entrada:** `{ "motivo": "texto de 3 a 250 caracteres" }`
- **Salida:** 200 con el registro actualizado (`justificada: true`).
- **Errores:** 400 motivo inválido o el registro no es una inasistencia; 403 si el usuario no es coordinador; 404 registro inexistente.

### API-003 — GET /api/estudiantes/{id}/reporte?desde=&hasta=

- **Cubre:** REQ-003
- **Usa:** ENT-Estudiante, ENT-Asistencia
- **Entrada:** Fechas `desde` y `hasta` en formato ISO (YYYY-MM-DD), rango máximo de 6 meses.
- **Salida:** 200 con los registros del rango y totales: presentes, tardes, inasistencias justificadas e injustificadas (RN-003).
- **Errores:** 400 rango inválido; 403 si el usuario no es coordinador; 404 estudiante inexistente.

## Privacidad y gobernanza

- **Datos sensibles:** Nombre y documento de estudiantes menores de edad; los motivos de justificación pueden incluir información de salud y se muestran solo a coordinadores.
- **Retención:** Los registros se conservan durante el año lectivo más 2 años; luego se anonimizan.
- **Acceso:** Docentes: solo sus clases. Coordinadores: lectura de todo y edición de justificaciones.
- **Normativa:** Ley 1581 de 2012 (protección de datos personales, Colombia) y política de tratamiento de datos de la institución.
