// Pushes everything late in round 1, then plays the wiser plan with the arrow keys and drags in round 2.
import * as L from '../../games/lazy-genius/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), days = L.makeGame(1); await page.goto(`${base}/games/lazy-genius/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const d of [0, 1, 2]) { await w(200); const day = days[r][d], to = r ? L.best(day).starts : day.late; if (!r && !d) { const b = await page.locator('.job').nth(4).boundingBox(); await page.mouse.move(b.x + 20, b.y + 10); await page.mouse.down(); await page.mouse.move(b.x + 300, b.y + 10, { steps: 6 }); await page.mouse.up(); await w(200); await shot('2-drag'); await audit('play'); }
      for (let i = 6; i >= 0; i--) { await page.locator('.job').nth(i).focus(); for (let k = 0; k < 9; k++) await page.keyboard.press('ArrowLeft'); for (let k = day.early[i]; k < to[i]; k++) await page.keyboard.press('ArrowRight'); }
      await w(200); if (d === 2) await shot(`3-plan${r}`); await page.click('#go'); await page.waitForSelector('#go:visible'); await w(100); if (d === 2) { await shot(`4-done${r}`); await audit('done'); } await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
