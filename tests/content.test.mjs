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

test('Christmas anxiety article is published, approved and links to the anxiety landing', () => {
  const article = readFileSync(new URL('../dist/blog/ansiedad-en-navidad/index.html', import.meta.url), 'utf8');
  const sitemap = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');

  assert.match(article, /<title>Ansiedad en Navidad: por qué aumenta y cómo cuidarte<\/title>/);
  assert.match(article, /<meta name="description" content="La ansiedad suele aumentar en Navidad/);
  assert.doesNotMatch(article, /<meta name="robots" content="noindex/);
  assert.match(article, /<link rel="canonical" href="https:\/\/matacalapsicologia\.es\/blog\/ansiedad-en-navidad\/"/);
  assert.doesNotMatch(article, /Borrador pendiente de revisión clínica/);
  assert.match(article, /"@type":"BlogPosting"/);
  assert.match(sitemap, /\/blog\/ansiedad-en-navidad\//);
  assert.match(article, /href="\/servicios\/ansiedad-cordoba\/"/);
  assert.match(article, /\/blog\/ansiedad-persistente-tratamiento-psicologico\//);
  assert.match(article, /Veinte minutos sin pantallas/);
  assert.match(article, /llama al 112/);
});

test('approved anxiety landing is indexable, commercial and reachable from key pages', () => {
  const page = readFileSync(new URL('../dist/servicios/ansiedad-cordoba/index.html', import.meta.url), 'utf8');
  const sitemap = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');

  assert.doesNotMatch(page, /<meta name="robots" content="noindex/);
  assert.doesNotMatch(page, /Pendiente de revisión profesional/);
  assert.equal((page.match(/<h1[\s>]/g) ?? []).length, 1);
  assert.match(page, /<title>Psicóloga para ansiedad en Córdoba \| Terapia individual — María Ángeles Mata<\/title>/);
  assert.match(page, /https:\/\/wa\.me\/34697733060\?text=/);
  assert.match(page, /href="tel:\+34697733060"/);
  assert.match(page, /60 € por sesión de 50 minutos/);
  assert.match(page, /AN 12177/);
  assert.match(page, /"@type":"FAQPage"/);
  assert.match(page, /"@type":"Service"/);
  assert.match(page, /llama al <a[^>]*>112<\/a>/);
  assert.match(sitemap, /\/servicios\/ansiedad-cordoba\//);

  for (const source of ['index.html', 'servicios/index.html', 'sobre-mi/index.html', 'blog/ansiedad-persistente-tratamiento-psicologico/index.html']) {
    const html = readFileSync(new URL(`../dist/${source}`, import.meta.url), 'utf8');
    assert.match(html, /href="\/servicios\/ansiedad-cordoba\/"/, `${source} should link to the anxiety landing`);
  }
});

test('pending service landings are indexable and discoverable without activating contact CTAs', () => {
  const sitemap = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
  const servicesIndex = readFileSync(new URL('../dist/servicios/index.html', import.meta.url), 'utf8');
  const paths = [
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
