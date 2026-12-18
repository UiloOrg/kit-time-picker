import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import {
  UTimeColumns,
  UTimePicker,
  clampTime,
  compareTime,
  normalizeTime,
  secondsToParts,
} from '../src';

enableAutoUnmount(afterEach);

const nextFrame = (): Promise<void> =>
  new Promise((resolve) => requestAnimationFrame(() => resolve()));

const mountPicker = (props: Record<string, unknown> = {}, slots: Record<string, string> = {}) =>
  mount(UTimePicker, {
    props: { modelValue: '09:30', hourLabel: '小时', minuteLabel: '分钟', ...props },
    attachTo: document.body,
    slots,
  });

const openPicker = async (wrapper: ReturnType<typeof mountPicker>): Promise<void> => {
  await wrapper.find('.u-popover__trigger').trigger('click');
  await nextTick();
  await nextTick();
};

const options = (key: string): HTMLElement[] => [
  ...document.querySelectorAll<HTMLElement>(
    `.u-time-columns__column[data-key="${key}"] .u-time-columns__option`,
  ),
];

describe('UTimePicker', () => {
  it('格式化展示 HH:mm', () => {
    const wrapper = mountPicker();
    const input = wrapper.find('.u-time-picker__input').element as HTMLInputElement;
    expect(input.value).toBe('09:30');
  });

  it('打开后渲染时与分列', async () => {
    const wrapper = mountPicker();
    await openPicker(wrapper);
    expect(options('hours')).toHaveLength(24);
    expect(options('minutes')).toHaveLength(60);
  });

  it('选择分钟发出更新与 change', async () => {
    const wrapper = mountPicker();
    await openPicker(wrapper);
    options('minutes')[45]?.click();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['09:45']);
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['09:45']);
  });

  it('step 过滤分钟选项', async () => {
    const wrapper = mountPicker({ step: 15 });
    await openPicker(wrapper);
    expect(options('minutes')).toHaveLength(4);
  });

  it('format 含 ss 时渲染秒列', async () => {
    const wrapper = mountPicker({ modelValue: '09:30:15', format: 'HH:mm:ss' });
    await openPicker(wrapper);
    expect(options('seconds')).toHaveLength(60);
    const selected = document.querySelector(
      '.u-time-columns__column[data-key="seconds"] .is-selected',
    );
    expect(selected?.textContent?.trim()).toBe('15');
  });

  it('键盘 Home/End 移动焦点', async () => {
    const wrapper = mountPicker();
    await openPicker(wrapper);
    const list = document.querySelector<HTMLElement>(
      '.u-time-columns__column[data-key="minutes"] .u-time-columns__list',
    );
    list?.focus();
    list?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    await nextTick();
    list?.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await nextTick();
    expect(options('minutes').at(-1)?.getAttribute('tabindex')).toBe('0');
  });

  it('范围模式发出元组', async () => {
    const wrapper = mountPicker({ range: true, modelValue: ['09:00', '18:00'] });
    await openPicker(wrapper);
    const startMinutes = document.querySelectorAll<HTMLElement>(
      '.u-time-columns__column[data-key="minutes"] .u-time-columns__option',
    );
    startMinutes[30]?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as [string, string];
    expect(Array.isArray(value)).toBe(true);
    expect(value[0]).toBe('09:30');
    expect(value[1]).toBe('18:00');
  });

  it('清空发出 null 与 clear', async () => {
    const wrapper = mountPicker({ clearable: true });
    await wrapper.find('.u-time-picker__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null]);
    expect(wrapper.emitted('clear')).toHaveLength(1);
  });

  it('min 禁用更早的小时', async () => {
    const wrapper = mountPicker({ min: '09:00' });
    await openPicker(wrapper);
    expect(options('hours')[0]?.getAttribute('aria-disabled')).toBe('true');
    expect(options('hours')[9]?.getAttribute('aria-disabled')).not.toBe('true');
  });

  it('透传内部 popover 标题插槽', async () => {
    const wrapper = mountPicker({}, { 'sub-component-popover-title': '面板标题' });
    await openPicker(wrapper);
    expect(document.querySelector('.u-popover__title')?.textContent?.trim()).toBe('面板标题');
  });

  it('透传内部时间列 step', async () => {
    const wrapper = mountPicker({ subComponents: { columns: { props: { step: 30 } } } });
    await openPicker(wrapper);
    expect(options('minutes')).toHaveLength(2);
  });

  it('渲染选中带与步长提示', async () => {
    const wrapper = mountPicker({ step: 15, stepHint: '每 15 分钟一档' });
    await openPicker(wrapper);
    expect(document.querySelectorAll('.u-time-columns__band')).toHaveLength(2);
    expect(document.querySelector('.u-time-picker__hint')?.textContent?.trim()).toBe(
      '每 15 分钟一档',
    );
  });

  it('showNow 写入当前时间', async () => {
    const wrapper = mountPicker({ showNow: true, nowLabel: '现在' });
    await openPicker(wrapper);
    document.querySelector<HTMLElement>('.u-time-picker__action')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as string;
    expect(value).toMatch(/^\d{2}:\d{2}$/);
  });

  it('needConfirm 选择后确认才提交', async () => {
    const wrapper = mountPicker({ needConfirm: true });
    await openPicker(wrapper);
    options('minutes')[45]?.click();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    document.querySelector<HTMLElement>('.u-time-picker__action--primary')?.click();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['09:45']);
  });

  it('滚动到选项后自动提交', async () => {
    const wrapper = mountPicker();
    await openPicker(wrapper);
    const list = document.querySelector<HTMLElement>(
      '.u-time-columns__column[data-key="minutes"] .u-time-columns__list',
    );
    if (!list) throw new Error('missing list');
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    list.scrollTop = 45 * 32;
    list.dispatchEvent(new Event('scroll'));
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['09:45']);
  });

  it('hourStep 过滤小时选项', async () => {
    const wrapper = mountPicker({ hourStep: 2 });
    await openPicker(wrapper);
    expect(options('hours')).toHaveLength(12);
  });

  it('secondStep 过滤秒选项', async () => {
    const wrapper = mountPicker({
      modelValue: '09:30:00',
      format: 'HH:mm:ss',
      secondStep: 10,
    });
    await openPicker(wrapper);
    expect(options('seconds')).toHaveLength(6);
  });

  it('disabledHours 禁用小时', async () => {
    const wrapper = mountPicker({ disabledHours: (): number[] => [0, 1, 2] });
    await openPicker(wrapper);
    expect(options('hours')[0]?.getAttribute('aria-disabled')).toBe('true');
  });

  it('hideDisabledOptions 隐藏禁用小时', async () => {
    const wrapper = mountPicker({
      disabledHours: (): number[] => [0, 1, 2],
      hideDisabledOptions: true,
    });
    await openPicker(wrapper);
    expect(options('hours')).toHaveLength(21);
  });

  it('defaultTime 作为空值列基准', async () => {
    const wrapper = mountPicker({ modelValue: null, defaultTime: '08:30' });
    await openPicker(wrapper);
    options('hours')[10]?.click();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['10:30']);
  });

  it('changeOnScroll 为 false 时滚动不提交', async () => {
    const wrapper = mountPicker({ needConfirm: true, changeOnScroll: false });
    await openPicker(wrapper);
    const list = document.querySelector<HTMLElement>(
      '.u-time-columns__column[data-key="minutes"] .u-time-columns__list',
    );
    if (!list) throw new Error('missing list');
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    list.scrollTop = 45 * 32;
    list.dispatchEvent(new Event('scroll'));
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });
});

