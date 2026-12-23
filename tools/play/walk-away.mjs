// Round 1 never stops. Round 2 keeps a cool head.
import * as L from '../../games/walk-away/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/walk-away/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const k of [0, 1, 2, 3]) { const t = all[r][k], to = r ? L.coolStop(t) : t.legs; await w(150); if (!k) { await shot(`2-trip${r}`); if (!r) await audit('trip'); }
      for (let l = 0; l < to; l++) { await page.click('#on1'); await w(720); if (l === 1 && k === 1) await shot(`3-card${r}`); await page.click('.top'); await page.waitForFunction(q => document.querySelector('#go:not([hidden])') || !document.querySelector('#signs').classList.contains('wait'), l); if (l === 1 && k === 2) await shot(`3-stop${r}`); }
      if (to < t.legs) await page.click('#off'); await w(150); if (k === 2) await shot(`4-end${r}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
