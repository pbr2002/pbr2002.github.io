const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test('switches the full page language and remembers the choice', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/庞博仁/);
  await expect(page.locator('#experience')).toContainText('内容审核流程自动化');
  const linkpos = page.locator('#experience .experience-card').first();
  await expect(linkpos.locator('.experience-main p').nth(2)).toContainText('迁移阶段 93 项本地测试通过');
  await expect(linkpos).toContainText('AI 先识别意图');
  await expect(linkpos).toContainText('问候、精确查价和简单推荐直接用模板回复或查库');
  await expect(linkpos.locator('.experience-proof span')).toHaveText(['验证 4 个端到端场景', '3 个场景：模型调用从 2 次降至 1 次']);
  await expect(linkpos.locator('.experience-note')).toHaveText('使用本地 PostgreSQL 和真实 OpenRouter 调用验证。');
  await expect(page.locator('#skills')).toHaveCount(0);
  await expect(page.locator('#experience .experience-card')).toHaveCount(2);
  await expect(page.locator('.education-card').getByRole('heading', {name:'新南威尔士大学',exact:true})).toBeVisible();

  await page.getByRole('button', { name: 'Switch to English' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#experience')).toContainText('Submitted it for review', { ignoreCase: true });
  await expect(linkpos.locator('.experience-main p').nth(2)).toContainText('During the migration, 93 tests passed locally.');
  await expect(linkpos).toContainText('AI classifies intent first');
  await expect(linkpos).toContainText('supported greetings, exact price queries and simple recommendations are handled with templates or database lookups');
  await expect(linkpos.locator('.experience-proof span')).toHaveText(['4 end-to-end scenarios tested', '3 scenarios: one model call instead of two']);
  await expect(linkpos.locator('.experience-note')).toHaveText('Tested with local PostgreSQL and live OpenRouter calls.');
  await expect(page.locator('#skills')).toHaveCount(0);
  await expect(page.locator('.education-card').getByRole('heading', {name:'UNSW Sydney',exact:true})).toBeVisible();
  await expect(page).toHaveTitle(/Portfolio/);
  await expect(page.getByRole('button', { name: 'Switch to English' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#projects').getByRole('heading', { name: 'Bilingual, interactive personal portfolio website' })).toBeVisible();
  await expect(page.locator('#projects')).toContainText('nine Playwright end-to-end tests');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  await page.goto('/?lang=zh');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  await expect(page).toHaveTitle(/庞博仁/);
});

test('all in-page links lead to an existing section', async ({ page }) => {
  await page.goto('/');
  const linksResolve = await page.locator('a[href^="#"]').evaluateAll(links =>
    links.every(link => document.getElementById(decodeURIComponent(link.hash.slice(1)))),
  );
  expect(linksResolve).toBe(true);

  await page.getByRole('link', { name: /项目作品/ }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('#projects')).toBeVisible();
  await expect(page.locator('#projects .portfolio-project:not(#learn-code)')).toContainText('中英双语交互式');
});

test('contact actions copy email safely and external links use safe rel attributes', async ({ page }) => {
  await page.goto('/');
  const unsafeLinks = await page.locator('a[target="_blank"]').evaluateAll(links =>
    links.filter(link => {
      const rel = new Set(link.rel.split(/\s+/).filter(Boolean));
      return !rel.has('noopener') || !rel.has('noreferrer');
    }).map(link => link.href),
  );
  expect(unsafeLinks).toEqual([]);
  await expect(page.locator('#projects a[href="https://github.com/pbr2002/pbr2002.github.io"]')).toHaveAttribute('target', '_blank');
  await expect(page.locator('a[href="mailto:pbr130922@gmail.com"]')).toHaveCount(2);
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {configurable:true,value:{writeText:async text=>{window.copiedEmail=text}}}));
  await page.locator('#copy-email').click();
  await expect.poll(() => page.evaluate(() => window.copiedEmail)).toBe('pbr130922@gmail.com');
  await expect(page.locator('#toast')).toContainText('邮箱已复制');
  await page.getByRole('button', {name:'Switch to English'}).click();
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {configurable:true,value:{writeText:async()=>{throw new Error('denied')}}}));
  await page.locator('#copy-email').click();
  await expect(page.locator('#toast')).toContainText('Select and copy: pbr130922@gmail.com');
});

