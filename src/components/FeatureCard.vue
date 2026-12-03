<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import type { Feature } from '@/types/feature'

defineProps<{ feature: Feature }>()
</script>

<template>
  <article
    class="rounded-lg border border-idr-line bg-white p-7 transition-colors duration-200 hover:border-idr-ink max-[760px]:p-[22px] max-[420px]:p-[18px]"
  >
    <!-- Ikon fitur -->
    <div
      class="mb-5 grid size-[46px] flex-none place-items-center rounded-lg !bg-idr-yellow"
    >
      <component
        :is="feature.icon"
        class="size-6 text-idr-ink"
        :stroke-width="1.8"
        aria-hidden="true"
      />
    </div>

    <!-- Judul fitur -->
    <h3 class="font-display text-[19px] font-bold leading-[1.3] max-[760px]:text-lg">
      {{ feature.title }}
    </h3>

    <!-- Deskripsi fitur -->
    <p class="mt-2 text-[15px] text-idr-gray">
      {{ feature.description }}
    </p>

    <!-- Link pelajari (hanya tampil jika ada tujuan). Di desain tidak berubah saat hover -->
    <RouterLink
      v-if="feature.to"
      :to="feature.to"
      class="mt-[18px] inline-flex items-center gap-1 border-b-[3px] !border-idr-yellow font-bold text-idr-ink"
    >
      Pelajari
      <ChevronRight
        class="size-4"
        :stroke-width="2.4"
        aria-hidden="true"
      />
    </RouterLink>
  </article>
</template>