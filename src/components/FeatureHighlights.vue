<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ChevronRight } from 'lucide-vue-next'
import CheckList from './CheckList.vue'
import { highlights } from '../data/home'
</script>

<template>
  <section class="section border-y border-line bg-neutral-50">
    <div class="wrap grid gap-10 md:grid-cols-2 md:gap-14">
      <article v-for="item in highlights" :key="item.eyebrow">
        <span class="eyebrow">{{ item.eyebrow }}</span>
        <h2 class="mt-3.5">{{ item.title }}</h2>
        <p class="lead">{{ item.text }}</p>
        <CheckList :items="item.points" class="mt-5 text-[15px]" />
        <RouterLink :to="item.href" class="more">
          Pelajari <ChevronRight :size="16" :stroke-width="2.4" aria-hidden="true" />
        </RouterLink>
      </article>
    </div>
  </section>
</template>