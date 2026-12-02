<script setup lang="ts">
import { Check } from 'lucide-vue-next'

defineProps<{ items: string[] }>()
</script>

<template>
  <ul class="grid gap-2.5">
    <li v-for="item in items" :key="item" class="relative pl-7">
      <span class="absolute left-0 top-0.5 grid size-5 place-items-center rounded-full bg-primary-500 text-dark-900">
        <Check :size="12" :stroke-width="3" aria-hidden="true" />
      </span>
      {{ item }}
    </li>
  </ul>
</template>