test('stacks internship cards on desktop and mobile in both languages', async ({ page }) => {
  for (const width of [1440, 800, 375, 360]) {
    await page.setViewportSize({ width, height: 812 });
    for (const language of ['zh', 'en']) {
      await page.goto('/?lang=' + language);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const cards = page.locator('#experience .experience-card');
      await expect(cards).toHaveCount(2);
      const first = await cards.nth(0).boundingBox();
      const second = await cards.nth(1).boundingBox();
      expect(Math.abs(first.x - second.x)).toBeLessThan(1);
      expect(Math.abs(first.width - second.width)).toBeLessThan(1);
      expect(second.y).toBeGreaterThan(first.y + first.height);
      for (const card of await cards.all()) {
        const main = await card.locator('.experience-main').boundingBox();
        const results = card.locator('.experience-results');
        const outcome = await results.boundingBox();
        await expect(results.getByText(language === 'en' ? 'Project Outcomes' : '项目成果', { exact: true })).toBeVisible();
        await expect(results.locator('.experience-proof span')).toHaveCount(2);
        if (width >= 761) {
          expect(outcome.x).toBeGreaterThan(main.x + main.width);
          expect(Math.abs(outcome.y - main.y)).toBeLessThan(1);
        } else {
          expect(Math.abs(outcome.x - main.x)).toBeLessThan(1);
          expect(outcome.y).toBeGreaterThan(main.y + main.height);
        }
      }
    }
  }
});

test('respects live reduced-motion changes and renders the globe only as needed', async ({ page }) => {
  await page.addInitScript(() => {
    window.globeDraws=0;
    for(const type of [window.WebGLRenderingContext,window.WebGL2RenderingContext]) {
      if(!type)continue;
      const draw=type.prototype.drawElements;
      type.prototype.drawElements=function(...args){window.globeDraws++;return draw.apply(this,args)};
    }
  });
  await page.setViewportSize({width:1280,height:600});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  expect(await page.locator('script[src$="/globe.js"]').count()).toBe(0);
  await page.locator('#globe').scrollIntoViewIfNeeded();
  await expect(page.locator('#globe')).toHaveAttribute('data-mode','webgl');
  await expect.poll(()=>page.evaluate(()=>window.globeDraws)).toBeGreaterThan(0);
  await page.waitForTimeout(200);
  const stopped=await page.evaluate(()=>window.globeDraws);
  await page.waitForTimeout(200);
  expect(await page.evaluate(()=>window.globeDraws)).toBe(stopped);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect.poll(()=>page.evaluate(()=>window.globeDraws)).toBeGreaterThan(stopped);
  await page.locator('#home').scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  const offscreen=await page.evaluate(()=>window.globeDraws);
  await page.waitForTimeout(200);
  expect(await page.evaluate(()=>window.globeDraws)).toBe(offscreen);
  await page.locator('#globe').scrollIntoViewIfNeeded();
  await expect.poll(()=>page.evaluate(()=>window.globeDraws)).toBeGreaterThan(offscreen);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator('#globe')).toHaveAttribute('data-motion','reduced');
  await page.waitForTimeout(100);
  const stoppedAgain=await page.evaluate(()=>window.globeDraws);
  await page.waitForTimeout(200);
  expect(await page.evaluate(()=>window.globeDraws)).toBe(stoppedAgain);
  await page.locator('#globe').focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(()=>page.evaluate(()=>window.globeDraws)).toBeGreaterThan(stoppedAgain);
});

