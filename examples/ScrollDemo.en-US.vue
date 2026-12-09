<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const value = ref<string | null>('09:30');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker
        v-model="value"
        need-confirm
        :change-on-scroll="false"
        placeholder="Scroll then confirm"
        label="Scroll without commit"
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
