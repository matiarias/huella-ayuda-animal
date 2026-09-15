# Implementación por verticales

## Estado actual

El repositorio contiene el prototipo navegable de la Tanda 1 con datos ficticios, rutas públicas, formulario con borrador local, dashboard y moderación. Para permitir pruebas de recorrido, el acceso y la publicación usan datos locales versionados en el navegador: no crean cuentas reales ni envían datos fuera del dispositivo. Google, email/contraseña, OTP, publicación y revisión reales siguen simulados hasta configurar los servicios externos.

## Siguiente vertical: persistencia y autenticación

1. Crear el proyecto Supabase y registrar variables por entorno.
2. Ejecutar `supabase/migrations/0001_initial.sql`.
3. Configurar Google OAuth, email/contraseña y SMTP transaccional.
4. Activar proveedor SMS, Turnstile y rate limits.
5. Reemplazar datos ficticios y `localStorage` por repositorios server-side.
6. Crear buckets separados para imágenes públicas y evidencia privada.
7. Conectar la cola de moderación y audit log.

## Variables previstas

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (sólo servidor)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY` (sólo servidor)

El prototipo no incluye ni necesita secretos para ejecutarse.

## Criterio para habilitar datos reales

- RLS probada por rol y estado.
- Teléfonos y emails ausentes de payloads públicos.
- Uploads restringidos por ownership, MIME y tamaño.
- Cambios de alias vuelven a revisión.
- Moderadores utilizan MFA.
- Términos, privacidad y consentimiento de publicación disponibles.
