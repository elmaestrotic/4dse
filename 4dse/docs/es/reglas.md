# Reglas de validación

`4dse validate [carpeta]` aplica estas reglas. Los **errores** cierran la compuerta (código de salida 1);
las **advertencias** no, salvo con `--strict`.

| Regla | Tipo | Qué comprueba | Cómo se corrige |
|---|---|---|---|
| R01 | Error | Existen `01-identification.md`, `02-environment.md`, `03-data.md` y `04-procedure.md` | `4dse init` o crea el archivo que falta |
| R02 | Error | No quedan `[[pendiente: ...]]` ni `[[todo: ...]]` | Reemplaza cada pendiente con contenido real |
| R03 | Error | Cada ID se declara una sola vez | Renumera o elimina el duplicado |
| R04 | Error | Todo ID referenciado está declarado | Declara el elemento o corrige la referencia |
| R05 | Error | Cada `REQ` está cubierto por al menos un `SCN` | Agrega un escenario con `Cubre: REQ-xxx` |
| R06 | Error | Cada `SCN` tiene `Cubre` con al menos un `REQ` y un bloque Dado/Cuando/Entonces | Completa el campo y el bloque `gherkin` |
| R07 | Advertencia | Cada `RN` es referenciada por algún `REQ`, `SCN`, `API` o `CHG` | Referénciala o elimínala si sobra |
| R08 | Error | Cada `NFR` tiene `Verificación` | Indica la prueba o herramienta que lo comprueba |
| R09 | Advertencia | Cada `ENT` es usada por un escenario, contrato u otra entidad | Úsala o elimínala si sobra |
| R10 | Error | Cada `API` tiene `Cubre` (con `REQ`) y `Usa` (con `ENT`) | Completa ambos campos |
| R11 | Error | D4 declara al menos un `AGT`, y cada uno tiene `Rol`, `Puede`, `No puede` y `Responsable humano` | Completa los campos del agente |
| R12 | Error | D4 tiene una sección `## Metodología` con al menos un campo lleno | Declara la metodología |
| R13 | Error | Cada `CHG` tiene `Estado` y `Divisiones afectadas` | Completa ambos campos |
| R14 | Error | Cada ID está en su división (`REQ/RN/SCN` en D1, `NFR/RES` en D2, `ENT/API` en D3, `AGT` en D4, `CHG` en `changes/`) | Mueve el elemento a su archivo |

## Salida JSON

```bash
4dse validate spec --json
```

```json
{
  "ok": false,
  "lang": "es",
  "errors": [
    { "rule": "R05", "file": "01-identification.md", "line": 22, "id": "REQ-002", "message": "..." }
  ],
  "warnings": [],
  "divisions": [ { "n": 1, "name": "D1 IDENTIFICATION", "counts": { "REQ": 3, "RN": 3, "SCN": 5 } } ]
}
```
