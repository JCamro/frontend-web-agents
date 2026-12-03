# Herramientas externas: cómo se instalan

Qué hace el kit con cada una, qué necesita y quién la instala. Los comandos vienen de la documentación oficial de cada herramienta (revisada el 2026-12-02).

## Tres grupos

| Grupo | Qué necesita | Quién instala |
|---|---|---|
| **A. Con el instalador** | Nada | `install.mjs` (lo corre `design-installer`), según el perfil |
| **B. Bajo pedido** | Nada de cuenta, pero cambia archivos del proyecto | El agente, solo si tú lo pides |
| **C. Con cuenta o clave** | Tu cuenta, tu plan o tu clave | **Tú.** El agente te da los pasos y no toca credenciales |

## A. Con el instalador (por proyecto, según el perfil)

| Herramienta | Qué hace | Nota |
|---|---|---|
| web-design, impeccable, emil-design-eng, frontend-design | Método y craft de diseño | Ver `README.md` |
| **modern-web-guidance** (Google Chrome) | Guía de APIs web actuales (dialogs, container queries, CWV, etc.) | Se instala solo esa skill. El repo trae otra (`chrome-extensions`) que no se instala. La skill consulta su propio CLI al trabajar, así que necesita internet. |

Nota: ya tienes `modern-web-guidance` como plugin de tu cuenta de Claude. Convive con la copia del proyecto. La copia del proyecto es la que ven Codex, Gemini y las demás herramientas. Google recomienda su propio CLI (`npx modern-web-guidance@latest install`) porque se actualiza solo. Aquí se usa `npx skills`, que no se actualiza solo: `design-installer` en modo actualizar la renueva.

## B. Bajo pedido (sin cuenta)

| Herramienta | Comando | Qué hace |
|---|---|---|
| shadcn MCP (solo si el proyecto usa shadcn) | `npx shadcn@latest mcp init --client claude` | Deja al agente buscar e instalar componentes |
| React Bits | `npx shadcn@latest add @react-bits/SplitText-TS-TW` | Añade **un** componente. El sufijo elige la versión: `JS` o `TS`, y `CSS` o `TW` (Tailwind) |
| React Bits, sin shadcn | Copiar el código a mano desde su sitio (pestaña Code) | Funciona siempre, sin herramientas. `npx jsrepo@latest add https://reactbits.dev/r/<Nombre>` **no funciona** sin configurar antes jsrepo (`npx jsrepo init`, interactivo): probado, falla con "No path was provided". |

Notas verificadas el 2026-12-02: `npx shadcn@latest add @react-bits/...` pregunta si crear `components.json` y no avanza sin responder, así que en un proyecto sin shadcn hay que correr antes `npx shadcn@latest init` (interactivo). Los comandos de React Bits necesitan, por tanto, un paso interactivo previo.
| Magic UI, Aceternity UI y otros registros de shadcn | Según su documentación | Un componente a la vez, con `design-components` |

- React Bits no se instala completo: se añade componente por componente cuando hace falta.
- Licencia de React Bits: MIT + Commons Clause. Puedes usarlo en proyectos comerciales, pero no revenderlo.

## C. Con cuenta o clave (los instalas tú)

El agente nunca crea cuentas, ni escribe claves, ni inicia sesión por ti.

### Refero

- **Necesita**: un plan de pago de Refero (Pro, Team o Lifetime) e iniciar sesión en el navegador la primera vez.
- **Claude Code, con plugin** (queda a nivel de cuenta):
  ```text
  /plugin marketplace add referodesign/refero_skill
  /plugin install refero@refero
  ```
- **Por proyecto, sin plugin**:
  ```powershell
  claude mcp add --scope project --transport http refero https://api.refero.design/mcp
  ```
  La primera vez que el agente lo use, se abre el navegador para iniciar sesión.
- La página "Business" de Refero (mínimo de $2.000) es para empresas que integran Refero en su propio producto. No es la ruta de un usuario individual.

### 21st MCP (antes Magic MCP)

- **Necesita**: cuenta en 21st.dev y una clave de API (`21st.dev/settings/api-keys`). Generar componentes pide además tener la IA activada en la cuenta.
- **Instalar**: su CLI oficial (`@21st-dev/cli`) escribe la configuración con `init --client claude --write`. Revisa su documentación para el comando exacto de tu versión: `https://help.21st.dev/ai/mcp.md`.
- **Advertencia**: una review reportó que el proyecto está estancado y que hay una advertencia de seguridad sin respuesta. Úsalo solo para prototipos y revisa qué ejecuta antes de dar acceso a tu proyecto.

## Sin instalación

| Herramienta | Cómo se usa |
|---|---|
| awesome-design-md | `design-references` lo consulta en internet |
| tweakcn | Herramienta web: ajustas el tema y copias las variables CSS |
| Galerías (Awwwards, Recent, Siteinspire, Httpster, Codrops) | Se consultan en el navegador |

## Todavía no incluido

Google Stitch y Figma MCP requieren cuenta y no los verifiqué en esta ronda. Si los quieres, se agregan al grupo C.

## Regla de seguridad

Antes de instalar un MCP o un plugin, revisa qué código ejecuta. Una fuente reporta riesgos de cadena de suministro en paquetes MCP. Prefiere instalarlos por proyecto (`--scope project`) y no a nivel de cuenta.
