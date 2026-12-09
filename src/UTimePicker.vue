<script lang="ts">
import type { DrawerEmits, DrawerExpose, MobileDrawerProps } from '@uilo/kit-drawer';
import type { PopoverEmits, PopoverExpose, PopoverProps, PopoverSlots } from '@uilo/kit-popover';
import type { EventHandlers } from '@uilo/kit-sub-components';
import type { Emits as TimeColumnsEmits, Props as TimeColumnsProps } from './UTimeColumns.vue';

/**
 * 时间选择器双向绑定值；范围模式为 `[start, end]`。
 * @en Time picker bound value; `[start, end]` in range mode.
 */
export type TimePickerModelValue = string | null | [string | null, string | null];

/**
 * 时间选择器事件值；范围模式输出 `[start, end]`。
 * @en Time picker event value; range mode emits `[start, end]`.
 */
export type TimePickerValue = string | [string | null, string | null] | null;

/**
 * 内部时间列配置。
 * @en Internal time columns configuration.
 */
export interface TimePickerColumnsPart {
  /** 时间列 props。 */
  props?: Partial<TimeColumnsProps>;
  /** 时间列事件。 */
  events?: EventHandlers<TimeColumnsEmits>;
}

/**
 * 内部气泡配置。
 * @en Internal popover configuration.
 */
export interface TimePickerPopoverPart {
  /** popover props。 */
  props?: Partial<PopoverProps>;
  /** popover 事件。 */
  events?: EventHandlers<PopoverEmits>;
  /** popover 插槽。 */
  slots?: {
    /** 面板标题。 */
    title?: PopoverSlots['title'];
  };
}

/**
 * 内部抽屉配置。
 * @en Internal drawer configuration.
 */
export interface TimePickerDrawerPart {
  /** 抽屉 props。 */
  props?: Partial<MobileDrawerProps>;
  /** 抽屉事件。 */
  events?: EventHandlers<DrawerEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /** 内部气泡。 */
  popover?: TimePickerPopoverPart;
  /** 内部抽屉。 */
  drawer?: TimePickerDrawerPart;
  /** 内部时间列。 */
  columns?: TimePickerColumnsPart;
}

/** 时间选择器属性。 */
export interface Props {
  /**
   * 双向绑定值，`HH:mm` 或 `HH:mm:ss`；范围模式为数组。
   * @default null
   */
  modelValue?: TimePickerModelValue;
  /**
   * 展示与列格式；包含 `ss` 时显示秒列。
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
   * 空值时的初始时间，作为列基准。
   * @en Initial time used as the column base when the value is empty.
   * @default null
   * @defaultEn null
   */
  defaultTime?: string | null;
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
   * 是否显示“现在”按钮。
   * @default false
   */
  showNow?: boolean;
  /**
   * “现在”按钮文案；为空时只显示图标。
   * @default ''
   */
  nowLabel?: string;
  /**
   * 是否展示确认按钮；开启后选择写入草稿，确认后提交。
   * @default false
   */
  needConfirm?: boolean;
  /**
   * 步长提示文案；设置后在面板中显示。
   * @default ''
   */
  stepHint?: string;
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
   * 是否范围选择。
   * @default false
   */
  range?: boolean;
  /**
   * 是否可清除。
   * @default false
   */
  clearable?: boolean;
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
   * 是否必填（ARIA）。
   * @default false
   */
  required?: boolean;
  /**
   * 错误态。
   * @default false
   */
  invalid?: boolean;
  /**
   * 尺寸档位。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 占位文案。
   * @default ''
   */
  placeholder?: string;
  /**
   * 可访问名称。
   * @default ''
   */
  label?: string;
  /**
   * 范围模式起始侧标题。
   * @default ''
   */
  startLabel?: string;
  /**
   * 范围模式结束侧标题。
   * @default ''
   */
  endLabel?: string;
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
  /**
   * 关联可见标签的 id。
   * @default ''
   */
  ariaLabelledby?: string;
  /**
   * 关联提示或错误文本的 id。
   * @default ''
   */
  ariaDescribedby?: string;
  /**
   * 原生 id。
   * @default ''
   */
  id?: string;
  /**
   * 浮层出现位置。
   * @default 'bottom'
   */
  placement?: 'bottom' | 'top';
  /**
   * 面板出现方式。
   * @default 'auto'
   */
  mobileMode?: 'auto' | 'popover' | 'sheet';
  /**
   * 内部组件配置。
   * @default {}
   */
  subComponents?: SubComponents;
}

