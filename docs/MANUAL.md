# Manual del kit de diseño web

Última actualización: 2026-12-02.

## 1. Qué es

Un kit para diseñar páginas web con agentes de IA. Reúne:

- **Un método**: brief, referencias, dirección, construcción, crítica y documento.
- **12 agentes especializados** (`design-*`), cada uno con su tarea y su modelo.
- **5 skills de diseño** que se instalan dentro de cada proyecto.
- **Un catálogo** de herramientas, con estado y licencia.
- **Un stack recomendado** que no asume React.
- **Una instalación portable**: ningún archivo del kit nombra una carpeta de un equipo concreto.

Sirve para proyectos nuevos y para proyectos que ya existen.

## 2. Cómo está organizado

```
agentesWEB/
├── .claude-plugin/
│   ├── plugin.json              Manifiesto del plugin "design-kit"
│   └── marketplace.json         Marketplace "agentesweb" (lista el plugin)
├── agents/                      Fuente de los 12 agentes design-*
├── skills/
│   ├── web-design/              El método (7 fases, checklist, plantillas)
│   ├── install/                 Comando del plugin: /design-kit:install
│   ├── update/                  Comando del plugin: /design-kit:update
│   └── doctor/                  Comando del plugin: /design-kit:doctor
├── install.mjs                  Instalador por proyecto
├── cli.mjs                      Comando `agentesweb`: init, install, doctor
├── package.json                 Declara el comando (privado, no se publica en npm)
├── AGENTS.md                    Reglas para cualquier modelo de IA
├── CATALOGO.md                  Herramientas: estado, licencia, notas
├── STACK.md                     Tres capas: tokens, estilos, componentes
├── HERRAMIENTAS-EXTERNAS.md     Cómo instalar cada herramienta externa
├── README.md                    Entrada para quien instala el kit
└── docs/
    ├── MANUAL.md                Este archivo
    ├── PRUEBA-INSTALADOR.md     Qué se probó y qué resultó
    ├── CAMBIOS.md               Registro de cambios
    └── analisis-diseno-web.md   Informe inicial (histórico)
```

## 3. Cómo cada pieza encuentra sus archivos (portabilidad)

Ningún archivo del kit contiene una ruta de un equipo. Cada pieza resuelve lo que necesita así:

| Pieza | Qué necesita | Cómo lo encuentra |
|---|---|---|
| Agentes de diseño | La skill `web-design` y sus plantillas | En el proyecto: `.claude/skills/web-design/` |
| Agentes de diseño | Stack, catálogo, herramientas, reglas | En el proyecto: `.design/kit/` (los copia `install.mjs`) |
| `design-installer` | La carpeta del kit (donde está `install.mjs`) | 1) La línea `Kit folder:` que le pasa quien lo llama. 2) El campo `kit` de `~/.claude/agentesweb.json`. Si no hay ninguno, **se detiene** y dice cómo instalar el kit |
| Skills `install`, `update`, `doctor` (plugin) | La carpeta del kit | `${CLAUDE_PLUGIN_ROOT}`, que Claude Code sustituye en las skills de un plugin (según su documentación) |
| `agentesweb init` | Dónde está el kit | La ubicación del propio `cli.mjs`; la guarda en `~/.claude/agentesweb.json` |
| `design-updater` | Una copia editable del kit | La misma resolución. Si la ruta es la caché de un plugin, **se detiene** (los cambios se perderían) |

Para el instalador de Impeccable: guarda un programa de apoyo en `~/.impeccable`, fuera del proyecto. Es lo único que se escribe fuera de él.

## 4. Instalación

### 4.1 El kit, una vez por equipo (clonando desde GitHub)

```bash
git clone https://github.com/OWNER/REPO.git
cd REPO
node cli.mjs init
```

`OWNER/REPO` es el repositorio donde se publique el kit (hoy el repositorio local tiene 0 commits y ningún remoto).

`init` copia los 12 agentes a `~/.claude/agents/` y guarda dónde está el clon en `~/.claude/agentesweb.json`. `--dry-run` muestra qué haría sin copiar nada, y `--to <carpeta>` copia a otra carpeta. Para actualizar el kit: `git pull` y `node cli.mjs init`.

