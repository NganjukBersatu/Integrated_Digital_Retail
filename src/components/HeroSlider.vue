<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { slides } from '../data/home'
import { contact } from '../data/site'

const current = ref(0)
let timer: number | undefined

function show(index: number) {
  current.value = (index + slides.length) % slides.length
}

function stop() {
  if (timer !== undefined) {
    window.clearInterval(timer)
    timer = undefined
  }
}

function start() {
  stop()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = window.setInterval(() => show(current.value + 1), 3500)
}

onMounted(start)
onBeforeUnmount(stop)
</script>

<template>
  <section
    id="beranda"
    class="relative h-[520px] overflow-hidden bg-dark-900 text-white md:h-[calc(100svh-72px)] md:min-h-[540px]"
    aria-roledescription="carousel"
    aria-label="Sorotan IDR"
    @mouseenter="stop"
    @mouseleave="start"
    @focusin="stop"
    @focusout="start"
  >
    <div
      v-for="(slide, i) in slides"
      :key="slide.title"
      class="absolute inset-0 transition-opacity duration-700"
      :class="i === current ? 'opacity-100' : 'pointer-events-none opacity-0'"
      :aria-hidden="i !== current"
    >
      <img :src="slide.image" alt="" class="h-full w-full object-cover" :class="slide.flip && '-scale-x-100'" />
      <div class="absolute inset-0 bg-black/60"></div>
      <div class="absolute inset-0 flex flex-col justify-center">
        <div class="wrap">
          <span class="inline-block rounded-full bg-primary-500 px-3.5 py-1.5 text-[13px] font-semibold text-dark-900">
            {{ slide.badge }}
          </span>
          <h1 class="mt-4 max-w-[660px] text-white">{{ slide.title }}</h1>
          <p class="lead text-line">{{ slide.text }}</p>
          <div class="mt-7 flex flex-col gap-3 sm:flex-row">
            <a :href="contact.whatsappUrl" target="_blank" rel="noopener" class="btn btn-yellow" :tabindex="i === current ? 0 : -1">
              Jadwalkan konsultasi
            </a>
           <RouterLink to="/harga" class="btn btn-outline" :tabindex="i === current ? 0 : -1">Lihat paket harga</RouterLink>
          </div>
        </div>
      </div>
    </div>

    <div class="absolute inset-x-0 bottom-5 flex justify-center gap-2">
      <button
        v-for="(slide, i) in slides"
        :key="slide.title"
        type="button"
        class="relative h-6 w-10 cursor-pointer"
        :aria-label="`Slide ${i + 1}`"
        :aria-current="i === current"
        @click="show(i); start()"
      >
        <span
          class="absolute inset-x-0 top-1/2 h-[5px] -translate-y-1/2 rounded-sm"
          :class="i === current ? 'bg-primary-500' : 'bg-white/45'"
        ></span>
      </button>
    </div>
  </section>
</template>