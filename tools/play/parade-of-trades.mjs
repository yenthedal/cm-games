// A mix: uncle and tea on street 1, the patient plan on street 2.
import * as L from '../../games/parade-of-trades/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms); await page.goto(`${base}/games/parade-of-trades/index.html`); await w(500); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin button'); await w(500);
  for (const r of [0, 1]) {
    const m = L.makeRound(1, r), plan = r ? L.patient(m).picks : m.offers.map((o, d) => o.includes('uncle') && d % 2 ? ['uncle', 2] : L.options(m, L.newState(m)).length && o.includes('tray') ? ['tray', 1 + d % (m.shops.length - 1)] : o.includes('tea') ? ['tea', 1] : null);
    for (let d = 0; d < m.days; d++) {
      const p = plan[d]; if (d === 0 || d === 8) { await w(300); await shot(`${2 + r * 3}-day${d}`); if (!d) await audit('play'); }
      if (p && m.offers[d].includes(p[0])) { await page.click(`.card[data-c=${p[0]}]`); if (!d) { await w(250); await shot(`${2 + r * 3}-choose`); } await page.locator(`#shop${p[1]}`).click(); }
      await page.click('#cup'); if (d === 4) { await w(620); await shot(`${2 + r * 3}-toss`); await w(1050); await shot(`${2 + r * 3}-walk`); } await page.waitForFunction(d => document.body.dataset.on === 'result' || document.querySelector('#day').textContent.startsWith(`Day ${d + 2} `), d); 
    }
    await page.waitForSelector('#on:visible'); await w(1700); if (r) await shot('6-result'); await page.click('#on'); await w(400);
  }
  await shot('8-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code'));
  await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.9)); await shot('9-more');
};
