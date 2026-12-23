// Plays a game in a real browser and saves pictures. Needs Playwright; players never need this.
// node tools/shots.mjs <game> <outdir>   (uses games/<game>/play.shots.mjs)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const [game, out, only] = process.argv.slice(2), root = resolve(import.meta.dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
const server = createServer(async (q, a) => { try { const p = join(root, decodeURIComponent(q.url.split('?')[0])); const b = await readFile(p); a.setHeader('content-type', types[extname(p)] ?? 'application/octet-stream'); a.end(b); } catch { a.statusCode = 404; a.end(); } }).listen(0);
const base = `http://localhost:${server.address().port}`;
const { default: play } = await import(resolve(root, 'tools/play', game + '.mjs'));
await mkdir(out, { recursive: true });
const sizes = { phone: [360, 640, true], laptop: [1366, 768], projector: [1920, 1080] };
const browser = await chromium.launch();
await Promise.all(Object.entries(sizes).filter(([k]) => !only || only.split(',').includes(k)).map(async ([size, [width, height, touch]]) => {
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: !!touch, isMobile: !!touch });
  const page = await ctx.newPage(), errors = [];
  page.setDefaultTimeout(6000);
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text())); page.on('requestfailed', r => errors.push('failed ' + r.url()));
  const shot = n => page.screenshot({ path: join(out, `${size}-${n}.png`) });
  // Anything too wide, or a tap target under 44 px
  const audit = async n => { const bad = await page.evaluate(() => { const o = []; if (document.documentElement.scrollWidth > innerWidth + 1) o.push('page scrolls sideways ' + document.documentElement.scrollWidth);
    for (const b of document.querySelectorAll('button,a,input,select,[role=button]')) { const r = b.getBoundingClientRect(); if (r.width && (r.width < 43 || r.height < 39)) o.push(`small ${b.id || b.className?.baseVal || b.className} ${r.width | 0}x${r.height | 0}`); } const p = document.querySelector('[data-screen=play]:not([hidden])'); if (p && p.scrollHeight > p.clientHeight + 2) o.push(`play screen too tall ${p.scrollHeight}/${p.clientHeight}`);
    for (const b of document.querySelectorAll('button')) if (b.clientWidth && b.dataset.wide === undefined && b.scrollWidth > b.clientWidth + 2) o.push('text cut in ' + (b.id || b.className)); return [...new Set(o)]; }); if (bad.length) console.log(size, n, bad.join('; ')); };
  try { await play({ page, base, size, shot, audit }); } catch (e) { console.log(size, 'STOPPED', e.message.split('\n').slice(0, 4).join(' | ')); await shot('stopped'); }
  console.log(size, errors.length ? 'errors: ' + [...new Set(errors)].join(' | ') : 'no page errors');
  await ctx.close();
}));
await browser.close(); server.close();