/** 时间选择器事件。 */
export interface Emits {
  /** 绑定值变化。 */
  'update:modelValue': [value: TimePickerValue];
  /** 值确认变化。 */
  change: [value: TimePickerValue];
  /** 清空。 */
  clear: [];
  /** 面板显隐变化。 */
  visibleChange: [open: boolean];
}

/** 时间选择器暴露。 */
export interface Expose {
  /** 触发器根元素。 */
  root: HTMLElement | null;
  /** 内部组件实例。 */
  subComponents: {
    popover: PopoverExpose | null;
    drawer: DrawerExpose | null;
  };
  /** 聚焦触发器。 */
  focus: () => void;
  /** 打开面板。 */
  open: () => void;
  /** 关闭面板。 */
  close: () => void;
  /** 清空值。 */
  clear: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps, useComponentSize, useInputMode, useUiloLocale } from '@uilo/kit-config';
import { UDrawerActions, UDrawerMobile, useMobileDrawer } from '@uilo/kit-drawer';
import { UPopover } from '@uilo/kit-popover';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { useId } from '@uilo/kit-use-id';
import { computed, nextTick, ref, watch } from 'vue';

import UTimeColumns from './UTimeColumns.vue';
import { formatTime, formatTimeParts } from './time-utils';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: null,
  format: 'HH:mm',
  step: 1,
  hourStep: 1,
  secondStep: 1,
  defaultTime: null,
  changeOnScroll: true,
  hideDisabledOptions: false,
  disabledHours: undefined,
  disabledMinutes: undefined,
  disabledSeconds: undefined,
  showNow: false,
  nowLabel: '',
  needConfirm: false,
  stepHint: '',
  min: undefined,
  max: undefined,
  range: false,
  clearable: false,
  disabled: false,
  readOnly: false,
  required: false,
  invalid: false,
  size: 'md',
  placeholder: '',
  label: '',
  startLabel: '',
  endLabel: '',
  hourLabel: '',
  minuteLabel: '',
  secondLabel: '',
  ariaLabelledby: '',
  ariaDescribedby: '',
  id: '',
  placement: 'bottom',
  mobileMode: undefined,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UTimePicker', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UTimePicker');
const inputMode = useInputMode();
defineOptions({ inheritAttrs: false });

const { locale } = useUiloLocale();

const open = ref(false);
const rootEl = ref<HTMLElement | null>(null);
const inputEl = ref<HTMLInputElement | null>(null);
const popoverRef = ref<PopoverExpose | null>(null);
const drawerRef = ref<DrawerExpose | null>(null);
const panelId = useId('u-time-picker-panel');

const { isSheet, sheetOpen, popoverOpen } = useMobileDrawer({
  open: () => open.value,
  mode: () => props.mobileMode,
});
const stackRange = computed(() => props.range && inputMode.value.coarsePointer);
const startValue = computed(() => {
  const value = props.modelValue;
  return Array.isArray(value) ? (value[0] ?? null) : value;
});
const endValue = computed(() => {
  const value = props.modelValue;
  return Array.isArray(value) ? (value[1] ?? null) : null;
});
const hasValue = computed(() =>
  Array.isArray(props.modelValue)
    ? Boolean(startValue.value || endValue.value)
    : Boolean(startValue.value),
);

const displayText = computed(() => {
  if (props.range) {
    const start = formatTime(startValue.value, props.format);
    const end = formatTime(endValue.value, props.format);
    if (start && end) return `${start} ~ ${end}`;
    return start;
  }
  return formatTime(startValue.value, props.format);
});

const emitValue = (value: TimePickerValue): void => {
  emit('update:modelValue', value);
  emit('change', value);
};

const draftStart = ref<string | null>(startValue.value);
const draftEnd = ref<string | null>(endValue.value);
const usesDraft = computed(() => props.needConfirm || isSheet.value);
const canConfirm = computed(() =>
  props.range ? Boolean(draftStart.value && draftEnd.value) : Boolean(draftStart.value),
);

const resetDraft = (): void => {
  draftStart.value = startValue.value;
  draftEnd.value = endValue.value;
};

const currentDraftValue = (): TimePickerValue =>
  props.range
    ? ([draftStart.value, draftEnd.value] as [string | null, string | null])
    : draftStart.value;

const commitDraft = (): void => {
  if (!canConfirm.value || props.readOnly) return;
  emitValue(currentDraftValue());
  closePanel();
};

const closePanel = (): void => {
  open.value = false;
};

const commitStart = (value: string): void => {
  if (props.readOnly) return;
  draftStart.value = value;
  if (usesDraft.value) return;
  if (!props.range) {
    emitValue(value);
    closePanel();
    return;
  }
  const next: [string | null, string | null] = [value, draftEnd.value];
  emitValue(next);
  if (next[1]) closePanel();
};