describe('UTimePicker interactions', () => {
  it('范围模式仅含起点时展示起点并允许清空', () => {
    const wrapper = mountPicker({ range: true, modelValue: ['09:00', null], clearable: true });
    expect((wrapper.find('.u-time-picker__input').element as HTMLInputElement).value).toBe('09:00');
    expect(wrapper.find('.u-time-picker__clear').exists()).toBe(true);
  });

  it('范围模式选择终点后提交并关闭', async () => {
    const wrapper = mountPicker({ range: true, modelValue: ['09:00', '18:00'] });
    await openPicker(wrapper);
    const minuteColumns = document.querySelectorAll<HTMLElement>(
      '.u-time-columns__column[data-key="minutes"]',
    );
    expect(minuteColumns).toHaveLength(2);
    minuteColumns[1]?.querySelectorAll<HTMLElement>('.u-time-columns__option')[45]?.click();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['09:00', '18:45']]);
  });

  it('范围确认模式提交草稿', async () => {
    const confirmed = mountPicker({
      range: true,
      needConfirm: true,
      modelValue: ['09:00', '18:00'],
    });
    await openPicker(confirmed);
    document.querySelector<HTMLElement>('.u-time-picker__action--primary')?.click();
    await nextTick();
    expect(confirmed.emitted('update:modelValue')?.at(-1)).toEqual([['09:00', '18:00']]);
  });

  it('范围模式现在按钮保留终点', async () => {
    const now = mountPicker({
      range: true,
      showNow: true,
      modelValue: ['09:00', '18:00'],
    });
    await openPicker(now);
    document.querySelector<HTMLElement>('.u-time-picker__action')?.click();
    await nextTick();
    const value = now.emitted('update:modelValue')?.at(-1)?.[0] as [string, string];
    expect(value[0]).toMatch(/^\d{2}:\d{2}$/);
    expect(value[1]).toBe('18:00');
  });

  it('showNow 无文案时渲染圆点按钮', async () => {
    const wrapper = mountPicker({ showNow: true });
    await openPicker(wrapper);
    expect(document.querySelector('.u-time-picker__now-dot')).not.toBeNull();
  });

  it('关闭状态下 modelValue 变化同步草稿展示', async () => {
    const wrapper = mountPicker({ modelValue: '09:30' });
    await wrapper.setProps({ modelValue: '10:45' });
    await nextTick();
    expect((wrapper.find('.u-time-picker__input').element as HTMLInputElement).value).toBe('10:45');
  });

  it('触发器键盘打开、关闭与清除', async () => {
    const wrapper = mountPicker({ clearable: true });
    const input = wrapper.find('.u-time-picker__input');
    await input.trigger('keydown', { key: 'Enter' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('true');

    await input.trigger('keydown', { key: 'Escape' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('false');

    await input.trigger('keydown', { key: 'ArrowDown' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('true');

    await input.trigger('keydown', { key: 'Escape' });
    await nextTick();
    await input.trigger('keydown', { key: ' ' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('true');

    await input.trigger('keydown', { key: 'Backspace' });
    expect(wrapper.emitted('clear')).toHaveLength(1);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null]);
  });

  it('sheet 模式渲染抽屉并暴露实例方法与状态', async () => {
    const wrapper = mountPicker({ mobileMode: 'sheet', showNow: true, label: '时间' });
    const vm = wrapper.vm as unknown as {
      root: HTMLElement | null;
      subComponents: { popover: unknown; drawer: unknown };
      open: () => void;
    };
    expect(vm.root).not.toBeNull();
    expect(vm.subComponents.popover).not.toBeNull();
    vm.open();
    await nextTick();
    await nextTick();
    expect(vm.subComponents.drawer).not.toBeNull();
    expect(wrapper.find('.u-time-picker').classes()).toContain('is-open');
    await vi.waitFor(() => {
      expect(document.querySelectorAll('.u-drawer .u-time-columns__column')).toHaveLength(2);
    });
  });

  it('sheet 范围模式渲染起止分组并可确认终点', async () => {
    const wrapper = mountPicker({
      mobileMode: 'sheet',
      range: true,
      startLabel: '开始',
      endLabel: '结束',
      modelValue: ['09:00', '18:00'],
    });
    const vm = wrapper.vm as unknown as { open: () => void };
    vm.open();
    const drawer = await vi.waitFor(() => {
      const element = document.querySelector<HTMLElement>('.u-drawer');
      expect(element).not.toBeNull();
      expect(element!.querySelectorAll('.u-time-picker__group')).toHaveLength(2);
      return element!;
    });
    const labels = [...drawer.querySelectorAll('.u-time-picker__group-label')].map((label) =>
      label.textContent?.trim(),
    );
    expect(labels).toEqual(['开始', '结束']);

    const minuteColumns = drawer.querySelectorAll<HTMLElement>(
      '.u-time-columns__column[data-key="minutes"]',
    );
    expect(minuteColumns).toHaveLength(2);
    minuteColumns[1]?.querySelectorAll<HTMLElement>('.u-time-columns__option')[45]?.click();
    await nextTick();

    const confirm = drawer.querySelector<HTMLButtonElement>('[data-uilo-drawer-action="confirm"]');
    expect(confirm?.disabled).toBe(false);
    confirm?.click();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['09:00', '18:45']]);
  });

  it('切换为 sheet 模式时关闭已打开的浮层', async () => {
    const wrapper = mountPicker({ mobileMode: 'popover' });
    await openPicker(wrapper);
    expect(wrapper.find('.u-time-picker').classes()).toContain('is-open');

    await wrapper.setProps({ mobileMode: 'sheet' });
    await nextTick();
    expect(wrapper.find('.u-time-picker').classes()).not.toContain('is-open');
  });
});

describe('UTimeColumns keyboard and scroll', () => {
  const mountColumns = (props: Record<string, unknown> = {}) =>
    mount(UTimeColumns, {
      props: { modelValue: '09:30', hourLabel: '小时', minuteLabel: '分钟', ...props },
      attachTo: document.body,
    });

  it('方向键移动焦点并支持 Enter、空格与无关按键', async () => {
    const wrapper = mountColumns();
    const list = wrapper.find('.u-time-columns__column[data-key="minutes"] .u-time-columns__list')
      .element as HTMLElement;
    const optionAt = (index: number) =>
      list.querySelectorAll<HTMLElement>('.u-time-columns__option')[index]!;

    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await nextTick();
    expect(optionAt(31).getAttribute('tabindex')).toBe('0');

    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
    await nextTick();
    expect(optionAt(30).getAttribute('tabindex')).toBe('0');

    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await nextTick();
    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['09:31']);
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['09:31']);

    list.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toHaveLength(2);

    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', bubbles: true }));
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toHaveLength(2);
  });

  it('滚动到禁用项时向后寻找最近可选值', async () => {
    const wrapper = mountColumns({ modelValue: '09:30', min: '05:00' });
    const hoursList = wrapper.find(
      '.u-time-columns__column[data-key="hours"] .u-time-columns__list',
    ).element as HTMLElement;
    const option = hoursList.querySelector<HTMLElement>('.u-time-columns__option');
    const height = option!.getBoundingClientRect().height;
    expect(height).toBeGreaterThan(0);
    await nextTick();
    await nextFrame();
    await nextFrame();

    hoursList.scrollTop = height * 2;
    hoursList.dispatchEvent(new Event('scroll'));
    await nextFrame();
    await nextFrame();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['05:30']);
  });

  it('滚动到禁用项时在越界后向前寻找最近可选值', async () => {
    const wrapper = mountColumns({ modelValue: '20:30', max: '05:00' });
    const hoursList = wrapper.find(
      '.u-time-columns__column[data-key="hours"] .u-time-columns__list',
    ).element as HTMLElement;
    const option = hoursList.querySelector<HTMLElement>('.u-time-columns__option');
    const height = option!.getBoundingClientRect().height;
    expect(height).toBeGreaterThan(0);
    await nextTick();
    await nextFrame();
    await nextFrame();

    hoursList.scrollTop = height * 23;
    hoursList.dispatchEvent(new Event('scroll'));
    await nextFrame();
    await nextFrame();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['04:30']);
  });

  it('滚动时全部选项禁用则保持在钳制索引', async () => {
    const disabledHours = Array.from({ length: 24 }, (_, index) => index);
    const wrapper = mountColumns({
      modelValue: '09:30',
      disabledHours: () => disabledHours,
      changeOnScroll: false,
    });
    const hoursList = wrapper.find(
      '.u-time-columns__column[data-key="hours"] .u-time-columns__list',
    ).element as HTMLElement;
    const option = hoursList.querySelector<HTMLElement>('.u-time-columns__option');
    const height = option!.getBoundingClientRect().height;
    expect(height).toBeGreaterThan(0);
    await nextTick();
    await nextFrame();
    await nextFrame();

    hoursList.scrollTop = height * 10;
    hoursList.dispatchEvent(new Event('scroll'));
    await nextFrame();
    await nextFrame();
    const hourOptions = hoursList.querySelectorAll<HTMLElement>('.u-time-columns__option');
    expect(hourOptions[10]?.getAttribute('tabindex')).toBe('0');
  });
});

