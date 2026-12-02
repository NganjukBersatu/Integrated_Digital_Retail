<script setup lang="ts">
import SectionHead from './SectionHead.vue'
import { steps } from '../data/home'
</script>

<template>
  <section class="section border-y border-line bg-neutral-50">
    <div class="wrap">
      <SectionHead
        center
        eyebrow="Mulai dengan mudah"
        title="Tiga langkah menuju operasional yang lebih rapi"
        text="Alur awal yang sederhana agar tim dapat mulai menggunakan sistem."
      />
      <div class="grid gap-5 md:grid-cols-3">
        <article v-for="step in steps" :key="step.number" class="rounded-lg border border-line bg-white p-7">
          <div class="mb-[18px] inline-block rounded-md bg-primary-500 px-3 font-heading text-[34px] font-extrabold">
            {{ step.number }}
          </div>
          <h3>{{ step.title }}</h3>
          <p class="mt-2 text-[15px] text-muted">{{ step.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>