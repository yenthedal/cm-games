// Wedding 1: obeys everybody. The others use the best plan.
import * as L from '../../games/wedding-in-10-days/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/wedding-in-10-days/index.html`); await w(1300); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const k of [0, 1]) { const q = all[r][k], goal = r + k ? q.top.plan : L.best(q, () => true).plan, plan = goal.map((_, j) => (j * 3 + 2) % 8); await w(200); if (!k) { await shot(`2-plan${r}`); if (!r) await audit('plan'); } if (r + k === 0) { const l = q.links.find(l => l.real); goal[l.a] += goal[l.b]; goal[l.b] = goal[l.a] - goal[l.b]; goal[l.a] -= goal[l.b]; }
      for (let j = 0; j < 8; j++) if (plan[j] !== goal[j]) { await page.click(`[data-d="${plan[j]}"]`); if (j < 3) await shot(`3-pick${r}${k}`); await page.click(`[data-d="${goal[j]}"]`); const o = plan.indexOf(goal[j]); plan[o] = plan[j]; plan[j] = goal[j]; } await w(300); await shot(`4-ready${r}${k}`); await page.click('#go'); if (r + k === 0) { await w(1500); await shot('5-run'); } await page.waitForFunction(() => /Next|Eat/.test(document.querySelector('#go').textContent)); await shot(`5-end${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
