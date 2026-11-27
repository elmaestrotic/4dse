# PROCEDURE DIVISION — Cómo se construye y quién lo hace

> **División 4 de 4 · Procedimental.**

## Metodología

- **Enfoque:** Incrementos pequeños: un REQ por iteración, en orden de prioridad (REQ-001 → REQ-003 → REQ-002).
- **Flujo de trabajo:** Declarar → Validar → Proceder → Verificar
- **Principios de diseño:** SOLID; capas controller → service → repository; DTO en la frontera de la API; lógica de negocio solo en services; componentes React sin lógica de acceso a datos (hooks de TanStack Query).
- **Estrategia de pruebas:** Cada SCN se automatiza con Cucumber-JVM contra la API (Testcontainers con PostgreSQL); pruebas unitarias JUnit en services; E2E con Playwright para los flujos de REQ-001 y REQ-003.
- **Estrategia de ramas:** Una rama por REQ o CHG (`feat/REQ-001-registro`), PR obligatorio hacia `main`, CI en verde para fusionar.
- **Convención de commits:** `feat(REQ-001): ...`, `test(SCN-002): ...`, `fix(REQ-003): ...`
- **Definición de terminado:** Escenarios del REQ en verde, `4dse validate` sin errores, cobertura de services ≥ 80 %, NFR afectados verificados y PR aprobado por el responsable humano.

## Agentes

### AGT-arquitecto — Agente arquitecto

- **Rol:** Revisa la coherencia de las cuatro divisiones y diseña cada incremento antes de implementar.
- **Lee:** D1, D2, D3, D4
- **Puede:** Proponer cambios a la especificación en `spec/changes/` y escribir el plan del incremento.
- **No puede:** Escribir código de producción ni aprobar sus propias propuestas de cambio.
- **Entrega:** Plan del incremento: IDs involucrados, clases y componentes a crear y pruebas esperadas.
- **Responsable humano:** Líder técnico del proyecto.

### AGT-backend — Agente backend

- **Rol:** Implementa en Spring Boot el REQ asignado según el plan aprobado.
- **Lee:** D1, D2, D3, D4
- **Puede:** Crear y modificar código Java, migraciones Flyway y pruebas del backend.
- **No puede:** Agregar dependencias que no estén en D2, cambiar contratos de API de D3 ni tocar el frontend.
- **Entrega:** PR con código, migraciones y pruebas, citando los IDs implementados.
- **Responsable humano:** Líder técnico del proyecto.

### AGT-frontend — Agente frontend

- **Rol:** Implementa en React las vistas del REQ asignado consumiendo los contratos de D3.
- **Lee:** D1, D2, D3, D4
- **Puede:** Crear y modificar componentes, hooks y pruebas del frontend.
- **No puede:** Cambiar el backend ni suponer campos o endpoints que no estén en D3.
- **Entrega:** PR con vistas y pruebas Vitest y Playwright, citando los IDs implementados.
- **Responsable humano:** Líder técnico del proyecto.

### AGT-qa — Agente de calidad

- **Rol:** Convierte los SCN en pruebas Cucumber y verifica los NFR antes de cada release.
- **Lee:** D1, D2, D3
- **Puede:** Escribir pruebas de aceptación y de carga y reportar fallos con el ID afectado.
- **No puede:** Modificar código de producción para que una prueba pase.
- **Entrega:** Reporte de escenarios en verde o rojo y de NFR verificados por incremento.
- **Responsable humano:** Coordinador de calidad.

## Coordinación

- **Orquestación:** El responsable humano asigna el REQ. Orden: AGT-arquitecto (plan) → AGT-qa (pruebas en rojo) → AGT-backend → AGT-frontend → AGT-qa (verificación).
- **Traspasos:** El plan aprobado pasa a todos; las pruebas en rojo de AGT-qa son el punto de partida de la implementación.
- **Escalamiento:** Cualquier agente se detiene y consulta si la especificación es ambigua, si necesita una dependencia nueva o si un cambio afecta un contrato de API.

## Supervisión humana

- **Puntos de aprobación:** Aprobación de la especificación inicial, de cada CHG y de cada PR.
- **Auditoría:** Commits y PR citan los IDs; los planes y reportes de los agentes se guardan en la descripción del PR.
