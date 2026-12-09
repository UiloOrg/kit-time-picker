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
        placement="top"
        mobile-mode="popover"
        :sub-components="{ columns: { props: { step: 30 } } }"
        placeholder="30 分钟步长"
        label="内部组件"
        hour-label="小时"
        minute-label="分钟"
      >
        <template #sub-component-popover-title>面板标题</template>
      </UTimePicker>
      <UTimePicker
        v-model="value"
        mobile-mode="sheet"
        placeholder="底部面板"
        label="底部面板"
        hour-label="小时"
        minute-label="分钟"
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
