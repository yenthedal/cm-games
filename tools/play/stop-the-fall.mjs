// Reel one: signs and clothes everywhere. Reel two: scene 1 the same, then the best help.
import * as L from '../../games/stop-the-fall/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/stop-the-fall/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 5; k++) { const s = all[r][k], c = r && k ? s.top : L.cheap(s); await w(150); if (!k) { await shot(`2-scene${r}`); await audit('scene'); } for (const i of c) await page.click(`[data-k="${i}"]`); await page.click('#go'); if (!k) { await w(500); await shot(`3-roll${r}`); } await page.waitForFunction(() => /Next|End/.test(document.querySelector('#go').textContent)); if (k < 2) await shot(`4-cut${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
