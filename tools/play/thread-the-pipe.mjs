// Level one: the best lines. Level two: looks five squares ahead on the first two streets.
import * as L from '../../games/thread-the-pipe/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/thread-the-pipe/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 4; k++) { const s = all[r][k], line = (r && k < 2 ? L.near(s) : null) ?? s.top.line; await w(150); if (!k) { await shot(`2-street${r}`); await audit('street'); await page.click('[data-d="0"]'); await page.click('[data-d="c"]'); } for (let i = 1; i < line.length; i++) { const dx = line[i][0] - line[i - 1][0], dy = line[i][1] - line[i - 1][1]; await page.keyboard.press(dx > 0 ? 'ArrowRight' : dx < 0 ? 'ArrowLeft' : dy > 0 ? 'ArrowDown' : 'ArrowUp'); if (!k && i === 13) await shot(`3-half${r}`); } if (!k) { await w(300); await shot(`4-water${r}`); } await page.waitForSelector('#go', { state: 'visible' }); if (r && k < 2) await shot(`5-best${k}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
