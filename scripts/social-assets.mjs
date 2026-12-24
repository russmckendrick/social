import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

// Compose a static cover from the portrait and name, independently of the site navigation.
const card = `
  body { width: 1080px; margin: auto }
  header {
    display: grid;
    align-items: center;
    height: 500px;
    border-bottom: 4px solid var(--ink);
  }
  .portrait, h1 { grid-area: 1 / 1 }
  .portrait { width: 586px; margin-left: -19px }
  h1 {
    width: min-content;
    justify-self: end;
    padding-top: 52px;
    font-size: 124px;
    line-height: .94;
  }
  p {
    padding-top: 31px;
    text-align: center;
    font: italic 45px/1.2 var(--display);
    letter-spacing: -.025em;
  }
`;

// Render every fallback from the transparent SVG.
const icon = `
  h1, p { display: none }
  html, body { background: transparent; overflow: hidden }
  body, header { display: block; width: 100%; margin: 0; height: auto; border: 0 }
  .portrait { display: block; width: 100%; height: auto; margin: 0 }
`;

// ICO directory entries point at the original PNG bytes for each resolution.
function favicon(images) {
  const directory = Buffer.alloc(6 + images.length * 16);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(images.length, 4);
  let offset = directory.length;
  images.forEach((png, i) => {
    const entry = 6 + i * 16;
    directory[entry] = png.readUInt32BE(16);
    directory[entry + 1] = png.readUInt32BE(20);
    directory.writeUInt16LE(1, entry + 4);
    directory.writeUInt16LE(32, entry + 6);
    directory.writeUInt32LE(png.length, entry + 8);
    directory.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([directory, ...images]);
}

const server = await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false, watch: null } });
let browser;
try {
  await server.listen();
  const url = server.resolvedUrls.local[0];
  browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: 'reduce',
    colorScheme: 'light',
  });
  // No live feeds or third-party assets are needed for this capture.
  await page.route('**/*', route => {
    const target = route.request().url();
    return target.startsWith(url) && !target.startsWith(url + 'api/') ? route.continue() : route.abort();
  });
  await page.goto(url);
  await page.locator('.portrait').waitFor();
  await page.evaluate(() => {
    const header = document.createElement('header');
    header.append(document.querySelector('.portrait'), document.querySelector('h1'));
    const caption = document.createElement('p');
    caption.textContent = 'Author, developer & record collector';
    document.body.replaceChildren(header, caption);
  });
  await page.addStyleTag({ content: card });
  await page.locator('.portrait').evaluate(img => img.decode());
  await page.evaluate(() => document.fonts.ready);
  const assets = new Map();
  assets.set('social-card.png', await page.screenshot());

  // Reuse the animation's head clip, leaving the shoulders on the share card.
  const faviconSvg = await page.locator('.portrait').evaluate(async img => {
    const source = await (await fetch(img.src)).text();
    const svg = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement;
    const head = svg.querySelector('g[clip-path="url(#head)"]');
    svg.replaceChildren(svg.querySelector('title'), svg.querySelector('defs'), head);
    svg.querySelector('title').textContent = 'Russ McKendrick in headphones';
    svg.querySelectorAll('#shoulders, #leftLid, #rightLid').forEach(node => node.remove());
    svg.setAttribute('viewBox', '326 55 900 900');
    svg.removeAttribute('width');
    svg.removeAttribute('height');
    const markup = new XMLSerializer().serializeToString(svg);
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(markup);
    await img.decode();
    return markup.replace(/>\s+</g, '><') + '\n';
  });
  assets.set('favicon.svg', faviconSvg);
  await page.addStyleTag({ content: icon });
  const faviconSizes = [];
  for (const size of [16, 32, 48, 180, 192, 512]) {
    await page.setViewportSize({ width: size, height: size });
    const png = await page.screenshot({ omitBackground: true });
    if (size < 180) faviconSizes.push(png);
    if (size <= 32) assets.set(`favicon-${size}x${size}.png`, png);
    if (size === 180) assets.set('apple-touch-icon.png', png);
    if (size > 180) assets.set(`android-chrome-${size}x${size}.png`, png);
  }
  assets.set('favicon.ico', favicon(faviconSizes));
  for (const [name, bytes] of assets) await writeFile(new URL('../public/' + name, import.meta.url), bytes);
} finally {
  await browser?.close();
  await server.close();
}