Opcional: el plugin, desde el mismo clon (`claude plugin marketplace add ./REPO` y `claude plugin install design-kit@agentesweb`). `npx` queda para más adelante; ya funciona con una carpeta local (`npx <ruta> init`).

### 4.2 En cada proyecto: solo lo necesario

Abre Claude Code en la carpeta del proyecto y pide "instala el kit de diseño" (o `/design-kit:install` con el plugin, que pregunta el perfil).

**El instalador no instala todo.** Instala según un perfil:

| Perfil | Skills | Úsalo si vas a | Archivos |
|---|---|---|---|
| `minimal` | web-design, impeccable (+ 5 agentes) | Auditar, pulir u ordenar lo que existe | 79 en total (medido) |
| `create` (por defecto) | minimal + frontend-design, emil-design-eng | Crear o rediseñar, con animación | unos 82 (calculado) |
| `full` | create + modern-web-guidance | Además escribir HTML, CSS o JS con funciones modernas | unos 297 (calculado) |

El número de `minimal` se midió en una instalación real. Los de `create` y `full` se calculan sumando lo medido de cada skill (2, 1 y 215 archivos). Antes se instalaba todo en las dos carpetas: 590 archivos. Las opciones `--add <skill>` y `--skills a,b` permiten una lista exacta.

**Para qué herramienta.** Cada herramienta lee su propia carpeta. Claude Code solo lee `.claude/skills/` (verificado en su documentación). Codex, OpenCode, Antigravity, Gemini CLI y GitHub Copilot leen `.agents/skills/`. No hay una carpeta única para todas. El instalador crea solo la que hace falta:

| El proyecto tiene | Se crea |
|---|---|
| Nada de lo siguiente (proyecto nuevo), o `.claude/` o `CLAUDE.md` | Solo `.claude/skills/` |
| `.agents/`, `AGENTS.md`, `.codex`, `.gemini`, `.opencode` o instrucciones de Copilot | Solo `.agents/skills/` |
| Señales de las dos | Las dos |

Se puede forzar con `--harness claude|agents|all`. Antes se instalaban siempre las dos carpetas: era una decisión heredada, no una necesidad.

**Unificar con enlaces simbólicos** (una copia real y la otra apuntando a ella) es posible, pero no se implementó: en Windows pueden pedir permisos especiales, y si el proyecto se sube a git los enlaces se rompen en equipos sin soporte. Con una sola herramienta no hace falta.

El agente `design-installer`:
1. Lee el registro anterior, si existe, y detecta el stack.
2. Corre `install.mjs` con el perfil (el que pide quien lo llama, o `create`).
3. Verifica **solo lo que se eligió**, leyendo `.design/kit/install.json`.
4. Te devuelve la pregunta sobre herramientas opcionales, qué se omitió y cómo añadirlo.
5. Escribe `.design/installed.md`.

Sin agente: `node cli.mjs install <proyecto> --profile minimal`. No verifica ni escribe el registro: para eso usa el agente.

### 4.3 Qué queda instalado

| Qué | Dónde | Quién lo pone |
|---|---|---|
| 12 agentes `design-*` | `~/.claude/agents/` | `agentesweb init` (o el plugin) |
| Skills del perfil | En **cada proyecto**: `.claude/skills/` y/o `.agents/skills/` | `install.mjs` |
| 5 agentes `impeccable-*` | En el proyecto: `.claude/agents/` (si se instaló `impeccable` para Claude) | El instalador de Impeccable |
| Documentos del kit | En el proyecto: `.design/kit/` | `install.mjs` |
| Qué se instaló | `.design/kit/install.json` y `.design/installed.md`. En la raíz del proyecto, `skills-lock.json` (si se instaló alguna skill del instalador externo) | `install.mjs` y `design-installer` |

Las skills posibles son: `web-design`, `impeccable`, `emil-design-eng`, `frontend-design` y `modern-web-guidance`.

### 4.4 Actualizar y comprobar

