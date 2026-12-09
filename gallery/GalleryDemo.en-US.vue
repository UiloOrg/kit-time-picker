<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('09:30');
</script>

<template>
  <div class="gallery-demo">
    <UTimePicker
      v-model="value"
      clearable
      placeholder="Select a time"
      label="Time"
      hour-label="Hour"
      minute-label="Minute"
    />
  </div>
</template>

<style scoped>
.gallery-demo {
  display: flex;
  flex-wrap: wrap;
  box-sizing: border-box;
  width: 100%;
  padding: var(--uilo-space-1);
}

.gallery-demo :deep(.u-time-picker) {
  width: 100%;
}
</style>
