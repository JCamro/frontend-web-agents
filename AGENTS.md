# Reglas para cualquier modelo de IA

Estas reglas valen para Claude, Codex, OpenCode, Gemini o cualquier otro. Si tu herramienta lee otro nombre de archivo, pide que lea este.

Dónde están los archivos que se nombran aquí: dentro de un proyecto, en `.design/kit/`. En el repositorio del kit, en la raíz.

1. Lee `README.md` primero.
2. Usa `CATALOGO.md` para saber qué está instalado. No asumas que algo existe.
3. Usa `STACK.md` para elegir stack. Decide en tres capas: tokens, estilos y componentes. Los tokens van siempre como variables CSS. Los componentes salen del framework del proyecto: no asumas React ni shadcn. No cambies el stack del proyecto sin decirlo.
4. Orden de trabajo: brief, referencias, dirección, **aprobación del usuario**, construcción, crítica, documento.
5. No empieces a construir antes de que el usuario apruebe la dirección.
6. No inventes precios, testimonios, cifras, nombres ni textos. Lo que falte se marca como pendiente.
7. Quien construye no se aprueba a sí mismo. Usa `design-critic` y `design-audit` para revisar.
8. Las herramientas marcadas "Verificar" en `CATALOGO.md` se confirman antes de usarlas.
9. Los agentes son la fuente en `agents/`. Si cambias uno, cámbialo ahí y copia a la carpeta de agentes de tu herramienta.
10. Respuestas cortas. Explica solo lo necesario para decidir.
11. Si dos skills de diseño se contradicen, manda este orden: la dirección aprobada (`.design/direction.md`), luego `web-design`, luego `impeccable`, luego `frontend-design`.
12. Nunca crees cuentas, inicies sesión ni escribas claves o tokens. Si una herramienta los necesita (Refero, 21st MCP), da los pasos de `HERRAMIENTAS-EXTERNAS.md` y deja que el usuario los haga.
13. Al llamar a un agente `design-*`, respeta el modelo de su definición: no lo cambies en la llamada. Los modelos se eligen por tarea.
