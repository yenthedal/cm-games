// House 1 orders whatever is needed next. House 2 follows the best plan.
import * as L from '../../games/long-way-home/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/long-way-home/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) { const g = all[r]; let left = 255; await w(200); await shot(`2-week${r}`); if (!r) await audit('week');
    for (let k = 1; k < 30; k++) { if (await page.isVisible('#on')) break; if (await page.isVisible('#wire')) { if (k < 6) await shot('4-wire'); await page.click('#wire .go'); await w(60); }
      if (left) { const wk = +await page.textContent('#week'), a = L.advise(g, wk, left), i = r ? a.best : L.inOrder(g, wk, left); if (i < 8) { left &= ~(1 << i); await page.click(`[data-i="${i}"]`); await w(120); if (k === 4) await shot(`3-post${r}`); await page.click('.top'); } else { await page.click('#none'); await page.click('.top'); } await page.waitForFunction(q => +document.querySelector('#week').textContent > q || document.querySelector('#on')?.offsetParent, wk); }
      else { await w(80); if (k === 12) await shot(`4-late${r}`); await page.click('#none'); } }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