| Qué | Cómo |
|---|---|
| El kit | `git pull` y `node cli.mjs init` |
| Un proyecto | "actualiza el kit de diseño" (o `/design-kit:update`). Mantiene el perfil elegido. No borra skills instaladas antes |
| Comprobar | `node cli.mjs doctor [proyecto]` (o `/design-kit:doctor`) |

`doctor` no usa internet ni instala nada. Revisa agentes, copias globales de Impeccable, hooks y que esté lo que se eligió instalar.

El catálogo lo revisa el agente `design-updater`, solo desde un clon editable del kit. Es manual: no hay tarea programada. Los proyectos reciben el catálogo nuevo cuando `design-installer` corre en modo actualizar.

### 4.5 Si cambias un agente

La fuente es `agents/`. Edita ahí y vuelve a correr `node cli.mjs init`. Si editas solo la copia de `~/.claude/agents/`, `init` la sobrescribe.

## 5. Flujo de trabajo de diseño

```
design-brief ─► design-references ─► design-direction ─► [APRUEBAS] ─► construir
                                                                          │
   design-documenter ◄─ design-audit ◄─ design-critic ◄─ design-motion ◄─┘
                                                      (design-landing o design-saas-ui,
                                                       con design-components si hace falta)
```

| Paso | Agente | Qué hace | Quién decide |
|---|---|---|---|
| 0 | `design-installer` | Instala el kit en el proyecto | Tú eliges las herramientas opcionales |
| 1 | `design-brief` | Entrevista y escribe el brief | Tú respondes |
| 2 | `design-references` | Busca 2 o 3 referencias reales | — |
| 3 | `design-direction` | Escribe la dirección y los tokens | **Tú apruebas antes de construir** |
| 4 | `design-landing` o `design-saas-ui` | Construye la página o la app | — |
| 4b | `design-components` | Busca e instala componentes | — |
| 5 | `design-motion` | Añade movimiento | — |
| 6 | `design-critic` | Revisa capturas y da lista de arreglos | Solo lectura |
| 7 | `design-audit` | Mide rendimiento y accesibilidad | Solo lectura |
| 8 | `design-documenter` | Escribe `DESIGN.md` desde el código real | — |

Quien construye no se aprueba a sí mismo: la crítica y la auditoría las hacen agentes distintos y de solo lectura. No hay un agente "director" automático: la sesión principal llama a cada agente en orden.

## 6. Cómo funciona por dentro

**Tres capas de stack** (`STACK.md`): se decide por separado los tokens (variables CSS, sirven en cualquier tecnología), los estilos (Tailwind v4 o CSS propio) y los componentes (los del framework del proyecto). No se asume React ni shadcn.

**Reglas para cualquier modelo** (`AGENTS.md`): leer el README, usar el catálogo, no inventar contenido, no construir sin aprobación, no tocar credenciales, respetar el modelo de cada agente. Si dos skills se contradicen: manda la dirección aprobada, luego `web-design`, `impeccable` y `frontend-design`.

**Herramientas externas** (`HERRAMIENTAS-EXTERNAS.md`), en tres grupos:
- **Con el instalador**: las skills del perfil elegido.
- **Bajo pedido, sin cuenta**: shadcn MCP y React Bits (un componente a la vez).
- **Con cuenta o clave**: Refero y 21st MCP. Los instalas tú. El agente nunca crea cuentas, inicia sesión ni escribe claves.

**Sin hooks.** El instalador instala Impeccable con `--no-hooks`. No hay chequeos automáticos de UI tras cada edición: se invocan los comandos de Impeccable cuando se necesitan.

### 6.1 Modelos por agente

Cada agente declara su modelo en la línea `model:` de su archivo. Los valores válidos son `haiku`, `sonnet`, `opus`, `fable`, un ID completo o `inherit`. Verificado en la documentación oficial de Claude Code.

