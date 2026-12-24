// Year one: the best number of pots. Year two: plays as if rain did not bring rain and the big clouds were early.
import * as L from '../../games/rainy-day-jar/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/rainy-day-jar/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    const ns = L.run(all[r], r ? L.HABITS.now : L.best).ns; for (let t = 0; t < 8; t++) { await w(150); if (!t) { await shot(`2-week${r}`); await audit('week'); } for (let i = 0; i < ns[t]; i++) await page.click('#more'); if (t === 5) await shot(`3-mid${r}`); await page.click('#go'); await w(300); await page.waitForFunction(() => !document.querySelector('#go').disabled); if (t % 3 === 1) await shot(`4-after${r}${t}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
