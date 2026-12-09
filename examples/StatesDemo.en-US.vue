<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const normal = ref<string | null>('09:30');
const disabled = ref<string | null>('09:30');
const readonly = ref<string | null>('09:30');
const invalid = ref<string | null>('09:30');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
        v-model="normal"
        required
        label="Required"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UTimePicker
        v-model="disabled"
        disabled
        label="Disabled"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UTimePicker
        v-model="readonly"
        read-only
        label="Read-only"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UTimePicker
        v-model="invalid"
        invalid
        label="Invalid"
        hour-label="Hour"
        minute-label="Minute"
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
