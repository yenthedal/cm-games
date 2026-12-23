// House 1 swaps in green walls. The others are the least smoky ones.
import * as L from '../../games/less-smoke-please/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/less-smoke-please/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const k of [0, 1]) { const h = all[r][k], g = h.stuff.findIndex(s => s.id === 'garden'), goal = r + k ? h.top : [g, g, ...L.usual(h).slice(2)]; await w(200); if (!k) { await shot(`2-house${r}`); if (!r) await audit('house'); }
      for (const i of [4, 3, 2, 1, 0]) { await page.click(`.floor[data-i="${i}"]`); await page.click(`.card[data-m="${goal[i]}"]`); if (i === 3 && r) { await w(350); await shot(`3-middle${k}`); } } await w(300); await shot(`4-plan${r}${k}`); const shown = +await page.textContent('#smoke'); if (shown !== L.smoke(h, goal)) throw new Error(`smoke ${shown}`); await page.click('#go'); await page.waitForFunction(() => /Next|Look/.test(document.querySelector('#go').textContent)); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
