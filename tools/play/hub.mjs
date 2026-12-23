export default async ({ page, base, shot, audit }) => {
  await page.goto(`${base}/index.html`); await page.waitForTimeout(400); await shot('1-street'); await audit('street');
  const n = await page.locator('.shop').count(); for (const h of await page.locator('.shop').evaluateAll(a => a.map(x => x.href))) if ((await page.request.get(h)).status() !== 200) console.log('dead link', h);
  await page.click('#view'); await shot('2-list'); await audit('list'); console.log(n, 'shops');
};
