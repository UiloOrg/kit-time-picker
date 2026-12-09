<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('09:30:15');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
        v-model="value"
        format="HH:mm:ss"
        show-now
        now-label="现在"
        clearable
        placeholder="HH:mm:ss"
        label="带秒时间"
        hour-label="小时"
        minute-label="分钟"
        second-label="秒"
      />
    </div>
  </div>
</template>

<style scoped>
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
