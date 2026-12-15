import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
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

test('Christmas anxiety article is published and links to the anxiety landing', () => {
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

test('every service landing is published, indexable and has working contact CTAs', () => {
  const sitemap = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
  const servicesIndex = readFileSync(new URL('../dist/servicios/index.html', import.meta.url), 'utf8');
  const slugs = [
    'ansiedad-cordoba',
    'depresion-cordoba',
    'terapia-individual',
    'terapia-pareja-cordoba',
    'psicologia-personas-mayores',
    'estimulacion-cognitiva',
    'evaluacion-neuropsicologica',
  ];

  for (const slug of slugs) {
    const path = `/servicios/${slug}/`;
    const page = readFileSync(new URL(`../dist${path}index.html`, import.meta.url), 'utf8');
    assert.doesNotMatch(page, /<meta name="robots" content="noindex/, `${path} should be indexable`);
    assert.match(page, /href="tel:\+34697733060"/, `${path} should offer a call CTA`);
    assert.match(page, /https:\/\/wa\.me\/34697733060\?text=/, `${path} should offer a WhatsApp CTA`);
    assert.match(page, /"@type":"Service"/, `${path} should carry Service schema`);
    assert.match(page, /"@type":"FAQPage"/, `${path} should carry FAQPage schema`);
    assert.match(sitemap, new RegExp(path.replaceAll('/', '\\/')), `${path} should be in the sitemap`);
    assert.match(servicesIndex, new RegExp(`href="${path}"`), `${path} should be linked from /servicios/`);
  }
});

test('all articles are published with author, dates, CTA and sitemap entry', () => {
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
    assert.match(article, /"@type":"BlogPosting"/, `${slug} should carry BlogPosting schema`);
    assert.match(article, /"datePublished":"2026-12-15/, `${slug} should carry its publication date`);
    assert.match(article, /María Ángeles Mata Cala/, `${slug} should name its author`);
    assert.match(article, /id="cta-section"|class="article-cta/, `${slug} should render a CTA`);
  }
});

test('no page mentions pending review, drafts or editorial status', () => {
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : path.endsWith('.html') ? [path] : [];
  });
  const root = fileURLToPath(new URL('../dist', import.meta.url));
  for (const file of walk(root)) {
    const html = readFileSync(file, 'utf8');
    assert.doesNotMatch(html, /pendiente de revisi|borrador|revisión clínica pendiente|aprobación cl[ií]nica/i, `${file} should not show editorial-status text`);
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

test('blog cards share one component across home, blog index and category pages', () => {
  const read = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
  const cards = (html) => html.match(/<article[^>]*class="[^"]*blog-card[^"]*"/g) ?? [];

  const home = read('index.html');
  const blog = read('blog/index.html');
  const category = read('blog/categoria/ansiedad/index.html');

  assert.equal(cards(home).length, 3);
  assert.ok(cards(blog).length >= 10);
  assert.ok(cards(category).length >= 1);

  // Cada card es un único enlace con su título, sin numeración decorativa ni enlaces anidados.
  for (const html of [home, blog, category]) {
    for (const article of html.match(/<article[^>]*class="[^"]*blog-card[\s\S]*?<\/article>/g) ?? []) {
      assert.equal((article.match(/<a /g) ?? []).length, 1);
      assert.match(article, /<h[23] class="[^"]*blog-card__title/);
      assert.match(article, /href="\/blog\/[a-z0-9-]+\/"/);
    }
  }
  assert.doesNotMatch(home.match(/<section[^>]*id="blog"[\s\S]*?<\/section>/)?.[0] ?? '', />\s*0[123]\s*</);
});
