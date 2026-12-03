# agentesWEB (design-kit)

Un kit para diseñar páginas web con agentes de IA: **12 agentes especializados** (uno por tarea), un método de diseño, skills de diseño que se instalan en cada proyecto **solo si hacen falta**, y un catálogo de herramientas. Funciona con proyectos nuevos y con proyectos que ya existen, sin importar el framework.

## Requisitos

- **Node 18 o más**, **git** e internet (la instalación baja skills de varios repositorios).
- **Claude Code**, para los agentes.
- Probado solo en **Windows**. macOS y Linux no se probaron.

## Instalar el kit (una vez por equipo)

```bash
git clone https://github.com/JCamro/frontend-web-agents.git
cd frontend-web-agents
node cli.mjs init
```

`init` copia los 12 agentes a `~/.claude/agents/` y guarda dónde clonaste el kit en `~/.claude/agentesweb.json`. Así los agentes encuentran el instalador sin ninguna ruta escrita a mano. Para actualizar el kit: `git pull` y `node cli.mjs init`.

**Alternativa: plugin de Claude Code.** Después de clonar, desde la carpeta que contiene `frontend-web-agents/`, ejecuta:

```bash
claude plugin marketplace add ./frontend-web-agents
claude plugin install design-kit@agentesweb
```

Elige `init` o el plugin, no ambos: instalar los dos duplica los agentes. El paquete no se distribuye en npm.

## Instalar en un proyecto

Abre Claude Code en la carpeta del proyecto y pide **"instala el kit de diseño"**. Con el plugin, escribe `/design-kit:install`.

**No instala todo.** Se instala lo que el proyecto necesita, según un perfil:

| Perfil | Qué instala | Úsalo si vas a |
|---|---|---|
| `minimal` | `web-design`, `impeccable` | Auditar, pulir u ordenar lo que ya existe |
| `create` (el de por defecto) | `minimal` + `frontend-design`, `emil-design-eng` | Crear o rediseñar páginas, con animación |
| `full` | `create` + `modern-web-guidance` | Además escribir HTML, CSS o JS con funciones modernas de la web. Es pesada (unos 200 archivos) y el instalador la marca con alertas de seguridad |

Sin agente, con el comando: `node cli.mjs install <proyecto> --profile minimal`. Otras opciones: `--add modern-web-guidance` para sumar una skill, `--skills a,b` para una lista exacta, y `--help`.

### ¿Por qué a veces hay dos carpetas de skills?

Cada herramienta lee su propia carpeta. **Claude Code solo lee `.claude/skills/`.** Codex, OpenCode, Antigravity, Gemini CLI y GitHub Copilot leen `.agents/skills/`. No hay una carpeta única que sirva a todas.

Por eso el instalador crea **solo la que necesitas**:

- Proyecto nuevo, o con `.claude/` o `CLAUDE.md`: solo `.claude/skills/`.
- Proyecto con `.agents/`, `AGENTS.md`, `.codex`, `.gemini` o `.opencode`: solo `.agents/skills/`.
- Proyecto con señales de ambas: las dos carpetas.
- Para forzarlo: `--harness claude`, `--harness agents` o `--harness all`.

## Qué queda en tu proyecto

| Carpeta | Contenido |
|---|---|
| `.claude/skills/` y/o `.agents/skills/` | Las skills del perfil elegido |
| `.claude/agents/` | Los agentes `impeccable-*` (solo si instalaste `impeccable` para Claude) |
| `.design/kit/` | Reglas, stack, catálogo y herramientas externas, más `install.json` con lo que se instaló |
| `.design/` | Registro de instalación y versiones, brief, referencias y dirección |
| `skills-lock.json` | Versiones de las skills instaladas con el instalador externo, si el perfil las incluye |

Las skills del instalador se guardan en el proyecto. Los agentes de `init` quedan en `~/.claude/agents/` e Impeccable guarda su motor en `~/.impeccable`.

## Usar

Pide algo concreto: "crea una landing para una cafetería". El orden de trabajo es:

`design-brief` → `design-references` → `design-direction` → **tú apruebas** → `design-landing` o `design-saas-ui` → `design-motion` → `design-critic` → `design-audit` → `design-documenter`.

Cada agente tiene un modelo asignado (Opus, Sonnet o Haiku). Consulta el [manual](docs/MANUAL.md) para ver la asignación y sus límites.

## Mantener actualizado

| Qué | Cómo |
|---|---|
| El kit | `git pull` y `node cli.mjs init` |
| Un proyecto | Pide "actualiza el kit de diseño" (o `/design-kit:update`). Mantiene el perfil elegido |
| Comprobar | `node cli.mjs doctor [proyecto]` (o `/design-kit:doctor`) |

## Desinstalar

- Los agentes: borra los archivos `design-*.md` de `~/.claude/agents/` y `~/.claude/agentesweb.json`.
- El plugin, si lo usaste: `claude plugin uninstall design-kit@agentesweb`.
- Un proyecto: borra las carpetas de skills que instaló el kit, `.claude/agents/impeccable-*.md` y `.design/kit/`.

## Qué tener en cuenta

- Refero y 21st MCP necesitan tu cuenta o clave. Los instalas tú: el kit nunca crea cuentas ni escribe claves.
- Esta versión se probó en Windows con Claude Code. La lista completa de limitaciones está en `docs/MANUAL.md`.

## Contenido de esta carpeta

| Archivo o carpeta | Para qué |
|---|---|
| `agents/` | Los 12 agentes `design-*` (fuente) |
| `skills/` | `web-design` (método) y `install`, `update`, `doctor` (comandos del plugin) |
| `install.mjs`, `cli.mjs`, `package.json` | Instalador por proyecto y comando `agentesweb` |
| `.claude-plugin/` | Manifiesto del plugin y del marketplace (opcional) |
| `AGENTS.md` | Reglas para cualquier modelo de IA |
| `CATALOGO.md` | Herramientas, estado y licencias |
| `STACK.md` | Tokens, estilos y componentes según tu tecnología |
| `HERRAMIENTAS-EXTERNAS.md` | Cómo instalar herramientas externas y quién lo hace |
| `docs/` | Manual completo, informe de prueba y registro de cambios |
