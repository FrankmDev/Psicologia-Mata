# Psicología Mata

Web de María Ángeles Mata Cala, psicóloga general sanitaria en Córdoba (AN 12177).
Sitio estático con Astro 5, Tailwind 4 y contenido en TypeScript.

- Producción: <https://matacalapsicologia.es/>
- Host canónico: apex sin `www`. `vercel.json` configura las variantes con 308;
  a 5/11/2026 solo se ha verificado el redirect `www.es`. `.com`/`www.com` devuelven NXDOMAIN.
- Diseño: editorial, tipografía Cormorant Garamond + Manrope, paleta cálida.

## Estructura

```text
src/
├── assets/          imágenes fuente (Astro las optimiza)
├── components/      UI compartida (Header, Footer, Icon, CTA…)
├── config/site.ts   fuente única de contacto, horario y dominio
├── config/contact.mjs interruptor compartido del formulario, desactivado
├── data/            servicios, tarifas, FAQ, blog, proceso terapéutico
├── layouts/         Layout global (metadatos, schema, skip link)
├── pages/           rutas estáticas
├── sections/home/   secciones de la portada
└── styles/          tokens y estilos globales
api/contact.js       función serverless de contacto (Vercel)
public/              estáticos, robots, manifiesto, llms.txt
docs/                notas técnicas y SEO
```

Las URLs comerciales, el teléfono, el email, la dirección y el horario se editan solo en
`src/config/site.ts`. Las tarifas viven en `src/data/services.ts` (`servicePricing`) y de ahí
salen la página de servicios y el schema `OfferCatalog`.

## Comandos

Instala con `npm ci` (también fijado en Vercel para que no se seleccione el antiguo
`bun.lockb`). Se requiere Node ≥20.3; para producción, utilizar una versión LTS
compatible y soportada por Vercel. Validación local: Node 26.7.0 / npm 11.19.0.

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor local en `localhost:4321` |
| `npm run build` | Build estático en `dist/` |
| `npm run check` | Comprobación Astro/TypeScript, sin prompts de instalación |
| `npm run preview` | Sirve el build |
| `npm test` | Tests del endpoint y del estado del formulario |
| `npm run check:seo` | Revisa HTML, enlaces, canonical, schema y sitemap generados |
| `python3 scripts/build-metrics.py` | Inventario de bytes, sin medir Core Web Vitals |
| `node scripts/audit-production.mjs` | Auditoría HTTP de solo lectura, solo GET |
| `npm run clean` | Borra cachés de Astro y `dist/` |

`npm run build` es obligatorio antes de `npm test` y `npm run check:seo`: ambos leen `dist/`.

## Formulario de contacto

El formulario está **desactivado en el código local** de forma deliberada. El único
interruptor es `CONTACT_FORM_ENABLED` en `src/config/contact.mjs`, importado por Astro
y el endpoint. **Producción todavía sirve la versión anterior con campos habilitados**;
este trabajo no incluye despliegue ni pruebas POST remotas.

Mientras el interruptor esté en `false`:

- Los campos se renderizan dentro de un `<fieldset disabled>`.
- Se muestra un aviso accesible con teléfono, WhatsApp y email.
- El script de validación/envío no se incluye en el HTML.
- Un `POST /api/contact/` JSON responde `503` con `Retry-After` sin leer el cuerpo.
  Para navegación HTML devuelve `303` a Contacto con el aviso deshabilitado.

Para reactivarlo:

1. Obtén aprobación para activar el formulario, su tratamiento de datos y las pruebas reales.
2. Revisa antispam/rate limiting, proveedores, conservación y la política de privacidad.
3. En un entorno de pruebas autorizado configura `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`,
   `SMTP_USER`, `SMTP_PASS`, `CONTACT_FROM` y `CONTACT_TO`, y cambia el interruptor a `true`.
4. Adapta las expectativas que fijan deliberadamente el estado deshabilitado en los tests
   y en `check-seo.py`; ejecuta tipado, build y pruebas. Las ramas activadas ya cuentan
   con fixtures sintéticos y composición MIME en memoria, **sin probar entrega SMTP**.
5. Solo con autorización, verifica entrega y respuesta de extremo a extremo en ese entorno.
   Publica después de revisar resultados. No basta con una respuesta HTTP exitosa.

No se ha eliminado ninguna credencial ni lógica SMTP.

## Analítica

No hay ningún tracker instalado. Ver `docs/analytics.md` para la propuesta de medición de
clics de teléfono, WhatsApp y cita cuando se elija proveedor.

El mapa de Google permanece sin cargar hasta una decisión explícita en Contacto;
las fuentes se sirven localmente. El texto legal describe esta implementación, pero no
sustituye una revisión jurídica.

## Despliegue

Vercel sirve `dist/` y la función `api/contact.js`. `vercel.json` define redirecciones de
host, cabeceras de seguridad y caché inmutable para `/_astro/*`.

## Accesibilidad y rendimiento

- HTML semántico, un solo `h1` por página, skip link, foco visible y menú móvil con focus trap.
- Pares de tokens principales calculados con contraste ≥4.5:1; no certifica AA global
  ni contraste sobre fotografías. Falta validación manual de navegador/lector de pantalla.
- `prefers-reduced-motion` desactiva animaciones y scroll suave.
- Imágenes optimizadas por Astro con `width`/`sizes`; el hero usa `fetchpriority="high"`.
- CTA móvil fijo con teléfono, WhatsApp y cita, y `padding-bottom` con `safe-area-inset`.

## Estado de la auditoría

Ver [informe final](docs/auditoria-final.md). Hay cinco vulnerabilidades pendientes en
el árbol de Astro; `npm audit` no pasa. No se ejecuta `npm audit fix --force` ni una
migración mayor sin revisar compatibilidad. Todo el contenido (artículos y landings de
servicio) está publicado, indexable y en el sitemap; el flujo `reviewStatus` se eliminó el
15-12-2026.

## Visibilidad en buscadores y en IA

- `llms.txt` se genera en el build desde los datos (`src/pages/llms.txt.ts`); no se edita a mano.
- Tras cada despliegue con contenido nuevo: `npm run build && npm run indexnow` avisa a Bing y
  demás buscadores IndexNow de las URLs del sitemap.
- Verificación de Bing Webmaster Tools: variable `PUBLIC_BING_VERIFICATION` (o importar el sitio
  desde Google Search Console).
