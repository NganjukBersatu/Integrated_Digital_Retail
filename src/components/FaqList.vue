<script setup lang="ts">
import { ChevronRight, Minus, Plus } from 'lucide-vue-next'
import SectionHead from './SectionHead.vue'
import { faqs } from '../data/home'
</script>

<template>
  <section id="faq" class="section scroll-mt-[72px]">
    <div class="wrap max-w-[820px]">
      <SectionHead eyebrow="FAQ" title="Pertanyaan yang sering diajukan" text="Jawaban singkat seputar penggunaan IDR." />
      <div>
        <details v-for="faq in faqs" :key="faq.question" class="group border-b border-line first:border-t">
          <summary class="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-5 font-semibold [&::-webkit-details-marker]:hidden">
            {{ faq.question }}
            <Plus :size="20" class="shrink-0 group-open:hidden" aria-hidden="true" />
            <Minus :size="20" class="hidden shrink-0 group-open:block" aria-hidden="true" />
          </summary>
          <p class="pb-5 pr-10 text-muted">{{ faq.answer }}</p>
        </details>
      </div>
      <RouterLink to="/faq" class="more">Lihat semua pertanyaan <ChevronRight :size="16" :stroke-width="2.4" aria-hidden="true" /></RouterLink>
    </div>
  </section>
</template>