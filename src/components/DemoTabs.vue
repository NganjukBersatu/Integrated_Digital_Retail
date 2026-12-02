<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronRight } from 'lucide-vue-next'
import SectionHead from './SectionHead.vue'
import { demoTabs } from '../data/home'

const active = ref(0)
const panel = computed(() => demoTabs[active.value])
</script>

<template>
  <section class="section">
    <div class="wrap">
      <SectionHead
        eyebrow="Lihat cara kerjanya"
        title="Coba alurnya langkah demi langkah"
        text="Pilih fitur untuk melihat bagaimana IDR dipakai sehari-hari."
      />
      <div class="grid gap-9 lg:grid-cols-[0.7fr_1.3fr]">
        <div class="grid content-start gap-2.5" role="tablist" aria-label="Demo fitur">
          <button
            v-for="(tab, i) in demoTabs"
            :key="tab.label"
            type="button"
            role="tab"
            class="flex cursor-pointer items-center justify-between rounded-md border px-[18px] py-4 text-left text-[15px] font-semibold"
            :class="i === active ? 'border-dark-900 bg-dark-900 text-primary-500' : 'border-line bg-white text-dark-900 hover:border-dark-900'"
            :aria-selected="i === active"
            @click="active = i"
          >
            {{ tab.label }}
            <ChevronRight :size="18" :stroke-width="2.4" aria-hidden="true" />
          </button>
        </div>

        <div v-if="panel" role="tabpanel" class="grid items-center gap-7 rounded-lg border border-line bg-white p-6 md:grid-cols-2">
          <img
            :src="panel.image"
            :alt="panel.alt"
            class="w-full rounded-lg border border-line object-cover"
            :class="panel.wide ? 'aspect-[1000/563]' : 'aspect-[3/2]'"
          />
          <div>
            <h3>{{ panel.title }}</h3>
            <ol class="mt-[18px] grid gap-4">
              <li v-for="(step, n) in panel.steps" :key="step" class="relative pl-12">
                <span class="absolute left-0 -top-0.5 grid size-8 place-items-center rounded-full bg-primary-500 font-extrabold">
                  {{ n + 1 }}
                </span>
                {{ step }}
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>