| Agente | Modelo | Por qué |
|---|---|---|
| Orquestador (la sesión principal) | **El que elijas con `/model`** | Decide el orden y las aprobaciones. Opus si quieres mejor criterio; Sonnet si priorizas costo |
| `design-direction` | opus | Decisiones creativas y contrato visual |
| `design-critic` | opus | Juicio sobre capturas y gusto |
| `design-brief` | sonnet | Entrevista y criterio medio |
| `design-references` | sonnet | Investigación y selección |
| `design-landing`, `design-saas-ui` | sonnet | Programan la interfaz |
| `design-components` | sonnet | Adapta componentes |
| `design-motion` | sonnet | Animación con reglas de rendimiento |
| `design-audit` | sonnet | Mide y decide si pasa |
| `design-updater` | sonnet | Investiga y evalúa fuentes |
| `design-documenter` | haiku | Documenta lo que ya existe en el código |
| `design-installer` | haiku | Tarea mecánica con pasos fijos |

**Orden de prioridad** cuando varios sitios fijan el modelo (documentación oficial): 1) el modelo que pase quien llama al agente; 2) el campo `model` del agente; 3) la variable `CLAUDE_CODE_SUBAGENT_MODEL`; 4) el modelo de la sesión principal. Por eso `AGENTS.md` pide no cambiar el modelo al llamar a un agente.

**Para cambiar un modelo**: edita la línea `model:` en `agents/design-<nombre>.md` y corre `node cli.mjs init`.

**Límites**: la asignación es una propuesta, basada en la tarea de cada agente. Solo `design-installer` se probó con su modelo (Haiku). El campo `model` es de Claude Code.

### 6.2 Distribución

| Vía | Estado | Qué falta |
|---|---|---|
| Plugin de Claude Code | Manifiestos válidos (`claude plugin validate`). Instalado y desinstalable en una configuración aislada | Publicar el repositorio. Probar una sesión real que cargue el plugin |
| Comando (`init`, `install`, `doctor`) | Probado en Windows | Probar en macOS y Linux |
| npm (`npx agentesweb`) | No hecho | Cuenta de npm y quitar `"private": true`. Publicar es una acción pública |
| `npx github:OWNER/REPO` | No probado | Publicar el repositorio |

## 7. Limitaciones

**De portabilidad**
- Probado solo en Windows con Claude Code. macOS, Linux y las demás herramientas no se probaron.
- No pude probar una sesión real que cargue el plugin y ejecute `/design-kit:install`: la CLI de Claude lanzada desde la sesión de pruebas no tenía sesión iniciada. Lo que sí se probó: validar el plugin, instalarlo en una configuración aislada y ejecutar el agente instalador con la ruta del kit en otra ubicación.
- Que Claude Code sustituya `${CLAUDE_PLUGIN_ROOT}` dentro de las skills del plugin viene de su documentación. No lo comprobé en vivo.
- Instalar el plugin y además correr `init` deja dos copias de cada agente. No rompe nada, pero puede confundir.
- El plugin también expone la skill `web-design` de forma global, además de la copia del proyecto.
- Los agentes `design-*` usan el formato de subagentes de Claude Code. Otras herramientas leen las skills de `.agents/skills/` y las reglas de `AGENTS.md`.
- Necesita Node 18 o más e internet.
- `skills-lock.json` (en la raíz del proyecto) registra las skills `frontend-design`, `emil-design-eng` y `modern-web-guidance`. Con él, `npx skills check` y `npx skills update` las siguen. Conviene commitearlo. `web-design` e `impeccable` no están en ese archivo: se actualizan corriendo la actualización del kit. Una versión anterior del instalador movía el archivo a `.design/`, y eso dejaba las skills "sin seguimiento": se corrigió y el instalador lo devuelve a la raíz.
- La copia de Impeccable para `.agents/skills/` es otra compilación (69 archivos, con agentes en formato Codex) y no tiene la línea `version:` en su `SKILL.md`; la de `.claude/skills/` tiene 63 archivos y la versión 4.13.0. Es lo esperado, no un error.