const commitEnd = (value: string): void => {
  if (props.readOnly) return;
  draftEnd.value = value;
  if (usesDraft.value) return;
  const next: [string | null, string | null] = [draftStart.value, value];
  emitValue(next);
  if (next[0] && next[1]) closePanel();
};

const currentTimeText = (): string => {
  const now = new Date();
  const step = Math.max(1, props.step);
  const minutes = step > 1 ? Math.floor(now.getMinutes() / step) * step : now.getMinutes();
  const seconds = step > 1 ? 0 : now.getSeconds();
  return formatTimeParts({ hours: now.getHours(), minutes, seconds }, props.format);
};

const applyNow = (): void => {
  if (props.disabled || props.readOnly) return;
  const next = currentTimeText();
  draftStart.value = next;
  if (usesDraft.value) return;
  if (!props.range) {
    emitValue(next);
    closePanel();
    return;
  }
  emitValue([next, draftEnd.value]);
};

const clear = (): void => {
  if (props.disabled) return;
  emitValue(null);
  emit('clear');
  void nextTick(() => inputEl.value?.focus());
};

const onOpenChange = (value: boolean): void => {
  if (props.disabled) return;
  open.value = value;
};

watch(open, (value, previous) => {
  emit('visibleChange', value);
  if (value) resetDraft();
  if (!value && previous) void nextTick(() => inputEl.value?.focus());
});

watch(
  () => props.modelValue,
  () => {
    if (!open.value) resetDraft();
  },
  { deep: true },
);

watch(isSheet, (value) => {
  if (value) open.value = false;
});

const onTriggerKeydown = (event: KeyboardEvent): void => {
  if (props.disabled) return;
  if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
    event.preventDefault();
    open.value = true;
    return;
  }
  if (event.key === 'Escape' && open.value) {
    event.preventDefault();
    closePanel();
    return;
  }
  if ((event.key === 'Backspace' || event.key === 'Delete') && props.clearable) clear();
};

const columnsProps = computed<Partial<TimeColumnsProps>>(() =>
  mergeSubProps(props.subComponents?.columns?.props ?? {}, {
    format: props.format,
    step: props.subComponents?.columns?.props?.step ?? props.step,
    hourStep: props.hourStep,
    secondStep: props.secondStep,
    defaultValue: props.defaultTime,
    changeOnScroll: props.changeOnScroll,
    hideDisabledOptions: props.hideDisabledOptions,
    disabledHours: props.disabledHours,
    disabledMinutes: props.disabledMinutes,
    disabledSeconds: props.disabledSeconds,
    min: props.min,
    max: props.max,
    disabled: props.disabled,
    readOnly: props.readOnly,
    hourLabel: props.hourLabel,
    minuteLabel: props.minuteLabel,
    secondLabel: props.secondLabel,
  }),
);
const columnsEvents = computed(() =>
  mergeSubEvents(props.subComponents?.columns?.events, {
    'update:modelValue': commitStart,
  }),
);
const rangeEndEvents = computed(() =>
  mergeSubEvents(props.subComponents?.columns?.events, {
    'update:modelValue': commitEnd,
  }),
);
const popoverProps = computed<Partial<PopoverProps>>(() =>
  mergeSubProps(props.subComponents?.popover?.props ?? {}, {
    open: popoverOpen.value,
    placement: props.placement,
    trigger: 'click',
    label: props.label || props.placeholder,
    panelStyle: {
      width: 'min(var(--uilo-size-320), calc(100vw - var(--uilo-space-8)))',
      maxWidth: 'calc(100vw - var(--uilo-space-8))',
    },
  }),
);
const popoverEvents = computed(() =>
  mergeSubEvents(props.subComponents?.popover?.events, {
    'update:open': onOpenChange,
  }),
);
const popoverTitleSlot = computed(() => props.subComponents?.popover?.slots?.title);
const drawerProps = computed<MobileDrawerProps>(
  () =>
    mergeSubProps(props.subComponents?.drawer?.props ?? {}, {
      open: sheetOpen.value,
      title: props.label || props.placeholder,
    }) as MobileDrawerProps,
);
const drawerEvents = computed(() =>
  mergeSubEvents(props.subComponents?.drawer?.events, {
    'update:open': onOpenChange,
  }),
);

const exposed: Expose = {
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get subComponents() {
    return { popover: popoverRef.value, drawer: drawerRef.value };
  },
  focus: () => inputEl.value?.focus(),
  open: () => {
    if (!props.disabled) open.value = true;
  },
  close: closePanel,
  clear,
};
defineExpose(exposed);
</script>

