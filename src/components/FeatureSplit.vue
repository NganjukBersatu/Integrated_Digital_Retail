<script setup lang="ts">
import { computed } from 'vue'
import { Check } from 'lucide-vue-next'
import type { FeatureHighlightData } from '@/types/feature'

const props = defineProps<{ highlight: FeatureHighlightData }>()

const aspect = computed(() => {
  const { kind, isUi } = props.highlight.image
  if (kind === 'ui' || isUi) return 'aspect-[1000/563]'
  if (kind === 'wide') return 'aspect-video'
  return 'aspect-[3/2]'
})
</script>

<template>
  <div
    class="grid grid-cols-2 items-center gap-16 py-8 max-[960px]:grid-cols-1 max-[960px]:gap-9 max-[760px]:gap-6 max-[760px]:py-0"
  >
    <div :class="{ 'min-[961px]:order-2': highlight.reverse }">
      <span class="eyebrow">{{ highlight.eyebrow }}</span>
      <h2 class="section-title mt-3.5">{{ highlight.title }}</h2>
      <p class="lead mt-4 max-w-[560px]">{{ highlight.description }}</p>

      <!-- Slot: isi bebas. Kalau kosong, tampil daftar centang dari highlight.points -->
      <slot>
        <ul v-if="highlight.points?.length" class="mt-[22px] grid gap-2.5">
          <li v-for="point in highlight.points" :key="point" class="relative pl-7 text-[15px]">
            <span
              class="absolute left-0 top-0 grid size-5 place-items-center rounded-full bg-idr-yellow"
              aria-hidden="true"
            >
              <Check class="size-3 text-idr-ink" :stroke-width="3" />
            </span>
            {{ point }}
          </li>
        </ul>
      </slot>
    </div>

    <div>
      <img
        :src="highlight.image.src"
        :alt="highlight.image.alt"
        loading="lazy"
        class="w-full rounded-lg border border-idr-line object-cover"
        :class="aspect"
      />
    </div>
  </div>
</template>