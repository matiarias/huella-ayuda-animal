# Huella — instrucciones de proyecto

## Producto

- Huella centraliza casos de ayuda animal, comenzando por San Juan, Argentina.
- El MVP actual prioriza **Ayudar**: descubrir, publicar, copiar alias, compartir, actualizar, cerrar y moderar casos.
- No agregar pagos integrados, montos recaudados, Adoptar, Alertas, chat, social features ni app nativa sin una decisión explícita.
- Usar español argentino, ARS y lenguaje humano; no prometer que Huella verifica un caso o una transferencia.

## Arquitectura y datos

- Mantener un solo proyecto TypeScript con App Router y un modular monolith; no crear un backend separado.
- Las páginas públicas deben ser server-first, indexables y compartibles. Usar componentes cliente sólo para interacción.
- Supabase será la fuente de datos productiva; aplicar RLS desde la primera migración y separar datos públicos, privados y administrativos.
- Nunca exponer email, teléfono, tokens, secretos, documentos privados ni claves de servicio al cliente.
- El alias y titular sólo se publican con consentimiento. Cualquier cambio de destino de ayuda debe volver a revisión.

## UX y calidad

- Diseñar mobile-first, una acción principal por pantalla, contraste AA, foco visible, labels y textos de error claros.
- Mantener fotografía e información estructurada; la urgencia usa coral sólo como estado, no como decoración.
- Conservar los estados: `draft`, `pending`, `published`, `rejected`, `closed`, `suspended`.
- Validar datos de entrada en servidor y cliente; no confiar en valores del navegador.
- Para cambios visuales, consultar `.agents/skills/frontend-design/SKILL.md`: mantener una dirección visual deliberada, jerarquía clara y texto funcional. Revisar en móvil y escritorio antes de cerrar el trabajo.
- Al escribir, revisar o refactorizar React/Next.js, consultar `.agents/skills/vercel-react-best-practices/SKILL.md`: priorizar estado seguro, límites client mínimos y `localStorage` versionado y tolerante a fallos; no introducir optimizaciones sin evidencia.

## Flujo de trabajo

- Antes de modificar una funcionalidad, revisar `docs/UX_SPEC.md` y `docs/IMPLEMENTATION.md` cuando sean relevantes.
- Preservar el sistema visual y los componentes existentes; evitar dependencias nuevas si no aportan valor claro.
- Al finalizar cambios, ejecutar build, TypeScript y lint. Agregar pruebas al incorporar lógica de dominio o persistencia.
- `CLAUDE.md` importa este archivo: actualizar siempre este archivo, no duplicar instrucciones.
- Las skills locales del repositorio viven en `.agents/skills/`; `skills-lock.json` registra su procedencia. No modificar una skill instalada salvo una actualización explícita.
