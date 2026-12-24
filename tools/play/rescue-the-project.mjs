// River 1: weeks 1 to 3 watch only the coal, then the best repairs. River 2: the best repairs.
import * as L from '../../games/rescue-the-project/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/rescue-the-project/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    const good = L.best(all[r]), bad = L.byCoal(all[r]); await w(250); for (let k = 0; k < 8; k++) { const f = !r && k < 3 ? bad[k] : good[k]; await page.waitForFunction(() => !document.querySelector('#boats.off')); if (k === 0 || k === 4) { await shot(`2-week${r}${k}`); if (!k) await audit('week'); } await page.click(`.fix[data-b="${f.boat}"][data-k="${f.kind}"]`); if (!k) { await w(200); await shot(`3-fix${r}`); } }
    await page.waitForSelector('#on', { state: 'visible' }); await w(1700); await shot(`4-result${r}`); await page.click('#on');
  }
  await w(300); await shot('5-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('6-more');
};
