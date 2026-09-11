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

## Verificación

```bash
npm run build
npx tsc --noEmit
npm run lint
```

