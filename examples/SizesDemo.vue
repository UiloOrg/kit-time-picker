<script setup lang="ts">
import { ref } from 'vue';

import { UTimePicker } from '@uilo/kit-time-picker';

const small = ref<string | null>('09:00');
const medium = ref<string | null>('09:30');
const large = ref<string | null>('10:00');
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UTimePicker v-model="small" size="sm" label="小号" hour-label="小时" minute-label="分钟" />
      <UTimePicker v-model="medium" size="md" label="中号" hour-label="小时" minute-label="分钟" />
      <UTimePicker v-model="large" size="lg" label="大号" hour-label="小时" minute-label="分钟" />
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
