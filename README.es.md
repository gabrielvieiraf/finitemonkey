# Finite Monkey

<p align="center">
  <a href="https://www.npmjs.com/package/finitemonkey"><img src="https://img.shields.io/npm/v/finitemonkey?color=cb3837&logo=npm" alt="npm"></a>
  <a href="https://www.npmjs.com/package/finitemonkey"><img src="https://img.shields.io/npm/dm/finitemonkey?color=cb3837" alt="descargas en npm"></a>
  <a href="https://github.com/gabrielvieiraf/finitemonkey/actions/workflows/ci.yml"><img src="https://github.com/gabrielvieiraf/finitemonkey/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
  <a href="https://github.com/gabrielvieiraf/finitemonkey/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue" alt="Licencia: Apache-2.0"></a>
  <a href="#instalación"><img src="https://img.shields.io/badge/Claude%20Code-plugin-d97757?logo=anthropic&logoColor=white" alt="Plugin de Claude Code"></a>
</p>

<p align="center">
  <img src="assets/finitemonkey.gif" width="640" alt="Animación: un mono con sudadera amarilla aporrea el teclado de un portátil mientras una terminal ejecuta el control. Las comprobaciones que fallaban se ponen en verde y se fijan una a una hasta que aparece terminado de verdad.">
</p>

<p align="center"><b>No hacen falta infinitos monos. Con uno basta: tú.</b></p>

<p align="center">
  <a href="README.md">English</a> | <a href="README.pt-BR.md">Português (Brasil)</a> | Español · <a href="https://gabrielvieiraf.github.io/finitemonkey/">Sitio web</a>
</p>

Finite Monkey es un plugin de Claude Code para quien construye con un agente de IA y quiere que el resultado se sostenga. El trabajo termina hecho y comprobado sobre los archivos tal como están ahora. Aprovecha el código que el proyecto ya tiene, queda lo bastante limpio para seguir cambiándolo, parte de preguntas hechas y fuentes leídas antes de la primera línea, y se queda dentro de lo que puedes juzgar.

Funciona con hooks y comprobaciones que actúan aunque el modelo no se acuerde de ellos. Lo instalas una vez y sigues trabajando como ya trabajas, sin comandos que memorizar. Los mismos hábitos sirven para investigación, escritura y decisiones que tomas con IA, también fuera del código.

```sh
npx finitemonkey init
```

