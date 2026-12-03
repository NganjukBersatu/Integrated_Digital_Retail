```vue
<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { ChevronRight, Minus, Plus } from 'lucide-vue-next'
import AppContainer from '@/components/AppContainer.vue'
import CtaBand from '@/components/CtaBand.vue'
import FeatureCard from '@/components/FeatureCard.vue'
import FeatureSplit from '@/components/FeatureSplit.vue'
import SupportingFeatureItem from '@/components/SupportingFeatureItem.vue'
import type { Feature, FeatureHighlightData } from '@/types/feature'
import {
  featureDetails, featureLinks, icons, imgSrc, relatedOf, type FeatureSlug,
} from '@/data/featureDetails'

const route = useRoute()
const router = useRouter()

const slug = computed(() => String(route.params.slug) as FeatureSlug)
const page = computed(() => featureDetails[slug.value])
const related = computed(() => relatedOf(slug.value).map((s) => featureLinks[s]))

const benefits = computed<Feature[]>(() =>
  page.value.benefits.map(([icon, title, description], i) => ({
    id: `${slug.value}-b${i}`, title, description, icon: icons[icon],
  })),
)

const toImage = (i: { key: string; alt: string; kind: 'photo' | 'ui' | 'wide' }) => ({
  src: imgSrc(i.key), alt: i.alt, kind: i.kind,
})

const flow = computed<FeatureHighlightData>(() => {
  const f = page.value.flow
  return { eyebrow: f.eyebrow, title: f.title, description: f.lead, reverse: f.reverse, image: toImage(f.image) }
})

const highlight = computed<FeatureHighlightData | null>(() => {
  const h = page.value.highlight
  return h
    ? { eyebrow: h.eyebrow, title: h.title, description: h.lead, points: h.points, reverse: h.reverse, image: toImage(h.image) }
    : null
})

const heroAspect = computed(() => {
  const k = page.value.heroImage?.kind
  return k === 'ui' ? 'aspect-[1000/563]' : k === 'wide' ? 'aspect-video' : 'aspect-[3/2]'
})

watchEffect(() => {
  document.title = `${page.value.title} — IDR Integrated Digital Retail`
})

// Breadcrumb "Fitur": kembali ke posisi scroll sebelumnya jika datang dari /fitur (perilaku desain)
function backToFeatures(e: MouseEvent) {
  if (window.history.state?.back === '/fitur') {
    e.preventDefault()
    router.back()
  }
}

const btnBase =
  'inline-flex min-h-12 items-center justify-center rounded-md border-2 px-6 text-[15px] font-bold transition-colors duration-200 max-[760px]:w-full'
const btnDark = `${btnBase} border-idr-ink bg-idr-ink text-white hover:border-[#333] hover:bg-[#333]`
const btnLine = `${btnBase} border-idr-ink bg-white text-idr-ink hover:bg-idr-yellow`
</script>

<template>
  <!-- HERO -->
  <section class="pb-[72px] pt-14 max-[760px]:pb-9 max-[760px]:pt-7">
    <AppContainer>
      <div
        class="grid items-center gap-14 max-[960px]:grid-cols-1 max-[960px]:gap-8"
        :class="page.heroImage ? 'grid-cols-[1.05fr_.95fr]' : 'grid-cols-1'"
      >
        <div :class="{ 'max-w-[760px]': !page.heroImage }">
          <nav
            aria-label="Breadcrumb"
            class="mb-6 flex flex-wrap items-center gap-2 text-sm text-idr-gray max-[760px]:mb-4"
          >
            <RouterLink
              to="/fitur"
              class="border-b-2 border-idr-yellow font-semibold text-idr-ink"
              @click="backToFeatures"
            >
              Fitur
            </RouterLink>
            <ChevronRight class="size-3.5" :stroke-width="2.4" aria-hidden="true" />
            <span aria-current="page">{{ page.title }}</span>
          </nav>

          <h1
            class="font-display text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.12] tracking-[-0.025em] [text-wrap:balance]"
          >
            {{ page.h1 }}
          </h1>
          <p class="lead mt-4 max-w-[560px]">{{ page.lead }}</p>

          <div class="mt-7 flex flex-wrap gap-3 max-[760px]:flex-col max-[760px]:items-stretch">
            <RouterLink to="/kontak" :class="btnDark">Konsultasi gratis</RouterLink>
            <RouterLink to="/harga" :class="btnLine">Lihat paket harga</RouterLink>
          </div>
        </div>

        <img
          v-if="page.heroImage"
          :src="imgSrc(page.heroImage.key)"
          :alt="page.heroImage.alt"
          class="w-full rounded-lg border border-idr-line object-cover"
          :class="heroAspect"
        />
      </div>
    </AppContainer>
  </section>

  <!-- MANFAAT -->
  <section class="border-y border-idr-line bg-idr-soft py-20 max-[760px]:py-10">
    <AppContainer>
      <div class="mx-auto mb-11 max-w-[680px] text-center max-[760px]:mb-6">
        <span class="eyebrow">Keunggulan</span>
        <h2 class="section-title mt-3.5">Manfaat untuk usaha Anda</h2>
      </div>
      <div class="grid grid-cols-3 gap-5 max-[960px]:grid-cols-2 max-[760px]:grid-cols-1">
        <FeatureCard v-for="b in benefits" :key="b.id" :feature="b" />
      </div>
    </AppContainer>
  </section>

  <!-- ALUR / METODE (daftar bergaris kuning) -->
  <section class="py-20 max-[760px]:py-10">
    <AppContainer>
      <FeatureSplit :highlight="flow">
        <ul class="mt-7 grid gap-5">
          <li v-for="[title, text] in page.flow.items" :key="title" class="border-l-[3px] border-idr-yellow pl-5">
            <b class="block font-display text-[17px] font-bold leading-[1.35]">{{ title }}</b>
            <p class="mt-1 text-[15px] text-idr-gray">{{ text }}</p>
          </li>
        </ul>
      </FeatureSplit>
    </AppContainer>
  </section>

  <!-- LANGKAH (01/02/03) ATAU KEUNGGULAN (centang), tergantung halaman -->
  <section class="border-y border-idr-line bg-idr-soft py-20 max-[760px]:py-10">
    <AppContainer>
      <template v-if="page.steps">
        <div class="mx-auto mb-11 max-w-[680px] text-center max-[760px]:mb-6">
          <span class="eyebrow">{{ page.steps.eyebrow }}</span>
          <h2 class="section-title mt-3.5">{{ page.steps.title }}</h2>
          <p class="lead mx-auto mt-4 max-w-[560px]">{{ page.steps.lead }}</p>
        </div>
        <div class="grid grid-cols-3 gap-5 max-[960px]:grid-cols-2 max-[760px]:grid-cols-1">
          <article
            v-for="([title, text], i) in page.steps.items"
            :key="title"
            class="rounded-lg border border-idr-line p-7 max-[760px]:p-[22px] max-[420px]:p-[18px]"
          >
            <div class="mb-[18px] inline-block rounded-md bg-idr-yellow px-3 font-display text-[34px] font-extrabold">
              {{ String(i + 1).padStart(2, '0') }}
            </div>
            <h3 class="font-display text-[19px] font-bold leading-[1.3] max-[760px]:text-lg">{{ title }}</h3>
            <p class="mt-2 text-[15px] text-idr-gray">{{ text }}</p>
          </article>
        </div>
      </template>
      <FeatureSplit v-else-if="highlight" :highlight="highlight" />
    </AppContainer>
  </section>

  <!-- FAQ -->
  <section class="py-20 max-[760px]:py-10">
    <AppContainer>
      <div class="mx-auto max-w-[820px]">
        <div class="mb-11 max-w-[680px] max-[760px]:mb-6">
          <span class="eyebrow">FAQ</span>
          <h2 class="section-title mt-3.5">{{ page.faqTitle }}</h2>
        </div>

        <div>
          <details v-for="[q, a] in page.faq" :key="q" class="group border-b border-idr-line first:border-t">
            <summary
              class="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-5 font-semibold max-[760px]:min-h-16 max-[760px]:gap-3 max-[760px]:py-3 max-[760px]:text-[15px] [&::-webkit-details-marker]:hidden"
            >
              {{ q }}
              <Plus class="size-5 flex-none group-open:hidden" aria-hidden="true" />
              <Minus class="hidden size-5 flex-none group-open:block" aria-hidden="true" />
            </summary>
            <p class="pb-[22px] pr-10 text-idr-gray max-[760px]:pr-3">{{ a }}</p>
          </details>
        </div>
      </div>
    </AppContainer>
  </section>

  <!-- FITUR LAIN -->
  <section class="border-y border-idr-line bg-idr-soft py-20 max-[760px]:py-10">
    <AppContainer>
      <div class="mb-11 max-w-[680px] max-[760px]:mb-6">
        <span class="eyebrow">Jelajahi</span>
        <h2 class="section-title mt-3.5">Layanan lainnya</h2>
      </div>
      <div class="grid grid-cols-3 gap-4 max-[960px]:grid-cols-2 max-[760px]:grid-cols-1">
        <SupportingFeatureItem v-for="f in related" :key="f.id" :feature="f" />
      </div>
    </AppContainer>
  </section>

  <CtaBand class="!pt-0 pb-20 max-[760px]:pb-10" />
</template>