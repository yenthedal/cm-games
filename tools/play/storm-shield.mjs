// Round 1 covers the biggest damage first. Round 2 makes the best choice.
import * as L from '../../games/storm-shield/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/storm-shield/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 6; k++) { const n = all[r][k], s = r ? L.best(n) : L.biggest(n); await w(80); if (!k) { await shot(`2-night${r}`); if (!r) await audit('night'); } for (let i = 0; i < 9; i++) if (s >> i & 1) await page.click(`[data-i="${i}"]`); if (k === 1) { await w(260); await shot(`3-cover${r}`); } await page.click('#go'); await page.waitForFunction(() => /Next|Morning/.test(document.querySelector('#go').textContent)); if (k === 1) { await w(400); await shot(`4-storm${r}`); } await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
