// First visit: good answers. Second visit: gives the first two extras away, then good answers.
import * as L from '../../games/just-one-more-thing/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/just-one-more-thing/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    let s = L.start(), given = 0; for (let i = 0; i < 9; i++) { const q = all[r].list[i], d = r && !q.inside && given < 2 ? 'gift' : L.best(i, s, q, r); if (!q.inside && d === 'gift') given++; await w(350); if (!i) { await shot(`2-wish${r}`); await audit('wish'); } await page.click(`#${d}`); s = L.step(s, q, d, r).s; await page.waitForSelector('#next:not([hidden])'); if (i % 4 === 0) await shot(`3-after${r}${i}`); await page.click('#next'); }
    await w(1700); await shot(`4-result${r}`); await page.click('#on');
  }
  await w(300); await shot('5-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('6-more');
};
