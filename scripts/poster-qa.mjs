#!/usr/bin/env node

import { createServer } from 'node:http';
import { createReadStream, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, isAbsolute, join, normalize, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

function usage() {
  console.log(`Usage: node poster-qa.mjs poster.html [options]

Options:
  --png FILE       Export a PNG screenshot
  --pdf FILE       Export a PDF
  --report FILE    Write a JSON QA report
  --scale NUMBER   PNG device scale factor (default: 1)
  --timeout MS     Navigation/font timeout (default: 15000)
  --file           Load with file:// instead of a local HTTP server
  --help           Show this help

The HTML must contain one .poster-stage with data-poster-width and
data-poster-height, plus one .poster. Mark critical elements with data-qa
and collision-sensitive top-level blocks with data-qa-block.`);
}

function parseArgs(argv) {
  const options = { scale: 1, timeout: 15000 };
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help') options.help = true;
    else if (arg === '--file') options.file = true;
    else if (['--png', '--pdf', '--report', '--scale', '--timeout'].includes(arg)) {
      if (!argv[i + 1]) throw new Error(`Missing value for ${arg}`);
      options[arg.slice(2)] = argv[++i];
    } else if (arg.startsWith('--')) throw new Error(`Unknown option: ${arg}`);
    else positional.push(arg);
  }
  options.input = positional[0];
  options.scale = Number(options.scale);
  options.timeout = Number(options.timeout);
  if (!Number.isFinite(options.scale) || options.scale <= 0 || options.scale > 4) {
    throw new Error('--scale must be greater than 0 and no more than 4');
  }
  if (!Number.isFinite(options.timeout) || options.timeout < 1000) {
    throw new Error('--timeout must be at least 1000');
  }
  return options;
}

