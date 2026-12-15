# Campaña editorial: ansiedad en Navidad

## Estado y destino (actualizado 15/12/2026)

- **Aprobado y publicado.** María Ángeles Mata Cala aprobó el contenido de la landing y del artículo (confirmado por el responsable técnico, 15/12/2026).
- Landing comercial: `/servicios/ansiedad-cordoba/` (`approved`, página propia en `src/pages/servicios/ansiedad-cordoba.astro`, contenido de `contenido-original.md`). CTA WhatsApp, llamada y email; FAQ + Service + Breadcrumb en schema.
- `/terapia-individual-ansiedad-cordoba/` (URL propuesta en el paquete para Paco y en el texto de GBP) redirige con 308 a la landing para no tener dos URLs comerciales compitiendo.
- Artículo: `/blog/ansiedad-en-navidad/` (`approved`, 15/12/2026), texto del kit «Ansiedad en Navidad», enlazado a la landing y al artículo de ansiedad persistente.
- Enlaces internos a la landing: Inicio (bloque de servicios), Servicios (#individual), Sobre mí, y artículos de ansiedad persistente, gestión de la ansiedad y autoestima.
- Los CTA llevan `data-analytics` (`contact_whatsapp_click`, `contact_phone_click`, `contact_email_click`) según `docs/analytics.md`; no hay proveedor de analítica instalado, así que aún no se miden.
- Pendiente fuera de la web: pedir a El Diario de Andalucía que corrija «Rodríguez Sánchez, 22» por el número 9.

## Google Business Profile

**Texto propuesto**

En Navidad no todo el mundo se siente alegre. Los compromisos, la presión familiar, el duelo o la soledad pueden hacer que estas fechas resulten difíciles. En este artículo encontrarás ideas para reconocer lo que necesitas, poner límites y saber cuándo pedir apoyo psicológico. No hace falta esperar a estar al límite para consultar.

**CTA:** Más información
**URL:** `https://matacalapsicologia.es/blog/ansiedad-en-navidad/?utm_source=google&utm_medium=organic&utm_campaign=ansiedad_navidad&utm_content=gbp_post`

Publicar como actualización informativa cuando el artículo y la imagen tengan aprobación profesional y licencia confirmada. Revisar la interfaz y las políticas vigentes de Google Business Profile al publicar; este documento no presupone alcance, elegibilidad ni rendimiento.

El texto de publicación del kit se conserva como propuesta, no como copy aprobado. Antes de usarlo, confirmar con la profesional las afirmaciones sobre síntomas, herramientas, modalidad, duración y contacto, y adaptar el botón/enlace a las opciones disponibles en la ficha. No se ha publicado en Google Business Profile ni en redes.

## Versiones para redes

**Instagram**

Las fiestas pueden traer emociones distintas: presión, cansancio, duelo o ganas de estar a solas. No tienes que cumplir con una idea de cómo «deberías» sentirte. En el artículo compartimos algunas formas de cuidar tus límites y pedir apoyo si lo necesitas.

Lee la guía desde el enlace del perfil.
#SaludMental #Ansiedad #Autocuidado

**Facebook**

La Navidad puede remover preocupaciones, recuerdos y tensiones familiares. Si estas fechas te están costando, puedes revisar qué necesitas, elegir qué compromisos aceptar y buscar apoyo sin esperar a una crisis. Hemos preparado una guía general sobre ansiedad en Navidad y cuándo puede ser útil consultar:

https://matacalapsicologia.es/blog/ansiedad-en-navidad/

**WhatsApp**

He preparado una guía general sobre ansiedad y malestar en Navidad, con ideas para poner límites y saber cuándo pedir apoyo:

https://matacalapsicologia.es/blog/ansiedad-en-navidad/

Compartir solo tras aprobación. No pedir a las personas que envíen síntomas o información clínica por redes o mensajería; no incluir datos personales ni información sanitaria en UTM.

## Medición y seguimiento

- UTM propuesto: `utm_source=google&utm_medium=organic&utm_campaign=ansiedad_navidad&utm_content=gbp_post`.
- No se ha añadido analítica ni evento de seguimiento. La medición futura debe respetar el consentimiento y no enviar datos de salud, mensajes ni identificadores.
- Sin acceso a Search Console ni GBP, no hay consultas, impresiones, clics, CTR, posiciones ni rendimiento del perfil que reportar.
- Tras publicar y desplegar con autorización: comprobar respuesta HTTP 200, canonical, `index, follow`, sitemap y CTA; solicitar indexación en Search Console si está disponible y monitorizar impresiones/clics por URL sin inferir citas confirmadas.

## Activación editorial segura

1. Facilitar y comparar los documentos originales con el borrador integrado.
2. María Ángeles revisa y aprueba por separado landing y artículo; confirmar tarifa, duración, modalidades y afirmaciones profesionales.
3. En `src/data/editorialPosts.ts` y `src/data/serviceLandings.ts`, mantener `reviewStatus: 'pending'` hasta contar con aprobación verificable. Añadir autoría/fechas solo cuando se confirmen.
4. Activar CTA o enlace contextual a la landing únicamente cuando la pieza y su destino tengan aprobación profesional.
5. Ejecutar `npm run build`, `npm run check:seo` y `npm test`; revisar HTML generado y sitemap antes de desplegar.
