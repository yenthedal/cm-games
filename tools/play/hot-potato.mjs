// Palace 1 takes the lowest fee every time. Palace 2 makes the best choice.
import * as L from '../../games/hot-potato/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/hot-potato/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) { const g = all[r]; let s = L.begin();
    for (let i = 0; i < 8; i++) { await w(i ? 100 : 550); if (i === 0 || i === 6) await shot(`2-ask${r}${i}`); if (!i && !r) await audit('ask'); const to = r ? L.best(g, s) : L.cheapest(g, s); s = L.pass(s, g.potatoes[i], to, L.popped(g, i, to), r).state; await page.click(`.who[data-w="${to}"]`); await page.waitForSelector('#go:visible'); if (i === 2 || i === 4) { await w(260); await shot(`3-out${r}${i}`); } await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
