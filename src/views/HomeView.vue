<script setup lang="ts">
import HeroSlider from '../components/HeroSlider.vue'
import FeatureHighlights from '../components/FeatureHighlights.vue'
import DemoTabs from '../components/DemoTabs.vue'
import PricingPlans from '../components/PricingPlans.vue'
import WorkflowSteps from '../components/WorkflowSteps.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import { platforms } from '../data/home'
</script>

<template>
  <HeroSlider />
  <FeatureHighlights />
  <DemoTabs />
  <section class="bg-primary-500">
    <ul class="wrap flex flex-wrap justify-center gap-x-9 gap-y-1 py-5 text-[15px] font-bold">
      <li v-for="p in platforms" :key="p">{{ p }}</li>
    </ul>
  </section>
  <PricingPlans />
  <WorkflowSteps />
  <FaqList />
  <CtaBand />
</template>