// Page 1: the dearest tools. The others: the best bags.
import * as L from '../../games/tool-shop/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/tool-shop/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 3; k++) { const t = all[r][k], ids = r + k ? t.top.ids : L.dearest(t); await w(200); if (!k) { await shot(`2-page${r}`); await audit('page'); } for (const id of ids) await page.click(`[data-t="${id}"]`); if (!k) await shot(`3-bag${r}`); await page.click('#go'); await page.waitForFunction(() => /Turn|Close/.test(document.querySelector('#go').textContent)); await w(300); if (!k) await shot(`4-end${r}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
