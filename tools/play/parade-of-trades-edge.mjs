// Nobody plays: time runs out and the dice finish alone. Then a skip. Reduced motion on laptop.
export default async ({ page, base, shot, size }) => {
  await page.clock.install(); await page.emulateMedia({ reducedMotion: size === 'laptop' ? 'reduce' : 'no-preference' }); await page.goto(`${base}/games/parade-of-trades/index.html`); await page.click('#begin button'); await page.clock.runFor(1000);
  if (size === 'laptop') { await page.click('#cup'); await page.clock.runFor(3000); await shot('reduced'); console.log(await page.textContent('#day')); }
  await page.clock.runFor(300000); for (let i = 0; i < 40 && await page.locator('[data-screen=play]').isVisible(); i++) await page.clock.runFor(400); await page.clock.runFor(3000); await shot('late'); console.log(size, await page.textContent('#rfacts'));
  await page.click('#on'); await page.clock.runFor(300); await page.click('#help'); await page.click('#host'); await page.click('#host'); await page.clock.runFor(300); console.log(size, await page.textContent('#byline'));
};
