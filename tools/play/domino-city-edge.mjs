// Time running out with no guards, reduced motion, then the host skip.
export default async ({ page, base, shot, size }) => {
  await page.clock.install(); await page.emulateMedia({ reducedMotion: size === 'laptop' ? 'reduce' : 'no-preference' });
  await page.goto(`${base}/games/domino-city/index.html`); await page.fill('#seed', '23'); await page.click('#begin button');
  await page.clock.runFor(310000); console.log(size, await page.textContent('#say')); await page.click('#next'); await page.clock.runFor(500); console.log(size, 'later town gets', await page.textContent('#time'));
  await page.clock.runFor(30000); await shot('late'); await page.click('#help'); await page.click('#host'); await page.click('#host'); await page.clock.runFor(300); console.log(size, await page.textContent('#byline'), await page.textContent('.code'));
};
