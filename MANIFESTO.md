# Manifiesto 4D-SE

**Four-Division Software Engineering · Cuatro divisiones. Una disciplina de ingeniería.**

> *La inteligencia artificial no debe sustituir la ingeniería de software; debe operar bajo sus principios.*

En COBOL nadie escribía una instrucción de la PROCEDURE DIVISION sin haber declarado antes el
entorno y los datos. Ese orden no era burocracia: era la condición para que el programa corriera.
4D-SE no copia COBOL; recupera su esencia para una época en la que el código lo escriben agentes.
**Antes de especificar cómo construir un sistema, especificamos qué necesitamos, bajo qué
condiciones y con qué información.**

## Las cuatro divisiones

| | División | Pregunta |
|---|---|---|
| D1 | IDENTIFICATION | ¿Qué necesita el cliente? |
| D2 | ENVIRONMENT | ¿Bajo qué condiciones? |
| D3 | DATA | ¿Con qué información? |
| D4 | PROCEDURE | ¿Cómo se construye y quién lo hace? |

Las tres primeras son declarativas. La cuarta es procedimental y solo se ejecuta cuando las
tres anteriores están completas y son coherentes entre sí.

## Principios (borrador v0.1)

1. **Declarar antes de proceder.** Ningún agente genera código sin una especificación validada.
2. **La IA opera bajo la ingeniería, no en su lugar.** Arquitectura, diseño, pruebas y revisión
   siguen siendo obligatorios; los agentes los aplican, no los reemplazan.
3. **Especificación mínima suficiente.** Se especifica lo necesario para construir bien, nada más.
   Si no se puede llenar en una tarde, sobra algo.
4. **Todo es trazable.** Cada línea de código responde a un requerimiento; cada requerimiento,
   a una necesidad del cliente. Los IDs conectan especificación, código, pruebas y commits.
5. **La coherencia se verifica, no se supone.** Una herramienta comprueba que las divisiones
   cuadran entre sí antes de construir. La compuerta es una regla, no una recomendación.
6. **Cada agente tiene un rol, unos límites y un humano responsable.** Lo que un agente puede
   hacer, lo que no puede hacer y quién responde por su trabajo se declaran, no se improvisan.
7. **La especificación cambia primero.** Si el sistema debe cambiar, primero cambia la
   especificación; después, el código.
8. **El humano decide.** Los agentes proponen y ejecutan; las personas aprueban.

## Lo que 4D-SE no es

- No es cascada: la especificación es mínima, vive en el repositorio y evoluciona con cada cambio.
- No es una herramienta más para generar código: es una forma de trabajar con cualquier agente.
- No es para cada arreglo pequeño: un bug acotado con una prueba que falla no necesita cuatro divisiones.

---

# 4D-SE Manifesto (English)

> *Artificial intelligence must not replace software engineering; it must operate under its principles.*

In COBOL, nobody wrote a PROCEDURE DIVISION statement without first declaring the environment and
the data. 4D-SE does not copy COBOL; it recovers its essence for an era in which agents write the
code. **Before specifying how to build a system, we specify what we need, under what conditions
and with what information.**

**Principles (draft v0.1):** 1) Declare before you proceed. 2) AI operates under engineering, not
instead of it. 3) Minimal sufficient specification. 4) Everything is traceable. 5) Consistency is
verified, not assumed. 6) Every agent has a role, limits and a human owner. 7) The spec changes
first. 8) Humans decide.
