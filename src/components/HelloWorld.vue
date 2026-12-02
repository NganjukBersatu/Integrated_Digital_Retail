<script setup lang="ts">
const totalSlides = 7
const activeSlide = 0
</script>

<template>
  <section id="beranda" class="relative flex min-h-[560px] items-center bg-dark-900">
    <div class="mx-auto w-full max-w-7xl px-6 py-16">
      <span class="inline-block rounded-full bg-primary-500 px-4 py-2 text-sm font-semibold text-dark-900">
        IDR — Integrated Digital Retail
      </span>

      <h1 class="mt-6 max-w-3xl font-heading text-4xl font-extrabold leading-tight text-white md:text-6xl">
        Satu aplikasi kasir untuk semua kebutuhan usaha
      </h1>

      <p class="mt-5 max-w-xl text-lg text-white/90">
        Kasir, pembayaran, dan laporan terhubung dalam satu sistem, dari toko kecil sampai banyak cabang.
      </p>

      <div class="mt-8 flex flex-wrap gap-4">
        <a href="#kontak" class="rounded-lg bg-primary-500 px-6 py-3 font-semibold text-dark-900 transition-colors hover:bg-primary-600">
          Jadwalkan konsultasi
        </a>
        <a href="#harga" class="rounded-lg border-2 border-white px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-dark-900">
          Lihat paket harga
        </a>
      </div>
    </div>

    <div class="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
      <span
        v-for="n in totalSlides"
        :key="n"
        class="h-1 w-10 rounded-full"
        :class="n - 1 === activeSlide ? 'bg-primary-500' : 'bg-white/50'"
      ></span>
    </div>
  </section>
</template>