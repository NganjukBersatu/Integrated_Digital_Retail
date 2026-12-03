<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import CheckList from './CheckList.vue'
import SectionHead from './SectionHead.vue'
import { plans } from '../data/home'
import { RouterLink } from 'vue-router'
</script>

<template>
  <section id="harga" class="section scroll-mt-[72px]">
    <div class="wrap">
      <SectionHead
        center
        eyebrow="Harga"
        title="Paket sesuai kebutuhan usaha"
        text="Mulai dari fitur inti, lalu sesuaikan tampilan atau fitur."
      />
      <div class="grid gap-5 lg:grid-cols-3">
        <article
          v-for="plan in plans"
          :key="plan.name"
          class="flex flex-col rounded-lg border p-8"
          :class="plan.featured ? 'border-dark-900 bg-dark-900 text-white' : 'border-line bg-white'"
        >
          <span class="text-xs font-bold uppercase tracking-[0.08em]" :class="plan.featured && 'text-primary-500'">
            {{ plan.label }}
          </span>
          <h3 class="mt-2.5 text-[22px]">{{ plan.name }}</h3>
          <p class="mt-2 min-h-11 text-sm" :class="plan.featured ? 'text-line' : 'text-muted'">{{ plan.desc }}</p>
          <div class="mt-5 font-heading font-extrabold" :class="plan.unit ? 'text-4xl' : 'text-[29px] leading-[2.8rem]'">
            {{ plan.price }}
            <small v-if="plan.unit" class="text-sm font-medium" :class="plan.featured ? 'text-line' : 'text-muted'">{{ plan.unit }}</small>
          </div>
          <CheckList :items="plan.points" class="my-6 flex-1 text-sm" :class="plan.featured && 'text-line'" />
          <RouterLink to="/kontak" class="btn w-full" :class="plan.featured ? 'btn-yellow' : 'btn-light'">{{ plan.cta }}</RouterLink>
        </article>
      </div>
      <p class="mt-7 text-center">
  <RouterLink to="/harga" class="more">
    Bandingkan semua paket <ChevronRight :size="16" :stroke-width="2.4" aria-hidden="true" />
  </RouterLink>
</p>
    </div>
  </section>
</template>