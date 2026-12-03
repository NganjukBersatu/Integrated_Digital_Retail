<script setup lang="ts">
import SocialIcon from './SocialIcon.vue'
import { RouterLink } from 'vue-router'
import { Mail, MapPin, MessageCircle } from 'lucide-vue-next'
import { contact, footerColumns, socials } from '../data/site'
import logo from '@/assets/logo/logo-putih.png'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-dark-900 pb-6 pt-16 text-white">
    <div class="wrap">
      <div class="grid gap-9 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
        <div>
         <RouterLink to="/" class="inline-block">
  <img :src="logo" alt="IDR — Integrated Digital Retail" class="h-8 w-auto" />
</RouterLink>
          <p class="mt-4 max-w-[280px] text-sm text-soft">
            Integrated Digital Retail. Aplikasi kasir dan manajemen usaha untuk operasional yang lebih terintegrasi.
          </p>
          <div class="mt-5 flex flex-wrap gap-2.5">
            <a
              v-for="s in socials"
              :key="s.label"
              :href="s.href"
              :aria-label="`${s.label} IDR`"
              target="_blank"
              rel="noopener"
              class="grid size-11 place-items-center rounded-[9px] border border-[#444] hover:border-primary-500 hover:text-primary-500"
            >
              <SocialIcon :name="s.label" />
            </a>
          </div>
        </div>

        <div v-for="col in footerColumns" :key="col.title">
          <h4 class="mb-4 font-heading text-[15px] font-bold">{{ col.title }}</h4>
          <div class="grid">
            <RouterLink
  v-for="l in col.links"
  :key="l.label"
  :to="l.href"
  class="flex min-h-8 items-center text-sm text-soft hover:text-primary-500"
>
  {{ l.label }}
</RouterLink>
          </div>
        </div>

        <div>
          <h4 class="mb-4 font-heading text-[15px] font-bold">Hubungi kami</h4>
          <ul class="grid gap-2.5 text-sm text-soft">
            <li>
              <a :href="`mailto:${contact.email}`" class="flex gap-3 break-words hover:text-primary-500">
                <Mail :size="18" :stroke-width="1.8" class="mt-0.5 shrink-0 text-primary-500" aria-hidden="true" />{{ contact.email }}
              </a>
            </li>
            <li>
              <a :href="contact.whatsappUrl" target="_blank" rel="noopener" class="flex gap-3 hover:text-primary-500">
                <SocialIcon name="whatsapp" class="mt-0.5 shrink-0 text-primary-500" />{{ contact.whatsappLabel }}
              </a>
            </li>
            <li>
              <a :href="contact.mapsUrl" target="_blank" rel="noopener" class="flex gap-3 hover:text-primary-500">
                <MapPin :size="18" :stroke-width="1.8" class="mt-0.5 shrink-0 text-primary-500" aria-hidden="true" />{{ contact.address }}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p class="mt-11 border-t border-[#2c2c2c] pt-5 text-[13px] text-[#888]">
        © {{ year }} IDR — Integrated Digital Retail. Hak cipta dilindungi.
      </p>
    </div>
  </footer>
</template>