import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({ viewport: { width: 1440, height: 900 } });

test('桌面端 · 打开面板并选择分钟', async ({ page }, testInfo) => {
  await page.goto('/');
  const input = page.locator('.u-time-picker__input').first();
  await input.click();
  await expect(page.locator('.u-popover').first()).toBeVisible();
  await page
    .locator('.u-popover .u-time-columns__column[data-key="minutes"] .u-time-columns__option')
    .nth(45)
    .click();
  await expect(input).toHaveValue('09:45');
  await captureStep(page, testInfo, '01-selected', { selector: '.u-time-picker', kind: 'after' });
});

test('桌面端 · 键盘与选中带', async ({ page }, testInfo) => {
  await page.goto('/');
  const input = page.locator('.u-time-picker__input').first();
  await input.click();
  const minutes = page.locator(
    '.u-popover .u-time-columns__column[data-key="minutes"] .u-time-columns__list',
  );
  await expect(page.locator('.u-popover .u-time-columns__band')).toHaveCount(2);
  await minutes.focus();
  await page.keyboard.press('End');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Enter');
  await expect(input).toHaveValue('09:58');
  await captureStep(page, testInfo, '03-keyboard', { selector: '.u-time-picker', kind: 'after' });
});

test('桌面端 · 页面无横向溢出', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.locator('.u-time-picker').first().waitFor();
  const overflow = await page.evaluate(() => {
    const root = document.scrollingElement ?? document.body;
    return root.scrollWidth - root.clientWidth;
  });
  expect(overflow).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '02-layout', { selector: '.u-time-picker', kind: 'focus' });
});

test('桌面端 · 步长示例过滤分钟', async ({ page }, testInfo) => {
  await page.goto('/?demo=step');
  const input = page.locator('.u-time-picker__input').first();
  await input.click();
  const minutes = page.locator(
    '.u-popover .u-time-columns__column[data-key="minutes"] .u-time-columns__option',
  );
  await expect(minutes).toHaveCount(4);
  await captureStep(page, testInfo, '04-step', { selector: '.u-time-picker', kind: 'after' });
});
