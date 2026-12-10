import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const outputRoot = path.join(projectRoot, 'dist');
const homeOutputPath = path.join(outputRoot, 'index.html');
const siteOrigin = 'https://sumaia-alhasbi.vercel.app';

const escapeAttribute = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;');

function setMeta(html, key, content, attribute = 'name') {
  const tag = `<meta ${attribute}="${key}" content="${escapeAttribute(content)}" />`;
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`, 'i');
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `  ${tag}\n  </head>`);
}

function setCanonical(html, href) {
  const tag = `<link rel="canonical" href="${escapeAttribute(href)}" />`;
  const pattern = /<link\s+rel="canonical"[^>]*>/i;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `  ${tag}\n  </head>`);
}

const vite = await createServer({
  root: projectRoot,
  configFile: path.join(projectRoot, 'vite.config.ts'),
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const articleData = await vite.ssrLoadModule('/src/data/blogArticle.ts');
  const {
    BLOG_ARTICLE_DESCRIPTION: articleDescription,
    BLOG_ARTICLE_FAQS: articleFaqs,
    BLOG_ARTICLE_IMAGE,
    BLOG_ARTICLE_META_TITLE: articleMetaTitle,
    BLOG_ARTICLE_PATH: articlePath,
    BLOG_ARTICLE_PUBLISHED_AT: publishedAt,
    BLOG_ARTICLE_TITLE: articleTitle,
  } = articleData;
  const articleUrl = `${siteOrigin}${articlePath}`;
  const articleImage = `${siteOrigin}${BLOG_ARTICLE_IMAGE}`;

  const { AppProvider } = await vite.ssrLoadModule('/src/context/AppContext.tsx');
  const { SERVICES, servicePath } = await vite.ssrLoadModule('/src/data/services.ts');
  const { default: ServicePage } = await vite.ssrLoadModule('/src/components/ServicePage.tsx');
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  const { default: BlogArticle } = await vite.ssrLoadModule('/src/components/BlogArticle.tsx');
  const homeHtml = renderToString(React.createElement(App));
  const articleHtml = renderToString(React.createElement(BlogArticle));
  const template = await readFile(homeOutputPath, 'utf8');
  const emptyRoot = '<div id="root"></div>';

  if (!template.includes(emptyRoot)) {
    throw new Error('Could not find the empty #root container in dist/index.html');
  }

  await writeFile(homeOutputPath, template.replace(emptyRoot, `<div id="root">${homeHtml}</div>`));

  let articleDocument = template.replace(emptyRoot, `<div id="root">${articleHtml}</div>`);
  articleDocument = articleDocument.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttribute(articleMetaTitle)}</title>`);
  articleDocument = setMeta(articleDocument, 'description', articleDescription);
  articleDocument = setMeta(articleDocument, 'author', 'سمية الحاصبي — Sumaia Al-Hasbi');
  articleDocument = setMeta(articleDocument, 'robots', 'index, follow, max-image-preview:large');
  articleDocument = setMeta(articleDocument, 'theme-color', '#0A101E');
  articleDocument = setMeta(articleDocument, 'og:type', 'article', 'property');
  articleDocument = setMeta(articleDocument, 'og:locale', 'ar_SA', 'property');
  articleDocument = setMeta(articleDocument, 'og:site_name', 'سمية الحاصبي', 'property');
  articleDocument = setMeta(articleDocument, 'og:url', articleUrl, 'property');
  articleDocument = setMeta(articleDocument, 'og:title', articleTitle, 'property');
  articleDocument = setMeta(articleDocument, 'og:description', articleDescription, 'property');
  articleDocument = setMeta(articleDocument, 'og:image', articleImage, 'property');
  articleDocument = setMeta(articleDocument, 'og:image:url', articleImage, 'property');
  articleDocument = setMeta(articleDocument, 'og:image:secure_url', articleImage, 'property');
  articleDocument = setMeta(articleDocument, 'og:image:type', 'image/jpeg', 'property');
  articleDocument = setMeta(articleDocument, 'og:image:width', '1800', 'property');
  articleDocument = setMeta(articleDocument, 'og:image:height', '1200', 'property');
  articleDocument = setMeta(articleDocument, 'og:image:alt', 'حاسوب محمول يعرض خطة محتوى تسويقية', 'property');
  articleDocument = setMeta(articleDocument, 'twitter:card', 'summary_large_image');
  articleDocument = setMeta(articleDocument, 'twitter:title', articleTitle);
  articleDocument = setMeta(articleDocument, 'twitter:description', articleDescription);
  articleDocument = setMeta(articleDocument, 'twitter:image', articleImage);
  articleDocument = setMeta(articleDocument, 'twitter:image:alt', 'حاسوب محمول يعرض خطة محتوى تسويقية');
  articleDocument = setMeta(articleDocument, 'article:published_time', `${publishedAt}T00:00:00+03:00`, 'property');
  articleDocument = setCanonical(articleDocument, articleUrl);
  articleDocument = articleDocument.replace(
    /<link\s+rel="preload"\s+as="image"\s+href="\/images\/sumaia-cutout\.webp"[^>]*>/i,
    `<link rel="preload" as="image" href="${BLOG_ARTICLE_IMAGE}" fetchpriority="high" />`,
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        headline: articleTitle,
        description: articleDescription,
        image: [articleImage],
        datePublished: `${publishedAt}T00:00:00+03:00`,
        dateModified: `${publishedAt}T00:00:00+03:00`,
        inLanguage: 'ar-SA',
        mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
        author: { '@type': 'Person', name: 'سمية الحاصبي', url: `${siteOrigin}/` },
        publisher: { '@type': 'Person', name: 'سمية الحاصبي', url: `${siteOrigin}/` },
        isPartOf: { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, name: 'سمية الحاصبي', url: `${siteOrigin}/` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${articleUrl}#faq`,
        mainEntity: articleFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${siteOrigin}/` },
          { '@type': 'ListItem', position: 2, name: articleTitle, item: articleUrl },
        ],
      },
    ],
  };
  const jsonLd = JSON.stringify(structuredData).replaceAll('<', '\\u003c');
  const jsonLdTag = `<script type="application/ld+json">${jsonLd}</script>`;
  articleDocument = articleDocument.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, jsonLdTag);

  const articleOutputPath = path.join(outputRoot, articlePath.slice(1), 'index.html');
  await mkdir(path.dirname(articleOutputPath), { recursive: true });
  await writeFile(articleOutputPath, articleDocument);
  for (const service of SERVICES) {
    const pathname = servicePath(service.slug);
    const url = `${siteOrigin}${pathname}`;
    const serviceHtml = renderToString(
      React.createElement(AppProvider, null, React.createElement(ServicePage, { service })),
    );
    let doc = template.replace(emptyRoot, `<div id="root">${serviceHtml}</div>`);
    doc = doc.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttribute(service.metaTitle)}</title>`);
    doc = setMeta(doc, 'description', service.description);
    doc = setMeta(doc, 'author', 'سمية الحاصبي — Sumaia Al-Hasbi');
    doc = setMeta(doc, 'robots', 'index, follow, max-image-preview:large');
    doc = setMeta(doc, 'og:type', 'website', 'property');
    doc = setMeta(doc, 'og:locale', 'ar_SA', 'property');
    doc = setMeta(doc, 'og:site_name', 'سمية الحاصبي', 'property');
    doc = setMeta(doc, 'og:url', url, 'property');
    doc = setMeta(doc, 'og:title', service.metaTitle, 'property');
    doc = setMeta(doc, 'og:description', service.description, 'property');
    doc = setMeta(doc, 'twitter:card', 'summary_large_image');
    doc = setMeta(doc, 'twitter:title', service.metaTitle);
    doc = setMeta(doc, 'twitter:description', service.description);
    doc = setCanonical(doc, url);

    const serviceSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: service.h1,
          description: service.description,
          serviceType: service.h1,
          areaServed: ['SA', 'AE', 'QA', 'KW', 'OM', 'BH'],
          availableLanguage: ['ar', 'en'],
          provider: { '@type': 'Person', name: 'سمية الحاصبي', url: `${siteOrigin}/` },
          url,
        },
        {
          '@type': 'FAQPage',
          '@id': `${url}#faq`,
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: { '@type': 'Answer', text: faq.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${siteOrigin}/` },
            { '@type': 'ListItem', position: 2, name: service.h1, item: url },
          ],
        },
      ],
    };
    const serviceLd = JSON.stringify(serviceSchema).replaceAll('<', '\\u003c');
    doc = doc.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, `<script type="application/ld+json">${serviceLd}</script>`);

    const outPath = path.join(outputRoot, pathname.slice(1), 'index.html');
    await mkdir(path.dirname(outPath), { recursive: true });
    await writeFile(outPath, doc);
  }

  console.log(`Prerendered homepage (${homeHtml.length} characters), article (${articleHtml.length} characters) and ${SERVICES.length} service pages`);
} finally {
  await vite.close();
}
