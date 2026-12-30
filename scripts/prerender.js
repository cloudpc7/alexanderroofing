// The second half of "npm run build". Vite builds one index.html. This writes a copy of it for every page in
// src/constants/seo.js, with that page's title, description and share tags in the <head>, and its text in the <body>.
// So search engines and link previews can read a page without running its scripts, and visitors see it sooner.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { pages, renderHead, renderNotFoundHead, renderRobots, renderSitemap } from '../src/constants/seo.js';

const OUT_DIR = 'dist';
const SERVER_DIR = 'dist-ssr';
const TITLE = /<title>.*?<\/title>/;
const ROOT = '<div id="root"></div>';

const template = await readFile(join(OUT_DIR, 'index.html'), 'utf8');
if (!TITLE.test(template)) throw new Error('index.html needs a <title>, which the tags of each page replace.');
if (!template.includes(ROOT)) throw new Error(`index.html needs ${ROOT}, where the text of each page goes.`);

// The site itself, in a form that Node can run.
await build({ build: { ssr: 'src/entry-server.jsx', outDir: SERVER_DIR, copyPublicDir: false }, logLevel: 'warn' });
const { render } = await import(pathToFileURL(resolve(SERVER_DIR, 'entry-server.js')));

const fillTemplate = (head, path) => template
  .replace(TITLE, () => head)
  .replace(ROOT, () => `<div id="root">${render(path)}</div>`);

for (const path of Object.keys(pages)) {
  const folder = join(OUT_DIR, path);
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, 'index.html'), fillTemplate(renderHead(path), path));
}

// Most hosts answer with this file, and status 404, when an address has no page.
await writeFile(join(OUT_DIR, '404.html'), fillTemplate(renderNotFoundHead(), '/404'));
await writeFile(join(OUT_DIR, 'sitemap.xml'), renderSitemap());
await writeFile(join(OUT_DIR, 'robots.txt'), renderRobots());
await rm(SERVER_DIR, { recursive: true });
console.log(`Wrote ${Object.keys(pages).join(', ')}, 404.html, sitemap.xml and robots.txt`);
