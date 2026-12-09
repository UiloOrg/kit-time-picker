<script lang="ts">
/** 时间列键。 */
export type TimeColumnKey = 'hours' | 'minutes' | 'seconds';

/** 时间列属性。 */
export interface Props {
  /**
   * 当前时间，`HH:mm` 或 `HH:mm:ss`。
   * @default null
   */
  modelValue?: string | null;
  /**
   * 列格式；包含 `ss` 时显示秒列。
   * @default 'HH:mm'
   */
  format?: string;
  /**
   * 分钟步长。
   * @default 1
   */
  step?: number;
  /**
   * 小时步长。
   * @en Hour step.
   * @default 1
   * @defaultEn 1
   */
  hourStep?: number;
  /**
   * 秒步长。
   * @en Second step.
   * @default 1
   * @defaultEn 1
   */
  secondStep?: number;
  /**
   * 空值时的初始时间，作为列表基准。
   * @en Initial time used as the base when the value is empty.
   * @default null
   * @defaultEn null
   */
  defaultValue?: string | null;
  /**
   * 滚动时是否即时提交选中。
   * @en Whether scrolling commits the selection immediately.
   * @default true
   * @defaultEn true
   */
  changeOnScroll?: boolean;
  /**
   * 是否隐藏不可选选项。
   * @en Whether to hide disabled options.
   * @default false
   * @defaultEn false
   */
  hideDisabledOptions?: boolean;
  /**
   * 返回禁用的小时列表。
   * @en Return disabled hours.
   * @default undefined
   * @defaultEn undefined
   */
  disabledHours?: () => number[];
  /**
   * 返回指定小时下禁用的分钟列表。
   * @en Return disabled minutes for the given hour.
   * @default undefined
   * @defaultEn undefined
   */
  disabledMinutes?: (hour: number) => number[];
  /**
   * 返回指定时分下禁用的秒列表。
   * @en Return disabled seconds for the given hour and minute.
   * @default undefined
   * @defaultEn undefined
   */
  disabledSeconds?: (hour: number, minute: number) => number[];
  /**
   * 可选最早时间。
   * @default undefined
   */
  min?: string | null;
  /**
   * 可选最晚时间。
   * @default undefined
   */
  max?: string | null;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否只读。
   * @default false
   */
  readOnly?: boolean;
  /**
   * 小时列可访问名称。
   * @default ''
   */
  hourLabel?: string;
  /**
   * 分钟列可访问名称。
   * @default ''
   */
  minuteLabel?: string;
  /**
   * 秒列可访问名称。
   * @default ''
   */
  secondLabel?: string;
}

/** 时间列事件。 */
export interface Emits {
  /** 值变化。 */
  'update:modelValue': [value: string];
  /** 值确认变化。 */
  change: [value: string];
}

/** 时间列定义。 */
export interface TimeColumn {
  /** 列键。 */
  key: TimeColumnKey;
  /** 列名称。 */
  label: string;
  /** 可选值。 */
  values: number[];
  /** 当前选中值。 */
  current: number | null;
}
</script>

<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue';

import {
  buildOptions,
  formatTimeParts,
  parseTime,
  usesSeconds,
  isTimeWithin,
  type TimeParts,
} from './time-utils';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: null,
  format: 'HH:mm',
  step: 1,
  hourStep: 1,
  secondStep: 1,
  defaultValue: null,
  changeOnScroll: true,
  hideDisabledOptions: false,
  disabledHours: undefined,
  disabledMinutes: undefined,
  disabledSeconds: undefined,
  min: undefined,
  max: undefined,
  disabled: false,
  readOnly: false,
  hourLabel: '',
  minuteLabel: '',
  secondLabel: '',
});
const emit = defineEmits<Emits>();
const props = rawProps;

const rootEl = ref<HTMLElement | null>(null);
const columnEls: Partial<Record<TimeColumnKey, HTMLElement | null>> = {};
const programmatic = ref(false);
const scrollFrames: Partial<Record<TimeColumnKey, number>> = {};

const setColumnRef = (key: TimeColumnKey, element: unknown): void => {
  columnEls[key] = element instanceof HTMLElement ? element : null;
};

const parts = computed(() => parseTime(props.modelValue));
const baseParts = computed<TimeParts>(
  () =>
    parts.value ??
    parseTime(props.defaultValue) ??
    parseTime(props.min) ?? { hours: 0, minutes: 0, seconds: 0 },
);

const rangeDisabled = (key: TimeColumnKey, value: number): boolean =>
  !isTimeWithin({ ...baseParts.value, [key]: value }, props.min, props.max);

const callbackDisabled = (key: TimeColumnKey, value: number): boolean => {
  const { hours, minutes } = baseParts.value;
  if (key === 'hours') return props.disabledHours?.().includes(value) ?? false;
  if (key === 'minutes') return props.disabledMinutes?.(hours).includes(value) ?? false;
  return props.disabledSeconds?.(hours, minutes).includes(value) ?? false;
};

