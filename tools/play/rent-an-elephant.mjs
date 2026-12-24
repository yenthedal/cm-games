// Year one: the best plan. Year two: counts the unsure weeks as sure in the first season, then the best plan.
import * as L from '../../games/rent-an-elephant/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/rent-an-elephant/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go'); const buy = async (from, to) => { for (let i = 0; i < 4; i++) for (let n = from[i]; n < to[i]; n++) await page.click(`#kinds li:nth-child(${i + 1}) [data-d="1"]`); };
  for (const r of [0, 1]) {
    for (let k = 0; k < 3; k++) { const s = all[r][k], a = r && !k ? L.always(s) : L.pick(s), b = L.pick2(s, a); await w(150); if (!k) { await shot(`2-season${r}`); await audit('season'); } await buy([0, 0, 0, 0], a); if (!k) await shot(`3-ready${r}`); await page.click('#go'); await w(300); await page.waitForFunction(() => !document.querySelector('#go').disabled); if (r) await shot(`4-half${k}`); if (await page.textContent('#go') === 'Go on') { await buy(a, b); await page.click('#go'); await w(200); await page.waitForFunction(() => !document.querySelector('#go').disabled); } if (!k) await shot(`5-end${r}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
