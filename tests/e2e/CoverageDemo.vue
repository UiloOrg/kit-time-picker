<script setup lang="ts">
import { ref } from 'vue';

import {
  UTimePicker,
  type TimePickerExpose,
  type TimePickerSubComponents,
} from '@uilo/kit-time-picker';

const basicValue = ref<string | null>('09:30');
const emptyValue = ref<string | null>(null);
const rangeValue = ref<[string | null, string | null]>(['09:00', '18:00']);
const rangePartialValue = ref<[string | null, string | null]>(['09:00', null]);
const confirmValue = ref<string | null>('09:30');
const rangeConfirmValue = ref<[string | null, string | null]>(['09:00', '18:00']);
const sheetValue = ref<string | null>('09:30');
const limitsValue = ref<string | null>('10:00');
const allDisabledValue = ref<string | null>('10:00');
const scrollOffValue = ref<string | null>('09:30');
const secondsValue = ref<string | null>('10:00:00');
const hiddenValue = ref<string | null>('10:00');
const exposeValue = ref<string | null>('09:30');
const disabledExposeValue = ref<string | null>('09:30');
const modeValue = ref<string | null>('09:30');
const mode = ref<'popover' | 'sheet'>('popover');
const subValue = ref<string | null>('09:30');

const exposeRef = ref<TimePickerExpose | null>(null);
const disabledRef = ref<TimePickerExpose | null>(null);
const exposeOutput = ref('');
const exposeChanges = ref(0);
const exposeClears = ref(0);
const exposeVisible = ref('');

const disabledHours = (): number[] => [0, 1, 2, 3, 4, 5];
const disabledMinutes = (hour: number): number[] => (hour === 10 ? [0, 15, 30, 45] : []);
const disabledSeconds = (hour: number, minute: number): number[] =>
  hour === 10 && minute === 10 ? [0, 15, 30, 45] : [];

const subComponents: TimePickerSubComponents = {
  columns: { props: { step: 30 } },
  popover: { props: { placement: 'top' } },
};

const readExpose = (): void => {
  const instance = exposeRef.value;
  if (!instance) {
    exposeOutput.value = 'missing';
    return;
  }
  exposeOutput.value = [
    instance.root ? instance.root.className : 'no-root',
    instance.subComponents.popover ? 'popover' : 'no-popover',
    instance.subComponents.drawer ? 'drawer' : 'no-drawer',
  ].join('|');
};

const openExpose = (): void => {
  exposeRef.value?.open();
};

const closeExpose = (): void => {
  exposeRef.value?.close();
};

const focusExpose = (): void => {
  exposeRef.value?.focus();
};

const clearExpose = (): void => {
  exposeRef.value?.clear();
};

const setExposeValue = (): void => {
  exposeValue.value = '11:15';
};

const openDisabledExpose = (): void => {
  disabledRef.value?.open();
};

const clearDisabledExpose = (): void => {
  disabledRef.value?.clear();
};

const toggleMode = (): void => {
  mode.value = mode.value === 'popover' ? 'sheet' : 'popover';
};

const logVisible = (open: boolean): void => {
  exposeVisible.value = String(open);
};
</script>

