<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Feature } from '@/types/feature'

defineProps<{ feature: Feature }>()
</script>

<template>
  <RouterLink
    :to="feature.to ?? '#'"
    class="group flex min-h-11 items-start gap-3 rounded-lg border border-idr-line bg-white p-4 text-idr-ink hover:border-idr-ink"
  >
    <span
      class="grid size-9 flex-none place-items-center rounded-md border border-idr-line bg-idr-soft group-hover:border-idr-yellow group-hover:bg-idr-yellow"
    >
      <component
        :is="feature.icon"
        class="size-5 text-idr-ink"
        :stroke-width="1.8"
        aria-hidden="true"
      />
    </span>

    <span>
      <b class="block break-words text-[15px] font-semibold leading-[1.35]">
        {{ feature.title }}
      </b>

      <small class="mt-0.5 block text-sm leading-[1.45] text-idr-gray max-[420px]:text-[13px]">
        {{ feature.description }}
      </small>
    </span>
  </RouterLink>
</template>