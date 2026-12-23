// Garden 1: digs under the tree and one pot with the wrong width. The others are read well.
import * as L from '../../games/ghost-lines/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/ghost-lines/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const k of [0, 1]) { const g = all[r][k], good = L.perfect(g), tree = g.things.find(t => t.kind === 'tree'), plan = r + k ? good : [{ x: tree.x, y: L.top(tree), soil: 4 }, { ...good[0], soil: good[0].soil + (good[0].soil > 3 ? -1 : 1) }, ...good.slice(1)]; await w(1700); if (!k) { await shot(`2-garden${r}`); if (!r) await audit('garden'); } let soil = 2;
      for (const [n, h] of plan.entries()) { const b = await page.locator('#echo').boundingBox(), u = b.width / 20, put = [b.x + h.x * u, b.y + h.y * u]; await page.mouse.move(b.x + (h.x > 10 ? 2 : 18) * u, b.y + (h.y > 9 ? 3 : 15) * u); await page.mouse.down(); await page.mouse.up(); await page.mouse.move(...put); await page.mouse.down(); await page.mouse.up(); while (soil !== h.soil) { const d = Math.sign(h.soil - soil); await page.click(d > 0 ? '#wide' : '#thin'); soil += d; } if (n === 1) await shot(`3-fit${r}${k}`); await page.click('#go'); await w(640); if (n === 1 && !(r + k)) await shot('4-dug'); }
      await shot(`4-end${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(400); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
