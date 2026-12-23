// Runs on a fast clock. Day one cooks the next order first. Day two follows the strong plan.
import * as L from '../../games/kitchen-rush/logic.js';
import { SHIFT } from '../../games/kitchen-rush/data.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => new Promise(r => setTimeout(r, ms)), run = ms => page.clock.runFor(ms); await page.clock.install(); await page.goto(`${base}/games/kitchen-rush/index.html`); await run(500); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go'); const days = L.makeGame(1);
  for (const r of [0, 1]) {
    for (const k of [0, 1, 2]) { await run(200); const m = days[r][k], s = r ? L.plan(m).starts : L.byDue(m); if (!k) { await w(150); await shot(`2-ready${r}`); } await page.click('#go'); await run(300);
      for (let t = 0; t < SHIFT + 1; t++) { for (const [i, a] of s.entries()) if (a === t) await page.evaluate(n => document.querySelector(`.dish[data-n="${n}"]`).dispatchEvent(new Event('pointerdown')), i); await run(1000); if (t === 30 && k === 2) { await w(200); await shot(`3-busy${r}`); if (!r) await audit('busy'); } } await run(600); if (k === 1) await shot(`4-shut${r}`); await page.click('#go'); }
    for (let i = 0; i < 6; i++) { await run(400); await w(60); } await shot(`5-result${r}`); await page.click('#on');
  }
  await run(500); await w(200); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
