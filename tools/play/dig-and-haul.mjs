// Round 1 rents eight trucks and the big digger every day. Round 2 takes the best fleet.
import * as L from '../../games/dig-and-haul/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/dig-and-haul/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 6; k++) { await w(80); const c = r ? L.best(all[r][k]) : { n: 8, big: 1 }; await page.click(`[data-n="${c.n}"]`); await page.click(`[data-d="${c.big}"]`); if (!k) { await shot(`2-morning${r}`); if (!r) await audit('morning'); } await page.click('#go'); if (k === 1) { await w(2300); await shot(`3-day${r}`); } else await w(60); if (/Skip/.test(await page.textContent('#go'))) await page.click('#go'); await page.waitForFunction(() => /Next|Count/.test(document.querySelector('#go').textContent)); if (k === 2) await shot(`4-evening${r}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
