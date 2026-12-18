import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({ viewport: { width: 1440, height: 900 } });

const openCoverage = async (page: Page): Promise<string[]> => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?demo=coverage');
  await page.locator('#tp-basic').waitFor();
  return errors;
};

const settleFrames = async (page: Page): Promise<void> => {
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)));
      }),
  );
};

test('时间覆盖 · 触发器键盘、清空、暴露实例与模式切换', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const basic = page.locator('#tp-basic');
  const popover = page.locator('.u-popover');

  await basic.focus();
  await page.keyboard.press('Enter');
  await expect(popover).toBeVisible();
  await popover
    .locator('.u-time-columns__column[data-key="minutes"] .u-time-columns__option')
    .nth(45)
    .click();
  await expect(basic).toHaveValue('09:45');
  await expect(popover).toBeHidden();
  await expect(basic).toBeFocused();

  await basic.click();
  await expect(popover).toBeVisible();
  await popover.getByRole('button', { name: '现在' }).click();
  await expect(popover).toBeHidden();
  await expect(basic).toHaveValue(/^\d{2}:\d{2}$/);

  await basic.click();
  await expect(popover).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  await basic.click();
  await expect(popover).toBeVisible();
  await basic.press('Escape');
  await expect(popover).toBeHidden();
  await expect(basic).toBeFocused();

  await basic.focus();
  await page.keyboard.press('Backspace');
  await expect(basic).toHaveValue('');

  const expose = page.locator('#tp-expose');
  await expose.click();
  await expect(popover).toBeVisible();
  await page.locator('#tp-read').click();
  await expect(page.locator('#tp-output')).toContainText('u-time-picker__host');
  await expect(page.locator('#tp-output')).toContainText('popover');
  await page.locator('#tp-close').click();
  await expect(popover).toBeHidden();
  await page.locator('#tp-open').click();
  await expect(popover).toBeVisible();
  await captureStep(page, testInfo, '01-expose-open', {
    selector: '.u-popover',
    kind: 'after',
  });
  await page.locator('#tp-close').click();
  await expect(popover).toBeHidden();
  await page.locator('#tp-focus').click();
  await expect(expose).toBeFocused();
  await page.locator('#tp-set-value').click();
  await expect(expose).toHaveValue('11:15');
  await page.locator('#tp-clear').click();
  await expect(expose).toHaveValue('');
  await expect(page.locator('#tp-clears')).toHaveText('1');

  const disabled = page.locator('#tp-disabled');
  await disabled.focus();
  await page.keyboard.press('Enter');
  await page.locator('#tp-disabled-open').click();
  await page.locator('#tp-disabled-clear').click();
  await disabled.dispatchEvent('click', { bubbles: true });
  await expect(page.locator('.u-popover')).toHaveCount(0);

  const modeInput = page.locator('#tp-mode');
  await modeInput.click();
  await expect(popover).toBeVisible();
  await page.locator('#tp-toggle-mode').click();
  await expect(popover).toBeHidden();
  await page.locator('#tp-toggle-mode').click();
  await modeInput.click();
  await expect(popover).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  const sub = page.locator('#tp-sub');
  await sub.click();
  await expect(popover).toBeVisible();
  await expect(popover.locator('.u-popover__title')).toHaveText('面板标题');
  await expect(
    popover.locator('.u-time-columns__column[data-key="minutes"] .u-time-columns__option'),
  ).toHaveCount(2);
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  expect(errors).toEqual([]);
});

test('时间覆盖 · 范围选择、现在与清空按钮', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const range = page.locator('#tp-range');
  const partial = page.locator('#tp-range-partial');
  const popover = page.locator('.u-popover');

  await expect(range).toHaveValue('09:00 ~ 18:00');
  await expect(partial).toHaveValue('09:00');

  await range.click();
  await expect(popover).toBeVisible();
  await popover
    .locator('.u-time-picker__group')
    .nth(1)
    .locator('.u-time-columns__column[data-key="minutes"] .u-time-columns__option')
    .nth(30)
    .click();
  await expect(range).toHaveValue('09:00 ~ 18:30');
  await expect(popover).toBeHidden();

  await range.click();
  await expect(popover).toBeVisible();
  await popover
    .locator('.u-time-picker__group')
    .nth(0)
    .locator('.u-time-columns__column[data-key="hours"] .u-time-columns__option')
    .nth(10)
    .click();
  await expect(range).toHaveValue('10:00 ~ 18:30');
  await expect(popover).toBeHidden();

  await range.click();
  await expect(popover).toBeVisible();
  await popover.getByRole('button', { name: '现在' }).click();
  await expect(range).toHaveValue(/^\d{2}:\d{2} ~ 18:30$/);
  await expect(popover).toBeVisible();
  await captureStep(page, testInfo, '02-range-now', {
    selector: '.u-popover',
    kind: 'after',
  });
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  await page.locator('.u-time-picker__host:has(#tp-range) .u-time-picker__clear').click();
  await expect(range).toHaveValue('');

  await partial.click();
  await expect(popover).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  expect(errors).toEqual([]);
});

