// First experiment: the best crews. Second one: the strongest together on day 1, then the best crews.
import * as L from '../../games/crew-chemistry/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/crew-chemistry/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    const l = all[r]; let o = [0, 1, 2, 3, 4, 5, 6, 7, 8], before = null;
    for (let d = 0; d < 4; d++) { await w(350); if (!d) { await shot(`2-day${r}`); await audit('day'); } const goal = r && !d ? L.HABITS.stars(l, d) : L.best(l, d, before), g = goal; for (let i = 0; i < 9; i++) if (o[i] !== g[i]) { const j = o.indexOf(g[i]); await page.$eval(`#people [data-i="${o[i]}"]`, b => b.click()); if (!d && !i) await shot(`3-pick${r}`); await page.$eval(`#people [data-i="${g[i]}"]`, b => b.click()); [o[i], o[j]] = [o[j], o[i]]; } await w(350); if (d < 2) await shot(`4-ready${r}${d}`); await page.click('#go'); before = [...o]; await page.waitForFunction(() => /Next|Fin/.test(document.querySelector('#go').textContent)); if (!d) await shot(`5-done${r}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
