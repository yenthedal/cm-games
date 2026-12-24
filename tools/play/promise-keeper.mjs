// Week 1 promises the biggest jobs. The other weeks follow the best way.
import * as L from '../../games/promise-keeper/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/promise-keeper/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    const g = all[r]; let clear = [], did = []; for (let k = 0; k < 5; k++) { const c = k || r ? L.wise(g.plan, k, clear, did, g.maybe, g.sol) : L.all(g.plan, k); await w(150); if (!k) { await shot(`2-week${r}`); await audit('week'); } for (const i of c.pick) await page.click(`#now [data-i="${i}"]`); for (const i of c.calls) await page.click(`#later [data-c="${i}"]`); if (k === 1) await shot(`3-ready${r}`); await page.click('#go'); await page.waitForFunction(() => /Next|Feast/.test(document.querySelector('#go').textContent)); if (!k) await shot(`4-kept${r}`); did = c.pick.filter(i => g.luck[k][i] < L.chance(g.plan[k][i], i, clear, did, g.maybe)); clear = [...c.calls].sort((a, b) => a - b); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
