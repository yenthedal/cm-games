// Weak play, time running out, reduced motion and the host skip.
export default async ({ page, base, shot, size }) => {
  const w = ms => page.waitForTimeout(ms);
  await page.clock.install(); await page.emulateMedia({ reducedMotion: size === 'laptop' ? 'reduce' : 'no-preference' });
  await page.goto(`${base}/games/opening-night/index.html`); await page.click('#begin button'); await page.clock.runFor(2000);
  await page.clock.runFor(301000); await page.clock.runFor(6000);
  console.log(size, 'after timeout, time left', await page.textContent('#time'), 'button', await page.textContent('#go'));
  await page.clock.runFor(60000); await page.clock.runFor(8000); console.log(size, 'screen', await page.evaluate(() => document.body.dataset.on), await page.textContent('#rtotal')); await shot('weak');
  await page.click('#help'); await page.click('#host'); await page.click('#host'); await page.clock.runFor(500); console.log(size, await page.textContent('.code'), await page.textContent('.why >> nth=1'));
};
