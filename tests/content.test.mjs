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

test('Christmas anxiety article is generated as an unapproved, non-indexable editorial draft', () => {
  const article = readFileSync(new URL('../dist/blog/ansiedad-en-navidad/index.html', import.meta.url), 'utf8');
  const sitemap = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');

  assert.match(article, /<title>Ansiedad en Navidad: síntomas y cómo gestionarla<\/title>/);
  assert.match(article, /<meta name="description" content="Descubre por qué puedes sentir más ansiedad en Navidad/);
  assert.match(article, /<meta name="robots" content="noindex, follow"/);
  assert.match(article, /<link rel="canonical" href="https:\/\/matacalapsicologia\.es\/blog\/ansiedad-en-navidad\/"/);
  assert.match(article, /Borrador pendiente de revisión clínica/);
  assert.doesNotMatch(article, /<meta name="author"/);
  assert.doesNotMatch(article, /article:published_time/);
  assert.doesNotMatch(article, /"@type":"BlogPosting"/);
  assert.doesNotMatch(sitemap, /\/blog\/ansiedad-en-navidad\//);
  assert.match(article, /\/blog\/ansiedad-persistente-tratamiento-psicologico\//);
  assert.match(article, /\/blog\/gestion-ansiedad\//);
});

test('service landing review state controls indexing and public recommendations', () => {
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
    assert.match(page, /<meta name="robots" content="noindex, follow"/, `${path} should remain pending`);
    assert.match(page, /Pendiente de revisión profesional/);
    assert.doesNotMatch(sitemap, new RegExp(path.replaceAll('/', '\\/')));
    assert.doesNotMatch(servicesIndex, new RegExp(path.replaceAll('/', '\\/')));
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
