<script setup lang="ts">
import CheckList from '../components/CheckList.vue'
import CtaBand from '../components/CtaBand.vue'
import { about } from '../data/tentang'
</script>

<template>
  <section id="tentang" class="section scroll-mt-[72px]">
    <div class="wrap grid items-center gap-9 md:py-8 lg:grid-cols-2 lg:gap-16">
      <div>
        <span class="eyebrow">{{ about.eyebrow }}</span>
        <h2 class="mt-3.5">{{ about.title }}</h2>
        <p class="lead">{{ about.text }}</p>
        <CheckList :items="about.points" class="mt-[22px] text-[15px]" />
      </div>
      <img
        :src="about.image"
        :alt="about.alt"
        class="aspect-[3/2] w-full rounded-lg border border-line object-cover"
      />
    </div>
  </section>

  <CtaBand />
</template>