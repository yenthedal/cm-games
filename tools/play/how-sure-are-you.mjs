// Table one: the best play. Table two: counts every voice for the first three cards, then the best play.
import * as L from '../../games/how-sure-are-you/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/how-sure-are-you/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 6; k++) { const h = all[r][k], c = r && k < 3 ? L.votes(h) : L.best(h); await page.waitForFunction(n => document.querySelector('#stage').textContent.startsWith(`Card ${n}`), k + 1); await w(k ? 60 : 450); if (!k) { await shot(`2-card${r}`); await audit('card'); } for (const i of c.open.filter(i => !h.people[i].free)) await page.click(`#people li:nth-child(${i + 1}) button`); await page.click(`#suits button:nth-child(${c.suit + 1})`); if (k === 1) { await w(300); await shot(`3-ready${r}`); } await page.click(`[data-b="${c.bet}"]`); await page.waitForSelector('#go', { state: 'visible' }); if (k < 2) await shot(`4-open${r}${k}`); await page.click('#go'); }
    await page.waitForSelector('#on', { state: 'visible' }); await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
