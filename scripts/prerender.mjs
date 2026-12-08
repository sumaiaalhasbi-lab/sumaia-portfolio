import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFile, writeFile } from 'node:fs/promises';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const outputPath = path.join(projectRoot, 'dist', 'index.html');
const vite = await createServer({
  root: projectRoot,
  configFile: path.join(projectRoot, 'vite.config.ts'),
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  const appHtml = renderToString(React.createElement(App));
  const html = await readFile(outputPath, 'utf8');
  const emptyRoot = '<div id="root"></div>';

  if (!html.includes(emptyRoot)) {
    throw new Error('Could not find the empty #root container in dist/index.html');
  }

  await writeFile(outputPath, html.replace(emptyRoot, `<div id="root">${appHtml}</div>`));
  console.log(`Prerendered ${appHtml.length} characters into dist/index.html`);
} finally {
  await vite.close();
}
