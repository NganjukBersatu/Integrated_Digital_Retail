<script setup lang="ts">
import SectionHead from '../components/SectionHead.vue'
import PlanCards from '../components/PlanCards.vue'
import CtaBand from '../components/CtaBand.vue'
</script>

<template>
  <section class="section">
    <div class="wrap">
      <SectionHead
        center
        eyebrow="Paket berlangganan"
        title="Pilih paket sesuai kebutuhan"
        text="Mulai dari fitur inti, lalu sesuaikan tampilan atau fitur dengan kebutuhan bisnis Anda."
      />
      <PlanCards />
    </div>
  </section>

  <CtaBand />
</template>