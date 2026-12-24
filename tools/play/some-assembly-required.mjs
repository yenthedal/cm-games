// Page one: the best plans. Page two: ignores the crooked walls twice, then the best plans.
import * as L from '../../games/some-assembly-required/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/some-assembly-required/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 5; k++) { const q = all[r][k], o = r && k < 2 ? L.HABITS.old(q) : L.best(q); await w(150); if (!k) { await shot(`2-page${r}`); await audit('page'); } for (let i = 0; i < o.length; i++) if (o[i]) await page.click(`#screws button:nth-child(${i + 1})`); if (!k) await shot(`3-ready${r}`); await page.click('#go'); await w(200); if (!k) await shot(`4-bent${r}`); await page.waitForFunction(() => /Next|Fin/.test(document.querySelector('#go').textContent)); if (k < 2) await shot(`5-built${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
