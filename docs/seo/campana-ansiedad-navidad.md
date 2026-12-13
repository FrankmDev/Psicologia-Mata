# Campaña editorial: ansiedad en Navidad

## Estado y destino

- Artículo preparado: `/blog/ansiedad-en-navidad/` (`pending`, noindex y fuera del sitemap).
- Destino comercial previsto: `/servicios/ansiedad-cordoba/` (también pendiente de revisión profesional).
- Recurso visual disponible: `src/assets/estres.avif`, reutilizado como imagen ilustrativa. La licencia de los recursos gráficos del repositorio sigue pendiente de verificación.
- Los documentos `para-paco-publicar-ansiedad.zip` y `kit-ansiedad-navidad.md` no estaban disponibles en el repositorio ni en la carpeta de proyectos durante esta intervención. El artículo integrado es un borrador provisional basado en el encargo; no se ha podido comparar con el original.

No enviar tráfico a la landing ni publicar el artículo hasta que la profesional haya revisado ambos contenidos. Si se aprueba el artículo antes que la landing, no se mostrará el enlace comercial específico: el template lo habilita automáticamente cuando ambas piezas constan como aprobadas.

## Google Business Profile

**Texto propuesto**

En Navidad no todo el mundo se siente alegre. Los compromisos, la presión familiar, el duelo o la soledad pueden hacer que estas fechas resulten difíciles. En este artículo encontrarás ideas para reconocer lo que necesitas, poner límites y saber cuándo pedir apoyo psicológico. No hace falta esperar a estar al límite para consultar.

**CTA:** Más información
**URL:** `https://matacalapsicologia.es/blog/ansiedad-en-navidad/?utm_source=google&utm_medium=organic&utm_campaign=ansiedad_navidad&utm_content=gbp_post`

Publicar como actualización informativa cuando el artículo y la imagen tengan aprobación profesional y licencia confirmada. Revisar la interfaz y las políticas vigentes de Google Business Profile al publicar; este documento no presupone alcance, elegibilidad ni rendimiento.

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
3. En `src/data/editorialPosts.ts`, cambiar únicamente `reviewStatus: 'pending'` por `'approved'` para el artículo aprobado. Añadir autoría/fechas solo cuando se confirmen y respetar el procedimiento del modelo editorial.
4. En `src/data/serviceLandings.ts`, cambiar el estado de la landing aprobada. El build retirará su aviso, permitirá enlaces públicos y la incluirá en sitemap. Al estar aprobado también el artículo, el template añade el enlace contextual hacia la landing.
5. Ejecutar `npm run build`, `npm run check:seo` y `npm test`; revisar HTML generado y sitemap antes de desplegar.
