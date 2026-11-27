# Preguntas frecuentes

### ¿Por qué COBOL?

Porque COBOL obligaba a declarar el entorno y los datos antes de escribir el procedimiento, y ese
orden es justo lo que necesita un agente de IA para no improvisar. 4D-SE toma esa esencia, no la
sintaxis: las divisiones se llaman como en COBOL, pero su contenido está pensado para la ingeniería
de software actual.

### ¿No es esto cascada?

No, si se usa como está pensado. La especificación es **mínima**, vive en el repositorio junto al
código y **evoluciona** con cada cambio (`spec/changes/`). Se trabaja en incrementos pequeños: un
requerimiento por iteración. Lo que no se negocia es el orden dentro de cada incremento: primero se
declara, después se construye.

### ¿En qué se diferencia de OpenSpec, Spec Kit o Kiro?

Esas herramientas gestionan especificaciones de funcionalidades y cambios, y lo hacen bien.
4D-SE pone el foco en lo que casi nunca se declara:

- el **entorno** (infraestructura, stack, restricciones, requisitos no funcionales verificables);
- la **metodología** de trabajo (principios de diseño, pruebas, ramas, definición de terminado);
- el **equipo de agentes** (qué hace cada uno, qué no puede hacer y quién responde por él);
- una **compuerta verificable** que revisa la coherencia entre todo lo anterior antes de construir.

No necesitas elegir: puedes declarar el marco del proyecto con 4D-SE y gestionar los cambios con
la herramienta que prefieras.

### ¿Sirve para proyectos que ya existen?

Sí. `4dse init` funciona en cualquier carpeta y no sobrescribe nada. Empieza declarando lo que ya
existe en D2 y D3 (stack y datos), luego los requerimientos que vas a tocar, y a partir de ahí cada
mejora entra como un `CHG`.

### ¿Hay que especificar todo el sistema antes de empezar?

No. Declara lo que vas a construir en el primer incremento y lo que el agente necesita saber del
entorno y los datos para hacerlo bien. Lo demás se agrega con cambios.

### ¿Funciona con cualquier lenguaje?

Sí. La especificación es Markdown y el validador solo lee la especificación, no el código. El
ejemplo usa Spring Boot y React, pero la metodología es la misma con Python, .NET, Go o lo que uses.

### ¿Qué agentes soporta?

Cualquiera que lea instrucciones del repositorio. `AGENTS.md` es el formato que leen la mayoría;
además hay integraciones para Claude Code (`CLAUDE.md` y comandos), Cursor y GitHub Copilot.

### ¿Puedo escribir la especificación en inglés?

Sí: `4dse init --lang en`. El validador acepta los campos en español o inglés y detecta el idioma
de los mensajes solo.
