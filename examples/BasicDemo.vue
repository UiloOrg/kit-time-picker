<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('09:30');
</script>

<template>
  <div class="demo">
    <label id="basic-time-label" class="demo__label" for="basic-time">时间</label>
    <UTimePicker
      id="basic-time"
      v-model="value"
      clearable
      placeholder="选择时间"
      label="时间"
      aria-labelledby="basic-time-label"
      aria-describedby="basic-time-hint"
      hour-label="小时"
      minute-label="分钟"
    />
    <p id="basic-time-hint" class="demo__hint">以 HH:mm 展示，可选择到分钟。</p>
    <code class="demo__value">{{ value }}</code>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: var(--uilo-size-360);
  max-width: 100%;
}

.demo__label {
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
}

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}

.demo__value {
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}
</style>
