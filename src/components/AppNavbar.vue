<script setup lang="ts">
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import { navLinks } from '../data/site'

const open = ref(false)
const activeHref = '#beranda'
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-line bg-white">
    <nav class="wrap flex h-[72px] items-center justify-between gap-6" aria-label="Navigasi utama">
      <a href="#beranda" aria-label="IDR Beranda" class="font-heading text-[28px] font-extrabold tracking-tight">
  IDR
</a>

      <ul
        id="navlinks"
        class="absolute inset-x-0 top-full flex-col border-b border-line bg-white px-6 pb-4 pt-2 lg:static lg:flex lg:flex-row lg:gap-8 lg:border-0 lg:p-0"
        :class="open ? 'flex' : 'hidden'"
      >
        <li v-for="link in navLinks" :key="link.href" class="lg:flex lg:h-[72px] lg:items-center">
          <a
            :href="link.href"
            class="flex min-h-12 items-center border-b-[3px] text-[15px] lg:min-h-0 lg:py-2.5"
            :class="link.href === activeHref ? 'border-primary-500 font-semibold' : 'border-transparent font-medium text-dark-700 hover:text-dark-900'"
            :aria-current="link.href === activeHref ? 'page' : undefined"
            @click="open = false"
          >
            {{ link.label }}
          </a>
        </li>
        <li class="pt-4 lg:hidden">
          <a href="#kontak" class="btn btn-dark w-full" @click="open = false">Konsultasi gratis</a>
        </li>
      </ul>

      <div class="flex items-center gap-2.5">
        <a href="#kontak" class="btn btn-dark hidden min-h-[42px] px-5 lg:inline-flex">Konsultasi gratis</a>
        <button
          type="button"
          class="grid size-11 place-items-center rounded-md border border-line bg-white lg:hidden"
          :aria-label="open ? 'Tutup menu' : 'Buka menu'"
          :aria-expanded="open"
          aria-controls="navlinks"
          @click="open = !open"
        >
          <X v-if="open" :size="22" aria-hidden="true" />
          <Menu v-else :size="22" aria-hidden="true" />
        </button>
      </div>
    </nav>
  </header>
</template>