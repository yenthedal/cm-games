// Village 1 finishes one house after the other. The rest follow the best plan.
import * as L from '../../games/monsoon-race/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/monsoon-race/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const k of [0, 1]) { const v = all[r][k], pick = r + k ? L.planner : L.oneByOne; let s = L.START; await w(150); if (!k) { await shot(`2-village${r}`); await audit('village'); }
      for (let i = 0; i < 14; i++) { if (await page.locator('#go').isVisible()) break; const c = pick(v, s, i, v.sol); if (c[1]) await page.click('#cloth'); if (c[0] < 0) await page.click('#rest'); else await page.locator(`[data-h="${c[0]}"] .hit`).click({ force: true, position: { x: 30, y: 60 } }); if (!k && i === 8) { await w(60); await shot(`3-week${r}`); } s = L.week(v, s, i, c[0], v.rain[i], c[1]).s; for (let q = 0; q < 4; q++) { await w(75); await page.mouse.move(5, 300); await page.keyboard.press('Shift'); } await page.waitForFunction(i => +document.querySelector('#week').textContent > i + 1 || i > 12 || !document.querySelector('#go').hidden, i); await w(30); }
      await page.waitForSelector('#go', { state: 'visible' }); if (!k) await shot(`4-end${r}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