<template>
  <div ref="rootEl" class="u-time-picker__host" v-bind="$attrs">
    <UPopover ref="popoverRef" v-bind="popoverProps" v-on="popoverEvents">
      <div
        class="u-time-picker"
        :class="[
          `u-time-picker--${resolvedSize}`,
          {
            'is-disabled': disabled,
            'is-readonly': readOnly,
            'is-invalid': invalid,
            'is-open': open,
            'is-range': range,
          },
        ]"
      >
        <input
          :id="id || undefined"
          ref="inputEl"
          class="u-time-picker__input"
          type="text"
          readonly
          role="combobox"
          autocomplete="off"
          :value="displayText"
          :placeholder="placeholder"
          :aria-label="label || undefined"
          :aria-labelledby="ariaLabelledby || undefined"
          :aria-describedby="ariaDescribedby || undefined"
          :aria-expanded="open"
          :aria-controls="panelId"
          aria-haspopup="dialog"
          :aria-invalid="invalid ? 'true' : undefined"
          :aria-required="required ? 'true' : undefined"
          :aria-disabled="disabled ? 'true' : undefined"
          :aria-readonly="readOnly ? 'true' : undefined"
          @keydown="onTriggerKeydown"
        />
        <button
          v-if="clearable && hasValue && !disabled && !readOnly"
          type="button"
          class="u-time-picker__clear"
          :aria-label="locale.common.clear"
          @click.stop="clear"
        >
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
        <span class="u-time-picker__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
        </span>
      </div>

      <template v-if="$slots['sub-component-popover-title']" #title>
        <slot name="sub-component-popover-title" />
      </template>
      <template v-else-if="popoverTitleSlot" #title>
        <component :is="popoverTitleSlot" />
      </template>

      <template #content>
        <div :id="panelId" class="u-time-picker__panel">
          <p v-if="step > 1 && stepHint" class="u-time-picker__hint">{{ stepHint }}</p>
          <div
            class="u-time-picker__columns"
            :class="{ 'is-range': range, 'is-stacked': stackRange }"
          >
            <template v-if="range">
              <div class="u-time-picker__group">
                <span v-if="startLabel" class="u-time-picker__group-label">{{ startLabel }}</span>
                <UTimeColumns
                  :model-value="draftStart"
                  v-bind="columnsProps"
                  v-on="columnsEvents"
                />
              </div>
              <span class="u-time-picker__separator" aria-hidden="true">~</span>
              <div class="u-time-picker__group">
                <span v-if="endLabel" class="u-time-picker__group-label">{{ endLabel }}</span>
                <UTimeColumns :model-value="draftEnd" v-bind="columnsProps" v-on="rangeEndEvents" />
              </div>
            </template>
            <UTimeColumns
              v-else
              :model-value="draftStart"
              v-bind="columnsProps"
              v-on="columnsEvents"
            />
          </div>
          <div class="u-time-picker__footer">
            <button
              v-if="showNow"
              type="button"
              class="u-time-picker__action"
              :aria-label="nowLabel || label || undefined"
              @click="applyNow"
            >
              <span v-if="nowLabel">{{ nowLabel }}</span>
              <span v-else class="u-time-picker__now-dot" aria-hidden="true" />
            </button>
            <div v-if="needConfirm" class="u-time-picker__footer-actions">
              <button type="button" class="u-time-picker__action" @click="closePanel">
                {{ locale.common.cancel }}
              </button>
              <button
                type="button"
                class="u-time-picker__action u-time-picker__action--primary"
                :disabled="!canConfirm"
                @click="commitDraft"
              >
                {{ locale.common.confirm }}
              </button>
            </div>
          </div>
        </div>
      </template>
    </UPopover>

    <UDrawerMobile v-if="isSheet" ref="drawerRef" v-bind="drawerProps" v-on="drawerEvents">
      <div :id="panelId" class="u-time-picker__panel">
        <div class="u-time-picker__sheet-actions">
          <button
            type="button"
            class="u-time-picker__action"
            :aria-label="nowLabel || label || undefined"
            @click="applyNow"
          >
            <span v-if="nowLabel">{{ nowLabel }}</span>
            <span v-else class="u-time-picker__now-dot" aria-hidden="true" />
          </button>
          <span v-if="step > 1 && stepHint" class="u-time-picker__hint">{{ stepHint }}</span>
        </div>
        <div
          class="u-time-picker__columns"
          :class="{ 'is-range': range, 'is-stacked': stackRange }"
        >
          <template v-if="range">
            <div class="u-time-picker__group">
              <span v-if="startLabel" class="u-time-picker__group-label">{{ startLabel }}</span>
              <UTimeColumns :model-value="draftStart" v-bind="columnsProps" v-on="columnsEvents" />
            </div>
            <div class="u-time-picker__group">
              <span v-if="endLabel" class="u-time-picker__group-label">{{ endLabel }}</span>
              <UTimeColumns :model-value="draftEnd" v-bind="columnsProps" v-on="rangeEndEvents" />
            </div>
          </template>
          <UTimeColumns
            v-else
            :model-value="draftStart"
            v-bind="columnsProps"
            v-on="columnsEvents"
          />
        </div>
      </div>
      <template #footer>
        <UDrawerActions
          show-confirm
          :confirm-disabled="!canConfirm"
          @cancel="closePanel"
          @confirm="commitDraft"
        />
      </template>
    </UDrawerMobile>
  </div>
