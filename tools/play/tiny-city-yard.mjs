// Yard 1 stays as it is after two swaps. The others use the best plan.
import * as L from '../../games/tiny-city-yard/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/tiny-city-yard/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go'); let last;
  for (const r of [0, 1]) {
    for (const k of [0, 1]) { let y = all[r][k]; if (y.later) y = L.later(y, last); let plan = [...y.start]; const goal = r + k ? L.best(y).plan : L.swap(plan, plan[0], plan[1]); await w(350); await shot(`2-yard${r}${k}`); if (!r && !k) await audit('yard');
      const click = async s => { const b = plan.indexOf(s); await page.click(b < 0 ? `.spot[data-s="${s}"]` : `.box[data-b="${b}"]`, { force: true }); };
      for (let b = 0; b < 7; b++) if (plan[b] !== goal[b]) { const a = plan[b], c = goal[b]; if (b === 1) { const p = await page.locator(`.box[data-b="${b}"]`).boundingBox(), i = plan.indexOf(c), q = await page.locator(i < 0 ? `.spot[data-s="${c}"]` : `.box[data-b="${i}"]`).boundingBox(); await page.mouse.move(p.x + 20, p.y + 20); await page.mouse.down(); await page.mouse.move(q.x + 24, q.y + 24, { steps: 4 }); await page.mouse.up(); } else { await click(a); if (b === 2 && r) { await w(120); await shot('3-held'); } await click(c); } plan = L.swap(plan, a, c); await w(340); }
      const shown = +await page.textContent('#steps'); if (shown !== L.steps(y, plan)) throw new Error(`steps ${shown} ${L.steps(y, plan)}`); last = plan; if (r + k) await shot(`4-best${r}${k}`); await page.click('#go'); await w(400); if (!k) await shot(`4-taped${r}`); await page.click('.top'); await w(150); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