describe('time picker utilities', () => {
  it('secondsToParts 处理正数、负数与跨天', () => {
    expect(secondsToParts(3661)).toEqual({ hours: 1, minutes: 1, seconds: 1 });
    expect(secondsToParts(-1)).toEqual({ hours: 23, minutes: 59, seconds: 59 });
    expect(secondsToParts(86_401)).toEqual({ hours: 0, minutes: 0, seconds: 1 });
  });

  it('normalizeTime 与 compareTime', () => {
    expect(normalizeTime('9:05')).toBe('09:05');
    expect(normalizeTime('9:05:07', 'HH:mm:ss')).toBe('09:05:07');
    expect(normalizeTime('bad')).toBeNull();
    expect(
      compareTime({ hours: 9, minutes: 0, seconds: 0 }, { hours: 9, minutes: 30, seconds: 0 }),
    ).toBe(-1800);
  });

  it('clampTime 收敛到区间并处理无效值', () => {
    expect(clampTime('09:30', '08:00', '18:00')).toBe('09:30');
    expect(clampTime('07:00', '08:00', '18:00')).toBe('08:00');
    expect(clampTime('19:00', '08:00', '18:00')).toBe('18:00');
    expect(clampTime('bad', '08:00', '18:00')).toBeNull();
    expect(clampTime('09:30', undefined, undefined, 'HH:mm:ss')).toBe('09:30:00');
  });
});