test('provides an accessible canvas fallback when WebGL is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type === 'webgl2' || type === 'webgl' || type === 'experimental-webgl') return null;
      return getContext.call(this, type, ...args);
    };
  });
  await page.goto('/');
  await page.locator('#globe').scrollIntoViewIfNeeded();
  await expect(page.locator('svg#globe')).toHaveAttribute('data-mode','fallback');
  await expect(page.locator('#globe text')).toHaveText(['杨凌','悉尼']);
  await expect(page.locator('.globe-hint')).toContainText('静态视图');
  await page.getByRole('button',{name:'Switch to English'}).click();
  await expect(page.locator('#globe')).toHaveAttribute('aria-label','Static study locations: Yangling and Sydney');
  await expect(page.locator('.globe-hint')).toContainText('Static view');
  await expect(page.locator('#globe text')).toHaveText(['Yangling','Sydney']);
  await page.getByRole('button',{name:'切换到中文'}).click();
  await expect(page.locator('.globe-hint')).toContainText('静态视图');
});

test('loads the page without uncaught JavaScript errors', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test('has no WCAG 2.1 A or AA violations in Chinese or English', async ({ page }) => {
  await page.goto('/');

  for (const language of ['zh', 'en']) {
    if (language === 'en') {
      await page.getByRole('button', { name: 'Switch to English' }).click();
    }
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations, `${language}: ${JSON.stringify(results.violations, null, 2)}`).toEqual([]);
  }
});

