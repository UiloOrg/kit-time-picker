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
        start-label="开始"
        end-label="结束"
        hour-label="小时"
        minute-label="分钟"
        placeholder="开始 ~ 结束"
        label="时间范围"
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
