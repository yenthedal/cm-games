// Round 1: one sour mango and the crate goes back. Round 2 follows the best rule.
import * as L from '../../games/one-bad-mango/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/one-bad-mango/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 8; k++) { const c = all[r][k], next = [0, 12]; let seen = [0, 0, 0, 0]; await w(k ? 60 : 420); if (!k) { await shot(`2-crate${r}`); if (!r) await audit('crate'); }
      for (;;) { const a = (r ? L.wise : L.fussy)(r, c, seen); if (a < 2) { if (k === 1) { await w(300); await shot(`3-taste${r}`); } await page.click(a ? '#back' : '#buy'); break; } const m = next[a - 2]++, j = r ? a - 2 : 0; await page.click(`[data-m="${m}"]`); seen = [...seen]; seen[j * 2]++; seen[j * 2 + 1] += c.sour[m]; }
      if (k === 1) { await w(500); await shot(`4-open${r}`); } await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
