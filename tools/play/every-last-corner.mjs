// Fort 1: three middling photos, then back for more. The others use the best plan.
import * as L from '../../games/every-last-corner/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1), ready = re => page.waitForFunction(s => { const b = document.querySelector('#go'); return !b.hidden && new RegExp(s).test(b.textContent); }, re); await page.goto(`${base}/games/every-last-corner/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const k of [0, 1]) { const s = all[r][k], top = L.spotsIn(s.top.set); await w(200); if (!k) { await shot(`2-plan${r}`); if (!r) await audit('plan'); } const now = r + k ? top : top.slice(0, 3); for (const i of now) await page.click(`[data-i="${i}"]`); await w(260); await shot(`3-cameras${r}${k}`); await page.click('#go'); await ready('back|fort|album'); await w(500); await shot(`4-seen${r}${k}`);
      if (!(r + k)) { await page.click('#go'); for (const i of top.slice(3)) await page.click(`[data-i="${i}"]`); await page.click('#go'); await ready('fort'); await shot('4-second'); } else if (await page.isVisible('#home')) { await page.click('#home'); } await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
