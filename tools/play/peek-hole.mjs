// Yard 1: digs the first ditch without a look. The others follow the best plan.
import * as L from '../../games/peek-hole/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/peek-hole/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  const cell = async c => { const b = await page.locator('#map').boundingBox(), u = b.width / 8; await page.mouse.click(b.x + (c % 8 + 0.5) * u, b.y + (Math.floor(c / 8) + 0.5 + 0.75) * u); };
  for (const r of [0, 1]) {
    for (const k of [0, 1, 2]) { const y = all[r][k]; let set = y.full, left = 3; await w(200); if (!k) { await shot(`2-yard${r}`); if (!r) await audit('yard'); }
      if (!(r + k)) await page.click('[data-l="3"]'); else for (;;) { const a = L.best(y, set, left); if (a.cell === undefined) { await page.click(`[data-l="${a.lane}"]`); break; } await cell(a.cell); if (left === 3 && !k) await shot(`3-pick${r}`); await page.click('#go'); await w(350); set = L.after(y, set, a.cell); left -= 1; if (left === 2) await shot(`4-peek${r}${k}`); }
      await page.click('#go'); await w(1700); await shot(`5-canal${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