test('时间覆盖 · 确认、取消与底部面板', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const confirm = page.locator('#tp-confirm');
  const rangeConfirm = page.locator('#tp-range-confirm');
  const sheet = page.locator('#tp-sheet');
  const popover = page.locator('.u-popover');

  await confirm.click();
  await expect(popover).toBeVisible();
  await popover
    .locator('.u-time-columns__column[data-key="minutes"] .u-time-columns__option')
    .nth(10)
    .click();
  await expect(confirm).toHaveValue('09:30');
  await expect(popover).toBeVisible();
  await popover.getByRole('button', { name: '确认' }).click();
  await expect(confirm).toHaveValue('09:10');
  await expect(popover).toBeHidden();
  await expect(confirm).toBeFocused();

  await confirm.click();
  await expect(popover).toBeVisible();
  await popover
    .locator('.u-time-columns__column[data-key="minutes"] .u-time-columns__option')
    .nth(20)
    .click();
  await popover.getByRole('button', { name: '取消' }).click();
  await expect(popover).toBeHidden();
  await expect(confirm).toHaveValue('09:10');
  await confirm.click();
  await expect(popover).toBeVisible();
  await expect(popover.getByRole('button', { name: '确认' })).toBeEnabled();
  await popover.getByRole('button', { name: '确认' }).click();
  await expect(popover).toBeHidden();

  await rangeConfirm.click();
  await expect(popover).toBeVisible();
  await popover
    .locator('.u-time-picker__group')
    .nth(0)
    .locator('.u-time-columns__column[data-key="minutes"] .u-time-columns__option')
    .nth(5)
    .click();
  await popover
    .locator('.u-time-picker__group')
    .nth(1)
    .locator('.u-time-columns__column[data-key="minutes"] .u-time-columns__option')
    .nth(25)
    .click();
  await expect(rangeConfirm).toHaveValue('09:00 ~ 18:00');
  await popover.getByRole('button', { name: '确认' }).click();
  await expect(rangeConfirm).toHaveValue('09:05 ~ 18:25');
  await expect(popover).toBeHidden();

  await sheet.click();
  const drawer = page.locator('.u-drawer');
  await expect(drawer).toBeVisible();
  await drawer
    .locator('.u-time-columns__column[data-key="minutes"] .u-time-columns__option')
    .nth(15)
    .click();
  await captureStep(page, testInfo, '03-sheet', { selector: '.u-drawer', kind: 'after' });
  await drawer.locator('[data-uilo-drawer-action="confirm"]').click();
  await expect(drawer).toBeHidden();
  await expect(sheet).toHaveValue('09:15');
  await expect(sheet).toBeFocused();

  await sheet.click();
  await expect(drawer).toBeVisible();
  await drawer.locator('.u-time-picker__sheet-actions .u-time-picker__action').click();
  await expect(sheet).toHaveValue('09:15');
  await drawer.locator('[data-uilo-drawer-action="cancel"]').click();
  await expect(drawer).toBeHidden();
  await expect(sheet).toHaveValue('09:15');

  expect(errors).toEqual([]);
});

