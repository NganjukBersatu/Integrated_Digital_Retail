<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import type { Feature } from '@/types/feature'

defineProps<{ feature: Feature }>()
</script>

<template>
  <article
    class="rounded-2xl border border-idr-line bg-white p-7 transition-colors hover:border-idr-ink"
  >
    <div class="mb-5 grid size-[46px] place-items-center rounded-lg bg-idr-yellow">
      <component :is="feature.icon" class="size-[23px]" :stroke-width="1.8" aria-hidden="true" />
    </div>
    <h3 class="font-display text-[19px] font-bold leading-[1.3]">{{ feature.title }}</h3>
    <p class="mt-2 text-[15px] text-idr-gray">{{ feature.description }}</p>
    <RouterLink
      :to="feature.to"
      class="mt-[18px] inline-flex items-center gap-1 border-b-[3px] border-idr-yellow font-bold"
    >
      Pelajari
      <ChevronRight class="size-3.5" :stroke-width="2.4" aria-hidden="true" />
    </RouterLink>
  </article>
</template>