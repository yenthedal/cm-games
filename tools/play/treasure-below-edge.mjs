// Digs blind until broke, lets round 2 run out of time, then checks the ending. Reduced motion on laptop.
export default async ({ page, base, shot, size }) => {
  await page.clock.install(); await page.emulateMedia({ reducedMotion: size === 'laptop' ? 'reduce' : 'no-preference' });
  await page.goto(`${base}/games/treasure-below/index.html`); await page.click('#begin button'); await page.clock.runFor(300); await page.click('.toolbtn[data-tool=dig]');
  for (const i of [2, 28, 30, 9, 31, 16, 40, 23]) { if (await page.locator('.toolbtn[data-tool=dig]').isDisabled()) break; await page.locator(`#garden [data-i="${i}"]`).click(); await page.clock.runFor(2500); }
  console.log(size, 'coins', await page.textContent('#coins')); if (await page.evaluate(() => document.body.dataset.on) === 'play') { await page.click('#stop'); await page.click('#stop'); }
  await page.clock.runFor(4000); await shot('broke'); await page.click('#on'); await page.clock.runFor(300000); console.log(size, 'after time', await page.evaluate(() => document.body.dataset.on)); await page.click('#help'); await page.click('#host'); await page.click('#host'); await page.clock.runFor(300); console.log(size, await page.textContent('#byline'));
};
