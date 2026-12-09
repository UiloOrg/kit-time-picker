<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const range = ref<[string | null, string | null]>(['09:00', '18:00']);
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
        v-model="range"
        range
        start-label="Start"
        end-label="End"
        hour-label="Hour"
        minute-label="Minute"
        placeholder="Start ~ End"
        label="Time range"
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
  width: var(--uilo-size-320);
  max-width: 100%;
}
</style>
