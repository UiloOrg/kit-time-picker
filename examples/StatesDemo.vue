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
      <UTimePicker v-model="normal" required label="必填" hour-label="小时" minute-label="分钟" />
      <UTimePicker v-model="disabled" disabled label="禁用" hour-label="小时" minute-label="分钟" />
      <UTimePicker
        v-model="readonly"
        read-only
        label="只读"
        hour-label="小时"
        minute-label="分钟"
      />
      <UTimePicker v-model="invalid" invalid label="错误" hour-label="小时" minute-label="分钟" />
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
