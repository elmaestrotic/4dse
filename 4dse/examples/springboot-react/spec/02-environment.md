# ENVIRONMENT DIVISION — Bajo qué condiciones

> **División 2 de 4 · Declarativa.**

## Infraestructura física y virtual

- **Hardware:** Computadores de sala de profesores y portátiles personales; navegador Chrome, Edge o Firefox actualizado. Sin requisitos especiales.
- **Servidores y nube:** Google Cloud Run para el backend y el frontend (contenedores); Cloud SQL para PostgreSQL.
- **Redes y acceso:** Acceso por HTTPS desde internet con dominio institucional; autenticación obligatoria.
- **Entornos:** Desarrollo local con Docker Compose; pruebas y producción en proyectos separados de Google Cloud, desplegados por CI al fusionar en `main`.

## Software y arquitectura

- **Estilo arquitectónico:** Backend MVC por capas (controller → service → repository) con DTO; frontend SPA que consume la API REST.
- **Lenguajes:** Java 21, TypeScript 5.
- **Frameworks:** Spring Boot 3.3 (Web, Data JPA, Security, Validation); React 18 con Vite.
- **Base de datos:** PostgreSQL 16, migraciones con Flyway.
- **Dependencias clave:** Lombok, MapStruct, springdoc-openapi, React Router, TanStack Query.
- **Herramientas:** Maven, npm, Git y GitHub, GitHub Actions, Docker, JUnit 5, Testcontainers, Cucumber-JVM, Vitest, Playwright.

## Requisitos no funcionales

### NFR-001 — Tiempo de respuesta

- **Descripción:** Guardar la asistencia de una clase completa debe sentirse inmediato.
- **Métrica:** p95 menor a 500 ms para guardar una clase de 45 estudiantes con 50 usuarios concurrentes.
- **Verificación:** Prueba de carga con k6 en el entorno de pruebas, ejecutada en CI antes de cada release.

### NFR-002 — Seguridad de acceso

- **Descripción:** Solo usuarios autenticados acceden a la API; cada rol ve únicamente lo que le corresponde.
- **Métrica:** 0 endpoints accesibles sin token; un docente no puede leer clases que no tiene asignadas.
- **Verificación:** Pruebas de integración con Spring Security Test para cada endpoint y cada rol.

### NFR-003 — Usabilidad en pantallas pequeñas

- **Descripción:** El registro de asistencia debe poder hacerse desde un portátil de 13 pulgadas sin desplazamiento horizontal.
- **Métrica:** La vista de registro funciona sin scroll horizontal desde 1280 px de ancho.
- **Verificación:** Prueba E2E con Playwright en viewport de 1280×720.

## Restricciones

### RES-001 — Presupuesto de infraestructura

- **Descripción:** El costo mensual de nube no debe superar 30 USD en producción.
- **Tipo:** presupuestal

### RES-002 — Protección de datos de menores

- **Descripción:** Los datos de estudiantes no salen de la base de datos institucional ni se envían a servicios de terceros.
- **Tipo:** legal
