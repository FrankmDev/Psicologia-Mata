# Campaña editorial: ansiedad en Navidad

## Estado y destino

- Artículo preparado: `/blog/ansiedad-en-navidad/` (`pending`, indexable y en sitemap por instrucción expresa; mantiene el aviso editorial y sin CTA comercial propio).
- Destino comercial previsto: `/servicios/ansiedad-cordoba/` (también pendiente de revisión profesional).
- Recurso visual disponible: `src/assets/estres.avif`, reutilizado como imagen ilustrativa. La licencia de los recursos gráficos del repositorio sigue pendiente de verificación.
- En una revisión posterior se localizó el ZIP ya descomprimido en Descargas (`para-paco-publicar-ansiedad/`) y se comparó `contenido-original.md`, el README y la página Astro con el artículo actual y el kit compartido por la usuaria. El archivo `kit-ansiedad-navidad.md` no apareció como fichero independiente; se revisó el texto pegado en la conversación.
- El README del paquete afirma que el contenido está aprobado por María Ángeles; esa afirmación dentro del propio paquete no constituye aquí una aprobación profesional verificable. Se conserva `reviewStatus: 'pending'` hasta confirmarla.
- El ZIP propone `/terapia-individual-ansiedad-cordoba/`, una segunda URL comercial que no se incorpora: la URL comercial prevista sigue siendo `/servicios/ansiedad-cordoba/`. Tampoco se importan como hechos públicos sus afirmaciones de enfoque, frecuencia semanal, horario o servicios sin confirmación.
- El artículo provisional se afinó con el título y la descripción propuestos en el kit, algunas pautas prácticas expresadas como opciones y una nota de seguridad. Es indexable y figura en el sitemap; mantiene `reviewStatus: 'pending'`, no declara autoría ni fecha de publicación y no enlaza comercialmente a la landing pendiente.

No publicar en redes ni activar el enlace comercial a la landing hasta que la profesional haya revisado ambos contenidos. La indexación técnica de la página no significa que exista aprobación clínica.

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
