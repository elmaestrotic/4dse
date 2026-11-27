# PROCEDURE DIVISION — Cómo se construye y quién lo hace

> **División 4 de 4 · Procedimental.** Solo se ejecuta cuando las tres divisiones declarativas
> están completas y la validación pasa (`4dse validate`). Define la metodología de trabajo
> y el equipo de agentes de IA, con sus límites y su responsable humano.
>
> Formato de IDs: `AGT-nombre` (letras ASCII, sin espacios).

## Metodología

- **Enfoque:** [[pendiente: p. ej. incrementos pequeños, un REQ por iteración]]
- **Flujo de trabajo:** Declarar → Validar → Proceder → Verificar
- **Principios de diseño:** [[pendiente: p. ej. SOLID, arquitectura limpia, separación por capas]]
- **Estrategia de pruebas:** [[pendiente: p. ej. cada SCN se convierte en una prueba de aceptación; unitarias en servicios]]
- **Estrategia de ramas:** [[pendiente: p. ej. una rama por REQ o por CHG, PR obligatorio]]
- **Convención de commits:** Cada commit cita los IDs que implementa, p. ej. `feat(REQ-xxx): ...`
- **Definición de terminado:** [[pendiente: p. ej. escenarios en verde, validación limpia, revisión humana aprobada]]

## Agentes

> Cada agente declara qué puede hacer, qué no puede hacer y qué persona responde por su trabajo.

### AGT-arquitecto — Agente arquitecto

- **Rol:** [[pendiente: p. ej. revisa coherencia de D1–D4 y propone el diseño de cada incremento]]
- **Lee:** D1, D2, D3, D4
- **Puede:** [[pendiente: p. ej. proponer cambios a la especificación y al diseño]]
- **No puede:** [[pendiente: p. ej. escribir código de producción ni aprobar sus propias propuestas]]
- **Entrega:** [[pendiente: p. ej. plan del incremento con los IDs involucrados]]
- **Responsable humano:** [[pendiente: nombre o rol de la persona]]

### AGT-implementador — Agente implementador

- **Rol:** [[pendiente: p. ej. implementa un REQ a la vez según el plan aprobado]]
- **Lee:** D1, D2, D3, D4
- **Puede:** [[pendiente: p. ej. crear y modificar código y pruebas del REQ asignado]]
- **No puede:** [[pendiente: p. ej. agregar dependencias no declaradas en D2 ni cambiar la especificación]]
- **Entrega:** [[pendiente: p. ej. PR con código, pruebas y referencia a los IDs]]
- **Responsable humano:** [[pendiente: nombre o rol de la persona]]

### AGT-qa — Agente de calidad

- **Rol:** [[pendiente: p. ej. convierte los SCN en pruebas y verifica los NFR]]
- **Lee:** D1, D2, D3
- **Puede:** [[pendiente: p. ej. escribir pruebas y reportar fallos]]
- **No puede:** [[pendiente: p. ej. modificar código de producción para que una prueba pase]]
- **Entrega:** [[pendiente: p. ej. reporte de escenarios y NFR verificados]]
- **Responsable humano:** [[pendiente: nombre o rol de la persona]]

## Coordinación

- **Orquestación:** [[pendiente: quién asigna el trabajo y en qué orden actúan los agentes]]
- **Traspasos:** [[pendiente: qué entrega cada agente al siguiente]]
- **Escalamiento:** [[pendiente: cuándo un agente debe detenerse y consultar a un humano]]

## Supervisión humana

- **Puntos de aprobación:** [[pendiente: p. ej. aprobar la especificación, aprobar cada CHG, aprobar cada PR]]
- **Auditoría:** [[pendiente: cómo se registra qué hizo cada agente]]
