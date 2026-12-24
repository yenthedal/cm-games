// Good glue: the best detective. Second round: patches everything once and blames, then the best detective.
import * as L from '../../games/nearly/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1), card = (r, i) => page.click(`#cards [data-r="${r}"][data-i="${i}"]`); await page.goto(`${base}/games/nearly/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let n = 0; n < 3; n++) { const c = all[r][n], who = r && !n ? L.HABITS.patch : L.best; let k = L.start(); await page.waitForSelector('#cards button:not([disabled])'); await w(150); if (!n) { await shot(`2-case${r}`); await audit('case'); } if (r && !n) { await page.click('#blame'); await shot('3-blame'); }
      for (;;) { const a = who(c, k); if (a.fix) { for (const [row, l] of [a.fix.near, a.fix.mid, a.fix.deep].entries()) for (let i = 0; i < l.length; i++) if (l[i]) { await card(row, i); await page.click('#fix'); } break; } await card(a.row, a.i); await page.click('#why'); k = L.ask(c, k, a.row, a.i); }
      if (n < 2) await shot(`4-ready${r}${n}`); await page.click('#go'); await w(400); await page.waitForFunction(() => !document.querySelector('#go').disabled); if (n < 2) await shot(`5-night${r}${n}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