const optionDisabled = (key: TimeColumnKey, value: number): boolean => {
  if (props.disabled) return true;
  return rangeDisabled(key, value) || callbackDisabled(key, value);
};

const filterEnabled = (key: TimeColumnKey, values: number[]): number[] => {
  if (!props.hideDisabledOptions || props.disabled) return values;
  return values.filter((value) => !rangeDisabled(key, value) && !callbackDisabled(key, value));
};

const columns = computed<TimeColumn[]>(() => {
  const list: TimeColumn[] = [
    {
      key: 'hours',
      label: props.hourLabel,
      values: filterEnabled('hours', buildOptions(24, props.hourStep)),
      current: parts.value?.hours ?? null,
    },
    {
      key: 'minutes',
      label: props.minuteLabel,
      values: filterEnabled('minutes', buildOptions(60, props.step)),
      current: parts.value?.minutes ?? null,
    },
  ];
  if (usesSeconds(props.format)) {
    list.push({
      key: 'seconds',
      label: props.secondLabel,
      values: filterEnabled('seconds', buildOptions(60, props.secondStep)),
      current: parts.value?.seconds ?? null,
    });
  }
  return list;
});

const activeIndex = reactive<Record<TimeColumnKey, number>>({
  hours: 0,
  minutes: 0,
  seconds: 0,
});

watch(
  columns,
  (value) => {
    for (const column of value) {
      const index = column.current === null ? -1 : column.values.indexOf(column.current);
      activeIndex[column.key] = index >= 0 ? index : 0;
    }
  },
  { immediate: true },
);

const display = (value: number): string => String(value).padStart(2, '0');

const pick = (key: TimeColumnKey, value: number): void => {
  if (props.disabled || props.readOnly || optionDisabled(key, value)) return;
  const next: TimeParts = { ...baseParts.value, [key]: value };
  const formatted = formatTimeParts(next, props.format);
  emit('update:modelValue', formatted);
  emit('change', formatted);
};

const STEP_KEYS: Record<string, number> = { ArrowUp: -1, ArrowDown: 1 };

const onKeydown = (event: KeyboardEvent, column: TimeColumn): void => {
  if (props.disabled || props.readOnly) return;
  const total = column.values.length;
  let next = activeIndex[column.key];
  const step = STEP_KEYS[event.key];
  if (step !== undefined) {
    next = Math.min(total - 1, Math.max(0, next + step));
  } else if (event.key === 'Home') {
    next = 0;
  } else if (event.key === 'End') {
    next = total - 1;
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    const value = column.values[activeIndex[column.key]];
    if (value !== undefined) pick(column.key, value);
    return;
  } else {
    return;
  }
  event.preventDefault();
  activeIndex[column.key] = next;
  void nextTick(() => {
    (event.currentTarget as HTMLElement | null)
      ?.querySelector<HTMLElement>(`[data-index="${next}"]`)
      ?.focus();
    const list = columnEls[column.key] ?? null;
    const height = itemHeight(list);
    programmatic.value = true;
    list?.scrollTo?.({ top: next * height });
    requestAnimationFrame(() => {
      programmatic.value = false;
    });
  });
};

const itemHeight = (list: HTMLElement | null): number => {
  const option = list?.querySelector<HTMLElement>('.u-time-columns__option');
  return option?.getBoundingClientRect().height ?? 0;
};

const scrollToSelected = (): void => {
  void nextTick(() => {
    for (const column of columns.value) {
      const list = columnEls[column.key];
      if (!list) continue;
      const height = itemHeight(list);
      const index = Math.max(0, activeIndex[column.key]);
      programmatic.value = true;
      list.scrollTo?.({ top: index * height });
      if (!list.scrollTo) list.scrollTop = index * height;
      requestAnimationFrame(() => {
        programmatic.value = false;
      });
    }
  });
};

const nearestEnabled = (column: TimeColumn, index: number): number => {
  const total = column.values.length;
  const clamped = Math.min(total - 1, Math.max(0, index));
  if (!optionDisabled(column.key, column.values[clamped] ?? 0)) return clamped;
  for (let offset = 1; offset < total; offset += 1) {
    const after = clamped + offset;
    if (after < total && !optionDisabled(column.key, column.values[after] ?? 0)) return after;
    const before = clamped - offset;
    if (before >= 0 && !optionDisabled(column.key, column.values[before] ?? 0)) return before;
  }
  return clamped;
};

