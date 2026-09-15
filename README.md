# Huella — prototipo de ayuda animal

Aplicación web mobile-first para dar visibilidad a animales que necesitan ayuda en San Juan, Argentina.

Esta primera versión implementa el pilar **Ayudar**. Permite explorar casos, copiar un alias externo, compartir, recorrer la publicación de una campaña, administrar casos y simular su moderación.

## Ejecutar localmente

Requiere Node.js 22 o posterior.

```bash
npm ci
npm run dev
```

Abrir `http://localhost:5173`.

## Rutas del prototipo

- `/`: feed y filtros.
- `/casos/lola-necesita-una-cirugia`: detalle, alias, sharing y reporte.
- `/registro`: acceso con Google o email/contraseña simulado.
- `/publicar`: formulario por pasos y borrador local.
- `/mis-casos`: estados, actualizaciones y cierre.
- `/moderacion`: primera revisión, correcciones y rechazo.

## Estado de las integraciones

La interfaz usa datos ficticios. Autenticación, OTP, uploads y persistencia están simulados para poder validar la experiencia sin credenciales externas. La migración inicial para Supabase se encuentra en `supabase/migrations/0001_initial.sql`.

No existe integración con Mercado Pago y no se muestran montos recaudados. Las transferencias por alias ocurren fuera de la plataforma.

## Documentación

- `docs/UX_SPEC.md`: recorridos, estados, campos, exploración visual e hipótesis.
- `docs/IMPLEMENTATION.md`: pasos para conectar Supabase y habilitar datos reales.

## Skills locales

Las instrucciones reutilizables para agentes viven en `.agents/skills/` y se versionan junto con el proyecto. `frontend-design`, de Anthropic, se usa para revisar o modificar UI: requiere una dirección visual intencional, jerarquía legible, copy funcional y control en móvil y escritorio. `vercel-react-best-practices`, de Vercel Labs, guía los cambios de React/Next.js: estado consistente, persistencia local tolerante a fallos, límites de cliente mínimos y optimizaciones sólo cuando estén justificadas.

La procedencia y versión instalada quedan registradas en `skills-lock.json`. Las reglas del producto continúan centralizadas en `AGENTS.md`; `CLAUDE.md` las importa, sin duplicarlas.

## Revisión de interfaz

La revisión inicial de UI cubrió portada, publicación, registro, detalle y moderación en móvil y escritorio. Se corrigieron la acción redundante de portada, la jerarquía de publicación en la navegación móvil, el exceso de barras fijas en el detalle y rótulos tipográficos que no aportaban jerarquía.

## Verificación

```bash
npm run build
npx tsc --noEmit
npm run lint
```
