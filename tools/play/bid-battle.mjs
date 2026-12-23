// Eager on day 1 (guess + 5), careful on day 2.
import * as L from '../../games/bid-battle/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  await page.clock.install(); const w = ms => page.clock.runFor(ms), real = shot; shot = async n => { await new Promise(r => setTimeout(r, 500)); await real(n); }; await page.goto(`${base}/games/bid-battle/index.html`); await w(500); await shot('1-start'); await audit('start');
  await page.fill('#team', 'Chai'); await page.click('#begin button'); const m = L.makeMarket(1);
  for (const d of [0, 1]) {
    const care = L.careful(m[d], d ? 3 : 0);
    for (const [i, p] of m[d].entries()) {
      await w(700); if ((!d && (i === 0 || i === 4)) || (d && i === 1)) { await shot(`${2 + d * 3}-poster${i}`); await audit('play'); }
      const looked = d && care[i].looked; if (looked) { await page.click('#look'); await w(50); }
      const ask = d ? care[i].ask : p.guess + 3, from = looked ? p.sharp : p.guess; if (ask === null) await page.click('#pass'); else { let k = ask - from; while (k) { const s = Math.abs(k) >= 5 ? 5 * Math.sign(k) : Math.sign(k); await page.click(`.type[data-d="${s}"]`); k -= s; } await page.click('#bid'); }
      for (let k = 0; k < 10; k++) await w(250); if (!d && (i === 0 || i === 5)) await shot(`3-sold${i}`); await page.click('#next');
    }
    await w(1500); await w(700); await shot(`${4 + d * 3}-result`); await page.click('#on'); await w(300);
  }
  await shot('8-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code'));
  await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.9)); await shot('9-more');
};
