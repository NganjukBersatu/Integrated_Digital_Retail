
<script setup lang="ts">
import AppContainer from '@/components/AppContainer.vue'
import SectionHead from '@/components/SectionHead.vue'
import CtaBand from '@/components/CtaBand.vue'
import FeatureCard from '@/components/FeatureCard.vue'
import SupportingFeatureItem from '@/components/SupportingFeatureItem.vue'
import FeatureSplit from '@/components/FeatureSplit.vue'
import { featureHighlights, mainFeatures, supportingFeatures } from '@/data/features'
</script>

<template>
  <section class="py-[88px] max-md:py-[60px]">
    <AppContainer>
      <SectionHead
  eyebrow="Fitur utama"
  title="Fitur lengkap untuk operasional harian"
  text="Kurangi pekerjaan berulang dan dapatkan gambaran usaha yang lebih jelas."
/>

      <div class="grid grid-cols-3 gap-5 max-[960px]:grid-cols-2 max-[760px]:grid-cols-1">
        <FeatureCard v-for="feature in mainFeatures" :key="feature.id" :feature="feature" />
      </div>

      <div class="mb-6 mt-14">
        <span class="eyebrow">Fitur pendukung</span>
        <h2 class="section-title mt-3.5">Kemudahan harian untuk kasir</h2>
      </div>

      <div class="grid grid-cols-3 gap-4 max-[960px]:grid-cols-2 max-[760px]:grid-cols-1">
        <SupportingFeatureItem
          v-for="feature in supportingFeatures"
          :key="feature.id"
          :feature="feature"
        />
      </div>
    </AppContainer>
  </section>

  <section class="border-y border-idr-line bg-idr-soft py-[88px] max-md:py-[60px]">
    <AppContainer>
      <FeatureSplit
  v-for="highlight in featureHighlights"
  :key="highlight.id"
  :highlight="highlight"
/>
    </AppContainer>
  </section>

  <CtaBand class="pt-[88px] max-md:pt-[60px]" />
</template>