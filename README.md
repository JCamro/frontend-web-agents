# agentesWEB

Kit de diseño web para asistentes de código: combina una metodología paso a paso, skills reutilizables y 12 agentes especializados para Claude Code. Las skills también se pueden instalar en otros CLI compatibles; los 12 agentes fuente todavía no son portables fuera de Claude Code.

## Qué incluye

- **`web-design`**: guía desde el brief y las referencias hasta la dirección, la construcción, la crítica y la documentación. La construcción empieza después de que la persona aprueba la dirección.
- **Skills complementarias**: `impeccable`, `frontend-design`, `emil-design-eng` y, en el perfil `full`, `modern-web-guidance`.
- **12 agentes `design-*`** para las etapas del proceso. Sus definiciones y el comando `init` son específicos de Claude Code.
- **Guías del kit**: reglas generales, catálogo de herramientas, recomendaciones de stack e instrucciones para herramientas externas.

## Instalación

Requisitos: Node.js 18+, Git e internet para descargar las skills complementarias.

Clona el kit y ejecuta el instalador desde su carpeta:

```bash
git clone https://github.com/JCamro/frontend-web-agents.git
cd frontend-web-agents
node cli.mjs install
```

Sin argumentos, instala las skills en **la carpeta que contiene el clon** y pregunta qué CLI las usará. `create` es el perfil predeterminado. Elige Claude Code para `.claude/skills/`, un CLI compatible con Agent Skills para `.agents/skills/`, o varios CLI para ambas carpetas. La elección queda registrada en `.design/kit/install.json`. Para instalar en otro proyecto, pasa su ruta:

```bash
node cli.mjs install ../mi-proyecto
```

Para automatización o uso sin terminal interactiva, puedes seleccionar el CLI y su destino sin mostrar la pregunta:

```bash
node cli.mjs install --cli antigravity
```

`--cli` acepta `claude-code`, `opencode`, `codex`, `gemini-cli`, `antigravity`, `github-copilot`, `hermes`, `other` o `multiple`. También puedes elegir directamente el destino con `--harness agents` (`.agents/skills/`), `--harness claude` (`.claude/skills/`) o `--harness all` (ambas carpetas). Al indicar `--cli` o `--harness`, se omite la pregunta. No hace falta escribir `--profile create`: es el valor predeterminado. Para usar otro perfil:

| Perfil | Incluye | Recomendado para |
|---|---|---|
| `minimal` | `web-design`, `impeccable` | Revisar o pulir una interfaz existente |
| `create` | `minimal`, `frontend-design`, `emil-design-eng` | Crear o rediseñar una interfaz |
| `full` | `create`, `modern-web-guidance` | Añadir guías de APIs web modernas; descarga más contenido y muestra alertas de seguridad |

Ejemplo: `node cli.mjs install <ruta-al-proyecto> --profile minimal`.

## Dónde se instala

El comando `install` coloca las **skills y los archivos del kit en el proyecto**. No instala los 12 agentes:

| Ruta | Contenido |
|---|---|
| `.agents/skills/` o `.claude/skills/` | Skills elegidas para el CLI |
| `.design/kit/` | Guías, catálogo y registro de lo instalado |
| `.design/` | Brief, referencias, dirección y documentos del proceso |
| `skills-lock.json` | Versiones de las skills externas, cuando corresponda |

El comando `init` tiene otro propósito: copia los **12 agentes de Claude Code globalmente** en `~/.claude/agents/`, para que estén disponibles en tus proyectos:

```bash
node cli.mjs init
```

En resumen: **`install` = skills en el proyecto; `init` = agentes de Claude en tu usuario.** No ejecutes `init` esperando instalar el kit dentro del proyecto. Impeccable también guarda su motor de apoyo en `~/.impeccable`.

Si prefieres el plugin de Claude Code, puedes instalarlo desde la carpeta que contiene el clon:

```bash
claude plugin marketplace add ./frontend-web-agents
claude plugin install design-kit@agentesweb
```

Usa el plugin **o** `node cli.mjs init`, no ambos, para evitar duplicar los agentes.

## Cómo se usa

Abre en tu CLI el proyecto donde instalaste las skills y pide que aplique `web-design`. Por ejemplo:

> Usa la skill web-design para crear una landing. Primero prepara el brief, busca referencias y presenta la dirección para que la apruebe antes de construir. No inventes contenido.

En otros CLI, el asistente sigue la metodología de la skill, pero **no invoca automáticamente los 12 agentes de Claude Code**. Para llamar esos agentes por separado, usa Claude Code después de ejecutar `node cli.mjs init`; por ejemplo, empieza con `design-brief` y continúa con `design-references` y `design-direction`.

| CLI | Cómo comprobar o cargar la skill |
|---|---|
| OpenCode | Comprueba las skills disponibles y menciona `@web-design` |
| Gemini CLI | `/skills list`; luego solicita `web-design` |
| Antigravity CLI | `/skills`; luego selecciona o solicita `web-design` |
| Hermes Agent | Ejecuta `hermes skills trust` dentro del proyecto y luego usa `/web-design` |

La disponibilidad y sintaxis pueden variar según la herramienta. Confirma que la skill figure en el CLI antes de usarla. Solo confía en repositorios cuyo contenido hayas revisado.

## Compatibilidad

| Herramienta | Skills del proyecto | 12 agentes fuente |
|---|---|---|
| Claude Code | Sí | Sí, con `init` |
| OpenCode | Sí, mediante `.agents/skills/` | No; requiere definiciones adaptadas |
| Gemini CLI | Sí, mediante `.agents/skills/` | No; requiere definiciones adaptadas |
| Antigravity CLI | Sí, mediante `.agents/skills/` | No; requiere definiciones adaptadas |
| Hermes Agent | Sí, desde skills del proyecto confiable | No se incluye un paquete de agentes Hermes |

Las skills pueden mencionar herramientas externas que debes instalar por separado. Refero y 21st MCP requieren cuenta o clave; el kit no crea cuentas ni guarda credenciales. La instalación se probó en Windows; macOS y Linux no se han probado.

## Actualizar y comprobar

Desde el clon del kit; si se omite la ruta, actualiza la carpeta que lo contiene:

```bash
git pull
node cli.mjs install
node cli.mjs doctor ..
```

`install` actualiza por defecto la carpeta que contiene el clon; `doctor` recibe `..` para comprobar esa misma carpeta. Si instalaste en otro proyecto, indica esa ruta en ambos comandos. Usa las mismas opciones de perfil y harness que al instalar. Si instalaste los agentes globales de Claude Code, actualízalos con `node cli.mjs init`.

## Carpetas del repositorio

| Ruta | Qué contiene |
|---|---|
| `agents/` | Definiciones fuente de los 12 agentes para Claude Code |
| `skills/` | Skill `web-design`, fases, checklist, plantillas y comandos del plugin |
| `.claude-plugin/` | Manifiestos del plugin y marketplace de Claude Code |
| `cli.mjs`, `install.mjs` | Comandos para agentes, skills y diagnóstico |
| `AGENTS.md`, `STACK.md` | Reglas del kit y recomendaciones de stack |
| `CATALOGO.md`, `HERRAMIENTAS-EXTERNAS.md` | Herramientas, estado, licencias e instalación |
| `docs/` | Manual, pruebas del instalador y registro de cambios |

Para ver todas las opciones: `node cli.mjs` o `node cli.mjs install --help`. Consulta el [manual](docs/MANUAL.md) para detalles y limitaciones.
