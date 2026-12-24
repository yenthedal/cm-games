// First tour: the best catcher. Second tour: believes the posters twice, then calls as the best plan says.
import * as L from '../../games/pick-your-partner/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/pick-your-partner/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 5; k++) { const s = all[r][k], b = L.best(s); await w(150); if (!k) { await shot(`2-show${r}`); await audit('show'); } if (r && k < 2) await page.click(`#men li:nth-child(${L.poster(s) + 1}) .man`); else { for (let i = 0; i < 4; i++) if (b.called[i]) await page.click(`#men li:nth-child(${i + 1}) button.call`); await page.click(`#men li:nth-child(${b.i + 1}) .man`); } if (k === 2) await shot(`3-ready${r}`); await page.click('#go'); await w(700); if (!k) await shot(`4-fly${r}`); await page.waitForFunction(() => /Next|Bow/.test(document.querySelector('#go').textContent)); await shot(`5-done${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
