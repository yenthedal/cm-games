// Calm day: one in for each one out. Windy day: pushes 7 for four turns, then the best calls.
import * as L from '../../games/ant-traffic/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/ant-traffic/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    let st = L.start(); for (let t = 0; t < 10; t++) { const n = r ? t < 4 ? 7 : L.best(all[r], t, st.q, st.s) : L.HABITS.pull(all[r], t, st.q, st.s, st.out); await page.waitForSelector('#call button:not([disabled])'); if (!t) { await shot(`2-turn${r}`); await audit('turn'); } if (t === 5) await shot(`3-mid${r}`); await page.click(`#call button:nth-child(${n + 1})`); if (t === 3) { await w(300); await shot(`4-walk${r}`); } const x = L.real(all[r], t, st, n); st = { q: x.q, s: x.s, out: x.out }; await w(200); }
    await w(2500); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