const onScroll = (column: TimeColumn): void => {
  if (programmatic.value || props.disabled || props.readOnly) return;
  const list = columnEls[column.key];
  if (!list) return;
  const frame = scrollFrames[column.key];
  if (frame) cancelAnimationFrame(frame);
  scrollFrames[column.key] = requestAnimationFrame(() => {
    const height = itemHeight(list);
    if (!height) return;
    const index = nearestEnabled(column, Math.round(list.scrollTop / height));
    activeIndex[column.key] = index;
    if (!props.changeOnScroll) return;
    const value = column.values[index];
    if (value !== undefined && value !== column.current) pick(column.key, value);
  });
};

watch(
  () => props.modelValue,
  () => scrollToSelected(),
  { immediate: true },
);

watch(columns, () => scrollToSelected());
</script>

<template>
  <div
    ref="rootEl"
    class="u-time-columns"
    :class="{ 'is-disabled': disabled, 'is-readonly': readOnly }"
  >
    <div
      v-for="column in columns"
      :key="column.key"
      class="u-time-columns__column"
      :data-key="column.key"
    >
      <div class="u-time-columns__viewport">
        <span class="u-time-columns__band" aria-hidden="true" />
        <div
          :ref="(element) => setColumnRef(column.key, element)"
          class="u-time-columns__list"
          role="listbox"
          :aria-label="column.label || undefined"
          :aria-disabled="disabled ? 'true' : undefined"
          :aria-readonly="readOnly ? 'true' : undefined"
          :tabindex="disabled ? -1 : 0"
          @keydown="onKeydown($event, column)"
          @scroll.passive="onScroll(column)"
        >
          <button
            v-for="(value, index) in column.values"
            :key="value"
            type="button"
            class="u-time-columns__option"
            :class="{
              'is-selected': column.current === value,
              'is-disabled': optionDisabled(column.key, value),
            }"
            role="option"
            :data-index="index"
            :tabindex="activeIndex[column.key] === index ? 0 : -1"
            :aria-selected="column.current === value ? 'true' : 'false'"
            :aria-disabled="optionDisabled(column.key, value) ? 'true' : undefined"
            :disabled="optionDisabled(column.key, value)"
            @click="pick(column.key, value)"
          >
            {{ display(value) }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.u-time-columns {
  --uilo-time-columns-item: var(--uilo-size-32);
  --uilo-time-columns-height: var(--uilo-size-220);

  display: flex;
  align-items: stretch;
  gap: var(--uilo-space-2);
  box-sizing: border-box;
  min-width: 0;
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
}

.u-time-columns.is-disabled {
  opacity: 0.7;
}

.u-time-columns__column {
  display: flex;
  flex: 1;
  min-width: var(--uilo-size-44);
}

.u-time-columns__viewport {
  position: relative;
  display: flex;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.u-time-columns__band {
  position: absolute;
  inset-inline: 0;
  top: 50%;
  z-index: 0;
  height: var(--uilo-time-columns-item);
  border-block: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  background: var(--uilo-color-bg-subtle);
  pointer-events: none;
  transform: translateY(-50%);
}

.u-time-columns__list {
  position: relative;
  z-index: 1;
  display: flex;
  flex: 1;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  height: var(--uilo-time-columns-height);
  padding-block: calc((var(--uilo-time-columns-height) - var(--uilo-time-columns-item)) / 2);
  padding-inline: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  mask-image: linear-gradient(
    to bottom,
    transparent,
    var(--uilo-color-black) 18%,
    var(--uilo-color-black) 82%,
    transparent
  );
  scroll-snap-type: y mandatory;
  scrollbar-width: none;
}

.u-time-columns__list::-webkit-scrollbar {
  display: none;
}

.u-time-columns__option {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--uilo-size-44);
  height: var(--uilo-time-columns-item);
  padding: 0 var(--uilo-space-1);
  border: var(--uilo-border-width-hairline) solid transparent;
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font: inherit;
  font-variant-numeric: tabular-nums;
  scroll-snap-align: center;
  text-align: center;
}

.u-time-columns__option.is-selected {
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-time-columns__option.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-time-columns__option.is-selected.is-disabled {
  opacity: 0.6;
}

@media (hover: hover) and (pointer: fine) {
  .u-time-columns__option:not(.is-disabled, .is-selected):hover {
    background: var(--uilo-color-bg-subtle);
  }
}

@media (pointer: coarse), (any-pointer: coarse) {
  .u-time-columns {
    --uilo-time-columns-item: var(--uilo-size-44);
    --uilo-time-columns-height: var(--uilo-size-280);
  }

  .u-time-columns__option {
    font-size: var(--uilo-font-size-16);
  }
}

:global(html[data-uilo-touch] .u-time-columns) {
  --uilo-time-columns-item: var(--uilo-size-44);
  --uilo-time-columns-height: var(--uilo-size-280);
}

:global(html[data-uilo-touch] .u-time-columns__option) {
  font-size: var(--uilo-font-size-16);
}
</style>
