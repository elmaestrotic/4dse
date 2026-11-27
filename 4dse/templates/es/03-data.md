# DATA DIVISION — Con qué información

> **División 3 de 4 · Declarativa.** Define *qué información* administra el sistema y *cómo* se trata.
> Toda entidad que mencione un escenario o un contrato debe estar declarada aquí.
>
> Formato de IDs: `ENT-Nombre` (letras ASCII, sin tildes ni espacios), `API-001`.

## Modelo de dominio

- **Resumen:** [[pendiente: las entidades principales y cómo se relacionan, en pocas líneas]]

### ENT-Ejemplo — [[pendiente: nombre legible de la entidad]]

- **Descripción:** [[pendiente: qué representa]]
- **Relaciones:** [[pendiente: p. ej. pertenece a ENT-Otra (N:1)]]
- **Reglas de integridad:** [[pendiente: unicidad, obligatoriedad, borrado en cascada, etc.]]

| Atributo | Tipo | Obligatorio | Notas |
|---|---|---|---|
| id | UUID | Sí | Clave primaria |
| [[pendiente: atributo]] | [[pendiente: tipo]] | [[pendiente: Sí/No]] | |

## Contratos de API

### API-001 — [[pendiente: MÉTODO /ruta]]

- **Cubre:** REQ-001
- **Usa:** ENT-Ejemplo
- **Entrada:** [[pendiente: parámetros o cuerpo de la petición]]
- **Salida:** [[pendiente: respuesta exitosa y código HTTP]]
- **Errores:** [[pendiente: códigos de error y cuándo ocurren]]

## Privacidad y gobernanza

- **Datos sensibles:** [[pendiente: qué datos son personales o sensibles y cómo se protegen]]
- **Retención:** [[pendiente: cuánto tiempo se guardan y cómo se eliminan]]
- **Acceso:** [[pendiente: quién puede ver o modificar qué]]
- **Normativa:** [[pendiente: p. ej. Ley 1581 de 2012 (Colombia), GDPR, políticas institucionales]]
