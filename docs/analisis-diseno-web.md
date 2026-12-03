# Análisis global: skills, herramientas y stack para diseño web

> **Documento histórico (primera ronda, 2026-12-02).** Varios datos cambiaron después: Impeccable ya no es global, frontend-design y modern-web-guidance ahora se instalan por proyecto, y hay dos agentes nuevos. Lo vigente está en `README.md`, `CATALOGO.md`, `STACK.md`, `HERRAMIENTAS-EXTERNAS.md` y `docs/MANUAL.md`.

Fecha del análisis: 2026-12-02. Fuentes de búsqueda y contraste: ver la sección 9. Muchas cifras (estrellas, precios, cantidad de componentes) vienen de sitios de terceros con datos contradictorios; se marcan como **no verificado**.

## 1. Resumen ejecutivo

- **Lo mejor hoy para interfaces con criterio** es combinar tres capas: un *método* (skill de dirección y crítica), una *referencia* (biblioteca de pantallas reales y `DESIGN.md`) y un *sistema de componentes* (shadcn/ui como base, librerías animadas como complemento).
- **Lo que ya tenemos** (proyecto `agentesWEB`) cubre bien el método: `web-design` + `impeccable` + `emil-design-eng`. Lo que falta es: captura de referencias automatizada, un flujo explícito de componentes, un stack por defecto documentado y agentes especializados por tarea.
- **Stack recomendado por defecto**: Tailwind CSS v4 + shadcn/ui + Motion. Sobre eso, **Astro** para landings casi estáticas y **Next.js** para SaaS con app, auth y datos.

## 2. Lo que tenemos (inventario global)

### 2.1 En el proyecto `agentesWEB`

| Elemento | Qué es | Estado |
|---|---|---|
| `install.mjs` | Instalador que copia skills a un proyecto (`.claude/skills/` y `.agents/skills/`) | Funcional |
| `skills/web-design/` | Método propio: brief, referencias, dirección, build, crítica, motion, documento | Completo (7 fases + checklist anti-IA) |
| `impeccable` (instalado por el instalador) | Craft y auditoría de frontend | Dependencia externa |
| `emil-design-eng` (instalado) | Motion e interacción | Dependencia externa |
| `pruebaAgente/` | Proyecto de prueba ya instalado | Referencia de ejemplo |
| `.atl/skill-registry.md` | Índice de skills por disparador | Generado, incluye `web-design` |

### 2.2 Global del usuario (`~/.claude`)

- **Agentes** (`agents/`, 20 archivos): `impeccable-*` (4, de diseño), `review-*` (5, revisión), `sdd-*` (8, ciclo de especificación), `jd-*` (3, juicio dual). **Ninguno es de diseño web especializado fuera de `impeccable-*`.**
- **Skills** (`skills/`): `impeccable`, `skill-creator`, `skill-improver`, `judgment-day`, `sdd-*`, `branch-pr`, `chained-pr`, `comment-writer`, etc. De diseño: solo `impeccable`.
- **Plugins habilitados en la cuenta**: `modern-web-guidance` (buenas prácticas web actuales, obligatorio para HTML/CSS/JS), `headroom` (lectura de archivos grandes), `task-observer` (guardar preferencias en CLAUDE.md), y de gestión de plugins.
- **Skills de navegador**: `built-in-browser`, `chrome-browser`, `computer-use`. Útiles para capturar screenshots y revisar.

### 2.3 Brechas detectadas

1. No hay captura automatizada de referencias: `refero` y `21st.dev` no están conectados.
2. No hay agente que decida el stack de un proyecto nuevo ni que documente tokens de un proyecto existente.
3. No hay separación de agentes por tarea (landing vs. SaaS vs. componentes vs. motion vs. a11y). Todo cae en `web-design`, que es un único flujo.
4. Falta un criterio de rendimiento (Core Web Vitals) como puerta de revisión.

## 3. Herramientas por categoría

### 3.1 Skills y método de diseño (craft)

| Herramienta | Qué aporta | Notas |
|---|---|---|
| **Impeccable** (pbakaus) | Skill de craft: lista de anti-patrones ("AI slop"), comandos de crítica y pulido, referencias por dominio | Es el evolutivo de `frontend-design` de Anthropic. Apache-2.0 según fuentes. Ya instalado vía `agentesWEB`. |
| **frontend-design** (Anthropic) | Skill original para evitar el diseño genérico de IA | Según fuentes, deprecado y absorbido por Impeccable. Hay contradicción sobre la licencia (Apache-2.0 vs. sin LICENSE): **verificar antes de usar**. |
| **emil-design-eng** (Emil Kowalski) | Reglas de animación: easing, duraciones, springs, `transform`/`opacity`, reduced motion | MIT según una fuente. Instalado. |
| **modern-web-guidance** (plugin) | Buenas prácticas web actuales: dialogs, container queries, View Transitions, CWV | Ya habilitado. Úsalo como "fuente de verdad" de APIs web. |

