# Prueba del instalador en una carpeta nueva

Fecha: 2026-12-02.

## Qué se probó

El agente `design-installer`, de punta a punta, en dos modos: **instalar** y **actualizar**. No se probó en un proyecto real tuyo: se creó una carpeta nueva solo para esto.

**Carpeta de prueba:** una carpeta nueva llamada `prueba-kit-diseno`, fuera del kit. Es un proyecto mínimo: Vite 8, React 19, TypeScript y react-router. Sin Tailwind, sin shadcn y sin `DESIGN.md`. Sus archivos son `package.json`, `index.html` y `src/`.

**Cómo se hizo:** se lanzó el agente `design-installer` como subagente con la ruta de la carpeta. Después, la sesión principal verificó el resultado por su cuenta (no solo lo que el agente dijo).

## Resultado 1: instalar

| Comprobación | Resultado |
|---|---|
| Detecta el stack | Correcto: Vite + React + TypeScript, sin Tailwind ni shadcn |
| 5 skills en `.claude/skills/` | Sí: web-design, impeccable, emil-design-eng, frontend-design, modern-web-guidance |
| Las mismas 5 en `.agents/skills/` | Sí |
| Agentes de Impeccable en `.claude/agents/` | Sí, 5 archivos |
| Versión de Impeccable | 4.13.0 |
| Hooks en el proyecto | Ninguno. No existe `.claude/settings.json` |
| `.gitignore` | Contiene `.design/cache/` y `.design/shots/` |
| Registro `.design/installed.md` | Escrito |
| Archivo de versiones `.design/skills-lock.json` | Creado |
| Herramientas opcionales | No se instaló ninguna. Devolvió la pregunta para el usuario |
| Total de archivos de skills | 590 (`.claude` y `.agents` juntos) |

Archivos por skill y por carpeta: modern-web-guidance 215, impeccable 63 en `.claude` y 69 en `.agents`, web-design 11, frontend-design 2, emil-design-eng 1.

## Resultado 2: actualizar

| Comprobación | Resultado |
|---|---|
| Lee el registro anterior | Sí |
| Reinstala las 5 skills | Sí, mismo conjunto y mismo conteo (590) |
| Informa qué cambió | Sí. Detectó que la copia global vieja de Gemini ya no existía |
| Revisa copias globales | Sí, en 7 carpetas (las 6 nuevas de su instrucción, más una de Antigravity) |
| Repetible sin romper nada | Sí |

Prueba extra: el agente aplicó la instrucción corregida sin reiniciar la sesión. Los cambios en un agente se toman en la ejecución siguiente.

## Qué se encontró y qué se hizo

| Hallazgo | Acción |
|---|---|
| Quedaban **2 copias globales de Impeccable 4.6.0** en carpetas de Gemini, que se me escaparon al borrar la de Claude | **Borradas.** El instalador ahora revisa 6 carpetas globales y reporta lo que encuentre, sin borrar |
| El instalador marca `modern-web-guidance` con **alerta de Socket (`gptAnomaly`) y riesgo medio de Snyk (2 problemas)**. Gen la califica como segura. No bloquea la instalación | Documentado en el manual. El agente lo menciona en su informe. **Decisión tuya: se mantiene automática** |
| Un subagente **no puede hacerte preguntas** | `design-installer` ahora devuelve la pregunta en su informe cuando no puede preguntar |
| Hay **dos números de versión**: la skill dice 4.13.0 y `scripts/VERSION` dice 0.1.34 (es el motor) | El agente ahora usa la versión de `SKILL.md` e ignora la otra |
| La herramienta Glob **no lista archivos ocultos** de forma fiable | Se indicó usar `rg --files --hidden` |
| `skills-lock.json` guarda `web-design` con ruta relativa al kit | Documentado como limitación. El agente avisa que conviene commitear el archivo |
| `bat`, `fd` y `eza` **no están instalados** en Windows. El agente usó `ls`, `cat` y `grep` | Se le indicó preferir Glob, Grep y Read. La regla de tu `CLAUDE.md` no se puede cumplir tal cual en esta máquina |
| Hay hooks de Gemini y reglas de Antigravity que mencionan la ruta vieja de Impeccable | **No se tocaron.** Los hooks verifican que el archivo exista, así que no hacen nada. Se anotó |

## Pruebas de portabilidad y plugin (segunda ronda)

| Prueba | Resultado |
|---|---|
| `claude plugin validate` del plugin y del marketplace | Pasa, sin advertencias |
| Instalar el plugin en una **configuración aislada** (sin tocar la real): `marketplace add` con carpeta local, `install --scope user` | Pasa. En la caché quedaron 12 agentes, 4 skills, `install.mjs`, `cli.mjs` y `STACK.md` |
| Buscar rutas de un equipo concreto en el kit | Ninguna en agentes, skills ni código |
| Comando `init` (en seco, copia, `--to`) y `doctor` (detecta agentes desactualizados y pasa tras sincronizar) | Pasa |
| `npx <ruta-de-la-carpeta> doctor` desde otro directorio | Pasa |
| Comando `install` en un proyecto vacío | Pasa. `doctor` solo marcó el registro, que escribe el agente |
| Agente `design-installer` (Haiku) en modo actualizar | Pasa |
| Kit **copiado a otra ubicación**, instalado en un proyecto Vue vía el agente | Pasa. Copió las 5 skills, los 4 documentos en `.design/kit/` y los agentes de Impeccable, sin hooks |
| El agente usa la carpeta del kit que le pasa quien lo llama (no la de `~/.claude/agentesweb.json`) | Pasa. Confirmó que sus instrucciones no contienen rutas de un equipo |

