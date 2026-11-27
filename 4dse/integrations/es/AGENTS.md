# Instrucciones para agentes de IA · 4D-SE

Este proyecto se desarrolla con **4D-SE (Four-Division Software Engineering)**.
La regla central es: **declarar antes de proceder**. La especificación está en `spec/`:

| Archivo | División | Pregunta |
|---|---|---|
| `spec/01-identification.md` | D1 IDENTIFICATION | ¿Qué necesita el cliente? (`REQ`, `RN`, `SCN`) |
| `spec/02-environment.md` | D2 ENVIRONMENT | ¿Bajo qué condiciones? (`NFR`, `RES`) |
| `spec/03-data.md` | D3 DATA | ¿Con qué información? (`ENT`, `API`) |
| `spec/04-procedure.md` | D4 PROCEDURE | ¿Cómo se construye y quién? (`AGT`) |
| `spec/changes/CHG-*.md` | Cambios | Evolución de la especificación |

## La compuerta (obligatoria)

1. Antes de escribir o modificar código, lee las cuatro divisiones.
2. Ejecuta `npx 4dse validate spec`.
3. **Si la validación tiene errores, la compuerta está CERRADA: no implementes nada.**
   Informa los errores y propón cómo corregir la especificación.
4. Solo con la compuerta ABIERTA puedes proceder a implementar.

## Reglas de trabajo

- **Trazabilidad.** Todo lo que implementes debe corresponder a un `REQ` declarado.
  Cita los IDs en commits, PR y comentarios relevantes: `feat(REQ-001): ...`.
- **Nada fuera de la especificación.** Si el pedido no está en `spec/`, no lo implementes
  directamente: crea una propuesta en `spec/changes/CHG-xxx-nombre.md` (usa `_plantilla.md`),
  actualiza las divisiones afectadas, valida y espera la aprobación humana.
- **Entorno declarado.** Usa solo el stack, los servicios y las dependencias de D2.
  Una dependencia nueva requiere un `CHG`.
- **Datos declarados.** Usa las entidades y los contratos de D3 tal como están definidos.
  No inventes campos, endpoints ni códigos de error.
- **Pruebas desde los escenarios.** Cada `SCN` de D1 se convierte en al menos una prueba
  de aceptación. Cada `NFR` de D2 se verifica como indica su campo *Verificación*.
- **Metodología de D4.** Sigue el enfoque, los principios de diseño, la estrategia de ramas
  y la definición de terminado declarados en D4.
- **Tu rol.** Si D4 te asigna un `AGT`, respeta su *Rol*, lo que *Puede* y lo que *No puede*.
  Si una tarea queda fuera de tu rol, detente y escala al *Responsable humano*.
- **Ante la duda, pregunta.** Si la especificación es ambigua o contradictoria, no supongas:
  señala el punto exacto (archivo e ID) y pregunta.

## Al terminar una tarea

- Vuelve a ejecutar `npx 4dse validate spec`.
- Resume qué IDs implementaste, qué pruebas los cubren y qué queda pendiente.
