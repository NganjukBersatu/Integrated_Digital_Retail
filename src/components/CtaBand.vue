<script setup lang="ts">
import { contact } from '../data/site'
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="section pt-0 md:pt-0">
    <div class="wrap">
      <div class="flex flex-col gap-7 rounded-xl bg-primary-500 p-7 md:flex-row md:items-center md:justify-between md:p-[52px]">
        <div>
          <h2>Siap merapikan operasional bisnis Anda?</h2>
          <p class="mt-2.5 max-w-[520px] text-dark-700">
            Ceritakan kebutuhan usaha Anda. Tim IDR bantu memilih solusi yang sesuai.
          </p>
        </div>
        <div class="flex flex-none flex-col gap-3 sm:flex-row">
          <RouterLink to="/kontak" class="btn btn-dark">Konsultasi gratis</RouterLink>
          <a :href="contact.whatsappUrl" target="_blank" rel="noopener" class="btn btn-light">WhatsApp</a>
        </div>
      </div>
    </div>
  </section>
</template>