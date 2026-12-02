<script setup lang="ts">
import type { FeatureHighlightData } from '@/types/feature'

defineProps<{ highlight: FeatureHighlightData }>()
</script>

<template>
  <div class="grid grid-cols-2 items-center gap-16 py-8 max-[960px]:grid-cols-1 max-[960px]:gap-9">
    <div :class="{ 'min-[961px]:order-2': highlight.reverse }">
      <span class="eyebrow">{{ highlight.eyebrow }}</span>
      <h2 class="section-title mt-3.5">{{ highlight.title }}</h2>
      <p class="lead mt-4 max-w-[560px]">{{ highlight.description }}</p>
      <ul class="mt-[22px] grid gap-2.5">
        <li v-for="point in highlight.points" :key="point" class="relative pl-7 text-[15px]">
          <span
            class="absolute left-0 top-0 grid size-5 place-items-center rounded-full bg-idr-yellow text-xs font-extrabold leading-none"
            aria-hidden="true"
          >
            ✓
          </span>
          {{ point }}
        </li>
      </ul>
    </div>
    <div>
      <img
        :src="highlight.image.src"
        :alt="highlight.image.alt"
        loading="lazy"
        class="w-full rounded-lg border border-idr-line object-cover"
        :class="highlight.image.isUi ? 'aspect-[1000/563]' : 'aspect-[3/2]'"
      />
    </div>
  </div>
</template>