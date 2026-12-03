<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ChevronRight } from 'lucide-vue-next'
import SectionHead from '../components/SectionHead.vue'
import CheckList from '../components/CheckList.vue'
import FaqAccordion from '../components/FaqAccordion.vue'
import CtaBand from '../components/CtaBand.vue'
import { relatedFeatures, solutionDetails } from '../data/solusi-detail'
import type { RelatedItem } from '../types'


const route = useRoute()
const detail = computed(() => solutionDetails.find((d) => d.slug === route.params.slug))

const related = computed<RelatedItem[]>(() => {
  const current = detail.value
  if (!current) return []
  const others = solutionDetails
    .filter((d) => d.slug !== current.slug)
    .map((d) => ({ icon: d.icon, title: d.name, text: d.heroText, to: `/solusi/${d.slug}` }))
  return [...others, ...relatedFeatures]
})
</script>

<template>
  <section v-if="!detail" class="section">
    <div class="wrap">
      <h1>Halaman tidak ditemukan</h1>
      <RouterLink to="/solusi" class="more">Kembali ke Solusi</RouterLink>
    </div>
  </section>

  <template v-else>
    <section class="pb-9 pt-7 md:pb-[72px] md:pt-14">
      <div class="wrap grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div class="max-w-[760px]">
          <nav aria-label="Breadcrumb" class="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted md:mb-6">
            <RouterLink to="/solusi" class="border-b-2 border-primary-500 font-semibold text-dark-900">Solusi</RouterLink>
            <ChevronRight :size="14" aria-hidden="true" />
            <span aria-current="page">{{ detail.name }}</span>
          </nav>
          <h1 style="font-size: clamp(32px, 4vw, 48px); line-height: 1.12">{{ detail.heroTitle }}</h1>
          <p class="lead">{{ detail.heroText }}</p>
          <div class="mt-7 flex flex-col gap-3 sm:flex-row">
            <RouterLink to="/kontak" class="btn btn-dark">Konsultasi gratis</RouterLink>
            <RouterLink to="/harga" class="btn btn-light">Lihat paket harga</RouterLink>
          </div>
        </div>
        <img :src="detail.heroImage" :alt="detail.name" class="aspect-[3/2] w-full rounded-lg border border-line object-cover" />
      </div>
    </section>

    <section class="section border-y border-line bg-neutral-50">
      <div class="wrap">
        <SectionHead center eyebrow="Keunggulan" title="Manfaat untuk usaha Anda" />
        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="item in detail.benefits"
            :key="item.title"
            class="rounded-lg border border-line bg-white p-5 transition hover:border-dark-900 sm:p-7"
          >
            <div class="mb-5 grid size-[46px] place-items-center rounded-lg bg-primary-500">
              <component :is="item.icon" :size="23" aria-hidden="true" />
            </div>
            <h3>{{ item.title }}</h3>
            <p class="mt-2 text-[15px] text-muted">{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap grid items-center gap-9 md:py-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <span class="eyebrow">{{ detail.flow.eyebrow }}</span>
          <h2 class="mt-3.5">{{ detail.flow.title }}</h2>
          <p class="lead">{{ detail.flow.text }}</p>
          <ul class="mt-7 grid gap-5">
            <li v-for="item in detail.flow.items" :key="item.title" class="border-l-[3px] border-primary-500 pl-5">
              <b class="block font-heading text-[17px] font-bold leading-snug">{{ item.title }}</b>
              <p class="mt-1 text-[15px] text-muted">{{ item.text }}</p>
            </li>
          </ul>
        </div>
        <img :src="detail.flow.image" :alt="detail.name" class="aspect-[3/2] w-full rounded-lg border border-line object-cover" />
      </div>
    </section>

    <section class="section border-y border-line bg-neutral-50">
      <div class="wrap grid items-center gap-9 md:py-8 lg:grid-cols-2 lg:gap-16">
        <div class="lg:order-2">
          <span class="eyebrow">Fitur yang dipakai</span>
          <h2 class="mt-3.5">Siap untuk jam ramai</h2>
          <p class="lead">Semua yang dibutuhkan {{ detail.name.toLowerCase() }} dalam satu aplikasi.</p>
          <CheckList :items="detail.tools.points" class="mt-[22px] text-[15px]" />
        </div>
        <img :src="detail.tools.image" :alt="detail.name" class="aspect-[3/2] w-full rounded-lg border border-line object-cover" />
      </div>
    </section>

    <section class="section">
      <div class="wrap max-w-[820px]">
        <SectionHead eyebrow="FAQ" :title="`Pertanyaan untuk ${detail.name.toLowerCase()}`" />
        <FaqAccordion :items="detail.faq" />
      </div>
    </section>

    <section class="section border-y border-line bg-neutral-50">
      <div class="wrap">
        <SectionHead eyebrow="Jelajahi" title="Lihat juga" />
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <RouterLink
            v-for="item in related"
            :key="item.title"
            :to="item.to"
            class="flex items-start gap-3 rounded-lg border border-line bg-white p-4 transition hover:border-dark-900"
          >
            <span class="grid size-9 flex-none place-items-center rounded-md border border-primary-500 bg-primary-500">
              <component :is="item.icon" :size="20" aria-hidden="true" />
            </span>
            <span>
              <b class="block text-[15px] font-semibold leading-snug">{{ item.title }}</b>
              <small class="mt-0.5 block text-[13px] leading-snug text-muted">{{ item.text }}</small>
            </span>
          </RouterLink>
        </div>
      </div>
    </section>

    <CtaBand />
  </template>
</template>