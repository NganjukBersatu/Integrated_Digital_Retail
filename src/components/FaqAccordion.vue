<script setup lang="ts">
import { Minus, Plus } from 'lucide-vue-next'
import type { Faq } from '../types'

defineProps<{ items: Faq[] }>()
</script>

<template>
  <div>
    <details v-for="faq in items" :key="faq.question" class="group border-b border-line first:border-t">
      <summary class="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-5 font-semibold [&::-webkit-details-marker]:hidden">
        {{ faq.question }}
        <Plus :size="20" class="shrink-0 group-open:hidden" aria-hidden="true" />
        <Minus :size="20" class="hidden shrink-0 group-open:block" aria-hidden="true" />
      </summary>
      <p class="pb-5 pr-10 text-muted">{{ faq.answer }}</p>
    </details>
  </div>
</template>