test('shows Learn Code and the restored Honors cards on desktop and mobile in both languages', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [1440, 768, 375, 360]) {
    await page.setViewportSize({ width, height: 812 });
    for (const language of ['zh', 'en']) {
      await page.goto('/?lang=' + language);
      const card = page.locator('#learn-code');
      await expect(card.getByRole('heading', { name: 'Learn Code' })).toBeVisible();
      await expect(card).toContainText(language === 'en' ? 'whole-project architecture maps' : '架构导图与分步学习路线');
      await expect(card).toContainText(language === 'en' ? '17 simulated model calls instead of 34' : '模拟模型调用由 34 次降至 17 次');
      await expect(card.getByRole('link')).toHaveAttribute('href', 'https://github.com/pbr2002/CodeTrail-Learn');
      const sections = page.locator('main > section');
      expect(await sections.evaluateAll(nodes => nodes.map(node => node.id))).toEqual(['home', 'about', 'projects', 'honors', 'contact']);
      const nav = page.locator('header nav a');
      expect(await nav.evaluateAll(nodes => nodes.map(node => node.hash))).toEqual(['#about', '#projects', '#honors', '#contact']);
      const honors = page.locator('#honors');
      const contact = page.locator('#contact');
      await expect(honors.getByRole('heading', { level: 2 })).toHaveText(language === 'en' ? 'Honors' : '个人荣誉');
      await expect(honors.locator('.section-number')).toHaveText('03 /');
      await expect(contact.locator('.section-number')).toHaveText('04 /');
      await expect(page.locator('#contact + #visit-stats')).toBeVisible();
      await expect(page.locator('main + footer')).toBeVisible();
      const awards = honors.getByRole('listitem');
      await expect(awards).toHaveCount(3);
      await expect(awards.locator('.honor-year')).toHaveText(['2025', '2024', '2023']);
      await expect(awards.locator('h3')).toHaveText(language === 'en' ? [
        'Outstanding Undergraduate Thesis (School Award)',
        'Third Prize, Northwest Regional Round',
        'Outstanding Participant, Industry–Education Training Camp',
      ] : ['院级优秀本科毕业论文（设计）', '西北地区赛三等奖', '产教融合训练营优秀学员']);
      await expect(awards.locator('p')).toHaveText(language === 'en' ? [
        'School of Information Engineering, Northwest A&F University',
        'Chinese Collegiate Computing Competition',
        'Niukou Software · School of Information Engineering, Northwest A&F University',
      ] : ['西北农林科技大学信息工程学院', '中国大学生计算机设计大赛', '纽扣软件 · 西北农林科技大学信息工程学院']);
      const cards = honors.locator('.card.honor-card');
      await expect(cards).toHaveCount(3);
      await expect(honors.getByRole('list')).toHaveCSS('row-gap', '12px');
      let previous;
      for (const card of await cards.all()) {
        const box = await card.boundingBox();
        const year = await card.locator('.honor-year').boundingBox();
        const name = await card.getByRole('heading').boundingBox();
        const issuer = await card.locator('p').boundingBox();
        expect(year.x).toBeLessThan(name.x);
        expect(issuer.x).toBe(name.x);
        expect(issuer.y).toBeGreaterThan(name.y + name.height);
        expect(issuer.x + issuer.width).toBeLessThan(box.x + box.width);
        if (previous) expect(box.y - previous.y - previous.height).toBeCloseTo(12);
        previous = box;
      }
      await nav.nth(2).click();
      await expect(page).toHaveURL(/#honors$/);
      await expect(honors.getByRole('heading', { level: 2 })).toBeInViewport();
      await nav.nth(3).click();
      await expect(page).toHaveURL(/#contact$/);
      await expect(contact.getByRole('heading', { level: 2 })).toBeInViewport();
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  }
});

for (const width of [360, 1280]) {
  test(`maize portfolio card has a chart-only preview and accessible project details at ${width}px`, async ({ page }) => {
    await page.setViewportSize({width, height:800});
    for (const lang of ['zh','en']) {
      await page.goto('/?lang='+lang+'#global-maize');
      const card = page.locator('#global-maize');
      await card.scrollIntoViewIfNeeded();
      await expect(card.getByRole('heading', {name:lang==='en'?'Global Maize Data Management System':'全球玉米数据管理系统'})).toBeVisible();
      const date = card.locator('time.project-date');
      await expect(date).toHaveAttribute('datetime','2024-07');
      await expect(date).toHaveText(lang==='en'?'July 2024':'2024 年 7 月');
      const details = card.locator('details.maize-details');
      const summary = details.locator('summary');
      const chart = card.locator('.maize-chart');
      const clip = await chart.evaluate(el => {
        const img = el.querySelector('img');
        const css = getComputedStyle(el);
        const chartBox = el.getBoundingClientRect();
        const imgBox = img.getBoundingClientRect();
        return {clipped:css.overflow==='hidden',trimmed:imgBox.top < chartBox.top - 45 && imgBox.left < chartBox.left - 30};
      });
      expect(clip).toEqual({clipped:true,trimmed:true});
      await expect(card.locator('.project-detail').nth(1)).toContainText(/2026.*64.*20/);
      await expect(details.locator('p').first()).toBeHidden();
      await expect(summary).toHaveText(lang==='en'?'Development details':'查看开发细节');
      await summary.focus();
      await page.keyboard.press('Enter');
      await expect(details.locator('h4')).toHaveText(lang==='en'
        ? ['Original development','FineBI dashboards','v2.0 maintenance']
        : ['原版开发','FineBI 分析','2.0 维护']);
      await expect(details.locator('p').first()).toBeVisible();
      await expect(details.locator('p').first()).toContainText(lang==='en'?'missing roles for new users':'新用户注册后未分配角色');
      await expect(details.locator('p').nth(1)).toContainText(lang==='en'?'with a teammate':'与队友共同');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
      await page.keyboard.press('Space');
      await expect(details.locator('p').first()).toBeHidden();
      await expect(page.locator('a[href="https://github.com/pbr2002/global-maize-platform"]')).toHaveCount(1);
      await expect.poll(() => card.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
      expect(await card.evaluate(el => el.scrollWidth <= el.clientWidth+1)).toBeTruthy();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    }
  });
}
