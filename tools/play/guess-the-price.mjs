// Stall 1: the price of one metre times the metres. The others: careful guesses.
import * as L from '../../games/guess-the-price/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/guess-the-price/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 5; k++) { const t = all[r][k], c = r + k ? L.careful(t) : L.metre(t); await w(150); if (!k) { await shot(`2-stall${r}`); await audit('stall'); } const m = await page.evaluate(() => { const q = document.querySelector('#line').getScreenCTM(); return [q.a, q.e, q.f]; }), x = (14 + 332 * c.guess / t.max) * m[0] + m[1], y = 150 * m[0] + m[2]; await page.mouse.move(x - 40, y); await page.mouse.down(); await page.mouse.move(x, y, { steps: 3 }); await page.mouse.up(); await page.click(`[data-n="${c.net}"]`); if (k === 1) await shot(`3-net${r}`); await page.click('#go'); await page.waitForFunction(() => /Next|home/.test(document.querySelector('#go').textContent)); await w(450); if (k < 2) await shot(`4-price${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