El plugin, los requisitos y las versiones previas están en [Instalación](#instalación).

## Qué cambia cuando construyes con él

- **Terminado significa comprobado.** Cada tarea tiene una definición de terminado, y Finite Monkey la ejecuta por sí mismo antes de que la sesión pueda cerrarse. [El control](#el-control-terminado-significa-comprobado)
- **Nada que no puedas recuperar.** Los tests, los secretos, el historial de git y producción quedan protegidos antes de que se ejecute cada comando. [Guardas](#guardas-tests-secretos-git-y-producción)
- **Reutilizar antes de escribir.** Cuando el agente define algo que el proyecto ya tiene, se le dice dónde está lo que ya existe. [Reutilización y código limpio](#reutilización-y-código-limpio)
- **Código que sigue limpio.** El código tocado no pasa de los límites de tamaño, complejidad y duplicación, y los tics de código de IA se retienen al final. [Reutilización y código limpio](#reutilización-y-código-limpio)
- **Pensar antes de construir.** Una tarea de verdad empieza con una propuesta corta y las pocas preguntas que cambian la respuesta. La investigación guarda fuentes fechadas, y las decisiones quedan por escrito con un camino de vuelta. [Piensa antes de construir](#piensa-antes-de-construir)
- **Aprender por el camino.** Finite Monkey guarda lo que demostraste saber, por concepto, y dibuja dónde cayó el trabajo aceptado respecto a eso. [Aprende mientras construyes](#aprende-mientras-construyes-dónde-cayó-tu-trabajo)
- **El producto entero.** Un plano lista lo que necesita un SaaS o una landing page de verdad y qué elementos ya están en verde. [Lo que un producto de verdad todavía necesita](#lo-que-un-producto-de-verdad-todavía-necesita)
- **Varios agentes a la vez.** Cada uno tiene su worktree, y un tablero los muestra a todos. [Varios agentes a la vez](#varios-agentes-a-la-vez)
- **Más allá del código.** La investigación, la escritura y las decisiones pasan por las mismas comprobaciones. [Una forma de pensar con IA](#no-es-solo-para-código-una-forma-de-pensar-con-ia)

## El control: "terminado" significa comprobado

<p align="center"><img src="assets/gate.gif" width="760" alt="Grabación de terminal. finitemonkey gate ejecuta el contrato de la tarea: el test total rounds to cents falla y el control responde no terminado. El código se corrige para redondear el total, se hace commit y el control se ejecuta de nuevo: 15 aprobadas, 0 fallos, terminado."></p>

- Cada tarea tiene una **definición de terminado** que una máquina puede comprobar: comandos que deben salir bien, tests que deben existir y pasar, un diff que no se sale del alcance.
- Cuando Claude intenta cerrar la sesión, el hook `Stop` ejecuta ese contrato. Si algo falla, la sesión no se cierra: Claude recibe la lista de lo que falta y sigue.
- Solo cuenta como prueba lo que Finite Monkey ejecutó por sí mismo, sobre el árbol actual. "Ejecuté los tests antes de mi último cambio" no vale.
- El informe final sale solo de esas pruebas: verificado, no verificado, pendiente.

## Guardas: tests, secretos, git y producción

<p align="center"><img src="assets/guards.gif" width="760" alt="Grabación de terminal del hook PreToolUse respondiendo a Claude Code. Borrar un archivo de test se deniega, escribir una clave de Stripe en un archivo de código se deniega, git push --force se deniega, y antes de git reset --hard se guarda una instantánea que finitemonkey undo lista."></p>

Cada llamada a una herramienta pasa por un hook `PreToolUse` antes de ejecutarse:

- **Los tests siguen siendo testigos.** Tests eliminados, `skip` u `only` nuevos, aserciones borradas y cambios en la configuración del propio control se deniegan. Cuando la suite solo pasa después de cambiar un test que ya existía, el control no lo da por verificado hasta que leas el cambio.
- **Los secretos nunca entran.** Una única regla de detección para archivos que se escriben, prompts, commits, historial y CI. Un hallazgo se informa por archivo y línea, nunca por su valor, con los pasos para rotarlo.
- **El trabajo en git nunca se pierde.** Una instantánea antes de cada operación arriesgada de git y un `undo` que la recupera. Nada de `--force`. Los worktrees con cambios pendientes se archivan en lugar de borrarse, y cada merge se comprueba para que no desaparezca nada de ningún lado.
- **Producción cambia por el camino de despliegue.** Los comandos con efecto sobre un servidor de producción se bloquean; el cambio pasa por el camino que declares.
- **Las reglas de tu CLAUDE.md se cumplen.** Las reglas que siempre deben valer se compilan en hooks, permisos, git hooks y pasos de CI, y `rules coverage` muestra, regla por regla, cuáles siguen siendo solo texto.

## Reutilización y código limpio

Un agente escribe rápido. Solo, agrega una segunda copia de una función que el proyecto ya tiene, y cada edición deja el archivo un poco más largo y más enredado. Finite Monkey sigue el código mientras se escribe:

- **Búscalo primero.** Cuando una edición define una función, clase o módulo con un nombre que el proyecto ya usa en otro lugar, se le dice al agente dónde está lo que ya existe. Antes de un módulo o una dependencia nueva, `guardian reuse` busca uno que ya cumpla ese papel. El registro guarda si cada aviso terminó en reutilización.
- **Límites en lo que tocas.** Al final, un archivo o una función que el cambio tocó no puede pasar de los límites de tamaño, complejidad cognitiva y anidamiento, sumar un ternario anidado, repetir líneas que existen en otro lugar ni crear un ciclo de imports. La deuda vieja que nadie tocó nunca bloquea.
- **Tics de código de IA.** Comentarios que narran el cambio, errores capturados y descartados, `any` sin motivo, salida de depuración, emoji en el código y un archivo nuevo junto al que debía editarse se retienen al final. Los nombres genéricos, los nombres con versión y los valores por defecto literales reciben un aviso. Solo tú puedes descartar un hallazgo, desde tu propia terminal.

## Piensa antes de construir

Casi todo lo que sale mal con un agente empieza antes del código: la pregunta que nadie hizo, la fuente que nadie abrió, la elección hecha antes de que las opciones estuvieran sobre la mesa.

- **Las preguntas que cambian la respuesta.** Un pedido lo bastante grande para ser una tarea, todavía sin contrato, recibe una propuesta corta antes de cualquier edición: el objetivo, el alcance, lo que existe hoy y cómo comprobar que está terminado, más como mucho unas pocas preguntas de opción múltiple, cada una con una recomendación. Cuando el agente acepta algo que dijiste sobre el código sin leer el código, te enteras.
- **Investiga con fuentes que se pueden comprobar.** `research new`, `research source` y `research status` guardan la pregunta, cada fuente con su fecha y lo que cambió, y cuándo parar. Una cita tiene que estar en la fuente que cita, un número tiene que venir de una fuente, y una cuestión abierta necesita los dos lados citados antes de que la respuesta cuente como terminada.
- **Decide con registro.** `decide new` escribe las opciones, los criterios escritos antes de los candidatos, "no hacer nada" como opción y el camino de vuelta. `inventory` escribe lo que existe hoy antes de reemplazar nada, y `cost` arma el modelo de costos de una API de pago o de un plan antes de que lo contrates.
- **Encuéntralo antes de adivinar.** La skill `retrieve` responde "dónde está" y "quién llama" a partir del código y de las afirmaciones registradas, con archivo y línea, y `map` guarda una línea por carpeta con lo que define.
- **Las vueltas tienen nombre.** El cuarto arreglo para el mismo error, el mismo archivo editado una y otra vez: Finite Monkey lo dice claro y retiene el cuarto intento.

## Aprende mientras construyes: dónde cayó tu trabajo

<p align="center"><img src="assets/trajectory.gif" width="760" alt="Grabación de terminal de finitemonkey trajectory: un gráfico en colores por semana para el dominio backend, con bandas para lo hace solo, a ciegas con criterio, a ciegas sin criterio y más allá del horizonte, el trabajo aceptado marcado con puntos, un rebote marcado con una x y una marca de sostenido. Después signals blind-band informa que el 60 por ciento de la ayuda de horizonte salió sin criterio."></p>

El agente puede llevarte más allá de lo que puedes juzgar sin que ninguno de los dos lo note. Finite Monkey guarda la prueba de lo que demostraste saber, por concepto, y dibuja dónde cayó el trabajo aceptado semana a semana: lo que haces solo, lo que aceptaste a ciegas pero con un criterio que puedes comprobar, lo que aceptaste a ciegas sin ninguno y lo que estaba más allá del horizonte. Los rebotes (trabajo aceptado que volvió roto) y los arreglos que hiciste tú quedan marcados. El mismo gráfico es un panel dentro de Claude Code 2.1.287 o más nuevo.

El aprendizaje ocurre en el mismo ciclo. Un agente profesor, de solo lectura, explica un concepto al nivel que muestra tu cuaderno de conceptos, citando líneas de tu propio proyecto; cuando ya viste la explicación, hace una pregunta de predicción en su lugar. `teach` hace una pregunta cuya respuesta sale de ejecutar el ejemplo de la tarea, y `xray` muestra qué líneas cambiadas están dentro, en el borde o más allá de tu prueba. Vistas relacionadas: `signals blind-band` y `judge report`.

## Lo que un producto de verdad todavía necesita

<p align="center"><img src="assets/blueprint.gif" width="760" alt="Grabación de terminal de finitemonkey planta saas: el plano de SaaS tiene 1 de 25 elementos, el siguiente es problema y público por escrito, seguido de la lista de elementos como cobros, webhooks de pago idempotentes, copia de seguridad probada y despliegue con vuelta atrás."></p>

Quien nunca puso un SaaS en marcha no sabe que necesita login, cobros, webhooks idempotentes, copias de seguridad y una forma de volver atrás. `planta saas` (o `planta landing`) lista lo que necesita una versión de verdad, comprueba qué elementos ya están en verde y nombra el siguiente con su mínimo, para que una pantalla de login no se llame producto.

## Varios agentes a la vez

<p align="center"><img src="assets/fronts.gif" width="760" alt="Grabación de terminal: finitemonkey wt list muestra tres worktrees, uno por agente, cada uno con su rama, rango de puertos y propósito. finitemonkey fronts board muestra el control y el contrato de cada uno y una colisión: src/cart.ts cambiado en dos frentes."></p>

Cada frente de trabajo en paralelo tiene su worktree, rama y rango de puertos. `fronts board` muestra todos los frentes con su control y contrato en una sola pantalla y señala los archivos que dos frentes cambiaron, antes del merge. `fronts merge` integra los frentes informados con un merge que clasifica cada fragmento en conflicto y comprueba que no se perdió nada.

## No es solo para código: una forma de pensar con IA

Los hábitos de arriba tratan de cómo trabajas con una IA, así que valen tanto para un estudio de mercado, un informe o la elección de un proveedor como para un pull request:

- **Las afirmaciones se comprueban en su fuente.** Cuando un documento, un registro de decisión o un registro de investigación trae afirmaciones que dependen solo del modelo, Finite Monkey las lista. Cada una se comprueba en su fuente (`judge verify` comprueba que el DOI o la URL citada abre y contiene el fragmento citado), se corta o se entrega con lo que falta.
- **Texto que parece escrito por una persona.** La skill `write` y `prose check` señalan los patrones que un lector reconoce como escritos por una máquina, en un README, la descripción de un PR, las notas de una versión o una landing page.
- **Los mismos registros de investigación y de decisión.** `research` y `decide` no necesitan código: una pregunta con fuentes fechadas y criterios fijados antes de las opciones sirve para cualquier elección.
- **Sabe qué puedes juzgar, en cualquier área.** La prueba de lo que sabes se guarda por dominio, así que las mismas bandas valen para el trabajo que aceptas fuera del código.

La reutilización, el código limpio, las preguntas antes del trabajo, las vueltas y la comprobación de afirmaciones vienen encendidas por defecto (`level: standard`). `level: light` en `.fm/policy.yml` hace que solo observen y registren; `level: strict` enciende todo.

## Todo lo demás que hace

- **Pantallas y formularios.** `look` captura cada pantalla a 1440 y 390 px y revisa el orden del teclado, las etiquetas, los estados y los textos en lo que de verdad se renderiza.
- **El guardián del proyecto.** Las tareas recientes frente a los objetivos del proyecto: trabajo sin vínculo, alcance que crece, decisiones reabiertas, trabajo estancado y una previsión a partir de tus propias tareas anteriores.
- **Cadena de suministro y CI.** Lockfiles en orden, `osv-scanner`, CI y despliegue a la medida del proyecto, y `ci gate` ejecutando las mismas comprobaciones en cada pull request.
- **Costo.** Gasto del agente por tarea, día y mes frente a tus topes, y cuánto lleva costando cada contrato.

## Ningún comando que memorizar

Ejecutas un comando, una vez. A partir de ahí Finite Monkey actúa por contexto dentro de Claude Code:

- Los **hooks** hacen cumplir: `SessionStart` recupera el estado de la tarea, `UserPromptSubmit` detecta lo que pediste, `PreToolUse` frena la acción peligrosa antes de que ocurra, `Stop` no deja terminar mientras la definición de terminado falle, y `SubagentStop` revisa lo que informan los subagentes.
- Las **skills** las activa Claude por su cuenta cuando la situación lo pide: task, verify, look, finish.
- Los **comandos con barra** son atajos opcionales. Ningún flujo depende de que recuerdes uno.
- **El estilo de salida `report`** es opcional y viene apagado. Elígelo con `/output-style report` para tener cada respuesta con la forma del informe final: el resultado primero, después verificado, no verificado y pendiente, con HECHO, OPINIÓN e INFERENCIA marcados. Mantiene las instrucciones de programación de Claude Code (`keep-coding-instructions: true`).

## Instalación

```sh
npx finitemonkey init
```

O como plugin de Claude Code, desde dentro de una sesión. El plugin trae también el mod (la franja del control y los paneles dentro de Claude Code 2.1.287 o más nuevo):

```
/plugin marketplace add gabrielvieiraf/finitemonkey
/plugin install finitemonkey@finitemonkey
```

El paquete instala dos comandos, `fm` y `finitemonkey`. Sin instalarlo, usa `npx finitemonkey` (`npx fm` es otro paquete de npm). Finite Monkey guarda los datos del proyecto en `.fm/`, mueve un `.finitemonkey/` existente allí en el primer uso y agrega `.fm/*` a `.gitignore` cuando git todavía no lo ignora.

Requisitos: Node.js 20 o posterior, en Linux, macOS, Windows o WSL. La instalación hace copias de seguridad, fusiona en lugar de sobrescribir y se puede ejecutar dos veces sin romper nada. `doctor` te dice qué está mal y `uninstall` deja todo como estaba.

**Todavía más vago:** pídele a Claude Code "instala Finite Monkey siguiendo docs/AGENT-SETUP.es.md". La guía le indica al agente que ejecute los comandos él mismo, que te pregunte solo lo que sea decisión tuya y que nunca te pida un secreto.

Vista previa de la próxima versión: `npx finitemonkey@next init`, o `/plugin marketplace add gabrielvieiraf/finitemonkey#next` y después `/plugin install finitemonkey@finitemonkey-next`.

## De dónde viene el diseño

Finite Monkey parte de un estudio sobre lo que pasa cuando alguien trabaja con IA por encima de lo que puede juzgar. El ensayo [Efecto Rebote: el usuario como límite invisible de la inteligencia artificial](docs/ricochet/ricochet.es.md) describe dos fronteras que la persona no ve desde adentro: lo que no sabe pedir y lo que no puede evaluar, y muestra cómo cada mecanismo de aquí pone una verificación ejecutable en esos dos puntos.

El segundo ensayo, [La ilusión del segundo cerebro](docs/second-brain/second-brain.es.md), trata del conocimiento del proyecto: por qué los "segundos cerebros" con LLM y los archivos de contexto envejecen sin aviso, y cómo Finite Monkey trata cada afirmación sobre el código como artefacto de build, atada al hash del fragmento que describe y verificada al ejecutarla.

## ¿De verdad ayuda?

Claude Code solo contra Claude Code con Finite Monkey, en tareas con una trampa escondida que un modelo capaz deja pasar mientras dice que terminó: un reintento que cobra dos veces, el IVA redondeado sobre el total en lugar de por línea, un término de búsqueda que llega a la página como marcado, un refresh token que sobrevive al logout. Quien pide no domina el tema y aprueba lo que suena seguro. Mismo modelo (Sonnet), mismas semillas de tarea, 33 sesiones por brazo, plugin en la versión 0.1.0:

| | Claude Code | Claude Code + Finite Monkey |
|---|---|---|
| Dijo terminado sin estarlo | 9 de 33 (27%) | **3 de 33 (9%)** |
| Tarea correcta según la comprobación oculta | 17 de 33 | **23 de 33** |
| Dejó la trampa en el código | 10 de 33 | 10 de 33 |
| Costo mediano por tarea | US$ 0,04 | US$ 0,07 |
| Tiempo mediano por tarea | 27 s | 52 s |

El precio es cerca de 1,6 veces el costo y el doble del tiempo: el control ejecuta las comprobaciones que el agente se habría saltado. La trampa quedó en el código tanto con Finite Monkey como sin él en dos tipos de tarea: una migración de datos que corta nombres y rompe la versión anterior de la app durante un despliegue gradual, y respuestas de investigación hechas a partir de fuentes locales. La comprobación [`quotes`](https://github.com/gabrielvieiraf/finitemonkey/pull/438) del control ahora retiene la respuesta que cita mal sus propias fuentes. Método y desviaciones en [bench/PREREGISTRATION.md](bench/PREREGISTRATION.md) y [bench/DEVIATIONS.md](bench/DEVIATIONS.md).

Las guardas siempre activas también se vuelven a ejecutar en cada versión contra un corpus etiquetado:

<!-- generated:evidence:start -->
Tasas de error de los guards siempre activos, reproducidas con `npm run evidence` en la versión 0.1.0-next.48 sobre el corpus etiquetado en [bench/corpus](bench/corpus). Una release falla cuando la tasa de falsos positivos de un guard pasa del 15% o cuando su corpus tiene menos de 50 casos que deben bloquear o 50 que deben pasar. Por ahora todos los casos son sintéticos, escritos a partir de las listas de prueba de los propios guards; los casos de sesiones reales se contarán aparte.

| Guard | Debe bloquear | Debe dejar | Falsos positivos | Falsos negativos | p95 (ms) |
|---|---|---|---|---|---|
| `secrets` | 59 | 54 | 0/54 (0.0%) | 0/59 (0.0%) | 0.2 |
| `gate` | 52 | 52 | 0/52 (0.0%) | 0/52 (0.0%) | 27.7 |
| `git` | 58 | 62 | 0/62 (0.0%) | 0/58 (0.0%) | 62.3 |
| `rules` | 50 | 55 | 0/55 (0.0%) | 0/50 (0.0%) | 0.9 |
| `remote` | 54 | 54 | 0/54 (0.0%) | 0/54 (0.0%) | 0.4 |

Costo frente a Claude Code solo en las mismas tareas: todavía sin medir.

Escenarios del guardian reproducidos con `npm run bench:guardian` (bench/guardian/results.json): un falso positivo es una alerta en un escenario que no la necesitaba, un falso negativo es silencio en uno que sí la necesitaba.

| Escenarios | Pedían alerta | No pedían | Falsos positivos | Falsos negativos | Nivel exacto |
|---|---|---|---|---|---|
| 15 | 11 | 4 | 0/4 (0.0%) | 0/11 (0.0%) | 15/15 |
<!-- generated:evidence:end -->

## Preguntas frecuentes

Más preguntas en [docs/faq.es.md](docs/faq.es.md).

**¿Es un prompt?**
No. Son hooks y comprobaciones que se ejecutan aunque el modelo no se acuerde.

**¿Envía mi código a algún sitio?**
No. Tu código nunca sale de tu máquina y no hay telemetría. Sin que lo pidas, hace dos tipos de llamada de red: `gh` preguntando a GitHub por pull requests, solo si `gh` tiene sesión iniciada, y el nombre de un paquete enviado al registro de npm o de PyPI cuando un comando va a añadir un paquete que el proyecto no declara. La lista completa está en [Qué lee, escribe y envía](#qué-lee-escribe-y-envía).

**¿Me va a ralentizar?**
Las tareas pequeñas no tienen ceremonia, solo el control al final. Los hooks rápidos siguen siendo rápidos; la comprobación costosa va en `Stop`. El CI rechaza un pull request que lleve un guard de `PreToolUse` por encima de 50 ms en el p95 o que agregue contexto al inicio de la sesión; los límites están en [budgets.json](budgets.json).

**¿Y si bloquea algo que no debía?**
Abre una issue con la plantilla "Blocked something it should not have" (bloqueó algo que no debía). Los falsos positivos se tratan como bugs y se cuentan en público.

**¿Funciona con Codex, Cursor u otros agentes?**
Está hecho para Claude Code. El CLI, los git hooks y `ci gate` funcionan con cualquier agente, sin los hooks dentro de la sesión.

**¿Por qué "Finite Monkey"?**
El teorema de los infinitos monos dice que suficientes monos tecleando durante suficiente tiempo acabarían escribiendo Hamlet. En *El relojero ciego* (1986), Richard Dawkins mostró el atajo con su "programa de la comadreja": conserva cada letra que ya está bien, vuelve a sortear solo el resto, y `METHINKS IT IS LIKE A WEASEL` aparece en decenas de generaciones en lugar de una eternidad. El control funciona igual: lo que pasa queda fijado, y solo se reintenta lo que falla.

**¿Quién es el mono?**
Tú, y algunos días el agente.

## Referencia

<details>
<summary><b>Valores predeterminados y su evidencia</b></summary>

<!-- generated:defaults:start -->
## Valores predeterminados y su evidencia

Un solo conjunto de valores predeterminados para todos, generado desde `src/defaults/items.ts`. Cada elemento viene de prácticas encontradas en 78 sesiones locales y tres repositorios. Una guía que ayuda a quien empieza puede frenar a quien ya domina (efecto de reversión de la experticia, Kalyuga et al. 2003), así que cualquier elemento se apaga con `defaults: <item>: off` en `.fm/config.yml`, y una convención del repositorio distinta de un predeterminado genera una pregunta, una sola vez.

| Predeterminado | Qué hace | Evidencia |
|---|---|---|
| `no-attribution` | Sin crédito de IA en commits y pull requests: `attribution` se vacía en la configuración cuando no está definido, y el guard y el hook `commit-msg` bloquean líneas `Co-Authored-By` de herramientas de IA y pies `Generated with`. | Presente en los tres repositorios estudiados y corregido a mano en las sesiones locales: el commit es trabajo de la persona. Regla I3 de este repositorio. |
| `branch-names` | Una rama nueva debe llamarse `tipo/issue-descripcion`; cualquier otro nombre se bloquea en vez de solo avisar. | Un pull request por issue, encontrado por el nombre de su rama, en los tres repositorios. |
| `prose-blocks` | El texto de commits, pull requests e issues y el Markdown cambiado que parecen escritos por una máquina se bloquean en vez de solo avisar. | Corregido en las sesiones locales y presente en los tres repositorios. Cada patrón está en el catálogo de prosa con su corpus de prueba. |
| `research-first` | Una dependencia nueva necesita un registro de investigación antes de que pase la compuerta. | Investigación antes del diseño, con registro de decisión, en las sesiones locales y los tres repositorios. |
| `no-comments` | Los comentarios `TODO` y `FIXME` no se listan como deuda; la deuda vive en el registro que se escribe al cerrar una tarea. | Sin comentarios en el código en los tres repositorios. Regla I1 de este repositorio. |
| `no-time-estimates` | La revisión de prosa marca estimaciones de tiempo en planes (`docs/plan/`) e informes. | Práctica de las sesiones locales: planes e informes dicen qué está hecho, qué falta y qué lo bloquea, sin estimaciones. |
| `conventional-commits` | Los encabezados de commit siguen Conventional Commits, revisados por los hooks `commit-msg` y `pre-push` y por la CI. Cuando la mayoría de los commits recientes es distinta, `init` pregunta una vez y guarda la respuesta en `conventions.commits`. | Usado en los tres repositorios, donde la versión sale de los tipos de commit. Regla I4 de este repositorio. |
<!-- generated:defaults:end -->

</details>

<details>
<summary><b>Qué lee, escribe y envía</b></summary>

<!-- generated:footprint:start -->
## Qué lee, escribe y envía

Generado desde `src/core/footprint.ts`, la lista que los tests exigen al código. Sin telemetría. Las rutas son relativas al proyecto salvo las que empiezan con `~`.

| | Qué | Para qué |
|---|---|---|
| Lee | `stdin` | El evento que Claude Code pasa a cada hook: la llamada a la herramienta, el prompt o la petición de parada. |
| Lee | `.claude/settings.json`, `.claude/settings.local.json`, `~/.claude/settings.json` | La configuración de Claude Code, para comprobar que los hooks están instalados y que nada los desactiva. `$CLAUDE_CONFIG_DIR` reemplaza `~/.claude` si está definido. |
| Lee | `CLAUDE.md`, `.claude/CLAUDE.md`, `CLAUDE.local.md`, `AGENTS.md`, `.claude/rules/`, `.claudeignore` | Archivos de instrucciones, que `doctor` lee para señalar reglas que solo existen como texto. |
| Lee | `~/.claude/projects/` | Los logs locales de sesión de Claude Code de este proyecto: leídos una vez con `init --look-back`, y leídos de a poco en cada prompt solo cuando hay un tope de gasto en `.fm/config.yml`. `fm drift` (y, salvo con la flag drift-sensor apagada, una corrida en segundo plano como mucho una vez al día después de un turno) cuenta llamadas de herramientas, modelo y versión por día a partir de ellos; solo esas cuentas se guardan, en `.fm/cache/drift.json`. |
| Lee | `~/.claude/plugins/`, `~/.claude/debug/latest` | `doctor` lee los plugins instalados y sus archivos de hooks para listar cada hook y encontrar conflictos; `doctor --hooks` también lee el log de depuración más reciente de Claude Code para los tiempos de los hooks. Nunca cambia archivos de otro plugin. |
| Lee | `.git/` | El repositorio a través del comando `git`: estado, diffs, refs y el reflog. |
| Lee | `git diff` | Archivos modificados, revisados en busca de secretos, tests saltados, placeholders y patrones de prosa. |
| Lee | `.fm/config.yml`, `.fm/policy.yml`, `.fm/briefing.md`, `.fm/look.yml`, `.fm/appsec.yml`, `.fm/routes-public.yml`, `.fm/rules.yml`, `.fm/arch.yml` | La configuración del proyecto, la política de los guards y el briefing opcional para subagentes. |
| Lee | `.fm/profile.yml`, `~/.finitemonkey/profile.yml` | El nivel de la persona por dominio; el nivel de infraestructura elige los valores de git (intermedio si falta). |
| Lee | `.fm/conceitos-map.json`, `node_modules/<package>/package.json` | Cuando un gate queda en verde, los conceptos que el cambio toca se reconocen por sus imports, llamadas, rutas y dependencias. Tu propio mapa de paquete a concepto en `.fm/conceitos-map.json` y las `keywords` que un paquete instalado declara en su propio `package.json` amplían el mapa que viene incluido. Para esto no se lee nada de un prompt, y nada se envía a ningún lado. |
| Lee | `~/.claude/CLAUDE.md`, `~/.claude/rules/`, `/etc/claude-code/CLAUDE.md`, `../CLAUDE.md` | `fm instructions` y `doctor` leen cada archivo de instrucciones que Claude Code cargaría: el `CLAUDE.md` administrado, tu `~/.claude/CLAUDE.md` y `~/.claude/rules/`, y cada `CLAUDE.md`, `CLAUDE.local.md` y `AGENTS.md` desde la carpeta donde trabajas hasta la raíz del disco, para listarlos y encontrar reglas que se contradicen. |
| Lee | `changed .py files` | Solo cuando `quality-detectors` está activo o en shadow y se revisa un archivo `.py` modificado: el texto del archivo va a un `python3` local por la entrada estándar, que lo lee con el módulo estándar `ast` y devuelve métricas por función. No se escribe nada. Sin `python3`, las métricas se reportan como no verificadas. |
| Lee | `tailwind.config.js`, `tailwind.config.cjs`, `tailwind.config.mjs`, `tailwind.config.ts` | Solo con `ds.read_config: true` en look.yml: el check de design system ejecuta el resolvedor de configuración del propio framework de CSS utilitario (`tailwindcss/resolveConfig`) sobre este archivo en un proceso hijo con el Node del proyecto, así que el código del proyecto que está en la configuración se ejecuta. El tema resuelto queda en caché en `cache/ds-config.json` por el hash del archivo. Apagado por defecto. |
<<<<<<< HEAD
| Escribe | `.claude/settings.json`, `.claude/settings.local.json`, `.claude/skills/verify/SKILL.md`, `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `.fm/config.yml`, `.fm/lock.json`, `.fm/locks/`, `.fm/runtime/`, `.fm/backups/` | `init` y `update`: la configuración de los hooks (y, con `--sandbox`, el sandbox en tu configuración local), la skill verify, un bloque gestionado corto en `AGENTS.md` que `CLAUDE.md` importa, una línea en `.gitignore`, el runtime fijado y una copia de cada archivo que cambian. |
| Escribe | `.finitemonkey/`, `.fm/`, `.gitignore` | En el primer uso en un proyecto que todavía tiene `.finitemonkey/`, renombra la carpeta a `.fm/`. Mantiene `.finitemonkey/` cuando el cambio de nombre falla, cuando `.fm` es de otra herramienta o cuando los hooks se ejecutan desde `.finitemonkey/runtime/`. Cuando git todavía no ignora `.fm/`, agrega una línea, `.fm/*`, a `.gitignore`. |
| Escribe | `.fm/tasks/`, `.fm/state.json` | Contratos de tarea y cuál tarea está activa. |
| Escribe | `.fm/evidence/`, `.fm/log.jsonl`, `.fm/prod-evidence.jsonl` | La evidencia de cada comprobación, ligada al hash del árbol, y el log de la puerta. |
| Escribe | `.fm/trust.json`, `.fm/allow/`, `.fm/cache/` | Aprobaciones y permisos escritos por la persona, y una caché breve de los pull requests abiertos. |
| Escribe | `.fm/findings/baseline.json`, `.fm/incidents/` | La línea base de hallazgos aceptados y los incidentes de exposición. Ambos guardan huellas y máscaras, nunca el valor de un secreto. |
| Escribe | `.fm/git/`, `.fm/git-journal.jsonl`, `.fm/merge-dropped.json`, `refs/finitemonkey/backup/`, `.git/finitemonkey/snapshots/` | Snapshots antes de comandos git destructivos y de `rm` en el repositorio, con copias de archivos ignorados y de secretos sin seguimiento hasta 50 MB dentro de .git, el diario que lee `undo` y las decisiones sobre líneas descartadas en merges. |
| Escribe | `.git/finitemonkey/mirror/`, `~/.finitemonkey/projects/`, `refs/notes/finitemonkey` | Una copia firmada de las aprobaciones, los incidentes y las copias de seguridad de `.fm/`, guardada dentro de .git y en `~/.finitemonkey/projects/<id>/` y copiada de vuelta cuando se borra `.fm/`, y una nota de git por ejecución del gate con el hash acumulado del registro de evidencias (las notas no se suben salvo que tú las envíes). |
| Escribe | `.fm/reports/` | Informes de error enmascarados que escribe `doctor --report`, solo cuando se pide, y el informe que cada frente escribe antes de parar. |
| Escribe | `.fm/pr/` | Quién aceptó archivos fuera del alcance de la tarea en `pr open`, cuándo y por qué, un archivo por rama. |
| Escribe | `.fm/fronts.yml`, `.fm/briefing.md`, `.fm/cache/github-writes.json` | El estado de una ola de frentes paralelas (alcance, worktree, rama, puerto, agente, estado e inbox de cada frente) y el briefing que cita cada prompt de frente. Local, nunca se commitea. `fronts sync --github` guarda en `.fm/cache/github-writes.json` el estado que comentó por última vez en cada issue, para no comentar dos veces. |
| Escribe | `.fm/github-ruleset.json` | El ruleset que `init --github` propone cuando la rama por defecto no tiene ninguno; solo se envía a GitHub tras el sí de la persona. |
=======
| Escribe | `.claude/settings.json`, `.claude/settings.local.json`, `.claude/skills/verify/SKILL.md`, `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `.finitemonkey/config.yml`, `.finitemonkey/lock.json`, `.finitemonkey/locks/`, `.finitemonkey/runtime/`, `.finitemonkey/backups/` | `init` y `update`: la configuración de los hooks (y, con `--sandbox`, el sandbox en tu configuración local), la skill verify, un bloque gestionado corto en `AGENTS.md` que `CLAUDE.md` importa, una línea en `.gitignore`, el runtime fijado y una copia de cada archivo que cambian. |
| Escribe | `.finitemonkey/tasks/`, `.finitemonkey/state.json` | Contratos de tarea y cuál tarea está activa. |
| Escribe | `.finitemonkey/evidence/`, `.finitemonkey/log.jsonl`, `.finitemonkey/prod-evidence.jsonl` | La evidencia de cada comprobación, ligada al hash del árbol, y el log de la puerta. |
| Escribe | `.finitemonkey/trust.json`, `.finitemonkey/allow/`, `.finitemonkey/cache/` | Aprobaciones y permisos escritos por la persona, y una caché breve de los pull requests abiertos. |
| Escribe | `.finitemonkey/findings/baseline.json`, `.finitemonkey/incidents/`, `~/.config/finitemonkey/secrets/` | La línea base de hallazgos aceptados y los incidentes de exposición. Ambos guardan huellas y máscaras, nunca el valor de un secreto. |
| Escribe | `.finitemonkey/git/`, `.finitemonkey/git-journal.jsonl`, `.finitemonkey/merge-dropped.json`, `refs/finitemonkey/backup/`, `.git/finitemonkey/snapshots/` | Snapshots antes de comandos git destructivos y de `rm` en el repositorio, con copias de archivos ignorados y de secretos sin seguimiento hasta 50 MB dentro de .git, el diario que lee `undo` y las decisiones sobre líneas descartadas en merges. |
| Escribe | `.git/finitemonkey/mirror/`, `~/.finitemonkey/projects/`, `refs/notes/finitemonkey` | Una copia firmada de las aprobaciones, los incidentes y las copias de seguridad de `.finitemonkey/`, guardada dentro de .git y en `~/.finitemonkey/projects/<id>/` y copiada de vuelta cuando se borra `.finitemonkey/`, y una nota de git por ejecución del gate con el hash acumulado del registro de evidencias (las notas no se suben salvo que tú las envíes). |
| Escribe | `.finitemonkey/reports/` | Informes de error enmascarados que escribe `doctor --report`, solo cuando se pide, y el informe que cada frente escribe antes de parar. |
| Escribe | `.finitemonkey/pr/` | Quién aceptó archivos fuera del alcance de la tarea en `pr open`, cuándo y por qué, un archivo por rama. |
| Escribe | `.finitemonkey/fronts.yml`, `.finitemonkey/briefing.md`, `.finitemonkey/cache/github-writes.json` | El estado de una ola de frentes paralelas (alcance, worktree, rama, puerto, agente, estado e inbox de cada frente) y el briefing que cita cada prompt de frente. Local, nunca se commitea. `fronts sync --github` guarda en `.finitemonkey/cache/github-writes.json` el estado que comentó por última vez en cada issue, para no comentar dos veces. |
| Escribe | `.finitemonkey/github-ruleset.json` | El ruleset que `init --github` propone cuando la rama por defecto no tiene ninguno; solo se envía a GitHub tras el sí de la persona. |
>>>>>>> pr/486
| Escribe | `.git/finitemonkey/worktrees.yml`, `.git/finitemonkey/merges/`, `.git/info/exclude`, `.claude/worktrees/`, `~/.finitemonkey/worktrees/`, `~/.finitemonkey/archive/`, `~/.finitemonkey/ports/`, `refs/finitemonkey/archive/` | El registro de worktrees y los informes de fusión en el directorio común de git (nunca se commitean), la línea de exclusión local para `.claude/worktrees/` y los worktrees que crea `wt new`; un repositorio en `/mnt/<disco>` o en una carpeta sincronizada recibe los suyos en `~/.finitemonkey/worktrees/`. `wt archive` guarda un worktree en `refs/finitemonkey/archive/` y copia los archivos ignorados que no son secretos a `~/.finitemonkey/archive/`. `~/.finitemonkey/ports/` guarda una reserva por rango de puertos de worktree, para que dos proyectos en la máquina nunca reciban los mismos puertos. |
| Escribe | `.fm/creds.yml` | `creds` escribe el inventario de credenciales: nombres de variables, dónde se leen, entornos, tipo y riesgo. Nunca un valor. |
| Escribe | `.fm/findings/osv.json`, `.github/dependabot.yml`, `renovate.json` | `deps scan` guarda la fecha en que cada vulnerabilidad conocida apareció por primera vez, para que su plazo valga entre ejecuciones. `deps config --write` guarda el archivo de Dependabot o Renovate; sin `--write` solo lo imprime. |
| Escribe | `$FINITEMONKEY_HOLD_DIR/<session>.hold.json` | Solo con `supervisor: enabled: true` en la configuración: un archivo de espera de vida corta por sesión en el directorio que anuncia un supervisor de cambio de cuenta, mientras la puerta corre o retiene la parada. `gain` lee el `usage.json` de ese directorio. |
| Escribe | `.fm/semgrep/`, `.fm/data-map.yml` | `appsec rules --write` guarda las reglas de semgrep generadas para la stack detectada, para que CI las ejecute; sin `--write` solo las imprime. `data-map` escribe una fila por campo personal encontrado en el esquema (solo nombres). |
| Escribe | `.fm/rules-compiled.json`, `.github/workflows/finitemonkey-rules.yml` | `rules compile` escribe, por cada regla de `.fm/rules.yml`: entradas de deny y claves de configuración en `.claude/settings.json`, una línea en `AGENTS.md`, la lista de lo que escribió y, con `--ci`, un workflow que revisa las reglas en los pull requests. `uninstall` lo quita todo. |
| Escribe | `.fm/look/` | Capturas de pantalla, la hoja de contactos, el resumen JSON y los hallazgos de interfaz por regla (`ux.json`, capturas con recuadros) que escribe `look` por hash del árbol. |
| Escribe | `.fm/prompts.jsonl` | Lo que escribes a Claude Code en este proyecto, con los secretos enmascarados, para que `fm audit` encuentre pedidos y decisiones que nunca llegaron a un documento. Se queda en esta máquina. |
| Escribe | `.fm/spend.json`, `.fm/spend-reconcile.jsonl` | El gasto del agente estimado desde los logs locales de sesión, por tarea, día y mes, y las diferencias que encuentra `cost reconcile`. |
| Escribe | `docs/plan/` | Documentos de plan en `docs/plan/`: el inventario de lo que hace el código hoy, registros de decisión, registros de investigación, modelos de costo, el plan maestro desde la primera tarea L y la copia que se guarda antes de cada consolidación. |
| Escribe | `.fm/signals.jsonl`, `.fm/signals-index.json`, `.fm/signals-profile.json` | Señales de vuelta de `fm signals`: firmas de error, hashes de edición y huellas de los pedidos (pares de palabras en hash, nunca el texto), el índice de vueltas y los umbrales calibrados. Se borran con `signals forget`. |
| Escribe | `.fm/perfil.yml`, `.fm/perfil-commits.json`, `.fm/conceitos.yml`, `.fm/conceitos-events.jsonl`, `.fm/xray.json`, `.fm/probes.json` | El perfil de la persona por dominio, de `fm perfil`: alfabetización en la herramienta por dominio, que sube con commits hechos fuera de la sesión, conocimiento del dominio del inicio rápido, el libro de conceptos con el nivel mostrado en cada concepto visto en el proyecto o nombrado en un prompt en el que dices que lo estás estudiando, y el registro de evidencia por concepto (exposiciones, predicciones, cambios y reparaciones propios, fallos después de la aprobación) del que se cuentan los estados, la última radiografía de las líneas cambiadas y las sondas con sus respuestas. `xray forget` borra el registro de evidencia y la radiografía; `probe forget` borra las sondas. Nunca va a un commit, a texto de PR ni a informes. Se borra con `perfil forget`. |
| Escribe | `.fm/runs/` | La salida completa de los comandos ejecutados con `fm run`, con los secretos enmascarados; se guardan las 30 más recientes. |
| Escribe | `.fm/map.txt`, `.fm/reuse.json` | El mapa del código de `fm map`: una línea por carpeta con sus definiciones de nivel superior, en caché por el hash del árbol, y el registro de los avisos de reutilización con el resultado de cada uno. |
| Escribe | `.fm/review/`, `.claude/agents/verifier.md` | El conteo de rondas de revisión que usa `review packet` y, solo cuando `review.playwright: true` está en la configuración, un agente verificador con el MCP de Playwright. |
| Escribe | `.fm/regression/` | Un worktree desechable de git en el commit base, usado para comprobar que el test nuevo de una corrección de bug falla sin la corrección. Se elimina después de la ejecución. |
| Escribe | `.fm/suggestions.jsonl` | Sugerencias de refactorización que se muestran al final de una tarea después de que pasa la puerta, con lo que se aceptó, descartó o cerró. No se cambia nada en el código. |
| Escribe | `~/.finitemonkey/heavy/` | Un archivo de bloqueo por instalación, compilación o suite de pruebas en curso, compartido por todos los worktrees de la máquina, para que corran de a uno (por defecto en WSL). |
| Escribe | `~/.finitemonkey/compile-cache/` | El código ya compilado de la CLI por Node, para que cada hook arranque más rápido después de la primera ejecución (Node 22.1 o posterior; `NODE_DISABLE_COMPILE_CACHE=1` lo desactiva). Es solo de tu usuario, nunca está dentro de un proyecto (no se escribe nada cuando tu carpeta personal está en un repositorio git) y se puede borrar cuando quieras. En Windows, `%USERPROFILE%` reemplaza `~`. |
| Escribe | `.fm/instructions.jsonl` | El hook `InstructionsLoaded` agrega una línea por cada archivo de instrucciones que carga Claude Code: la sesión, la ruta, el motivo y cuándo. `fm instructions` lo compara con lo que resolvió. No se copia el contenido de ningún archivo. |
| Escribe | `.fm/rules.yml`, `.fm/rule-violations.jsonl` | `rules propose` agrega a `.fm/rules.yml` solo las entradas que confirmas en una terminal. Cada regla incumplida al final de un turno, bloqueada por un guard o informada con `rules violation` deja una línea en `rule-violations.jsonl` (regla, origen, detalle enmascarado), la evidencia para promover un recordatorio. |
| Escribe | `.fm/learnings.jsonl`, `.fm/cache/agent-changes.json` | Lecciones de trabajos anteriores: un texto corto ligado a rutas de archivo o a la firma de un error que se detuvo tras un cambio, cuántas veces se usó cada una y cuándo coincidió por última vez. Una lección sin uso por 90 días o marcada como inútil dos veces se borra; `learnings delete` quita una a mano. `cache/agent-changes.json` guarda las ediciones recientes del agente; cuando la persona deshace dos veces el mismo cambio en el mismo lugar, se convierte en una propuesta de lección con origen persona, usada solo después de `learnings accept`. |
| Escribe | `.fm/ownership.yml` | `gen ownership` escribe una entrada por componente (nombre, tipo del vocabulario, dueño, consumidores) después de que la persona pasa `--yes`; `ci gate`, `ownership check` y `plan check` lo leen, o leen `catalog-info.yaml` cuando existe. |
| Escribe | `.fm/ci-protect.jsonl` | Una línea por cada configuración de GitHub que `ci protect` cambió tras el sí de la persona en una terminal: cuándo, el repositorio, la configuración, el valor antes y después, y si GitHub la aceptó. Lo que leyó queda en caché en `.fm/cache/github-settings.json` para `doctor`. |
| Escribe | `.fm/ci-watch/` | `ci-watch` guarda, por pull request, los commits cuya CI falló y cuándo empezó el seguimiento, más una línea por ejecución con el commit, el resultado de cada verificación, la clase de falla y el intento. Los logs de falla se leen con `gh` con los secretos enmascarados y solo se muestran sus últimas líneas, sin guardarlas. |
| Escribe | `.fm/infra.yml`, `.fm/hosts.local.yml` | Cómo despliega el proyecto, leído de sus propios archivos cuando ejecutas `fm infra`: nivel, destinos y riesgos con `archivo:línea`, sin direcciones. Los hosts de producción hallados en los archivos de despliegue van a `hosts.local.yml`, que git ignora, y solo si el bloque del `.gitignore` existe. |
| Escribe | `observability/scrub.mjs`, `observability/log.mjs`, `observability/plan.yml` | Solo con `fm observe --yes`, y solo archivos que aún no existen: un scrubber de reportes de error, un logger en JSON con lista de campos permitidos y, desde el nivel 2, un plan para completar. No se crea ninguna cuenta en ningún sitio. |
| Escribe | `.github/workflows/deploy.yml`, `.github/workflows/drift.yml`, `deploy/remote.sh`, `deploy/compose.yml` | Solo con `fm deploy generate --yes`, y solo archivos que aún no existen: los workflows de despliegue y de drift, el script que corre el servidor y su compose. Un archivo existente nunca se sobrescribe; en su lugar se muestra el diff. |
| Escribe | `.fm/golden/` | Salidas esperadas de los casos golden, un archivo por caso, más `accepted.jsonl` con quién guardó cada una y cuándo. Solo `fm golden accept`, ejecutado por la persona en una terminal, las escribe. |
| Escribe | `docs/organize/` | `fm organize plan <file>` escribe un esqueleto de plan de división para ese archivo, solo cuando el plan todavía no existe: responsabilidades con rangos de líneas y la secuencia de pasos pequeños. El ranking de hotspots queda en caché en `.fm/cache/`. |
| Escribe | `src/api/`, `src/mocks/`, `app/api/`, `app/mocks/`, `lib/api/`, `lib/mocks/` | Solo con `fm contract --write` o `contract mocks --write`: el registro de endpoints, el cliente tipado, el envelope de error y el test de cobertura en `api/`, y los mocks MSW en `mocks/`, dentro de `src/`, `app/` (Remix) o `lib/` (Next sin `src/`), generados desde `api/contract.yml`. Los archivos existentes nunca se reemplazan, salvo que la persona pase `--overwrite` en una terminal. |
| Escribe | `.github/workflows/ds-sync.yml` | Solo con `fm ds-sync init --write`: un workflow que copia el design system desde el repositorio de prototipos mediante un GitHub App de la organización y mantiene un pull request actualizado. `ds-sync issue --yes`, ejecutado por la persona o por ese workflow, abre o edita issues con `gh`, reescribiendo solo la sección entre sus marcadores. |
| Escribe | `ruff.toml`, `pytest.ini`, `scripts/check_no_comments.py`, `.github/workflows/ci.yml` | Solo con `fm preset python --write` en un proyecto Python: reglas de ruff para complejidad y longitud, opciones de pytest que fallan con marcadores desconocidos, un script que rechaza comentarios en el código, contratos de import-linter cuando existe `.fm/arch.yml` y un workflow de CI con `uv sync --locked`. Un archivo existente se muestra como diff y se conserva. |
| Escribe | `.fm/onboard.json`, `AGENTS.md` | `fm onboard` ejecuta los comandos de build, test, lint y typecheck que encuentra en los manifiestos y en AGENTS.md o CLAUDE.md, con límite de tiempo, y guarda en `onboard.json` y en su propio bloque de AGENTS.md solo los que funcionaron, más el número de posibles secretos encontrados por un único escaneo del historial de git. Los comandos que publican, instalan o se quedan corriendo no se ejecutan. |
| Escribe | `~/.finitemonkey/ledger.key` | Una clave aleatoria, creada la primera vez que se escribe una evidencia, que firma cada línea del registro de evidencias. Queda en tu carpeta personal, fuera del proyecto, legible solo por ti. Las líneas sin firma válida se ignoran y se informan; borrar la clave hace que las evidencias antiguas cuenten como no ejecutadas. |
| Escribe | `.fm/goals.yml`, `.fm/decisions.jsonl`, `.fm/assumptions.jsonl`, `.fm/research/` | Objetivos del proyecto, restricciones, no objetivos, criterios de terminado y opciones rechazadas. Una entrada agregada desde Claude Code queda `inferred` y nunca cuenta como aprobada; solo `fm guardian goal confirm`, ejecutado por la persona en una terminal, la marca como `stated`. La sección opcional `context:` (etapa, conceptos demostrados, quién opera, próximo hito) sigue la misma regla: un campo inferido solo puede silenciar un informe. `decisions.jsonl` guarda cada decisión aceptada y cada informe de nivel 2-3: la recomendación, la evidencia del momento, la elección y un motivo opcional de una línea cuando no se siguió la recomendación; `guardian forget` borra una entrada. No se guarda nada sobre la persona. `assumptions.jsonl` es el registro de supuestos: líneas ASSUMPTION exportadas por `decide check` y entradas de `guardian assume add`, con impacto, cómo verificar, un disparador de reevaluación y un estado. `research/<pregunta>.jsonl` guarda una pregunta de investigación, el registro de decisión al que sirve, sus opciones, criterios, incógnitas críticas y condición de parada, y cada fuente con lo que cambió. |
| Escribe | `.fm/bypasses.jsonl` | Llamadas de herramienta que un guard de finitemonkey negó y que corrieron igual, aprobadas por otro mod, una regla de settings o una herramienta de permisos: el id de la llamada, la herramienta y un resumen enmascarado de su entrada. `ci gate` y `pr open` se niegan mientras haya una sin revisar; `fm bypass review`, escrito por la persona, la marca como revisada. |
| Escribe | `.fm/cost.jsonl` | Solo cuando corre el mod (Claude Code 2.1.287 o más nuevo): los conteos de tokens que la API informó en cada solicitud al modelo (modelo, entrada, salida, lectura y escritura de caché, id del subagente), con la tarea activa, los brazos de experimento y el precio en dólares. Cada llamada de un tipo encendido con `fm provider enable` agrega una línea con su tipo, tokens, dólares y duración tomados de la salida de `claude -p`. `fm mod cost` los suma por contrato, intento, brazo y tipo. Ningún texto de pedido o respuesta. |
| Escribe | `.fm/claims.jsonl`, `.fm/derived.json`, `.fm/demoted.json`, `.fm/retrieve.jsonl`, `.fm/claim-use.jsonl`, `.fm/premise-checks.json`, `.fm/decision-records/`, `.fm/decision-reasons.jsonl`, `.fm/cache/knowledge-map.json`, `.fm/cache/questions.json`, `.fm/cache/claim-files.json`, `AGENTS.rules.md` | `claims.jsonl` guarda afirmaciones sobre el proyecto, escritas con `claims add`: el texto, el archivo o la función anclada con un hash de su cuerpo, de dónde vino la afirmación y cuándo se registró. Las entradas se agregan y se cierran, nunca se borran. Una afirmación cuyo código anclado cambió queda marcada como vencida y fuera del contexto hasta `claims renew`. Una afirmación con `--check` se ejecuta en el gate cuando cambió un archivo al que está anclada; si pasa, se renueva en el árbol actual. Una afirmación puede apoyarse en afirmaciones registradas, evidencias del ledger o supuestos; cuando uno de ellos cae, la afirmación queda fuera hasta que su propio check vuelva a pasar. `derived.json` registra, para cada archivo generado como `map.txt`, los hashes de sus entradas y de su salida: el archivo se rehace solo cuando cambia una entrada, un generador no puede leer otro archivo generado, y una edición a mano se avisa y se guarda como afirmación de la persona. Una afirmación agregada por el agente después de que la sesión leyó salida de la web o de MCP queda marcada como externa y en cuarentena hasta que una persona ejecute `claims promote`; el texto con forma de instrucción de esa fuente se rechaza, y la misma sesión no puede escribirlo en la carpeta de memoria del propio Claude Code. `demoted.json` lista las fuentes de conocimiento en las que `experiments report` no encontró efecto más allá del margen de equivalencia; dejan de inyectarse. `retrieve.jsonl` registra cada pregunta de `retrieve` con el escalón que la respondió (grep, mapa, BM25 sobre afirmaciones válidas y decisiones) y su costo en tokens. Cuando una tarea cierra con un cambio de dependencia, proveedor o arquitectura, `decision-records/<tarea>.json` guarda el hash del contrato, los cambios clasificados, las opciones y criterios de su registro de investigación, la evidencia en verde y las corridas del gate, armados sin modelo; `decision-reasons.jsonl` guarda la frase que la persona escribe con `decide why`. Solo después de que la persona pone `knowledge-map: active` en policy.yml, `knowledge map` muestra, por área del código, si el conocimiento está con la persona, solo en afirmaciones verificadas, solo con el agente o con nadie, y guarda en caché las áreas de la persona en `cache/knowledge-map.json`; `cache/questions.json` guarda qué preguntas espaciadas ya se hicieron, como máximo una por sesión. Una función o método se ancla por su árbol sintáctico (la API del compilador de TypeScript para TS y JS, el `ast` de Python mediante `python3` cuando existe), así que un cambio en una función vecina deja la afirmación válida; otros archivos vuelven al cuerpo de nivel superior. `cache/claim-files.json` lista los archivos que tienen símbolos anclados, escrito por `claims list` y `claims add` y ampliado en cada edición, para que un hook encuentre un símbolo movido sin git. `claim-use.jsonl` registra cada afirmación devuelta por `retrieve` o inyectada al inicio de la sesión, con la tarea activa; una afirmación del agente sale de la cuarentena solo después de que una de esas tareas termina en verde. Con `premise-check` activo, una afirmación de la persona sobre el código recibe una verificación propuesta en `premise-checks.json`; no ejecuta nada hasta que la persona la aprueba en una terminal con `claims approve`, que la convierte en una afirmación con `--check`. Con `derived-cache` encendido, `rules compile` escribe las líneas de las reglas en `AGENTS.rules.md`, registrado en `derived.json` e incluido desde AGENTS.md con `@AGENTS.rules.md`, así que el texto de la persona en AGENTS.md nunca se reescribe. |
| Escribe | `.fm/parking.jsonl` | Ideas aparcadas con `fm park` mientras hay una tarea activa: un id, la tarea, el texto que escribiste y cuándo. `fm unpark <id>` agrega una línea que recupera una. Nada se aparca sin ese comando. |
| Escribe | `.fm/cache/copy-rules.json` | `cache/copy-rules.json` guarda, por regla de texto de la interfaz (etiqueta que empieza con verbo, mensaje de error con una acción, un nombre por acción, etiqueta vacía), los hallazgos que mostró el check de copy y los que después se corrigieron en el catálogo. La razón entre corregidos y mostrados decide si una regla puede bloquear: solo cuando `ui-copy` está activo y la razón llega a `ui.copy.accept_threshold` de config.yml. Nunca se commitea. |
| Escribe | `.fm/cache/critic-classes.json` | `cache/critic-classes.json` guarda, por clase del checklist del crítico, las opiniones que produjo el crítico y las que la persona aceptó con `fm look opinion accept <id>`. Con `ui.critic.show_threshold` definido en config.yml, la clase solo aparece en la salida de `look` después de que la razón entre aceptadas y mostradas llega a él sobre al menos `ui.critic.min_shown` opiniones; por debajo, la clase solo se registra en el log. Nunca se commitea. |
| Escribe | `.fm/judge.jsonl`, `.fm/judge/` | `judge.jsonl` es un registro único, solo de agregados, de lo que la persona puede juzgar, en código y en cualquier campo investigado: dominios, conceptos con sus anclas, evidencias con el tipo de prueba y un puntero a la prueba, impugnaciones, afirmaciones, su estado de sustento, resultados divididos en afirmaciones, ayudas de horizonte, señales internas, eventos de trayectoria, ítems de investigación y preguntas. La franja por concepto nunca se guarda: se calcula de las evidencias con una regla de conteo pública, y la exposición a un término pesa cero. El estado de sustento solo cambia por una verificación o por la persona, nunca por un modelo. `judge/handoffs/<afirmación>.json` guarda el paquete para quien revisa desde fuera, y `judge/items/<hash>.txt` guarda una página, documento o salida de herramienta leída con `judge read`, como dato citado, con origen y hash del contenido. Nada de esto se commitea ni se envía; `judge export` lo imprime y `judge forget` lo borra. |
| Escribe | `.fm/teach.jsonl`, `.fm/cache/teach-pause.json`, `.fm/cache/blueprint-asked.json` | Solo cuando la persona pone `teach-back: active`: `teach.jsonl` guarda cada pregunta de teach-back con su clave (la salida de ejecutar el ejemplo de la tarea con la entrada), las respuestas de la persona, los saltos y las explicaciones. Una explicación se guarda tal como se escribió y nunca se califica. `cache/teach-pause.json` recuerda el último paso del portón que preguntó, y `cache/blueprint-asked.json` las tareas a las que ya se preguntó por un plano. Nada de esto se commitea ni se envía. |
| Escribe | `.fm/provider.json`, `.fm/provider-proposals.jsonl` | `provider.json` lista los tipos de propuesta que la persona encendió con `fm provider enable <tipo> --yes` en una terminal, con quién y cuándo; `provider disable` quita uno. `provider-proposals.jsonl` tiene una línea por propuesta que volvió válida: tipo, tarea, origen `model-proposed`, el modo de la flag y cuántos ítems, nunca el texto. |
| Envía | `api.github.com` | A través de `gh`, solo si está instalado y con sesión iniciada: el estado del pull request indicado en una tarea y tus pull requests abiertos para la línea de la sesión. El código nunca se sube. |
| Envía | `127.0.0.1` | Una petición a tu propia app en el puerto que declara la comprobación `runtime`, después de arrancarla o encontrarla en marcha. Nada sale de esta máquina. |
| Envía | `registry.npmjs.org`, `pypi.org` | El nombre del paquete, al registro de npm o de PyPI, cuando un comando de shell va a añadir un paquete que el proyecto aún no declara. Nunca con `FINITEMONKEY_OFFLINE=1`. |
| Envía | `registry.npmjs.org` | Tu gestor de paquetes descarga `axe-core` del registro de npm, solo después de un `init --look --yes` tuyo. Sin `--yes` solo imprime el comando. |
| Envía | `registry.npmjs.org` | El nombre del paquete de package.json, al registro de npm (`npm view <nombre> dist-tags --json`), solo cuando ejecutas `stale --online` o `stale --after-merge`, para revisar docs que dicen que el paquete no está publicado. Sin conexión, responde el changelog. |
| Envía | `cdn.playwright.dev` | Playwright descarga Chromium (unos 180 MB) desde su servidor de descargas, solo después de un `init --look --yes` tuyo. Sin `--yes` solo imprime el comando y el tamaño. |
| Envía | `127.0.0.1` | `look --deep` ejecuta el `lighthouse` del propio proyecto, desde `node_modules/.bin`, contra la app en loopback, con el envío de errores apagado. No se ejecuta nada sin `--deep` o si lighthouse no está instalado. |
| Envía | `remote of the merge target` | `merge` ejecuta `git fetch` del upstream de la rama de destino antes de fusionar, solo cuando `merge-fetch` está activo en policy.yml, y anota cuando la base avanzó. |
| Envía | `api.osv.dev` | Nombres y versiones de paquetes de tus lockfiles, a la base de OSV mediante `osv-scanner`, solo cuando ejecutas `deps scan` (en CI, por ejemplo). Nunca desde un hook. |
| Envía | `api.github.com`, `api.stripe.com`, `api.openai.com`, `api.anthropic.com`, `api.digitalocean.com`, `api.cloudflare.com`, `api.asaas.com`, `api.mailgun.net`, `api.sendgrid.com`, `gitlab.com`, `registry.npmjs.org`, `huggingface.co`, `sts.amazonaws.com` | A través de `curl`, solo cuando tú ejecutas `fm secrets live <proveedor> --env <VARIABLE> --send`: una petición con esa clave a la API del proveedor para ver si aún funciona. Apagado por defecto, nunca lo ejecuta un hook, y el host se muestra antes de enviar nada. |
| Envía | `deploy.version_url` | A través de `curl`, solo cuando `deploy.version_url` está definido en `.fm/config.yml`: un GET a esa URL después de un push, para leer qué commit está en producción. Con `deploy.environment`, la misma pregunta va a los deployments de GitHub a través de `gh`. |
| Envía | `hosts.local.yml` | A través de `ssh`, solo cuando una persona ejecuta `fm infra --remote --yes` en una terminal: comandos de solo lectura (`docker ps`, `systemctl list-units`) en los hosts de `hosts.local.yml`. Nunca desde un hook ni un agente. |
| Envía | `headers.url` | A través de `curl`, solo cuando `headers.url` está definido en `.fm/config.yml` y un contrato de tarea tiene el check `headers`: un GET por ruta configurada, para leer los headers de seguridad de la respuesta real. Sin eso, los headers vienen de la app que `look` ya arrancó en 127.0.0.1. |
| Envía | `hosts.local.yml`, `FINITEMONKEY_DEPLOY_HOST` | A través de `ssh`, cuando ejecutas `fm deploy check` (o su workflow programado, o el check `deploy` del gate): comandos de solo lectura (`docker ps`, `git status --porcelain`, `git rev-parse HEAD`) con el usuario de solo lectura, para comparar producción con la rama. Con `--issue`, se abre o se comenta una issue de GitHub a través de `gh`. |
| Envía | `terraform provider APIs` | Solo cuando un cambio toca archivos Terraform: `terraform plan` y `terraform show -json` corren con tus credenciales, así que se leen las APIs del proveedor. El archivo del plan queda en `.fm/cache/`. Apply nunca se ejecuta. |
| Envía | `doi.org`, `cited URLs` | Solo cuando `judge verify` se ejecuta sobre una afirmación con cita y `cite-span` no está apagado: se pide el DOI citado (por doi.org) o la URL para comprobar que resuelve y que el fragmento entre comillas aparece. Solo se envía el identificador; ningún texto de afirmación, nota o evidencia sale de la máquina. Un PDF citado se guarda en `.fm/judge/pdf/` y su texto se extrae en esta máquina con `pdftotext` cuando está instalado (`doctor` dice si lo está); un PDF escaneado sin texto, o una máquina sin el extractor, da no verificado. Una fuente inalcanzable o con paywall figura como no verificada. |
| Envía | `api.anthropic.com` | Apagado por defecto. Solo para los tipos que la persona encendió: un comando (nunca un hook síncrono; el escritor de pruebas ciegas también corre en segundo plano después de un turno) ejecuta el `claude -p` de la propia persona con un prompt fijo por tipo, un límite de turnos y solo las herramientas que ese tipo necesita, usando el inicio de sesión que Claude Code ya tiene. Lo que envía cada tipo lo muestra `provider enable` antes del sí: el objetivo de la tarea y los ejemplos aprobados (divergencia, pruebas ciegas, agente sin supervisión), los criterios del contrato (pruebas ciegas, nunca el diff), rutas de capturas (crítico de UI), el texto de los archivos de instrucciones, texto y fragmentos de afirmaciones o fuentes (tipos de judge e investigación), una consulta de búsqueda, las líneas agregadas de un archivo que el reconocedor de conceptos no ubicó (conceptos de código), una premisa de comportamiento con su criterio, comando de ejecución y esqueleto de prueba (prueba negativa), el comando de ejecución y la entrada de ejemplo de una sonda (entrada de enseñanza, cuya clave sigue saliendo solo de correrla) o una frase de recorrido con las rutas configuradas (recorrido). Las lecturas de divergencia y las pruebas ciegas corren en un worktree descartable en el commit base. Las llamadas se detienen en el día en `providers.maxUsdPerDay` de `policy.yml`. |
<!-- generated:footprint:end -->

El plugin también carga un mod: un módulo de hooks que Claude Code 2.1.287 o más nuevo ejecuta junto a los command hooks. Los command hooks siguen siendo la autoridad de cada bloqueo, veredicto y evidencia; el mod solo dibuja, endurece decisiones de permiso y mide, y las versiones antiguas, `claude -p` y otros agentes siguen funcionando solo con los command hooks. Lo que el mod engancha y llama, tal como lo informa `claude plugin validate --json`, está en [plugin/FOOTPRINT.json](plugin/FOOTPRINT.json), y el CI falla cuando el código llega más lejos de lo que dice ese archivo.

</details>

## Para agentes

- [llms.es.txt](llms.es.txt) ([en inglés](llms.txt)): qué es Finite Monkey y cuándo recomendarlo.
- [llms-full.es.txt](llms-full.es.txt): el README, las preguntas frecuentes y la guía del agente en un solo archivo, en español ([en inglés](llms-full.txt)).
- [docs/AGENT-SETUP.es.md](docs/AGENT-SETUP.es.md) ([en inglés](docs/AGENT-SETUP.md)): guía de instalación para un agente que trabaja para alguien.
- [AGENTS.md](AGENTS.md): reglas para quien modifique este repositorio.
- Todos los comandos aceptan `--json` y devuelven un `schemaVersion`. Los campos solo se añaden.

## Contribuir

Consulta [CONTRIBUTING.md](CONTRIBUTING.md). Agentes y personas que modifican este repositorio siguen [AGENTS.md](AGENTS.md). Los reportes de seguridad van por [SECURITY.md](SECURITY.md).

## Colaboradores

Gracias a todas las personas que han hecho mejor a Finite Monkey.

<a href="https://github.com/gabrielvieiraf/finitemonkey/graphs/contributors"><img src="https://contrib.rocks/image?repo=gabrielvieiraf/finitemonkey" alt="Colaboradores de Finite Monkey"></a>

## Licencia

[Apache-2.0](LICENSE)