Concepto clave: el "diseño genérico de IA" sale de **falta de proceso**, no de mal prompt. Una skill útil obliga a fijar dirección antes de construir y a revisar contra capturas reales. Impeccable y `web-design` hacen eso.

### 3.2 Referencias visuales (inspiración con datos reales)

| Herramienta | Qué aporta | Notas |
|---|---|---|
| **Refero** (refero.design) | Biblioteca de pantallas reales web y iOS, con metadatos (patrones UX, elementos, layout, fuentes). Servidor MCP remoto `api.refero.design/mcp`. Skill companion `refero-design` | El uso en vivo requiere **plan de pago** y OAuth según el README. Conteos de pantallas contradictorios (125k vs. 132k). |
| **awesome-design-md** (VoltAgent) | Colección de `DESIGN.md` extraídos de sitios conocidos (Stripe, Linear, Notion, Vercel, Supabase…) | Formato `DESIGN.md` de Google Stitch. Estrellas en cifra no fiable. Útil como catálogo de referencias sin costo. |
| **Refero Styles** | Extrae `DESIGN.md` de más de 1.200 sitios | Producto de Refero; también de pago según lo que se encontró. |

### 3.3 Componentes (sistema y generación)

| Herramienta | Qué aporta | Notas |
|---|---|---|
| **shadcn/ui** + **servidor MCP oficial** | Componentes copiables sobre Radix/Tailwind; el MCP busca e instala desde registros (`components.json`) | **La base recomendada**. Instalar: `pnpm dlx shadcn@latest mcp init --client claude`. Conector en el directorio de Anthropic desde marzo 2026. |
| **21st.dev** (ahora "21st MCP", antes Magic MCP) | Buscar y generar componentes desde prompt; servidor remoto `21st.dev/api/mcp` | Búsqueda gratis; **la generación requiere tener AI activada en la cuenta**. Precios contradictorios ($6, $11, $20/mes). Una review reporta que el proyecto se estancó desde feb 2026 y una vulnerabilidad de prompt injection sin respuesta: **revisar antes de usar en proyectos con datos**. |
| **Magic UI** | Librería de componentes animados, consistente, para reutilizar en todo el sitio | Open source; versión Pro de pago. |
| **Aceternity UI** | Efectos visuales dramáticos para hero y showcases | Muchos componentes; plan Pro de pago. Úsalo para piezas puntuales. |
| **React Bits** | Componentes animados sin depender de Framer Motion; incluye `prefers-reduced-motion` | Es el que mejor respeta accesibilidad de movimiento según fuentes. |

Regla práctica: **shadcn/ui como sistema base**, **Magic UI** como efectos reutilizables, **Aceternity / React Bits** para un hero o una pieza, y **21st MCP** solo para prototipar, con revisión humana.

### 3.4 Diseño a código

| Herramienta | Qué aporta | Notas |
|---|---|---|
| **Google Stitch** | Generación de pantallas desde texto, edición, variantes, y `DESIGN.md` como fuente de reglas. MCP con herramientas de proyecto y pantallas | Actualización de marzo 2026. Fuentes dicen que el spec de `DESIGN.md` se abrió en abril 2026; hay dudas sobre si es estándar abierto real. Verificar. |
| **Figma MCP** | Lleva diseños ya terminados de Figma a código | Úsalo cuando el diseño ya existe en Figma. Stitch sirve para partir de cero. |

### 3.5 Movimiento y scroll

| Herramienta | Uso | Notas |
|---|---|---|
| **Motion** (ex Framer Motion) | Animaciones de UI en React | Estándar actual en stacks de shadcn/Next. |
| **GSAP + ScrollTrigger** | Scroll narrativo, pines, secuencias | Sincronizar con Lenis: `lenis.on('scroll', ScrollTrigger.update)` y `gsap.ticker.lagSmoothing(0)`. |
| **Lenis** | Smooth scroll | En móvil puede dar jank con pines e imágenes pesadas. Caso documentado: desactivarlo en móvil y usar `position: sticky`. |
| **View Transitions / scroll-driven CSS** | Animaciones nativas sin JS | Priorizar cuando el navegador objetivo lo soporte (ver `modern-web-guidance`). |

