# Cómo contribuir · Contributing

¡Gracias por interesarte en 4D-SE! El proyecto está en **v0.1 (borrador abierto)**: lo más valioso
ahora es la experiencia de quienes lo usan en proyectos reales.

*English speakers: issues and PRs in English are welcome too.*

## Formas de aportar

- **Cuéntanos cómo te fue.** Abre un issue con la plantilla *Experiencia de uso*: tipo de proyecto,
  agente usado, qué funcionó y qué estorbó.
- **Propón una mejora** a las divisiones, los principios o las reglas con la plantilla *Propuesta*.
  Explica qué problema real resuelve.
- **Reporta un error** del validador con un fragmento mínimo de especificación que lo reproduzca.
- **Agrega un ejemplo** en `examples/` con otro stack (Python, .NET, Node…). Debe pasar la validación.
- **Agrega una integración** para otro agente en `integrations/es` y `integrations/en`.

## Antes de un PR

```bash
npm test                     # pruebas del validador
npm run validate:example     # el ejemplo debe seguir con la compuerta abierta
```

- El CLI no tiene dependencias y debe seguir así: solo módulos de Node.js (>= 18).
- Si cambias una plantilla o una regla, actualízala en español **y** en inglés, y en `docs/`.
- Una regla nueva necesita su prueba en `test/`.
- Usa commits claros, por ejemplo `feat(validate): regla R15 ...` o `docs: ...`.

## Criterio para aceptar cambios

4D-SE debe seguir siendo **usable en una tarde**. Una propuesta que agrega peso a la plantilla mínima
necesita mostrar que evita errores reales; lo opcional va en la guía, no en la plantilla.
