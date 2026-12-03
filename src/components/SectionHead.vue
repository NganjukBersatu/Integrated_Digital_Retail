<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; text?: string; center?: boolean }>()
</script>

<template>
  <div class="mb-8 max-w-[680px] md:mb-11" :class="center && 'mx-auto text-center'">
    <span class="eyebrow">{{ eyebrow }}</span>
    <h2 class="mt-3.5">{{ title }}</h2>
    <p v-if="text" class="lead" :class="center && 'mx-auto'">{{ text }}</p>
  </div>
</template>