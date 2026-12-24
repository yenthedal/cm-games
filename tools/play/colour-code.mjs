// A painter who marks the next hole first, and waits in the rain until the paint will last. Street 1 misses every third hole.
// The clock of the page is moved by hand, so that six streets take seconds.
import * as L from '../../games/colour-code/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  await page.clock.install({ time: 0 }); await page.addInitScript(() => { window.requestAnimationFrame = f => setTimeout(() => f(performance.now()), 100); }); const all = L.makeGame(1); await page.goto(`${base}/games/colour-code/index.html`); await page.clock.pauseAt(60000); await page.clock.runFor(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const k of [0, 1, 2]) { const s = all[r][k]; let t = 0; const to = async x => { if (x > t) { await page.clock.runFor(Math.round((x - t) * 1000)); t = x; } }; await to(0.3); if (!r && !k) await audit('street'); const m = await page.evaluate(() => { const c = document.querySelector('#road').getScreenCTM(); return [c.a, c.e, c.f]; }); let n = 0;
      for (const h of s.holes) { n++; await to(r ? h.due - 5 : h.from + 0.2); if (r || k || n % 3) for (const l of h.lines) { await page.click(`.can[data-c="${s.lines[l.line].kind}"]`); const p = l.dots.map(i => s.dots[i].map((v, q) => v * m[0] + m[1 + q])); await page.mouse.move(...p[0]); await page.mouse.down(); for (const q of p.slice(1)) await page.mouse.move(...q); await page.mouse.up(); } if (!k && n === 3) await shot(`2-street${r}`); if (!k && n === 5) { await to(s.holes[2].due + 0.4); await shot(`3-dig${r}`); } }
      await to(s.end + 0.4); await page.waitForSelector('#go', { state: 'visible' }); if (!k) await shot(`4-end${r}`); await page.click('#go'); }
    await page.clock.runFor(1800); await shot(`5-result${r}`); await page.click('#on');
  }
  await page.clock.runFor(400); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
