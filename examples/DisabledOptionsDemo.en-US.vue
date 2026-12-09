<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const partial = ref<string | null>('10:00');
const hidden = ref<string | null>('10:00');

const disabledHours = (): number[] => [0, 1, 2, 3, 4, 5];
const disabledMinutes = (hour: number): number[] => (hour === 10 ? [0, 15, 30, 45] : []);
const disabledSeconds = (hour: number, minute: number): number[] =>
  hour === 10 && minute === 10 ? [0, 15, 30, 45] : [];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Disable options</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="partial"
          format="HH:mm:ss"
          :disabled-hours="disabledHours"
          :disabled-minutes="disabledMinutes"
          :disabled-seconds="disabledSeconds"
          label="Disabled options"
          hour-label="Hour"
          minute-label="Minute"
          second-label="Second"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Hide disabled options</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="hidden"
          hide-disabled-options
          :disabled-hours="disabledHours"
          :disabled-minutes="disabledMinutes"
          label="Hidden options"
          hour-label="Hour"
          minute-label="Minute"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
