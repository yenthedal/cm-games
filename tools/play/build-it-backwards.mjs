// Side A: the best order. Side B: floor by floor once, then the best order.
import * as L from '../../games/build-it-backwards/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/build-it-backwards/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 4; k++) { const t = all[r][k], o = r && !k ? L.HABITS.top(t) : L.best(t); await w(350); if (!k) { await shot(`2-tape${r}`); await audit('tape'); const i = t.parts.findIndex((_, j) => !L.free(t, 0, j)); await page.click(`#house [data-i="${i}"]`); await w(100); if (!r) await shot('3-held'); await w(600); } for (let i = 0; i < o.length; i++) { await page.click(`#house [data-i="${o[i]}"]`, { force: true }); if (!k && i === 6) { await w(350); await shot(`4-half${r}`); } } if (!k) { await w(300); await shot(`5-empty${r}`); } await page.click('#go'); await w(700); if (!k) await shot(`6-play${r}`); await page.waitForFunction(() => /Next|Stop/.test(document.querySelector('#go').textContent)); if (!k) await shot(`7-end${r}`); await page.click('#go'); }
    await w(1700); await shot(`8-result${r}`); await page.click('#on');
  }
  await w(300); await shot('9-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('9-more');
};
