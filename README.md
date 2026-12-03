# agentesWEB — kit de diseño web para asistentes de código

El kit reúne una metodología de diseño (`web-design`), skills reutilizables y 12 agentes especializados. Las **skills** se pueden compartir con varios CLI compatibles con `SKILL.md`; los **12 agentes del directorio `agents/` hoy son específicos de Claude Code**. En otros CLI se pueden usar las skills, pero no aparecen automáticamente esos 12 agentes.

## Compatibilidad

| Herramienta | Skills del proyecto | 12 agentes del kit |
|---|---|---|
| Claude Code | Sí, en `.claude/skills/` o mediante el plugin | Sí, mediante `init` o el plugin |
| OpenCode | Sí, en `.agents/skills/` | No; requiere definiciones adaptadas a OpenCode |
| Gemini CLI | Sí, en `.agents/skills/` | No; requiere definiciones adaptadas a Gemini CLI |
| Antigravity CLI | Sí, en `.agents/skills/` | No; requiere definiciones adaptadas a Antigravity |
| Hermes Agent | Sí, como skills del proyecto; hay que confiar en el repositorio | No se proporciona un paquete de agentes Hermes |
| Otros CLI compatibles con Agent Skills | Puede funcionar si reconocen `.agents/skills/` | No garantizado |

Los archivos fuente de `agents/` usan el formato de Claude Code. No copies esos archivos a otro CLI esperando que conserve sus modelos, permisos, herramientas o invocación. La compatibilidad de una skill tampoco garantiza que todas las herramientas externas que menciona estén instaladas.

## Requisitos

- Node.js 18 o superior, Git e internet para instalar las skills de terceros.
- Para usar los agentes y el plugin: Claude Code.
- El instalador se probó en Windows; macOS y Linux todavía no se probaron.

## Instalar las skills en un proyecto

Clona el kit y ejecuta el instalador desde su carpeta. Reemplaza `<ruta-al-proyecto>` por la ruta del proyecto donde vas a trabajar:

```bash
git clone https://github.com/JCamro/frontend-web-agents.git
cd frontend-web-agents
node cli.mjs install <ruta-al-proyecto> --profile create --harness agents
```

`--harness agents` instala las skills en `.agents/skills/`, la ubicación compartida por los CLI de la tabla. Para un proyecto que usarás **solo con Claude Code**, cambia la opción por `--harness claude`; para ambos grupos, usa `--harness all`.

El instalador usa `auto` si omites `--harness`. En un proyecto nuevo, `auto` elige Claude, así que especifica `--harness agents` cuando quieras compartir las skills con otros CLI. No ejecutes `install` en el propio clon del kit: `<ruta-al-proyecto>` debe apuntar al proyecto en el que vas a diseñar.

### Elegir un perfil

| Perfil | Incluye | Para qué |
|---|---|---|
| `minimal` | `web-design`, `impeccable` | Pulir o revisar una interfaz existente |
| `create` (predeterminado) | `minimal` + `frontend-design`, `emil-design-eng` | Crear o rediseñar una interfaz |
| `full` | `create` + `modern-web-guidance` | Añadir guías de APIs web modernas; es un perfil más pesado y muestra alertas de seguridad |

Para cambiar el proyecto de ejemplo a un perfil mínimo:

```bash
node cli.mjs install <ruta-al-proyecto> --profile minimal --harness agents
```

También puedes instalar skills concretas con `--skills web-design,impeccable` o sumar una con `--add modern-web-guidance`. Consulta `node cli.mjs --help` para todas las opciones.

## Usar el kit

Abre el **proyecto instalado** en tu CLI y pide que use la skill `web-design` para crear, rediseñar u organizar una interfaz. Por ejemplo:

> Usa la skill web-design para crear una landing de una cafetería. Primero prepara el brief, busca referencias y presenta la dirección para que la apruebe antes de construir. No inventes contenido.

La metodología avanza por etapas: brief → referencias → dirección → **aprobación de la dirección** → construcción → crítica → ajustes → documentación. En un CLI distinto de Claude, un solo agente sigue esa metodología usando la skill; eso no equivale a invocar cada uno de los 12 agentes especializados.

Según el CLI, puedes verificar o cargar la skill desde su interfaz:

- **OpenCode:** comprueba la lista de skills y menciona `@web-design` en tu pedido.
- **Gemini CLI:** usa `/skills list`; después pídele que aplique `web-design`.
- **Antigravity CLI:** consulta `/skills` y selecciona o pide que aplique `web-design`.
- **Hermes Agent:** dentro del proyecto ejecuta `hermes skills trust`, confirma la carga de la skill y usa `/web-design` o menciónala en el pedido. No confíes en repositorios que no hayas revisado.

La sintaxis de activación puede cambiar entre herramientas; consulta su documentación si el comando no está disponible.

### Claude Code: agentes especializados

Para instalar los 12 agentes globalmente, desde el clon del kit:

```bash
node cli.mjs init
```

Esto los copia a `~/.claude/agents/`. Abre Claude Code en el proyecto instalado y pide, por ejemplo, que use `design-brief`; para el flujo completo, continúa con `design-references` y `design-direction`. **Aprobá la dirección antes de pedir la construcción.**

Como alternativa, instala el plugin de Claude Code en vez de ejecutar `init`:

```bash
claude plugin marketplace add ./frontend-web-agents
claude plugin install design-kit@agentesweb
```

Con el plugin puedes usar `/design-kit:install`, `/design-kit:update` y `/design-kit:doctor`. Elige el plugin **o** `init`: usar ambos instala dos copias de los agentes. El paquete no se distribuye en npm.

## Actualizar y comprobar

Desde el clon del kit:

```bash
git pull
node cli.mjs install <ruta-al-proyecto> --profile create --harness agents
node cli.mjs doctor <ruta-al-proyecto>
```

Elige el mismo perfil y harness que usa el proyecto. En Claude Code, actualiza también sus agentes con `node cli.mjs init` si los instalaste de esa forma.

## Qué se instala

| Ruta | Contenido |
|---|---|
| `.agents/skills/` o `.claude/skills/` | Skills del perfil elegido |
| `.design/kit/` | Reglas, stack, catálogo, herramientas externas y registro de instalación |
| `.design/` | Brief, referencias, dirección y otros documentos del proceso |
| `skills-lock.json` | Versiones de skills externas, cuando corresponde |
| `~/.claude/agents/` | Los 12 agentes fuente, solo si ejecutaste `init` |

Impeccable también guarda su motor en `~/.impeccable`. Refero y 21st MCP requieren cuenta o clave: el kit no crea cuentas ni escribe credenciales.

## Más información

- [Manual completo](docs/MANUAL.md)
- [Catálogo de herramientas](CATALOGO.md)
- [Stack recomendado](STACK.md)
- [Herramientas externas](HERRAMIENTAS-EXTERNAS.md)
- [Pruebas y limitaciones conocidas](docs/PRUEBA-INSTALADOR.md)

El kit y su instalador se probaron en Windows con Claude Code. La lectura de las skills por otros CLI depende de sus convenciones documentadas; no significa que la instalación ni el flujo completo se hayan probado en cada uno.
