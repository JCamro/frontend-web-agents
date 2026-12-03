# Catálogo de herramientas

Última revisión: 2026-12-02. Lo mantiene el agente `design-updater`.

Estado:
- **Activo**: ya funciona en tu equipo.
- **No instalado**: existe, pero no lo tienes.
- **Verificar**: las fuentes se contradicen. Confirma en el sitio oficial antes de usarlo.

## 1. Método y skills

| Herramienta | Para qué sirve | Estado | Nota |
|---|---|---|---|
| web-design (este repo) | Flujo completo: brief, referencias, dirección, build, crítica, documento | Activo en proyectos que corran `install.mjs` | Es nuestro. Fuente: `skills/web-design/` |
| impeccable 4.13.0 (Paul Bakaus) | Craft, auditoría y pulido. Evita el diseño genérico de IA | Se instala por proyecto (ya no es global) | Lo instala `design-installer` sin hooks, con sus agentes `impeccable-*` en `.claude/agents/`. La copia global 4.6.0 estaba desactualizada y se borró. |
| emil-design-eng (Emil Kowalski) | Reglas de animación: easing, duración, reduced motion | Activo solo donde corrió el instalador | Licencia MIT según una fuente |
| modern-web-guidance (Google Chrome) | APIs web actuales y buenas prácticas (dialogs, container queries, CWV...) | Opcional: perfil `full` o `--add modern-web-guidance` | También está como plugin de tu cuenta de Claude. La copia del proyecto sirve a las otras herramientas. Son ~200 archivos por carpeta. |
| frontend-design (Anthropic) | Guía para dar una dirección estética distintiva: tipografía, jerarquía, evitar lo genérico | Se instala por proyecto con `install.mjs` | Apache-2.0, verificado en el repo `anthropics/skills`. Se solapa en propósito con Impeccable, pero es una skill aparte (Impeccable 4.13.0 no la incluye). Funciona en Claude y en otras herramientas. |
| web-design-guidelines (Vercel Labs) | Checklist de revisión de UI y accesibilidad | No instalado | Repo oficial: `vercel-labs/agent-skills`. Útil como control final. |

## 2. Componentes

| Herramienta | Para qué sirve | Estado | Nota |
|---|---|---|---|
| shadcn/ui + su MCP oficial | Componentes base que copias a tu proyecto | No instalado | Necesita Tailwind. El MCP busca e instala desde el editor. |
| Flowbite | Componentes con licencia MIT, sirve con varios frameworks | No instalado | Necesita Tailwind |
| shadcn-vue | shadcn para Vue y Nuxt, sobre Reka UI | No instalado | Port de la comunidad. Verificar mantenimiento. |
| shadcn-svelte | shadcn para Svelte y SvelteKit | No instalado | Port de la comunidad. Verificar mantenimiento. |
| spartan/ui | Enfoque shadcn para Angular | No instalado | Thoughtworks Radar: "Assess". Probar antes de adoptar. |
| Web Awesome (sucesor de Shoelace) | Componentes con estilo hechos con Web Components. Sirven en React, Vue, Angular y JS puro | No instalado | Shoelace quedó descontinuado. Verificar licencia y plan antes de usar. |
| Ark UI | Componentes sin estilos para React, Solid, Vue y Svelte | No instalado | Tú pones el estilo. No lista Angular. |
| 21st.dev / 21st MCP (antes Magic MCP) | Busca y genera componentes | No instalado (lo instalas tú) | Pide tu cuenta y una clave de API. Buscar es gratis. Generar pide plan de pago. Verificar: el proyecto se ha reportado como estancado, con una advertencia de seguridad sin respuesta. |

## 3. Efectos animados