test('时间覆盖 · 滚动选值、禁用最近项与键盘默认分支', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const limits = page.locator('#tp-limits');
  const popover = page.locator('.u-popover');

  await limits.click();
  await expect(popover).toBeVisible();
  await settleFrames(page);
  const hoursList = popover.locator(
    '.u-time-columns__column[data-key="hours"] .u-time-columns__list',
  );
  const scrollHours = async (index: number): Promise<void> => {
    await hoursList.evaluate((element, target) => {
      const option = element.querySelector<HTMLElement>('.u-time-columns__option');
      const height = option?.getBoundingClientRect().height ?? 0;
      element.scrollTop = target * height;
      element.dispatchEvent(new Event('scroll'));
      element.dispatchEvent(new Event('scroll'));
    }, index);
  };

  const selectedHour = popover.locator(
    '.u-time-columns__column[data-key="hours"] .u-time-columns__option.is-selected',
  );
  await scrollHours(0);
  await expect(selectedHour).toHaveText('08');
  await settleFrames(page);
  await scrollHours(23);
  await expect(selectedHour).toHaveText('18');
  await popover.getByRole('button', { name: '确认' }).click();
  await expect(limits).toHaveValue('18:00');
  await expect(popover).toBeHidden();

  const allDisabled = page.locator('#tp-all-disabled');
  await allDisabled.click();
  await expect(popover).toBeVisible();
  await settleFrames(page);
  const allList = popover.locator(
    '.u-time-columns__column[data-key="hours"] .u-time-columns__list',
  );
  await allList.evaluate((element) => {
    element.scrollTop = 0;
    element.dispatchEvent(new Event('scroll'));
    element.dispatchEvent(new Event('scroll'));
  });
  await expect
    .poll(async () =>
      allList.locator('.u-time-columns__option[tabindex="0"]').getAttribute('data-index'),
    )
    .toBe('0');
  await expect(allDisabled).toHaveValue('10:00');
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  const scrollOff = page.locator('#tp-scroll-off');
  await scrollOff.click();
  await expect(popover).toBeVisible();
  await settleFrames(page);
  const offList = popover.locator(
    '.u-time-columns__column[data-key="hours"] .u-time-columns__list',
  );
  await offList.evaluate((element) => {
    const option = element.querySelector<HTMLElement>('.u-time-columns__option');
    const height = option?.getBoundingClientRect().height ?? 0;
    element.scrollTop = 12 * height;
    element.dispatchEvent(new Event('scroll'));
    element.dispatchEvent(new Event('scroll'));
  });
  await expect
    .poll(async () =>
      offList.locator('.u-time-columns__option[tabindex="0"]').getAttribute('data-index'),
    )
    .toBe('12');
  await expect(scrollOff).toHaveValue('09:30');
  await captureStep(page, testInfo, '04-scroll', { selector: '.u-popover', kind: 'after' });
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  const basic = page.locator('#tp-basic');
  await basic.click();
  await expect(popover).toBeVisible();
  const minutesList = popover.locator(
    '.u-time-columns__column[data-key="minutes"] .u-time-columns__list',
  );
  await minutesList.focus();
  await page.keyboard.press('x');
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  expect(errors).toEqual([]);
});

test('时间覆盖 · 空值、秒列与隐藏禁用项', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const popover = page.locator('.u-popover');

  const empty = page.locator('#tp-empty');
  await empty.click();
  await expect(popover).toBeVisible();
  await expect(
    popover.locator('.u-time-columns__column[data-key="hours"] .u-time-columns__option'),
  ).toHaveCount(24);
  const emptyMinutes = popover.locator(
    '.u-time-columns__column[data-key="minutes"] .u-time-columns__option',
  );
  await expect(emptyMinutes).toHaveCount(60);
  await emptyMinutes.nth(5).evaluate((node) => (node as HTMLElement).click());
  await expect(empty).toHaveValue('00:05');

  const seconds = page.locator('#tp-seconds');
  await seconds.click();
  await expect(popover).toBeVisible();
  const secondColumn = popover.locator('.u-time-columns__column[data-key="seconds"]');
  await expect(secondColumn).toHaveCount(1);
  await expect(secondColumn.locator('.u-time-columns__option')).toHaveCount(60);
  await secondColumn
    .locator('.u-time-columns__option')
    .nth(20)
    .evaluate((node) => (node as HTMLElement).click());
  await expect(seconds).toHaveValue('10:00:20');

  const hidden = page.locator('#tp-hidden');
  await hidden.click();
  await expect(popover).toBeVisible();
  const hiddenHours = popover.locator(
    '.u-time-columns__column[data-key="hours"] .u-time-columns__option',
  );
  await expect(hiddenHours).toHaveCount(18);
  const hiddenMinutes = popover.locator(
    '.u-time-columns__column[data-key="minutes"] .u-time-columns__option',
  );
  await expect(hiddenMinutes).toHaveCount(56);
  await captureStep(page, testInfo, '05-hidden-options', {
    selector: '.u-popover',
    kind: 'after',
  });
  await hiddenHours.first().click();
  await expect(hidden).toHaveValue('06:00');

  expect(errors).toEqual([]);
});
