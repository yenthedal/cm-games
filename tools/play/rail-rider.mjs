// Morning 1: everybody fast, eight minutes apart. The others follow the best plan.
import * as L from '../../games/rail-rider/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/rail-rider/index.html`); await w(1500); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const k of [0, 1]) { const d = all[r][k], goal = r + k ? d.top.plan : [0, 1, 2, 3].map(i => ({ start: i * 8, speed: 2 })); await w(200); if (!k) { await shot(`2-morning${r}`); if (!r) await audit('morning'); }
      for (const i of [3, 2, 1, 0]) { await page.click(`[data-t="${i}"]`); await page.click(`[data-s="${goal[i].speed}"]`); if (goal[i].start) { const b = await page.locator('.view').boundingBox(), f = b.width > 500 ? b.height / 30 : 13, x = (b.width - f * 5.8) / 165, y = b.y + b.height - 4; await page.mouse.move(b.x + 40, y); await page.mouse.down(); await page.mouse.move(b.x + 40 + goal[i].start * x + 0.2, y, { steps: 3 }); await page.mouse.up(); let v = +await page.textContent('#at'); while (v !== goal[i].start) { await page.click(v < goal[i].start ? '#more' : '#less'); v = +await page.textContent('#at'); } } } await shot(`3-ready${r}${k}`); await page.click('#go'); await w(900); if (!k) await shot(`4-run${r}`); await page.waitForFunction(() => /Next|Close/.test(document.querySelector('#go').textContent)); await shot(`5-end${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
