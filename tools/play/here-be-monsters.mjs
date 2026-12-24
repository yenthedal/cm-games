// Big purse: the best plans. Small purse: chance times loss alone on the first voyage, then the best plans.
import * as L from '../../games/here-be-monsters/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/here-be-monsters/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 3; k++) { const t = all[r][k], p = r && !k ? L.sums(t) : L.best(t); await w(200); if (!k) { await shot(`2-map${r}`); await audit('map'); } for (let i = 0; i < 5; i++) { await page.click(`#beasts button:nth-child(${i + 1})`); await page.click(`#how [data-a="${p[i]}"]`); if (i === 2 && !k) await shot(`3-half${r}`); } await page.click('#go'); await w(2100); if (!k) await shot(`4-sail${r}`); await page.waitForFunction(() => /Next|inn/.test(document.querySelector('#go').textContent), null, { timeout: 15000 }); await shot(`5-home${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
