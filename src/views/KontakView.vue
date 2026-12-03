<script setup lang="ts">
import { reactive } from 'vue'
import { Mail, MapPin, MessageCircle } from 'lucide-vue-next'
import { contact } from '../data/site'
import { businessTypes, contactPage } from '../data/kontak'

const form = reactive({ name: '', type: businessTypes[0] ?? '', need: '' })

const channels = [
  { icon: MessageCircle, title: 'WhatsApp', value: contact.whatsappLabel, href: contact.whatsappUrl, external: true },
  { icon: Mail, title: 'Email', value: contact.email, href: `mailto:${contact.email}`, external: false },
  { icon: MapPin, title: 'Alamat', value: contact.address, href: contact.mapsUrl, external: true },
]

const field = 'w-full rounded-md border border-[#cfcfc9] bg-white px-3.5 py-3 text-base'
const label = 'mb-1.5 mt-4 block text-sm font-semibold'

function submit() {
  const text = `Halo IDR, saya ${form.name} (usaha: ${form.type}). ${form.need}`.trim()
  window.open(`${contact.whatsappUrl}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
}
</script>

<template>
  <section class="bg-primary-500 py-10 md:py-16">
    <div class="wrap grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[52px]">
      <div>
        <span class="inline-block rounded-full bg-dark-900 px-[11px] py-[5px] text-xs font-semibold text-primary-500 sm:px-3.5 sm:py-1.5 sm:text-[13px]">
          {{ contactPage.pill }}
        </span>
        <h1 class="mt-[18px]" style="font-size: clamp(32px, 4vw, 48px)">{{ contactPage.title }}</h1>
        <p class="lead text-[#222]">{{ contactPage.text }}</p>
      </div>
      <img :src="contactPage.image" :alt="contactPage.alt" class="aspect-[3/2] w-full rounded-lg border border-line object-cover" />
    </div>
  </section>

  <section class="section">
    <div class="wrap grid items-start gap-7 lg:grid-cols-2 lg:gap-6">
      <div class="rounded-lg border border-line p-[18px] sm:p-[22px] md:p-[30px]">
        <h3>Hubungi langsung</h3>
        <a
          v-for="item in channels"
          :key="item.title"
          :href="item.href"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noopener' : undefined"
          class="flex gap-3.5 break-words border-b border-line py-4 last:border-0"
        >
          <component :is="item.icon" :size="22" class="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            <b class="block">{{ item.title }}</b>
            <small class="text-sm text-muted">{{ item.value }}</small>
          </span>
        </a>
      </div>

      <form class="rounded-lg border border-line p-[18px] sm:p-[22px] md:p-[30px]" @submit.prevent="submit">
        <h3>Ceritakan kebutuhan Anda</h3>

        <label for="nama" :class="label">Nama</label>
        <input id="nama" v-model="form.name" required autocomplete="name" :class="field" />

        <label for="usaha" :class="label">Jenis usaha</label>
        <select id="usaha" v-model="form.type" :class="field">
          <option v-for="type in businessTypes" :key="type" :value="type">{{ type }}</option>
        </select>

        <label for="kebutuhan" :class="label">Kebutuhan</label>
        <textarea
          id="kebutuhan"
          v-model="form.need"
          rows="4"
          placeholder="Contoh: butuh kasir dan stok untuk 2 outlet"
          :class="field"
        ></textarea>

        <button type="submit" class="btn btn-dark mt-[22px] w-full">Kirim lewat WhatsApp</button>
      </form>
    </div>
  </section>
</template>