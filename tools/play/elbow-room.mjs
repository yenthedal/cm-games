// Moves the cheaper tube on every wall, but plays the best moves on walls 1, 2 and 6.
import * as L from '../../games/elbow-room/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/elbow-room/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 4; k++) { const q = all[r][k], z = (r ? k === 1 : k < 2) ? q.top.z : L.cheaper(q.tubes, q.deep); await w(150); if (!k) { await shot(`2-wall${r}`); await audit('wall'); } let shown = false; for (const [i, t] of q.tubes.entries()) { if (z[i] === t.z) continue; await page.click(`#tubes li:nth-child(${i + 1}) button`); for (let s = 0; s < Math.abs(z[i] - t.z); s++) await page.click(z[i] > t.z ? '#back' : '#front'); if (!shown && !k) { shown = true; await shot(`3-move${r}`); } } await page.click('#go'); await page.waitForFunction(() => /Next|home/.test(document.querySelector('#go').textContent)); await shot(`4-lit${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
