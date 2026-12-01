import { readFile, unlink, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const root = process.cwd();
const htmlPath = resolve(root, 'dist/index.html');
const serverEntry = pathToFileURL(resolve(root, '.ssr-build/entry-server.js')).href;
const { render } = await import(serverEntry);

let html = await readFile(htmlPath, 'utf8');
const rootElement = '<div id="root"></div>';

if (!html.includes(rootElement)) {
  throw new Error('Could not find the React root element in dist/index.html.');
}

html = html.replace(rootElement, `<div id="root">${render()}</div>`);

const clientScripts = [...html.matchAll(/<script[^>]+src="([^"]+\.js)"[^>]*><\/script>/g)];
html = html.replace(/\s*<script[^>]+src="[^"]+\.js"[^>]*><\/script>/g, '');
await writeFile(htmlPath, html);

for (const [, scriptPath] of clientScripts) {
  await unlink(resolve(root, 'dist', scriptPath.replace(/^\/+/, '')));
}