### 3.6 Verificación

- **Capturas con Playwright** usando Chrome local (ya lo hace `web-design`).
- **Lighthouse / PageSpeed / CrUX** para Core Web Vitals. Son la puerta de rendimiento que nos falta.
- **Checklist anti-IA** de `skills/web-design/checklist/ai-tells.md` y WCAG 2.2 AA.

## 4. Conceptos que conviene tener claros

1. **Diseño basado en referencias**: antes de construir, reunir 2 a 3 referencias reales y decir qué toma cada una. Evita el centro de probabilidad del modelo (el "diseño seguro").
2. **Contrato de dirección**: una tesis, un mundo visual propio, primera vista y forma. Se aprueba antes de construir.
3. **DESIGN.md como memoria del sistema**: tokens (color, tipo, espaciado, radios, movimiento) y reglas en lenguaje natural. Es la fuente que cualquier agente debe leer antes de tocar UI.
4. **Revisión acotada**: una crítica completa y, como mucho, una de confirmación. Lo que quede abierto va al usuario como pendiente, no como tercera vuelta.
5. **Separación de roles**: quien construye no critica. Un crítico en contexto limpio ve mejor.
6. **Movimiento con límites**: solo `transform` y `opacity`, `prefers-reduced-motion` obligatorio, y desactivar efectos pesados en móvil.
7. **Core Web Vitals como criterio de diseño**: LCP, INP y CLS condicionan qué animación y qué librería se pueden usar.

## 5. Stack recomendado

### 5.1 Por tipo de proyecto

| Proyecto | Stack propuesto | Por qué | Alternativa y trade-off |
|---|---|---|---|
| **Landing estática / marketing / contenido** | Astro + Tailwind v4 + componentes React solo donde hagan falta (islands) + Motion o CSS | JS mínimo por defecto. Fuentes dan ~9 KB vs. ~463 KB en páginas equivalentes (no verificado en profundidad). | Next.js: más peso y más opciones para app. Úsalo si la landing crecerá hacia app. |
| **SaaS con app, auth, datos, dashboards** | Next.js 16 (App Router) + React 19 + Tailwind v4 + shadcn/ui + Motion | Estándar de facto en 2026 para app y público en un mismo repo. Server Components reducen JS. | Astro para marketing + Next para app (dos proyectos). Más complejo, mejor rendimiento de la landing. |
| **Landing con mucho movimiento** | Astro (o Next) + GSAP/ScrollTrigger + Lenis, Lenis desactivado en móvil | GSAP maneja pines y secuencias mejor que CSS puro. | Solo CSS scroll-driven: más ligero, menos control. |
| **Prototipo rápido** | shadcn/ui + 21st MCP + Stitch | Velocidad de arranque. | Requiere revisión fuerte del resultado para no caer en diseño genérico. |

### 5.2 Base común (todos los proyectos)

- **Estilos**: Tailwind CSS v4.
- **Componentes**: shadcn/ui (registro propio o oficial) + Radix por debajo.
- **Animación**: Motion para React; CSS/View Transitions para contenido estático.
- **Iconos**: pendiente de verificar; elegir uno y fijarlo en `DESIGN.md`.
- **Tipografía**: evitar fuentes de sistema y las que Impeccable marca como genéricas.
- **Tokens**: `DESIGN.md` en la raíz del proyecto + variables CSS.
- **Calidad**: Lighthouse ≥ 90 en móvil, checklist anti-IA, WCAG 2.2 AA.

### 5.3 Versiones

Las versiones citadas son de fuentes de 2026 y pueden variar: Next.js 16, React 19, Tailwind v4, Astro 6. **Antes de crear un proyecto, confirmar la versión actual en su sitio oficial.**

## 6. Entorno de agentes propuesto

Agentes especializados, a nivel usuario (`~/.claude/agents/`), para usar en proyectos nuevos y existentes. Prefijo `design-` para no chocar con `impeccable-*` ni `review-*`.

