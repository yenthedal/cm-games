// Pots 1 to 3: one look at the end. The others: the best looks.
import * as L from '../../games/pass-or-break/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/pass-or-break/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 10; k++) { const p = all[r][k], plan = r || k > 2 ? L.best(p) : L.ATEND; await w(120); if (k === 2) { await shot(`2-pot${r}`); await audit('pot'); } for (let i = 0; i < 4; i++) { await page.click(plan[i] ? '#eye' : '#skip'); if (k === 2 && i === 1) { await w(500); await shot(`3-mid${r}`); } if (plan[i]) { await w(90); await page.click('#say'); await w(90); } } await page.waitForSelector('#go', { state: 'visible' }); if (k === 2 || k === 9) await shot(`4-end${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
