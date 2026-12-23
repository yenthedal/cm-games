// Round 1 leaves the rows alone. Round 2 slides to the best layout with the arrow keys and one drag, and adds spares.
import * as L from '../../games/not-enough-tiles/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/not-enough-tiles/index.html`); await w(500); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const k of [0, 1, 2]) { await w(200); const m = all[r][k]; if (!k) { await shot(`2-room${r}`); if (!r) { await audit('room'); const b = await page.locator('.seg').nth(1).boundingBox(); await page.mouse.move(b.x + 100, b.y + 20); await page.mouse.down(); await page.mouse.move(b.x + 130, b.y + 20, { steps: 5 }); await page.mouse.up(); await page.locator('.seg').nth(2).click(); } }
      if (r) { for (const [i, o] of m.best.offs.entries()) { await page.locator('.seg').nth(i).focus(); for (let q = 0; q < o; q++) await page.keyboard.press('ArrowRight'); } for (let q = 0; q < L.bestSpare(m.best.tiles, m.p); q++) await page.click('#more'); }
      await w(200); if (k === 2) await shot(`3-plan${r}`); await page.click('#go'); await page.waitForSelector('#go:visible'); if (k === 0) { await shot(`4-laid${r}`); await audit('laid'); } await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
