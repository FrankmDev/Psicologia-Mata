import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('two corrected references retain the identifiers matched to their titles in Europe PMC', () => {
  // Bibliographic identity checked 2026-11-05, not a clinical endorsement or live network test.
  const mindfulness = readFileSync(new URL('../dist/blog/atencion-plena-mindfulness-psicologia/index.html', import.meta.url), 'utf8');
  const olderAdults = readFileSync(new URL('../dist/blog/ansiedad-personas-mayores/index.html', import.meta.url), 'utf8');
  assert.match(mindfulness, /https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/36350591\//);
  assert.doesNotMatch(mindfulness, /pubmed\.ncbi\.nlm\.nih\.gov\/36102337\//);
  assert.match(olderAdults, /https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/22283717\//);
  assert.doesNotMatch(olderAdults, /pubmed\.ncbi\.nlm\.nih\.gov\/21709684\//);
});

test('Christmas anxiety article is indexable without claiming clinical approval or a publication date', () => {
  const article = readFileSync(new URL('../dist/blog/ansiedad-en-navidad/index.html', import.meta.url), 'utf8');
  const sitemap = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');

  assert.match(article, /<title>Ansiedad en Navidad: por qué puede aumentar y cómo cuidarte<\/title>/);
  assert.match(article, /<meta name="description" content="La ansiedad en Navidad puede relacionarse con presión, duelo o cambios de rutina/);
  assert.doesNotMatch(article, /<meta name="robots" content="noindex/);
  assert.match(article, /<link rel="canonical" href="https:\/\/matacalapsicologia\.es\/blog\/ansiedad-en-navidad\/"/);
  assert.match(article, /Borrador pendiente de revisión clínica/);
  assert.doesNotMatch(article, /<meta name="author"/);
  assert.doesNotMatch(article, /article:published_time/);
  assert.doesNotMatch(article, /"@type":"BlogPosting"/);
  assert.match(sitemap, /\/blog\/ansiedad-en-navidad\//);
  assert.match(article, /\/blog\/ansiedad-persistente-tratamiento-psicologico\//);
  assert.match(article, /\/blog\/gestion-ansiedad\//);
  assert.match(article, /veinte minutos sin pantallas/);
  assert.match(article, /Si existe un riesgo inmediato[^<]*llama al 112/);
});

test('pending service landings are indexable and discoverable without activating contact CTAs', () => {
  const sitemap = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
  const servicesIndex = readFileSync(new URL('../dist/servicios/index.html', import.meta.url), 'utf8');
  const paths = [
    'ansiedad-cordoba',
    'terapia-individual',
    'terapia-pareja-cordoba',
    'psicologia-personas-mayores',
    'estimulacion-cognitiva',
    'evaluacion-neuropsicologica',
  ];

  for (const slug of paths) {
    const path = `/servicios/${slug}/`;
    const page = readFileSync(new URL(`../dist${path}index.html`, import.meta.url), 'utf8');
    assert.doesNotMatch(page, /<meta name="robots" content="noindex/, `${path} should be indexable`);
    assert.match(page, /Pendiente de revisión profesional/);
    assert.doesNotMatch(page, /id="contact-heading"|Consultar por WhatsApp|Ver tarifas publicadas/);
    assert.match(sitemap, new RegExp(path.replaceAll('/', '\\/')));
    assert.match(servicesIndex, new RegExp(path.replaceAll('/', '\\/')));
  }
});

test('all editorial articles are indexable while pending drafts remain clearly labeled and non-commercial', () => {
  const sitemap = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
  const slugs = [
    'ansiedad-en-navidad',
    'evaluacion-neuropsicologica-cuando-consultar',
    'estimulacion-cognitiva-domicilio',
    'mi-madre-padre-olvida-cosas-que-hacer',
    'olvidos-normales-edad-senales',
    'precio-psicologo-cordoba-cuanto-cuesta',
  ];

  for (const slug of slugs) {
    const article = readFileSync(new URL(`../dist/blog/${slug}/index.html`, import.meta.url), 'utf8');
    assert.doesNotMatch(article, /<meta name="robots" content="noindex/, `${slug} should be indexable`);
    assert.match(sitemap, new RegExp(`/blog/${slug}/`.replaceAll('/', '\\/')), `${slug} should be in the sitemap`);
    assert.match(article, /Borrador pendiente de revisión clínica/, `${slug} should retain its editorial status`);
    assert.doesNotMatch(article, /href="\/servicios\/(ansiedad-cordoba|terapia-individual|terapia-pareja-cordoba|psicologia-personas-mayores|estimulacion-cognitiva|evaluacion-neuropsicologica)\//, `${slug} should not link to a pending service landing`);
    assert.doesNotMatch(article, /class="article-cta|id="cta-section"/, `${slug} should not render its draft CTA`);
  }
});

test('public appointment CTAs set an accurate expectation while the form is disabled', () => {
  const homepage = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
  const contact = readFileSync(new URL('../dist/contacto/index.html', import.meta.url), 'utf8');
  const publicArticles = [
    'cuando-ir-al-psicologo',
    'ansiedad-personas-mayores',
    'atencion-plena-mindfulness-psicologia',
    'ansiedad-persistente-tratamiento-psicologico',
    'terapia-de-pareja-cuando-empezar',
    'beneficios-terapia-individual',
    'comunicacion-pareja',
    'gestion-ansiedad',
    'autoestima-saludable',
  ];

  assert.match(homepage, /Consultar disponibilidad/);
  assert.doesNotMatch(homepage, /Solicitar cita/);
  assert.match(contact, /<fieldset disabled/);
  assert.match(contact, /Contacta sin formulario/);
  for (const slug of publicArticles) {
    const article = readFileSync(new URL(`../dist/blog/${slug}/index.html`, import.meta.url), 'utf8');
    assert.doesNotMatch(article, /Solicitar cita|Solicitar una primera sesión/);
  }
});
