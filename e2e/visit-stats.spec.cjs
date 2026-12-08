const {test, expect} = require('@playwright/test');

test('deduplicates returning visitors across reopened tabs and browser state without third-party cookies', async ({page, context, browser, baseURL}) => {
  let requests = 0;
  let mode = 'ready';
  let pageViews = 1373;
  const identities = new Set();
  const authorizations = [];
  const errors = [];
  const cors = {
    'access-control-allow-origin':'https://pbr2002.github.io',
    'access-control-allow-methods':'POST, OPTIONS',
    'access-control-allow-headers':'authorization,x-bsz-referer',
    'access-control-expose-headers':'Set-Bsz-Identity',
  };

  async function installRoutes(target) {
    target.on('page', p => p.on('pageerror', error => errors.push(error.message)));
    await target.route('https://pbr2002.github.io/**', async route => {
      const url = new URL(route.request().url());
      const response = await route.fetch({url:baseURL + url.pathname + url.search});
      await route.fulfill({response});
    });
    await target.route('https://bsz.dusays.com/api', async route => {
      const request = route.request();
      if (request.method() === 'OPTIONS') return route.fulfill({status:204,headers:cors});
      requests++;
      expect(request.method()).toBe('POST');
      expect(request.headers()['x-bsz-referer']).toBe('https://pbr2002.github.io/');
      const authorization = request.headers().authorization;
      authorizations.push(authorization);
      if (mode === 'failed') return route.abort('failed');
      if (mode === 'invalid') return route.fulfill({headers:cors,json:{success:true,data:{site_pv:null,site_uv:-1}}});
      const identity = authorization?.replace('Bearer ','') || `test-identity-${identities.size + 1}`;
      identities.add(identity);
      pageViews++;
      await route.fulfill({headers:{...cors,'Set-Bsz-Identity':identity},json:{success:true,data:{site_pv:pageViews,site_uv:491 + identities.size}}});
    });
  }

  async function expectTotals(p, views, visitors) {
    await expect(p.locator('#visit-stats')).toHaveAttribute('data-state','ready');
    await expect(p.locator('#total-pageviews')).toHaveText(views.toLocaleString('en'));
    await expect(p.locator('#total-visitors')).toHaveText(String(visitors));
  }

  // The simulated service is shared across contexts; tests never touch live totals.
  await installRoutes(context);
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('https://pbr2002.github.io/?lang=zh');
  await expectTotals(page,1374,492);
  expect(await page.evaluate(()=>localStorage.getItem('boren-visit-identity'))).toBe('test-identity-1');
  await page.getByRole('button',{name:'Switch to English'}).click();
  await expect(page.getByRole('complementary',{name:'Website visit statistics'})).toContainText('Page views');
  await expect(page.locator('#visit-status')).toContainText('deduplicated by browser');
  expect(requests).toBe(1);
  await page.reload();
  await expectTotals(page,1375,492);
  expect(authorizations[1]).toBe('Bearer test-identity-1');

  await page.close();
  const reopened = await context.newPage();
  await reopened.goto('https://pbr2002.github.io/?lang=en');
  await expectTotals(reopened,1376,492);

  const saved = await context.storageState();
  const restored = await browser.newContext({storageState:{cookies:[],origins:saved.origins},reducedMotion:'reduce'});
  try {
    await installRoutes(restored);
    const p = await restored.newPage();
    await p.goto('https://pbr2002.github.io/');
    await expectTotals(p,1377,492);
    expect(authorizations[3]).toBe('Bearer test-identity-1');
  } finally { await restored.close(); }

  const otherVisitor = await browser.newContext({userAgent:'Portfolio regression: another visitor',reducedMotion:'reduce'});
  try {
    await installRoutes(otherVisitor);
    const p = await otherVisitor.newPage();
    await p.goto('https://pbr2002.github.io/');
    await expectTotals(p,1378,493);
  } finally { await otherVisitor.close(); }

  // A returning visitor also sees visits made by other people, not a frozen local total.
  await reopened.goto('https://pbr2002.github.io/?lang=en');
  await expectTotals(reopened,1379,493);
  await reopened.setViewportSize({width:375,height:812});
  expect(await reopened.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

  for (mode of ['failed','invalid']) {
    await reopened.goto('https://pbr2002.github.io/?lang=zh');
    await expect(reopened.locator('#visit-stats')).toHaveAttribute('data-state','unavailable');
    await expect(reopened.locator('#total-pageviews')).toHaveText('—');
    await expect(reopened.locator('#total-visitors')).toHaveText('—');
    await expect(reopened.locator('#visit-status')).toHaveText('访问统计暂不可用');
    await expect(reopened.getByRole('heading',{level:1})).toBeVisible();
  }
  const productionRequests = requests;
  await reopened.goto(baseURL);
  await expect(reopened.locator('#visit-stats')).toHaveAttribute('data-state','preview');
  expect(requests).toBe(productionRequests);
  expect(errors).toEqual([]);
});
