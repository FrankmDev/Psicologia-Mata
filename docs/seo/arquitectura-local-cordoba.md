# Arquitectura SEO local: Córdoba

**Preparado:** 5 de noviembre de 2026  
**Ámbito:** seis páginas de servicio y seis contenidos prioritarios (cinco borradores nuevos y una URL existente ampliada).

## Criterio y límites de la investigación

No hay datos de Google Search Console disponibles para este trabajo. Por tanto, las prioridades que siguen son cualitativas y se basan en el encaje con los servicios publicados, la intención de búsqueda aparente y una revisión competitiva limitada. No se atribuyen volúmenes, posiciones, tráfico ni dificultad numérica a ninguna consulta.

La muestra competitiva consultada el 5 de noviembre de 2026 se limita a páginas relacionadas con neuropsicología y estimulación cognitiva en Córdoba:

- [Ítaca Psicología — Neuropsicología en adultos](https://itacapsicologia.es/neuropsicologia-adultos)
- [Centro Salud Mental CSM — Estimulación cognitiva en Córdoba](https://centrosaludmental.com/servicios/estimulacion-cognitiva-cordoba)

Es una referencia temática, no un censo de competidores ni una comparación de posiciones. Para verificar colegiación se enlaza al [directorio del COPAO](https://www.copao.com/).

## Páginas de servicio y grupos de intención

| Grupo | Consulta principal y variantes | Intención | URL objetivo | Enlaces de apoyo |
|---|---|---|---|---|
| Terapia individual local | psicóloga en Córdoba; terapia individual Córdoba; psicóloga online | Comercial local / comparar opciones | `/servicios/terapia-individual/` | `/servicios/`, `/blog/cuando-ir-al-psicologo/`, `/blog/beneficios-terapia-individual/` |
| Ansiedad | psicóloga para ansiedad en Córdoba; terapia para ansiedad Córdoba | Comercial local, con necesidad informativa previa | `/servicios/ansiedad-cordoba/` | `/blog/ansiedad-persistente-tratamiento-psicologico/`, `/blog/gestion-ansiedad/`, terapia individual |
| Pareja | terapia de pareja Córdoba; psicóloga de pareja; terapia de pareja online | Comercial local / evaluación de encaje | `/servicios/terapia-pareja-cordoba/` | `/blog/terapia-de-pareja-cuando-empezar/`, `/blog/comunicacion-pareja/` |
| Personas mayores | psicología para personas mayores Córdoba; psicóloga geriátrica Córdoba | Comercial local / orientación familiar | `/servicios/psicologia-personas-mayores/` | Evaluación, estimulación cognitiva y contenidos de memoria cuando reciban aprobación |
| Estimulación cognitiva | estimulación cognitiva a domicilio Córdoba; estimulación cognitiva personas mayores | Comercial local / conocer modalidad y alcance | `/servicios/estimulacion-cognitiva/` | Evaluación neuropsicológica y artículo de estimulación a domicilio, tras aprobación |
| Evaluación | evaluación neuropsicológica Córdoba; evaluación de memoria y atención | Comercial local / informarse antes de consultar | `/servicios/evaluacion-neuropsicologica/` | Artículo sobre evaluación y contenidos de cambios de memoria, tras aprobación |

Cada landing dispone de `reviewStatus` explícito en `src/data/serviceLandings.ts`. Las seis siguen en `pending`, pero por instrucción expresa se generan como indexables, se incluyen en el sitemap y aparecen enlazadas desde el índice de servicios. El aviso de revisión pendiente se conserva y se ocultan sus CTA comerciales propios. La indexabilidad no equivale a aprobación clínica; no cambiar el estado editorial sin confirmación profesional.

## Contenidos prioritarios

| Prioridad | Consulta / cluster | Intención | URL | Estado y enlaces internos previstos |
|---|---|---|---|---|
| 1 | evaluación neuropsicológica: cuándo consultar, qué evalúa y cómo funciona | Informativa con siguiente paso comercial | `/blog/evaluacion-neuropsicologica-cuando-consultar/` | Borrador `pending`; enlazar a evaluación y personas mayores tras aprobación |
| 2 | estimulación cognitiva a domicilio: para quién, proceso y precio | Informativa / valorar servicio | `/blog/estimulacion-cognitiva-domicilio/` | Borrador `pending`; enlazar a estimulación y evaluación tras aprobación |
| 3 | mi madre o mi padre olvida cosas: qué observar y cuándo consultar | Informativa para familiares | `/blog/mi-madre-padre-olvida-cosas-que-hacer/` | Borrador `pending`; enlazar a evaluación y personas mayores tras aprobación |
| 4 | olvidos normales con la edad y señales para consultar | Informativa / orientación | `/blog/olvidos-normales-edad-senales/` | Borrador `pending`; enlazar a evaluación y estimulación tras aprobación |
| 5 | precio de psicólogo en Córdoba; tarifas y duración por servicio | Comercial / comparar precio | `/blog/precio-psicologo-cordoba-cuanto-cuesta/` | Borrador `pending`; verificar tarifas al aprobar y enlazar a `/servicios/#tarifas` |
| 6 | cuándo ir al psicólogo; cómo elegir psicóloga en Córdoba; primera sesión | Informativa con intención local | `/blog/cuando-ir-al-psicologo/` | URL existente ampliada; mantener su canonical y reforzar enlaces a `/servicios/` y `/contacto/` |
| 7 | ansiedad en Navidad: presión, límites y cuándo pedir ayuda | Informativa estacional evergreen | `/blog/ansiedad-en-navidad/` | Borrador `pending`, sin fecha/autoría publicada; landing de ansiedad como destino comercial solo cuando ambas estén aprobadas |

Los seis artículos nuevos se muestran en el índice del blog, son indexables y se incluyen en el sitemap, pero conservan el aviso de revisión pendiente. Se representan con schema `WebPage`, sin autoría ni fechas de publicación no confirmadas, y no muestran CTA comercial propio ni enlaces a landings pendientes. Mantener `reviewStatus: 'pending'` hasta la aprobación profesional; no confundir indexación técnica con aprobación clínica. La URL `/blog/ansiedad-en-navidad/` se redactó provisionalmente antes de localizar el paquete original y recibir el kit; ambos se compararon después. El paquete propone otra URL comercial (`/terapia-individual-ansiedad-cordoba/`), que no se incorpora para evitar duplicar `/servicios/ansiedad-cordoba/`.

`noindex` no es un control de acceso: estas rutas se generan en el build y pueden visitarse si se despliegan. No deben contener datos privados.

## Enlazado interno y conversión

- Mantener `/servicios/` como índice comercial y conservar sus anchors actuales, incluido `#tarifas`.
- Conectar inicio, navegación y pie de página con el índice de servicios; usar páginas específicas como destino cuando el servicio encaje con el texto del enlace.
- Desde cada artículo, enlazar a una página de servicio pertinente y a una guía complementaria; no crear URLs nuevas para consultas que ya cubre un artículo existente.
- El índice del blog enlaza también los artículos con revisión pendiente, identificados como tales; el índice de servicios enlaza las seis landings, que conservan su aviso y no activan CTA comercial propio.
- El clúster de ansiedad conecta las guías publicadas de ansiedad persistente, gestión de ansiedad, ansiedad en personas mayores, atención plena y cuándo consultar. La landing específica de ansiedad y el nuevo artículo navideño son indexables, pero mantienen su estado pendiente; el artículo no enlaza comercialmente a la landing.
- Mantener los CTA conectados a canales operativos. El formulario de contacto permanece deshabilitado; no prometer envío mediante ese formulario.

## Fuentes clínicas para revisión editorial

Los borradores incluyen referencias enlazadas a guías y recursos institucionales, entre ellos NICE NG97, National Institute on Aging, Alzheimer's Association y OMS. Deben revisarse en contexto clínico antes de aprobar cada artículo. Estas referencias no sustituyen la revisión de la profesional ni justifican promesas de diagnóstico, prevención o resultado.

## Comprobación antes de publicar

1. La indexación no sustituye la aprobación profesional. Revisar individualmente cada landing y artículo y confirmar que servicios, alcance y tarifas coinciden con la oferta vigente.
2. Mantener `reviewStatus: 'pending'` hasta que exista aprobación; solo cambiarlo a `approved` con confirmación profesional verificable.
3. En artículos, añadir autoría y fechas reales solo cuando estén confirmadas. Comprobar robots, canonical, metadatos, JSON-LD y sitemap en el HTML generado.
4. Antes de activar CTA o enlaces comerciales en borradores, confirmar por separado la aprobación de la pieza y de la landing de destino.
5. Comprobar todos los enlaces, canales de contacto e imágenes/licencias. Las licencias de los recursos gráficos existentes siguen pendientes.
6. Ejecutar `npm run build`, `npm run check:seo` y `npm test`; revisar rendimiento real en Search Console cuando haya acceso. No inferir demanda ni resultados.

## Comprobaciones técnicas repetibles

```sh
npm run build
npm run check:seo
npm test
```

`check:seo` usa Python 3 sin paquetes externos para revisar el HTML, enlaces internos, referencias accesibles, metadatos y sitemap generados. Los tests de Node verifican el endpoint deshabilitado y los mensajes de contacto con un DOM mínimo simulado, sin navegador ni envíos reales. Consulta [la revisión técnica](./revision-tecnica.md) para el alcance y las mediciones.

> **Actualización 15-12-2026:** los seis artículos y las landings descritas aquí se han publicado con fecha 15-12-2026, sin avisos de revisión. Se añadieron la landing `/servicios/depresion-cordoba/` y el artículo `/blog/depresion-senales-cuando-pedir-ayuda/`. Las referencias a `reviewStatus: 'pending'` son históricas.
