// Post-build step: render the built site in headless Chrome and save the
// resulting HTML into index.html, so crawlers and AI tools that don't run
// JavaScript still see the full page text. React replaces this markup with
// the live app when the page loads in a normal browser.
//
// Runs automatically after `npm run build` (via "postbuild").
//   BUILD_PATH=dir     build folder to prerender (default: build)
//   CHROME_PATH=path   Chrome/Chromium binary (default: macOS Google Chrome)
//   SKIP_PRERENDER=1   skip this step

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

if (process.env.SKIP_PRERENDER) {
  console.log('prerender: skipped (SKIP_PRERENDER set)');
  process.exit(0);
}

const buildDir = path.resolve(process.env.BUILD_PATH || 'build');
const indexPath = path.join(buildDir, 'index.html');
const ROOT_TAG = '<div id="root"></div>';

const chromeCandidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const chromePath = chromeCandidates.find((p) => fs.existsSync(p));
if (!chromePath) {
  console.error('prerender: Chrome not found. Set CHROME_PATH, or SKIP_PRERENDER=1 to build without it.');
  process.exit(1);
}

const template = fs.readFileSync(indexPath, 'utf8');
if (!template.includes(ROOT_TAG)) {
  console.error(`prerender: ${ROOT_TAG} not found in ${indexPath} (already prerendered?)`);
  process.exit(1);
}

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.mp4': 'video/mp4',
  '.pdf': 'application/pdf', '.woff2': 'font/woff2',
};

// Minimal static server for the build folder
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = path.join(buildDir, urlPath);
  if (!file.startsWith(buildDir)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

const browser = await puppeteer.launch({ executablePath: chromePath, headless: true });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  // Don't let third-party requests (fonts, embeds) slow down or fail the build
  await page.setRequestInterception(true);
  page.on('request', (r) => (r.url().startsWith(`http://127.0.0.1:${port}`) ? r.continue() : r.abort()));

  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.waitForSelector('#root > *', { timeout: 30000 });

  // Expand the news list so every item is in the saved text, but mark the
  // extra items so the page looks collapsed (as React renders it) before JS runs.
  const visibleCount = await page.evaluate(() => {
    const toggle = document.querySelector('.news-toggle');
    const count = document.querySelectorAll('.news li').length;
    if (toggle && /show \d+ more/i.test(toggle.textContent)) toggle.click();
    return count;
  });
  await new Promise((r) => setTimeout(r, 100)); // let React commit the expanded list
  const html = await page.evaluate((visibleCount) => {
    document.querySelectorAll('.news li').forEach((li, i) => {
      if (i >= visibleCount) li.classList.add('prerender-collapsed');
    });
    document.querySelector('.news-toggle')?.classList.add('prerender-collapsed');
    return document.getElementById('root').innerHTML;
  }, visibleCount);

  const style = '<style>.prerender-collapsed{display:none!important}</style>';
  const out = template
    .replace(ROOT_TAG, `<div id="root">${html}</div>`)
    .replace('</head>', `${style}</head>`);
  fs.writeFileSync(indexPath, out);

  const textLength = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').length;
  console.log(`prerender: wrote ${path.relative(process.cwd(), indexPath)} (${textLength} chars of text)`);
} finally {
  await browser.close();
  server.close();
}