<template>
  <div id="coverage-time-picker">
    <section class="coverage-time-picker__item">
      <UTimePicker
        id="tp-basic"
        v-model="basicValue"
        clearable
        show-now
        now-label="现在"
        hour-label="小时"
        minute-label="分钟"
        placeholder="基础时间"
        label="基础时间"
      />
    </section>

    <section class="coverage-time-picker__item">
      <UTimePicker
        id="tp-empty"
        v-model="emptyValue"
        hour-label="小时"
        minute-label="分钟"
        placeholder="空值"
        label="空值"
      />
    </section>

    <section class="coverage-time-picker__item">
      <UTimePicker
        id="tp-range"
        v-model="rangeValue"
        range
        clearable
        show-now
        now-label="现在"
        start-label="开始"
        end-label="结束"
        hour-label="小时"
        minute-label="分钟"
        placeholder="时间范围"
        label="时间范围"
      />
      <UTimePicker
        id="tp-range-partial"
        v-model="rangePartialValue"
        range
        clearable
        hour-label="小时"
        minute-label="分钟"
        placeholder="未完成范围"
        label="未完成范围"
      />
    </section>

    <section class="coverage-time-picker__item">
      <UTimePicker
        id="tp-confirm"
        v-model="confirmValue"
        need-confirm
        clearable
        hour-label="小时"
        minute-label="分钟"
        placeholder="确认时间"
        label="确认时间"
      />
      <UTimePicker
        id="tp-range-confirm"
        v-model="rangeConfirmValue"
        range
        need-confirm
        clearable
        start-label="开始"
        end-label="结束"
        hour-label="小时"
        minute-label="分钟"
        placeholder="确认范围"
        label="确认范围"
      />
    </section>

    <section class="coverage-time-picker__item">
      <UTimePicker
        id="tp-sheet"
        v-model="sheetValue"
        mobile-mode="sheet"
        clearable
        hour-label="小时"
        minute-label="分钟"
        placeholder="底部时间"
        label="底部时间"
      />
    </section>

    <section class="coverage-time-picker__item">
      <UTimePicker
        id="tp-disabled"
        ref="disabledRef"
        v-model="disabledExposeValue"
        disabled
        clearable
        hour-label="小时"
        minute-label="分钟"
        placeholder="禁用"
        label="禁用"
      />
      <button id="tp-disabled-open" type="button" @click="openDisabledExpose">打开禁用</button>
      <button id="tp-disabled-clear" type="button" @click="clearDisabledExpose">清空禁用</button>
      <UTimePicker
        id="tp-limits"
        v-model="limitsValue"
        min="08:00"
        max="18:00"
        need-confirm
        hour-label="小时"
        minute-label="分钟"
        placeholder="限制"
        label="限制"
      />
      <UTimePicker
        id="tp-all-disabled"
        v-model="allDisabledValue"
        min="20:00"
        max="08:00"
        hour-label="小时"
        minute-label="分钟"
        placeholder="全部禁用"
        label="全部禁用"
      />
      <UTimePicker
        id="tp-scroll-off"
        v-model="scrollOffValue"
        :change-on-scroll="false"
        hour-label="小时"
        minute-label="分钟"
        placeholder="滚动不提交"
        label="滚动不提交"
      />
    </section>

    <section class="coverage-time-picker__item">
      <UTimePicker
        id="tp-seconds"
        v-model="secondsValue"
        format="HH:mm:ss"
        :disabled-hours="disabledHours"
        :disabled-minutes="disabledMinutes"
        :disabled-seconds="disabledSeconds"
        hour-label="小时"
        minute-label="分钟"
        second-label="秒"
        placeholder="带秒"
        label="带秒"
      />
      <UTimePicker
        id="tp-hidden"
        v-model="hiddenValue"
        hide-disabled-options
        :disabled-hours="disabledHours"
        :disabled-minutes="disabledMinutes"
        hour-label="小时"
        minute-label="分钟"
        placeholder="隐藏禁用"
        label="隐藏禁用"
      />
    </section>

    <section class="coverage-time-picker__item">
      <UTimePicker
        id="tp-expose"
        ref="exposeRef"
        v-model="exposeValue"
        clearable
        hour-label="小时"
        minute-label="分钟"
        placeholder="实例"
        label="实例"
        @change="exposeChanges += 1"
        @clear="exposeClears += 1"
        @visible-change="logVisible"
      />
      <button id="tp-read" type="button" @click="readExpose">读取实例</button>
      <button id="tp-open" type="button" @click="openExpose">打开面板</button>
      <button id="tp-close" type="button" @click="closeExpose">关闭面板</button>
      <button id="tp-focus" type="button" @click="focusExpose">聚焦输入</button>
      <button id="tp-clear" type="button" @click="clearExpose">清空值</button>
      <button id="tp-set-value" type="button" @click="setExposeValue">更新值</button>
      <span id="tp-output">{{ exposeOutput }}</span>
      <span id="tp-changes">{{ exposeChanges }}</span>
      <span id="tp-clears">{{ exposeClears }}</span>
      <span id="tp-visible">{{ exposeVisible }}</span>
    </section>

    <section class="coverage-time-picker__item">
      <UTimePicker
        id="tp-mode"
        v-model="modeValue"
        :mobile-mode="mode"
        hour-label="小时"
        minute-label="分钟"
        placeholder="模式切换"
        label="模式切换"
      />
      <button id="tp-toggle-mode" type="button" @click="toggleMode">切换模式</button>
      <UTimePicker
        id="tp-sub"
        v-model="subValue"
        :sub-components="subComponents"
        hour-label="小时"
        minute-label="分钟"
        placeholder="内部组件"
        label="内部组件"
      >
        <template #sub-component-popover-title>面板标题</template>
      </UTimePicker>
    </section>
  </div>
</template>

<style scoped>
.coverage-time-picker__item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
  margin-block-end: var(--uilo-space-3);
}
</style>
