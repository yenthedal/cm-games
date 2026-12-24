// Choices 1 and 2: the biggest sum. The others are the best ones. One trip back in each round.
import * as L from '../../games/time-machine-money/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/time-machine-money/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 6; k++) { const t = all[r][k], i = r || k > 1 ? L.best(t) : L.biggest(t); await w(150); if (!k) { await shot(`2-letters${r}`); await audit('letters'); await page.click('.look'); await w(800); } await page.locator('.take').nth(i).click(); if (!k) await shot(`3-pick${r}`); await page.click('#go'); await page.waitForFunction(() => /Next|Close/.test(document.querySelector('#go').textContent)); if (k < 2) await shot(`4-end${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