**De funcionamiento**
- Qué skills son "necesarias" para cada perfil es una propuesta. Actualizar un proyecto no borra skills instaladas antes. Los enlaces simbólicos para unificar carpetas no se implementaron.
- Los subagentes no pueden hacerte preguntas. La pregunta de herramientas opcionales la hace la sesión principal con lo que el agente devuelve.
- De los 12 agentes solo se probó `design-installer` (instalar y actualizar). Los otros 11 **no se han probado con trabajo de diseño real**.
- `install.mjs` instala Impeccable con `--force`: reemplaza cualquier cambio local en esa copia del proyecto.
- El catálogo se actualiza solo cuando lo pides, y solo desde un clon editable del kit.

**De seguridad**
- `modern-web-guidance` (Google Chrome): el instalador la marca con una alerta de Socket (`gptAnomaly`) y riesgo medio de Snyk (2 problemas). Trabaja ejecutando `npx -y modern-web-guidance@latest` cada vez, es decir, baja y corre el último paquete de npm. Si tu configuración usa `bypassPermissions`, esos comandos no piden confirmación. Solo se instala con el perfil `full` o con `--add modern-web-guidance`.
- El instalador de skills imprime evaluaciones de seguridad de cada skill que baja. Observadas el 2026-12-02: `modern-web-guidance` Socket 1 alerta y Snyk riesgo medio; `emil-design-eng` Snyk riesgo medio (1 problema); `frontend-design` riesgo bajo. Ninguna bloquea la instalación.
- Instala unos 215 archivos por carpeta de skills y no se actualiza sola.
- Impeccable guarda su motor en `~/.impeccable`, fuera del proyecto.

**De herramientas**
- Refero pide plan de pago. 21st MCP pide cuenta y clave, y tiene una advertencia de seguridad reportada.
- Si alguien instala Impeccable de forma global, `design-installer` lo reporta y no lo borra: puede pisar la copia del proyecto.

**Sin verificar**
- Si Tailwind tiene guía oficial para Angular.
- Si Tailwind convive bien con CSS existente usando `@layer`.
- Mantenimiento actual de shadcn-vue, shadcn-svelte y spartan/ui.
- La mayoría de las cifras de estrellas, precios y conteos de componentes: vienen de terceros.

## 8. Historial de decisiones

1. Se creó el entorno de agentes `design-*`.
2. Se borró Impeccable global (skill, agentes y hooks). Ahora se instala por proyecto.
3. Se añadieron `design-installer` y `design-updater`.
4. Se adoptó la regla de tres capas (tokens, estilos, componentes).
5. Se incluyó `frontend-design` de Anthropic (Apache-2.0, verificado).
6. Se incluyó `modern-web-guidance` y se definieron los tres grupos de herramientas externas.
7. El catálogo se revisa a mano, sin tarea programada.
8. `modern-web-guidance` se mantuvo automática. Después se reemplazó por la decisión 13: ahora es opcional (perfil `full`).
9. Se borraron las copias globales restantes de Impeccable y su entrada en el registro global de skills.
10. Cada agente tiene su propio modelo (Opus, Sonnet o Haiku según la tarea).
11. Se creó el comando `agentesweb` (`init`, `install`, `doctor`).
12. Se quitaron todas las rutas de un equipo concreto. El kit pasó a ser un plugin y un marketplace instalables por cualquier persona.
13. La instalación en un proyecto pasó a ser selectiva: perfiles (`minimal`, `create`, `full`) y solo la carpeta de skills de la herramienta que se usa. La vía principal de instalación del kit es clonar desde GitHub; `npx` queda para después.

14. Tras verificar la instalación completa, se mantiene `create` como perfil por defecto. `full` queda como opción explícita por el riesgo de `modern-web-guidance`.

El detalle con fechas está en `docs/CAMBIOS.md`.

## 9. Pendientes

- Publicar el repositorio (hoy: 0 commits y sin remoto) y reemplazar `OWNER/REPO` en el README y este manual.
- Probar una sesión real que cargue el plugin, y la instalación desde GitHub.
- Probar los otros 11 agentes con un proyecto real y contenido real, y comprobar si la asignación de modelos rinde bien.
- Probar en macOS, Linux y en otras herramientas además de Claude.
- Decidir si se publica en npm.
- Limpiar entradas viejas de `~/.agents/.skill-lock.json` y hooks de Gemini que mencionan la ruta vieja de Impeccable (son inertes).
