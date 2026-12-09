<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const minute = ref<string | null>('09:30');
const hour = ref<string | null>('09:30');
const second = ref<string | null>('09:30:00');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">分钟步长</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="minute"
          :step="15"
          show-now
          now-label="现在"
          step-hint="每 15 分钟一档"
          clearable
          placeholder="每 15 分钟"
          label="分钟步长"
          hour-label="小时"
          minute-label="分钟"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">小时步长</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="hour"
          :hour-step="2"
          placeholder="每 2 小时"
          label="小时步长"
          hour-label="小时"
          minute-label="分钟"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">秒步长</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="second"
          format="HH:mm:ss"
          :second-step="10"
          placeholder="每 10 秒"
          label="秒步长"
          hour-label="小时"
          minute-label="分钟"
          second-label="秒"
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