function detectDimensions(source) {
  const width = Number(source.match(/data-poster-width=["'](\d+)["']/i)?.[1]);
  const height = Number(source.match(/data-poster-height=["'](\d+)["']/i)?.[1]);
  if (!width || !height) {
    throw new Error('Missing numeric data-poster-width or data-poster-height on .poster-stage');
  }
  if (width > 10000 || height > 10000) throw new Error('Poster dimensions exceed the 10000px QA limit');
  return { width, height };
}

function mimeType(file) {
  return ({
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2'
  })[extname(file).toLowerCase()] || 'application/octet-stream';
}

async function startServer(root) {
  const server = createServer((request, response) => {
    const rawPath = decodeURIComponent((request.url || '/').split('?')[0]);
    const requested = rawPath === '/' ? '/index.html' : rawPath;
    const file = normalize(join(root, requested));
    if (!file.startsWith(`${root}/`) || !existsSync(file)) {
      response.writeHead(404).end('Not found');
      return;
    }
    response.writeHead(200, { 'Content-Type': mimeType(file), 'Cache-Control': 'no-store' });
    createReadStream(file).pipe(response);
  });
  await new Promise((accept, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', accept);
  });
  return server;
}

function outputPath(value) {
  return value ? resolve(value) : undefined;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) { usage(); return; }
  if (!options.input) { usage(); process.exitCode = 1; return; }

  const input = resolve(options.input);
  if (!existsSync(input)) throw new Error(`Input does not exist: ${input}`);
  const source = readFileSync(input, 'utf8');
  const { width, height } = detectDimensions(source);

  let chromium;
  try {
    ({ chromium } = require('playwright'));
  } catch {
    throw new Error('Playwright is required. Install it with `npm install playwright` and `npx playwright install chromium`, or expose an existing installation through NODE_PATH.');
  }

  const root = dirname(input);
  let server;
  let url;
  if (options.file) {
    url = `${pathToFileURL(input).href}?export=1`;
  } else {
    try {
      server = await startServer(root);
      const address = server.address();
      url = `http://127.0.0.1:${address.port}/${encodeURIComponent(basename(input))}?export=1`;
    } catch (error) {
      console.warn(`poster-qa: local server unavailable (${error.message}); falling back to file://`);
      url = `${pathToFileURL(input).href}?export=1`;
    }
  }
  let browser;

  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: options.scale,
      colorScheme: 'light'
    });
    const page = await context.newPage();
    const consoleMessages = [];
    const pageErrors = [];
    page.on('console', message => {
      if (['warning', 'error'].includes(message.type())) consoleMessages.push(`${message.type()}: ${message.text()}`);
    });
    page.on('pageerror', error => pageErrors.push(error.message));

    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: options.timeout });
    await page.evaluate(async timeout => {
      document.documentElement.dataset.export = 'true';
      await Promise.race([
        document.fonts.ready,
        new Promise(resolvePromise => setTimeout(resolvePromise, timeout))
      ]);
      await new Promise(resolvePromise => requestAnimationFrame(() => requestAnimationFrame(resolvePromise)));
    }, options.timeout);

    const qa = await page.evaluate(({ expectedWidth, expectedHeight }) => {
      const errors = [];
      const warnings = [];
      const stage = document.querySelector('.poster-stage');
      const posters = [...document.querySelectorAll('.poster')];
      const poster = posters[0];

      const visible = element => {
        const style = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0 && box.width > 0 && box.height > 0;
      };
      const label = element => {
        const text = (element.getAttribute('aria-label') || element.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80);
        const identity = element.id ? `#${element.id}` : element.classList.length ? `.${[...element.classList].join('.')}` : '';
        return `${element.tagName.toLowerCase()}${identity}${text ? ` “${text}”` : ''}`;
      };
      const intersection = (a, b) => {
        const width = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
        const height = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
        return width * height;
      };

      if (!stage) errors.push('Missing .poster-stage');
      if (posters.length !== 1) errors.push(`Expected exactly one .poster; found ${posters.length}`);
      if (!stage || !poster) return { errors, warnings, metrics: {} };

      const stageBox = stage.getBoundingClientRect();
      const posterBox = poster.getBoundingClientRect();
      if (Math.abs(stageBox.width - expectedWidth) > 1 || Math.abs(stageBox.height - expectedHeight) > 1) {
        errors.push(`Stage renders at ${stageBox.width}×${stageBox.height}; expected ${expectedWidth}×${expectedHeight}`);
      }
      if (Math.abs(posterBox.width - expectedWidth) > 1 || Math.abs(posterBox.height - expectedHeight) > 1) {
        errors.push(`Poster renders at ${posterBox.width}×${posterBox.height}; expected ${expectedWidth}×${expectedHeight}`);
      }
      if (document.documentElement.scrollWidth > expectedWidth + 1 || document.documentElement.scrollHeight > expectedHeight + 1) {
        errors.push(`Document overflows viewport: ${document.documentElement.scrollWidth}×${document.documentElement.scrollHeight}`);
      }

      const safe = document.querySelector('.poster-safe');
      const safeBox = safe?.getBoundingClientRect();
      const qaElements = [...document.querySelectorAll('[data-qa]')].filter(visible);
      for (const element of qaElements) {
        const box = element.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(element);
        const textBox = range.toString().trim() ? range.getBoundingClientRect() : null;
        const visualBox = textBox && textBox.width && textBox.height ? textBox : box;
        const tolerance = 1;
        if (visualBox.left < posterBox.left - tolerance || visualBox.top < posterBox.top - tolerance || visualBox.right > posterBox.right + tolerance || visualBox.bottom > posterBox.bottom + tolerance) {
          errors.push(`${label(element)} exceeds poster bounds`);
        }
        const overflowStyle = getComputedStyle(element);
        const clipsX = overflowStyle.overflowX !== 'visible';
        const clipsY = overflowStyle.overflowY !== 'visible';
        if ((clipsX && element.scrollWidth > element.clientWidth + tolerance) || (clipsY && element.scrollHeight > element.clientHeight + tolerance)) {
          errors.push(`${label(element)} has internal overflow (${element.scrollWidth}×${element.scrollHeight} in ${element.clientWidth}×${element.clientHeight})`);
        }
        if (safeBox && !element.hasAttribute('data-qa-edge')) {
          if (visualBox.left < safeBox.left - tolerance || visualBox.top < safeBox.top - tolerance || visualBox.right > safeBox.right + tolerance || visualBox.bottom > safeBox.bottom + tolerance) {
            warnings.push(`${label(element)} crosses the safe zone`);
          }
        }
        const style = overflowStyle;
        const hasText = [...element.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
        if (hasText && parseFloat(style.fontSize) < 18) warnings.push(`${label(element)} uses text below 18px`);
      }

      for (const image of [...document.images].filter(visible)) {
        if (!image.complete || image.naturalWidth === 0) errors.push(`${label(image)} failed to load`);
        const box = image.getBoundingClientRect();
        if (image.naturalWidth && box.width > image.naturalWidth * 1.5) {
          warnings.push(`${label(image)} is enlarged from ${image.naturalWidth}px to ${Math.round(box.width)}px CSS width`);
        }
      }

      const blocks = [...document.querySelectorAll('[data-qa-block]')]
        .filter(visible)
        .filter(element => !element.parentElement?.closest('[data-qa-block]'));
      for (let i = 0; i < blocks.length; i += 1) {
        for (let j = i + 1; j < blocks.length; j += 1) {
          if (blocks[i].hasAttribute('data-qa-allow-overlap') || blocks[j].hasAttribute('data-qa-allow-overlap')) continue;
          const area = intersection(blocks[i].getBoundingClientRect(), blocks[j].getBoundingClientRect());
          if (area > 4) errors.push(`${label(blocks[i])} overlaps ${label(blocks[j])} by ${Math.round(area)}px²`);
        }
      }

      const fontStatus = document.fonts.status;
      if (fontStatus !== 'loaded') warnings.push(`Font status is ${fontStatus}`);
      return {
        errors,
        warnings,
        metrics: {
          canvas: { width: expectedWidth, height: expectedHeight },
          qaElements: qaElements.length,
          collisionBlocks: blocks.length,
          images: document.images.length,
          fontStatus
        }
      };
    }, { expectedWidth: width, expectedHeight: height });

    qa.source = input;
    qa.generatedAt = new Date().toISOString();
    qa.consoleMessages = consoleMessages;
    qa.pageErrors = pageErrors;
    if (pageErrors.length) qa.errors.push(...pageErrors.map(message => `Page error: ${message}`));

    const png = outputPath(options.png);
    if (png) await page.screenshot({ path: png, type: 'png', fullPage: false, animations: 'disabled' });

    const pdf = outputPath(options.pdf);
    if (pdf) {
      await page.emulateMedia({ media: 'print' });
      await page.pdf({
        path: pdf,
        width: `${width}px`,
        height: `${height}px`,
        printBackground: true,
        preferCSSPageSize: source.includes('@page'),
        margin: { top: '0', right: '0', bottom: '0', left: '0' }
      });
    }

    const report = outputPath(options.report);
    if (report) writeFileSync(report, `${JSON.stringify(qa, null, 2)}\n`, 'utf8');
    console.log(JSON.stringify(qa, null, 2));
    if (qa.errors.length) process.exitCode = 2;
  } finally {
    if (browser) await browser.close();
    if (server) await new Promise(resolvePromise => server.close(resolvePromise));
  }
}

main().catch(error => {
  console.error(`poster-qa: ${error.message}`);
  process.exitCode = 1;
});
