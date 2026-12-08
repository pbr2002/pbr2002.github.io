const {test, expect} = require('@playwright/test');

test('shows shared visit totals, translates without recounting, and handles unavailable statistics', async ({page, baseURL}) => {
  let requests = 0;
  let mode = 'ready';
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({reducedMotion:'reduce'});

  // Exercise the production-only branch using local assets and a simulated counter.
  // Automated tests must not add visits to the real public totals.
  await page.route('https://pbr2002.github.io/**', async route => {
    const url = new URL(route.request().url());
    const response = await route.fetch({url:baseURL + url.pathname + url.search});
    await route.fulfill({response});
  });
  await page.route('https://busuanzi.ibruce.info/busuanzi?*', async route => {
    requests++;
    if (mode === 'failed') return route.abort('failed');
    const callback = new URL(route.request().url()).searchParams.get('jsonpCallback');
    const payload = mode === 'invalid' ? {site_pv:null, site_uv:-1} : {site_pv:1374, site_uv:492};
    await route.fulfill({contentType:'application/javascript',body:`${callback}(${JSON.stringify(payload)});`});
  });

  await page.goto('https://pbr2002.github.io/?lang=zh');
  await expect(page.locator('#visit-stats')).toHaveAttribute('data-state','ready');
  await expect(page.locator('#total-pageviews')).toHaveText('1,374');
  await expect(page.locator('#total-visitors')).toHaveText('492');
  await expect(page.locator('#visit-status')).toHaveText('自接入统计起');
  await page.getByRole('button',{name:'Switch to English'}).click();
  await expect(page.getByRole('complementary',{name:'Website visit statistics'})).toContainText('Page views');
  await expect(page.locator('#visit-status')).toHaveText('Since tracking began');
  expect(requests).toBe(1);
  await page.setViewportSize({width:375,height:812});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

  for (mode of ['failed','invalid']) {
    await page.goto('https://pbr2002.github.io/?lang=zh');
    await expect(page.locator('#visit-stats')).toHaveAttribute('data-state','unavailable');
    await expect(page.locator('#total-pageviews')).toHaveText('—');
    await expect(page.locator('#total-visitors')).toHaveText('—');
    await expect(page.locator('#visit-status')).toHaveText('访问统计暂不可用');
    await expect(page.getByRole('heading',{level:1})).toBeVisible();
  }
  const productionRequests = requests;
  await page.goto('/');
  await expect(page.locator('#visit-stats')).toHaveAttribute('data-state','preview');
  expect(requests).toBe(productionRequests);
  expect(errors).toEqual([]);
});
