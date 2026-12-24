// Checks the guided start and the help button. node tools/tour.mjs <outdir> <game> [more games]
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), [out, ...games] = process.argv.slice(2), root = resolve(import.meta.dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const server = createServer(async (q, a) => { try { const p = join(root, decodeURIComponent(q.url.split('?')[0])), b = await readFile(p); a.setHeader('content-type', types[extname(p)] ?? 'application/octet-stream'); a.end(b); } catch { a.statusCode = 404; a.end(); } }).listen(0);
await mkdir(out, { recursive: true }); const browser = await chromium.launch();
for (const g of games) await Promise.all([['phone', 360, 640], ['laptop', 1366, 768]].map(async ([size, width, height]) => {
  const page = await (await browser.newContext({ viewport: { width, height }, hasTouch: size === 'phone', isMobile: size === 'phone' })).newPage(), bad = []; let stops = 0; page.setDefaultTimeout(5000); page.on('pageerror', e => bad.push(e.message));
  try {
    await page.goto(`http://localhost:${server.address().port}/games/${g}/index.html`); await page.waitForTimeout(400); await page.fill('#team', 'Chai'); await page.evaluate(() => document.querySelector('#begin').requestSubmit()); await page.waitForSelector('.learn-tip', { timeout: 4000 }); await page.waitForTimeout(400);
    await page.waitForTimeout(300); const t0 = await page.textContent('#time');
    for (let i = 0; i < 7; i++) {
      await page.waitForTimeout(320); const r = await page.evaluate(() => { const f = q => { const b = document.querySelector(q).getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round); }; return { ring: f('.learn-ring'), tip: f('.learn-tip'), text: document.querySelector('.learn-tip p').textContent, last: document.querySelector('.learn-tip .learn-main').textContent === 'Start' }; });
      const [a, b] = [r.ring, r.tip], over = Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1])), area = (a[2] - a[0]) * (a[3] - a[1]);
      if (i && a[2] - a[0] < 12) bad.push(`stop ${i + 1} points at nothing`); if (area && over / area > 0.45) bad.push(`stop ${i + 1} covered ${Math.round(over / area * 100)}%`); if (b[1] < 0 || b[3] > innerH(height)) bad.push(`stop ${i + 1} off screen`);
      await page.screenshot({ path: join(out, `${g}-${size}-t${i + 1}.png`) }); if (r.last) { stops = i; const t1 = await page.textContent('#time'); if (t0 !== t1) bad.push(`clock ran ${t0} ${t1}`); await page.click('.learn-tip .learn-main'); break; } await page.click('.learn-tip .learn-main');
    }
    await page.waitForTimeout(1500); await page.click('#help'); await page.waitForTimeout(350); const h0 = await page.textContent('#time'); await page.waitForTimeout(1300); if (h0 !== await page.textContent('#time')) bad.push('clock runs behind help'); await page.screenshot({ path: join(out, `${g}-${size}-help.png`) });
    const top = await page.evaluate(() => { const c = document.querySelector('.learn-card').getBoundingClientRect(); return c.height > innerHeight ? 'help is taller than the screen' : ''; }); if (top) bad.push(top); if (!await page.isVisible('#host')) bad.push('no host button in help');
    await page.click('.learn-card .learn-main'); if (await page.isVisible('.learn-panel')) bad.push('help does not close');
    await page.click('#help'); await page.click('#host'); await page.click('#host'); await page.waitForTimeout(300); if (await page.evaluate(() => document.body.dataset.on) !== 'reveal') bad.push('host skip fails'); if (await page.isVisible('.learn-panel')) bad.push('help stays open');
  } catch (e) { bad.push(e.message.split('\n')[0]); await page.screenshot({ path: join(out, `${g}-${size}-stopped.png`) }); }
  console.log(g, size, bad.length ? bad.join('; ') : 'ok', `${stops} stops`); await page.context().close();
}));
await browser.close(); server.close();
function innerH(h) { return h + 1; }
