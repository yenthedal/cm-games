// Table 1: the nearest parcel each time. The others: the best plan.
import * as L from '../../games/crane-master/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/crane-master/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const k of [0, 1]) { const j = all[r][k], st = r + k ? j.top.st : L.nearest(j, j.top.spot); await w(200); if (!k) { await shot(`2-table${r}`); if (!r) await audit('table'); } await page.locator(`#table [data-s="${j.top.spot}"]`).dispatchEvent('click'); if (!k) await shot(`3-place${r}`); let n = 0; for (const i of st.done) { await page.locator(`#table [data-p="${i}"]`).dispatchEvent('click'); if (!k && n === 3) { await w(500); await shot(`4-lift${r}`); } else { await w(60); await page.locator('#table').dispatchEvent('click'); } n++; await page.waitForFunction(q => document.querySelector('#count').textContent.startsWith(q) || /Next|Fold/.test(document.querySelector('#go').textContent), String(n)); await w(30); } await page.waitForFunction(() => /Next|Fold/.test(document.querySelector('#go').textContent)); await shot(`5-end${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
