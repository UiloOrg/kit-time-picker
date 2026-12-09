import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';

import UTimePicker from '../src/UTimePicker.vue';

enableAutoUnmount(afterEach);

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
