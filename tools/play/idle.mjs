// Nobody touches anything: the game must still reach its end in time. Then the host skips at once. GAME=<slug>
export default async ({ page, base, shot, size }) => {
  const url = `${base}/games/${process.env.GAME}/index.html`, w = ms => new Promise(r => setTimeout(r, ms));
  await page.clock.install(); if (process.env.GAME === 'colour-code') await page.addInitScript(() => { window.requestAnimationFrame = f => setTimeout(() => f(performance.now()), 100); }); // ten pictures a second are enough here
  await page.emulateMedia({ reducedMotion: size === 'laptop' ? 'reduce' : 'no-preference' }); await page.goto(url); await page.click('#begin [type=submit]');
  for (const r of [1, 2]) { if (await page.evaluate(() => document.body.dataset.on === 'reveal')) break; let t = 0; while (await page.locator('[data-screen=play]').isVisible() && t < 700) { await page.clock.runFor(2000); t += 2; } console.log(size, `round ${r} untouched: ${t} s`); await page.clock.runFor(3000); await w(300); await shot(`idle${r}`); await page.click('#on'); await page.clock.runFor(300); }
  await page.clock.runFor(4000); console.log(size, await page.textContent('#byline'), await page.textContent('.code'));
  await page.reload(); await page.click('#begin [type=submit]'); await page.clock.runFor(700); await page.click('#help'); await page.click('#host'); await page.click('#host'); await page.clock.runFor(4000); await w(300); await shot('skip'); console.log(size, 'skip:', await page.textContent('#byline'));
};