**No se pudo probar:** una sesión real que cargue el plugin y ejecute `/design-kit:install`. La CLI de Claude lanzada desde la sesión de pruebas respondió "Not logged in". Esta ronda tampoco probó la instalación desde GitHub: todas las pruebas usaron una copia local.

**Incidente:** la primera ejecución del agente en esta ronda cargó una versión anterior de su definición (todavía con la ruta vieja). Se repitió y la segunda cargó la nueva. Si editas un agente y no ves el cambio, vuelve a lanzarlo.

## Pruebas de instalación selectiva (tercera ronda)

| Prueba | Resultado |
|---|---|
| `--help`, perfil inválido, skill inválida, herramienta inválida | Muestra la ayuda y los errores con las opciones válidas |
| Detección de herramienta (sin internet) | Proyecto nuevo: solo `.claude/skills/`. Con `AGENTS.md`: solo `.agents/skills/`. Con `.claude/` y `AGENTS.md`: las dos |
| Qué crea el instalador de skills con `-a claude-code` y con `-a codex` | Solo `.claude/skills/` y solo `.agents/skills/`, respectivamente. La duplicación anterior venía de pedirle las 6 herramientas siempre |
| Instalación real con `--profile minimal` en un proyecto vacío | 79 archivos bajo `.claude/` (impeccable 63, web-design 11, 5 agentes), sin `.agents/`. Antes: 590 archivos |
| `doctor` tras esa instalación | Solo marcó `.design/installed.md`, que escribe el agente |
| Agente `design-installer` (Haiku) con `Profile: minimal` en un proyecto Astro nuevo | Pasa. Instaló `web-design` e `impeccable`, omitió las otras 3 explicando por qué, creó solo `.claude/skills/`, verificó solo lo elegido y escribió el registro. No creó `skills-lock.json`, porque ese archivo solo existe si se usa el instalador externo de skills |

## Prueba de instalación completa (cuarta ronda)

Se instaló todo (`--profile full --harness all`) en una carpeta nueva y se comprobó cada herramienta. Tardó 261 segundos y no falló ningún paso.

| Herramienta | Resultado |
|---|---|
| Las 5 skills en `.claude/skills/` y `.agents/skills/` | Todas presentes. `SKILL.md` válido y con el nombre correcto en las 10 copias |
| Copias idénticas entre las dos carpetas | Sí, salvo Impeccable: la de `.agents/` es otra compilación (69 archivos, agentes en formato Codex, sin línea `version:`). Esperado |
| Total de archivos | 297 en `.claude/`, 298 en `.agents/` (coincide con lo calculado) |
| Impeccable | `4.13.0`; los 5 agentes en `.claude/agents/`; el motor (`0.1.34`) responde |
| `modern-web-guidance` en funcionamiento | `npx -y modern-web-guidance@latest search "light dismiss dialog"` devolvió resultados válidos |
| `doctor` | Solo marca `.design/installed.md`, que escribe el agente |
| Registro `install.json` | Correcto |
| Refero (comando documentado, sin cuenta) | Registra el servidor en `.mcp.json`. El inicio de sesión no se probó: pide plan de pago |

**Fallos encontrados y corregidos**

| Hallazgo | Corrección |
|---|---|
| `npx skills list` marcaba como "untracked" las skills del instalador externo, y `skills check` no funcionaba. Causa: el instalador movía `skills-lock.json` a `.design/` | Ahora el archivo se queda en la raíz (verificado: las skills quedan rastreadas y `check` dice "up to date"). Si un proyecto viejo lo tiene en `.design/`, el instalador lo devuelve a la raíz (verificado) |
| El comando de React Bits que documenté (`npx jsrepo@latest add ...`) **falla**: "No path was provided". Probé tres configuraciones sin éxito | Se quitó de la documentación. Con shadcn exige `components.json` (pregunta de forma interactiva). Quedan dos vías: shadcn con `init` previo, o copiar el código a mano |
| Solo había documentado las alertas de `modern-web-guidance` | El instalador también marca `emil-design-eng` (Snyk riesgo medio) y `frontend-design` (riesgo bajo). Documentado |

**No instalado por el instalador, por diseño:** 21st MCP (pide cuenta y clave), Refero (pide plan de pago), shadcn MCP y React Bits (necesitan un proyecto shadcn o pasos interactivos), tweakcn y las galerías (son webs).

## Qué NO se probó

- Los otros 11 agentes de diseño (`design-brief`, `design-references`, `design-direction`, `design-landing`, `design-saas-ui`, `design-components`, `design-motion`, `design-critic`, `design-audit`, `design-documenter`, `design-updater`). Necesitan trabajo de diseño real y respuestas tuyas.
- Las skills en Codex, Gemini CLI, OpenCode, Copilot y Antigravity. Se comprobó que las copias existen en `.agents/skills/`, no que cada herramienta las lea bien.
- La instalación de herramientas opcionales (React Bits, shadcn MCP, Refero, 21st MCP).
- macOS y Linux.
- Un proyecto que ya tenga Tailwind, shadcn o un `DESIGN.md`.

## Cómo repetir la prueba

1. Crea una carpeta con un `package.json` mínimo.
2. Abre Claude Code en esa carpeta y pide: "instala el kit de diseño".
3. Revisa que existan `.claude/skills/` y `.agents/skills/` con las 5 skills, `.claude/agents/impeccable-*.md` y `.design/installed.md`.
4. Pide "actualiza el kit de diseño" y comprueba que el registro diga `Mode: update` y liste los cambios.

## Estado de la carpeta de prueba

La carpeta `prueba-kit-diseno` sigue ahí para que la revises. Puedes borrarla cuando quieras: no la usa nada más.
