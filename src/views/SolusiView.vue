<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import SectionHead from '../components/SectionHead.vue'
import CheckList from '../components/CheckList.vue'
import CtaBand from '../components/CtaBand.vue'
import { multiBranch, solutions } from '../data/solusi'
import { RouterLink } from 'vue-router'
</script>

<template>
  <section id="solusi" class="section scroll-mt-[72px]">
    <div class="wrap">
      <SectionHead
        eyebrow="Solusi untuk bisnis"
        title="Satu sistem, beragam jenis usaha"
        text="Pilih jenis usaha untuk melihat bagaimana IDR membantu operasional harian Anda."
      />
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
  v-for="item in solutions"
  :key="item.href"
  :to="item.href"
  class="block overflow-hidden rounded-lg border border-line bg-white transition hover:-translate-y-0.5 hover:border-dark-900"
>
          <img :src="item.image" :alt="item.alt" class="aspect-[16/10] w-full object-cover" />
          <div class="p-[22px]">
            <h3>{{ item.name }}</h3>
            <p class="mt-1.5 text-sm text-muted">{{ item.text }}</p>
            <span class="more mt-3.5">
              Pelajari <ChevronRight :size="16" :stroke-width="2.4" aria-hidden="true" />
            </span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>

  <section class="section border-y border-line bg-neutral-50">
    <div class="wrap grid items-center gap-8 md:grid-cols-2 md:gap-16">
      <div>
        <span class="eyebrow">{{ multiBranch.eyebrow }}</span>
        <h2 class="mt-3.5">{{ multiBranch.title }}</h2>
        <p class="lead">{{ multiBranch.text }}</p>
        <CheckList :items="multiBranch.points" class="mt-5 text-[15px]" />
        <a :href="multiBranch.href" class="more">
          Pelajari <ChevronRight :size="16" :stroke-width="2.4" aria-hidden="true" />
        </a>
      </div>
      <img
        :src="multiBranch.image"
        :alt="multiBranch.alt"
        class="aspect-[1000/563] w-full rounded-lg border border-line object-cover"
      />
    </div>
  </section>

  <CtaBand />
</template>