</template>

<style scoped>
.u-time-picker__host {
  width: 100%;
  min-width: 0;
}

.u-time-picker__host :deep(.u-popover__trigger) {
  display: flex;
  width: 100%;
}

.u-time-picker {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: text;
  transition:
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    box-shadow var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-time-picker:focus-within,
.u-time-picker.is-open {
  border-color: var(--uilo-color-border-strong);
}

.u-time-picker.is-invalid {
  border-color: var(--uilo-color-state-danger);
}

.u-time-picker.is-disabled {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
  opacity: 0.7;
}

.u-time-picker--sm {
  min-height: max(var(--uilo-control-height-sm), var(--uilo-control-height-touch-min));
}

.u-time-picker--md {
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
}

.u-time-picker--lg {
  min-height: max(var(--uilo-control-height-lg), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-4);
}

.u-time-picker__input {
  flex: 1;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: inherit;
  font: inherit;
  font-size: var(--uilo-font-size-input-md);
  font-variant-numeric: tabular-nums;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-time-picker--sm .u-time-picker__input {
  font-size: var(--uilo-font-size-input-sm);
}

.u-time-picker--lg .u-time-picker__input {
  font-size: var(--uilo-font-size-input-lg);
}

.u-time-picker__input::placeholder {
  color: var(--uilo-color-text-muted);
}

.u-time-picker__input:focus,
.u-time-picker__input:focus-visible {
  outline-style: none;
}

.u-time-picker__clear {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-24);
  height: var(--uilo-size-24);
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: transparent;
  color: var(--uilo-color-text-muted);
  cursor: pointer;
}

.u-time-picker__clear svg {
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
}

.u-time-picker__clear path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

.u-time-picker__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-muted);
  pointer-events: none;
}

.u-time-picker__icon svg {
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
}

.u-time-picker__icon circle,
.u-time-picker__icon path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

.u-time-picker__panel {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.u-time-picker__columns {
  display: flex;
  width: 100%;
  flex-direction: row;
  align-items: stretch;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.u-time-picker__group {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.u-time-picker__group-label {
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}

.u-time-picker__separator {
  display: inline-flex;
  align-items: center;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}

.u-time-picker__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}

.u-time-picker__sheet-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-2);
}

.u-time-picker__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-2);
}

.u-time-picker__footer-actions {
  display: flex;
  gap: var(--uilo-space-2);
  margin-inline-start: auto;
}

.u-time-picker__now-dot {
  width: var(--uilo-size-8);
  height: var(--uilo-size-8);
  border: var(--uilo-border-width-hairline) solid currentcolor;
  border-radius: var(--uilo-radius-full);
}

.u-time-picker__action {
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-4);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}

.u-time-picker__action--primary {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
}

.u-time-picker__action:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.u-time-picker__columns.is-stacked {
  flex-direction: column;
}

@media (hover: hover) and (pointer: fine) {
  .u-time-picker:not(.is-disabled, .is-open):hover {
    border-color: var(--uilo-color-border-strong);
  }

  .u-time-picker__clear:hover,
  .u-time-picker__action:not(:disabled, .u-time-picker__action--primary):hover {
    background: var(--uilo-color-bg-subtle);
  }
}

@media (pointer: coarse), (any-pointer: coarse) {
  .u-time-picker__input {
    font-size: var(--uilo-font-size-16);
  }

  .u-time-picker__clear {
    width: var(--uilo-size-44);
    height: var(--uilo-size-44);
  }

  .u-time-picker__action {
    font-size: var(--uilo-font-size-16);
  }
}

:global(html[data-uilo-touch] .u-time-picker__input) {
  font-size: var(--uilo-font-size-16);
}

:global(html[data-uilo-touch] .u-time-picker__clear) {
  width: var(--uilo-size-44);
  height: var(--uilo-size-44);
}
</style>
