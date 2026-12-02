<script setup lang="ts">
import SectionHead from '../components/SectionHead.vue'
import FaqAccordion from '../components/FaqAccordion.vue'
import CtaBand from '../components/CtaBand.vue'
import { faqPage } from '../data/faq'
</script>

<template>
  <section class="section">
    <div class="wrap max-w-[820px]">
      <SectionHead
        eyebrow="Pusat bantuan"
        title="Pertanyaan yang sering ditanyakan"
        text="Belum ketemu jawabannya? Tanyakan langsung ke tim IDR lewat WhatsApp."
      />
      <FaqAccordion :items="faqPage" />
    </div>
  </section>

  <CtaBand />
</template>