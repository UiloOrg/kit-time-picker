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
        now-label="Now"
        clearable
        placeholder="HH:mm:ss"
        label="Time with seconds"
        hour-label="Hour"
        minute-label="Minute"
        second-label="Second"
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
