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
      <h3 class="demo-item__title">Minute step</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="minute"
          :step="15"
          show-now
          now-label="Now"
          step-hint="15-minute increments"
          clearable
          placeholder="Every 15 minutes"
          label="Minute step"
          hour-label="Hour"
          minute-label="Minute"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Hour step</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="hour"
          :hour-step="2"
          placeholder="Every 2 hours"
          label="Hour step"
          hour-label="Hour"
          minute-label="Minute"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Second step</h3>
      <div class="demo__row">
        <UTimePicker
          v-model="second"
          format="HH:mm:ss"
          :second-step="10"
          placeholder="Every 10 seconds"
          label="Second step"
          hour-label="Hour"
          minute-label="Minute"
          second-label="Second"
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
