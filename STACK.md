# Stack recomendado

## Idea central: la decisión tiene tres capas

"CSS propio o Tailwind + shadcn" mezcla tres cosas distintas. Se deciden por separado.

| Capa | Qué es | ¿Sirve en cualquier tecnología? |
|---|---|---|
| 1. Tokens | Colores, tipografía, espaciado como variables CSS | **Sí, siempre** |
| 2. Estilos | Cómo escribes el CSS: a mano o con Tailwind | Tailwind sí, pero necesita un paso de build |
| 3. Componentes | Botones, diálogos, tablas ya hechos | **No.** Cada framework tiene los suyos |

shadcn/ui es solo la capa 3, y solo para React. Eso lo hace la opción **menos global**.

## Límites de cada opción

| | CSS propio | Tailwind v4 | shadcn/ui |
|---|---|---|---|
| Funciona sin build | Sí | No (Vite, PostCSS o CLI) | No |
| Funciona en cualquier framework | Sí | Sí, con un bundler | **Solo React** (hay ports, ver abajo) |
| Navegadores | Los que tú elijas | Chrome 111, Safari 16.4, Firefox 128 o más nuevos | Igual que Tailwind |
| Componentes listos | No, los haces tú | No | Sí |
| Herramientas de IA (shadcn MCP, 21st, Magic UI, Aceternity) | No encajan | Encajan | Encajan |
| Costo principal | Más trabajo por componente y disciplina | Clases largas y aprender las utilidades | Tú mantienes el código copiado. Migración si ya tienes CSS |

Notas:
- Los navegadores mínimos de Tailwind v4 vienen de su documentación oficial. Si necesitas navegadores más viejos, es una razón para CSS propio.
- Las herramientas de IA con Tailwind son una excepción: **React Bits** funciona sin Tailwind.

## Componentes según tu tecnología

| Tecnología | Opción de componentes | Nota |
|---|---|---|
| React / Next.js | shadcn/ui (+ su MCP oficial) | La más usada |
| Vue / Nuxt | shadcn-vue (sobre Reka UI) | Port de la comunidad |
| Svelte / SvelteKit | shadcn-svelte | Port de la comunidad |
| Angular | spartan/ui | Thoughtworks lo pone en "Assess": pruébalo antes de adoptarlo |
| Astro | Islas del framework que elijas | Astro no trae componentes propios |
| HTML sin framework, o varios frameworks | Web Awesome (Web Components, sucesor de Shoelace) | Funciona en React, Vue, Angular y JS puro |
| Cualquiera, con tu propio estilo | Ark UI (sin estilos) | Soporta React, Solid, Vue y Svelte |

## Regla del kit (adoptada el 2026-12-02)

1. **Siempre**: tokens como variables CSS, escritos en `DESIGN.md`. Es gratis, funciona en cualquier tecnología y es lo que los agentes leen. Si necesitas intercambiarlos entre herramientas, el formato DTCG (versión estable 2025.10) existe, pero no está en la vía de estándares del W3C.
2. **Proyecto nuevo con bundler**: Tailwind v4 + los componentes de tu framework (tabla de arriba).
3. **Proyecto que ya tiene CSS propio**: no migres de golpe. Primero tokens. Luego Tailwind solo en módulos nuevos. Migra el resto si la UI crece.
4. **Quédate con CSS propio si**: el sitio es pequeño, no tiene build, debe funcionar en navegadores viejos, o casi no vas a agregar UI nueva.

## Dos caminos según el tipo de proyecto

- **Landing pública que necesita Google**: Astro, con islas del framework que prefieras. Genera HTML estático y funciona en GitHub Pages.
- **App con login (panel, SaaS interno)**: el framework que ya uses. Google no importa, así que una SPA basta.
- **Alternativa**: Next.js cubre ambos casos en uno. Pesa más y cambia cómo se despliega.

## Lo que no pude verificar

- Si hay guía oficial de Tailwind para Angular. Sí existe el camino general (plugin de Vite, PostCSS o CLI).
- Si Tailwind convive bien con CSS existente usando `@layer`. Una fuente lo sugiere, pero no encontré documentación oficial.
- Estado actual de mantenimiento de shadcn-vue, shadcn-svelte y spartan/ui.
- Versiones actuales de Astro, Tailwind y shadcn. Confírmalas antes de instalar.

## Fuentes

- [Tailwind: compatibilidad de navegadores](https://tailwindcss.com/docs/compatibility)
- [Tailwind: variables de tema (`@theme`)](https://tailwindcss.com/docs/theme)
- [Tailwind: guías por framework](https://tailwindcss.com/docs/installation/framework-guides)
- [spartan/ui en Thoughtworks Radar](https://www.thoughtworks.com/radar/languages-and-frameworks/spartan-ui)
- [shadcn-svelte](https://shadcn-svelte.com/docs/about)
- [Web Awesome vs Lit (OpenReplay)](https://blog.openreplay.com/framework-agnostic-ui-web-awesome/)
- [Ark UI](https://github.com/chakra-ui/ark)
- [Design Tokens (DTCG) 2025.10](https://www.designtokens.org/tr/2025.10/)