| Herramienta | Para qué sirve | Estado | Nota |
|---|---|---|---|
| **React Bits** | Efectos hechos con CSS, GSAP o Three.js. Copias el código | Se añade por componente, bajo pedido | Funciona sin Tailwind. Se añade un componente a la vez: con shadcn CLI (necesita `components.json`) o copiando el código a mano. jsrepo exige una configuración interactiva previa. Licencia MIT + Commons Clause: puedes usarlo en proyectos comerciales, pero no revenderlo. **Recomendado para tu caso.** |
| Magic UI | Componentes animados reutilizables | No instalado | Necesita Tailwind. MIT. |
| Aceternity UI | Efectos llamativos para heros | No instalado | Necesita Tailwind. Muy "de landing". Úsalo con moderación. |
| Cult UI, Motion Primitives, Kokonut UI, Animate UI | Alternativas con componentes animados para shadcn | Verificar | Los conteos de componentes se contradicen. Animate UI ha tenido cambios de dueño. |

## 4. Tema y tokens

| Herramienta | Para qué sirve | Estado | Nota |
|---|---|---|---|
| tweakcn | Editor visual que exporta colores y tipografía como variables CSS | No instalado | Compatible con Tailwind v4 y shadcn. Código abierto. |
| DESIGN.md (formato de Google Stitch) | Archivo de reglas de diseño que los agentes leen | No instalado | Verificar si es estándar abierto. Hay dudas. |
| Variables CSS (`:root`) | Tokens que funcionan en cualquier tecnología | Disponible | Base recomendada. Ver `STACK.md`. |
| DTCG (Design Tokens) | Formato JSON para intercambiar tokens entre herramientas | Verificar | Versión estable 2025.10. No está en la vía de estándares del W3C. |

## 5. Diseño a código

| Herramienta | Para qué sirve | Estado | Nota |
|---|---|---|---|
| Google Stitch | Genera pantallas desde texto y exporta DESIGN.md | No instalado | Tiene MCP. Úsalo para explorar antes de programar. |
| Figma MCP | Lleva diseños de Figma a código | No instalado | Úsalo si el diseño ya existe en Figma. |
| v0, Lovable, Bolt | Prototipos completos | No instalado | Sirven para prototipar. No se integran bien componente por componente. |

## 6. Referencias visuales

| Herramienta | Para qué sirve | Estado | Nota |
|---|---|---|---|
| Refero | Pantallas reales de web y iOS. Tiene MCP | No instalado (lo instalas tú) | Pide plan de pago (Pro, Team o Lifetime) e iniciar sesión tú. Ver `HERRAMIENTAS-EXTERNAS.md`. |
| Mobbin | Patrones y flujos de apps reales | No instalado | Planes de pago. Verificar. |
| awesome-design-md (VoltAgent) | Archivos DESIGN.md de sitios conocidos | No instalado | Gratis. Buen catálogo de tokens. |
| Awwwards | Galería de sitios premiados | Gratis para ver | Muy buena para inspiración de landings |
| Recent (antes Godly) | Galería de sitios | Gratis | El dominio antiguo redirige aquí |
| Siteinspire | Galería filtrable por estilo y tipo | Gratis | |
| Httpster | Galería de tipografía y minimalismo | Gratis | |
| Codrops | Tutoriales y demos de CSS y animación | Gratis | Muy útil para motion |

## 7. Movimiento

| Herramienta | Para qué sirve | Estado | Nota |
|---|---|---|---|
| Motion | Animación en React: estados, entradas, micro-interacciones | No instalado | MIT. **Recomendado por defecto.** |
| GSAP + ScrollTrigger | Timelines y scroll complejo | No instalado | Añádelo solo si Motion no alcanza |
| Lenis | Scroll suave | No instalado | En móvil puede dar problemas. Desactívalo ahí. |

## 8. Verificación

| Herramienta | Para qué sirve | Estado | Nota |
|---|---|---|---|
| Playwright | Capturas de pantalla en 375, 768 y 1440 px | Verificar | Lo usa web-design |
| Lighthouse | Rendimiento y accesibilidad | Disponible en Chrome | Lo usa el agente `design-audit` |
| context7 (MCP) | Documentación actualizada de librerías | Verificar | |

## Qué no hacer
- No instales todo. Cada herramienta agrega contexto y puede chocar con otra.
- No tomes las estrellas ni los conteos como criterio de decisión.
- Antes de instalar un MCP, revisa qué código ejecuta. Una fuente reporta riesgos en paquetes MCP.
