# ENVIRONMENT DIVISION — Bajo qué condiciones

> **División 2 de 4 · Declarativa.** Define *dónde* y *con qué* correrá el sistema.
> Los agentes no agregan tecnologías, servicios ni dependencias que no estén declarados aquí;
> si hace falta una nueva, primero se propone un cambio (`spec/changes/`).
>
> Formato de IDs: `NFR-001` (requisito no funcional), `RES-001` (restricción).

## Infraestructura física y virtual

- **Hardware:** [[pendiente: equipos, dispositivos o requisitos mínimos de los clientes]]
- **Servidores y nube:** [[pendiente: proveedor, servicios (p. ej. Cloud Run, RDS) o servidores propios]]
- **Redes y acceso:** [[pendiente: dominios, VPN, red institucional, restricciones de acceso]]
- **Entornos:** [[pendiente: desarrollo, pruebas, producción y cómo se despliega en cada uno]]

## Software y arquitectura

- **Estilo arquitectónico:** [[pendiente: p. ej. MVC por capas, hexagonal, microservicios]]
- **Lenguajes:** [[pendiente: lenguajes y versiones]]
- **Frameworks:** [[pendiente: frameworks y versiones]]
- **Base de datos:** [[pendiente: motor y versión]]
- **Dependencias clave:** [[pendiente: librerías principales permitidas]]
- **Herramientas:** [[pendiente: build, control de versiones, CI/CD, contenedores]]

## Requisitos no funcionales

> Cada `NFR` debe decir cómo se verifica. Un requisito que no se puede verificar no es un requisito.

### NFR-001 — [[pendiente: título, p. ej. Tiempo de respuesta]]

- **Descripción:** [[pendiente: qué se exige]]
- **Métrica:** [[pendiente: valor medible, p. ej. p95 < 300 ms con 100 usuarios concurrentes]]
- **Verificación:** [[pendiente: prueba o herramienta que lo comprueba]]

## Restricciones

### RES-001 — [[pendiente: título de la restricción]]

- **Descripción:** [[pendiente: límite que condiciona el diseño]]
- **Tipo:** [[pendiente: técnica | presupuestal | legal | tiempo | organizacional]]
