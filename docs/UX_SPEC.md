# Especificación UX del prototipo Ayudar

## Objetivo

Validar, antes de integrar pagos, que una persona pueda descubrir un caso, comprenderlo, copiar un alias y compartirlo; y que cualquier persona pueda publicar un caso sin atravesar un registro complejo.

## Personas y recorridos

### Visitante

`Feed → filtros → detalle → revisar responsable y titular → copiar alias → transferir fuera de Huella → compartir`

Puede explorar sin cuenta. En menos de diez segundos el detalle debe responder qué pasó, qué se necesita, cuánto, dónde, quién publica y a nombre de quién está el alias.

### Publicador

`Registro → borrador → datos del animal → necesidad → alias → teléfono → preview → revisión → publicación → actualización → cierre`

El teléfono se solicita al publicar, no al explorar ni al comenzar un borrador. Los borradores se conservan ante interrupciones.

### Moderador

`Cola → revisar contenido y señales → abrir preview → aprobar / pedir cambios / rechazar → auditar`

La primera publicación siempre se revisa. Aprobar significa que el contenido y el contacto fueron revisados, no que Huella garantice la autenticidad del caso.

## Navegación

- Mobile: barra inferior con Ayudar, Publicar y Mis casos.
- Desktop: navegación superior y CTA persistente de publicación.
- Moderación: acceso separado y no protagonista.
- Cada caso conserva una URL pública estable.

## Campos

| Dato | Obligatorio | Visibilidad |
| --- | --- | --- |
| Título, historia, especie, categoría, urgencia | Sí | Pública |
| Foto principal | Sí en producción | Pública |
| Localidad/zona aproximada | Sí | Pública |
| Objetivo estimado | Sí | Pública |
| Alias y titular | Sí | Pública con consentimiento |
| Email y teléfono | Sí para publicar | Privada |
| Documentación adicional | Opcional | Privada por defecto |

No se recopila ubicación exacta. No se muestra monto recaudado, progreso ni donaciones confirmadas.

## Estados y transiciones

`borrador → pendiente → publicado → cerrado`

- `pendiente → rechazado`: requiere motivo y permite corregir y reenviar.
- `publicado → pendiente`: cuando cambia el alias, el titular u otro dato económico.
- `publicado → suspendido`: moderación por riesgo o reporte.
- `suspendido → publicado/cerrado`: sólo moderación.
- Los estados terminales conservan historial; no se borran para ocultar decisiones.

## Exploración visual

Se compararon tres direcciones sobre feed, card, detalle, CTA y formulario.

| Dirección | Claridad | Confianza | Emoción | Accesibilidad | Implementación | Mobile |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Cálida comunitaria | 4 | 3 | 5 | 4 | 4 | 4 |
| Sobria institucional | 4 | 5 | 2 | 5 | 5 | 4 |
| Consumer moderna | 5 | 4 | 4 | 5 | 4 | 5 |

Se seleccionó **consumer moderna**: azul petróleo para confianza, coral sólo para urgencia, fotografías protagonistas, titulares compactos y superficies claras. Conserva humanidad sin parecer infantil ni institucional.

## Estados de experiencia

- Loading: skeletons que conservan la composición.
- Vacío: explica por qué no hay resultados y permite limpiar filtros.
- Error recuperable: conserva los datos y ofrece reintento.
- Sin conexión: conserva el borrador local hasta poder sincronizar.
- Sesión vencida: vuelve al acceso y retorna al mismo paso.
- Rechazo: muestra motivo y acción para corregir.
- Suspensión: retira la campaña del feed y explica al autor cómo apelar.

## Hipótesis pendientes de validación

- Las personas comprenden “contacto confirmado” sin interpretarlo como garantía del caso.
- El formulario puede completarse en menos de cinco minutos con fotos preparadas.
- Mostrar titular junto al alias aumenta confianza.
- La revisión de la primera publicación no genera abandono excesivo.
- Los filtros actuales reflejan cómo la comunidad busca casos.