| Agente | Tarea específica | Herramientas | Skills que carga |
|---|---|---|---|
| `design-brief` | Entrevista y brief: público, objetivo, contenido real, restricciones | Read, Grep, Glob, Write | `web-design` (fase 1) |
| `design-references` | Busca y resume referencias reales (awesome-design-md, Refero si hay acceso) | Read, WebSearch, WebFetch, Write | `web-design` (fase 2) |
| `design-direction` | Redacta el contrato de dirección y el `DESIGN.md` inicial de tokens | Read, Write, Glob, Grep | `web-design` (fase 3), `impeccable` |
| `design-landing` | Construye landings estáticas (Astro/Tailwind/shadcn) | Read, Write, Edit, Bash, Glob, Grep | `impeccable`, `emil-design-eng`, `modern-web-guidance` |
| `design-saas-ui` | Construye pantallas de app y dashboards (Next.js/shadcn) | Read, Write, Edit, Bash, Glob, Grep | `impeccable`, `modern-web-guidance` |
| `design-components` | Busca, adapta e instala componentes (shadcn MCP, Magic UI, Aceternity, React Bits) con reglas de accesibilidad | Read, Write, Edit, Bash, Glob, Grep | `impeccable` |
| `design-motion` | Añade movimiento con reglas de rendimiento y reduced motion | Read, Write, Edit, Bash, Glob, Grep | `emil-design-eng`, `modern-web-guidance` |
| `design-critic` | Revisa capturas contra el checklist anti-IA y el contrato. Solo lectura | Read, Glob, Grep, Bash | `web-design` (fase 5) |
| `design-audit` | Core Web Vitals, Lighthouse, WCAG 2.2 AA. Solo lectura y reporte | Read, Glob, Grep, Bash | `modern-web-guidance` |
| `design-documenter` | Registra `DESIGN.md` a partir del resultado real construido | Read, Write, Glob, Grep | `web-design` (fase 7) |

Notas de diseño de este entorno:
- **Un agente por tarea**, con permisos mínimos: los de crítica y auditoría no pueden editar.
- **Reutiliza las skills existentes** (`web-design`, `impeccable`, `emil-design-eng`, `modern-web-guidance`) en lugar de copiar su contenido. Así, al actualizar una skill, los agentes se actualizan solos.
- **Separación de roles**: quien construye (`design-landing`, `design-saas-ui`) no es quien critica (`design-critic`).

## 7. Cómo usarlo

- **Proyecto nuevo**: ejecutar `node <carpeta-del-kit>/install.mjs` en la carpeta del proyecto para instalar las skills. Los agentes `design-*` ya quedan disponibles globalmente.
- **Proyecto existente**: el mismo instalador, y después pedir una tarea concreta (por ejemplo, "rediseña el hero con `design-references` y `design-direction`").
- **Orden típico**: `design-brief` → `design-references` → `design-direction` (con aprobación) → `design-landing` o `design-saas-ui` → `design-components` / `design-motion` → `design-critic` → `design-audit` → `design-documenter`.

## 8. Riesgos y pendientes de verificar

1. **21st.dev**: precios y estado del proyecto contradictorios; revisar la advertencia de seguridad antes de usarlo en proyectos reales.
2. **Refero**: el uso en vivo requiere plan pago; confirmar antes de depender de él.
3. **`DESIGN.md`**: si es un estándar abierto o formato propio de Google Stitch. Revisar la especificación oficial.
4. **Licencias**: `frontend-design` tiene licencia contradictoria; `emil-design-eng` MIT según una fuente, confirmar en el repo.
5. **Versiones de frameworks**: confirmar en sitios oficiales antes de crear un proyecto.
6. **Conteos y estrellas** de todas las herramientas: no fiables, son de terceros.

## 9. Fuentes principales

- 21st.dev MCP: <https://21st.dev/mcp.md>, <https://21st.dev/pricing.md>, <https://help.21st.dev/ai/mcp.md>
- Refero: <https://refero.design/>, <https://doc.refero.design/mcp/business>
- awesome-design-md: <https://github.com/VoltAgent/awesome-design-md> (listado y análisis de terceros)
- Google Stitch y DESIGN.md: búsquedas de terceros (animaapp, agentdock, oflight), sin acceso a documentación oficial en esta ronda
- Impeccable: <https://github.com/pbakaus/impeccable> (vía listados de terceros)
- Anthropic frontend-design: <https://claude.com/blog/improving-frontend-design-through-skills>
- shadcn/ui MCP: <https://ui.shadcn.com/docs/mcp>
- Magic UI, Aceternity UI, React Bits: comparativas de terceros y sitios propios
- Lenis / GSAP: <https://github.com/darkroomengineering/lenis>, caso Codrops (jun 2026)
- Astro vs Next.js: comparativas de terceros y de Vercel (interesado en la parte de rendimiento)
- Claude Code subagents: <https://code.claude.com/docs/en/sub-agents>
- Emil Kowalski: <https://github.com/emilkowalski/skills>
