// Promises 1 and 2: the usual days. The others are the best days.
import * as L from '../../games/lucky-dates/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/lucky-dates/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 5; k++) { const j = all[r][k], d = r || k > 1 ? L.best(j) : L.usual(j); await w(150); if (!k) { await shot(`2-job${r}`); await audit('job'); } await page.click(`[data-d="${d}"]`); if (!k) await shot(`3-bet${r}`); await page.click('#go'); await w(900); if (!k) await shot(`4-draw${r}`); await page.waitForFunction(() => /Next|Fold/.test(document.querySelector('#go').textContent)); if (k < 2) await shot(`5-end${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
