<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-vue-next'
import logo from '../assets/logo/logo.png'
import { navItems } from '../data/nav'

const route = useRoute()
const open = ref(false)
const openMenu = ref<string | null>(null)
const scrolled = ref(false)
const activeGroup = reactive<Record<string, number>>({})
let closeTimer: number | undefined

const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches

function isActive(to: string): boolean {
  return to === '/' ? route.path === '/' : route.path.startsWith(to)
}

function groupIndex(label: string): number {
  return activeGroup[label] ?? 0
}

function closeAll() {
  open.value = false
  openMenu.value = null
}

function onEnter(label: string, e: PointerEvent) {
  if (e.pointerType !== 'mouse' || !isDesktop()) return
  window.clearTimeout(closeTimer)
  openMenu.value = label
}

function onLeave(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || !isDesktop()) return
  closeTimer = window.setTimeout(() => (openMenu.value = null), 150)
}

function onCaret(label: string, e: MouseEvent) {
  openMenu.value = isDesktop() && e.detail > 0 ? label : openMenu.value === label ? null : label
}

function onTabEnter(label: string, index: number, e: PointerEvent) {
  if (e.pointerType === 'mouse') activeGroup[label] = index
}

function onScroll() {
  scrolled.value = window.scrollY > 8
}

function onKeydown(e: KeyboardEvent) {
  if (e.key !== 'Escape' || openMenu.value === null) return
  const label = openMenu.value
  openMenu.value = null
  document.querySelector<HTMLButtonElement>(`[data-caret="${label}"]`)?.focus()
}

function onPointerDown(e: PointerEvent) {
  if (!(e.target as Element | null)?.closest('[data-has-menu]')) openMenu.value = null
}

watch(() => route.fullPath, closeAll)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onPointerDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onPointerDown)
  window.clearTimeout(closeTimer)
})
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-line bg-white transition-shadow"
    :class="scrolled && 'shadow-[0_6px_24px_rgba(0,0,0,0.07)]'"
  >
    <nav class="wrap flex h-[72px] items-center justify-between gap-6" aria-label="Navigasi utama">
      <RouterLink to="/" aria-label="IDR Beranda" @click="closeAll">
        <img :src="logo" alt="IDR logo" class="h-9 w-[74px] object-contain object-left" />
      </RouterLink>

      <ul
        id="navlinks"
        class="absolute inset-x-0 top-full max-h-[calc(100dvh-73px)] flex-col overflow-auto border-b border-line bg-white px-6 pb-6 pt-2 lg:static lg:flex lg:h-[72px] lg:max-h-none lg:flex-row lg:items-center lg:gap-5 lg:overflow-visible lg:border-0 lg:p-0"
        :class="open ? 'flex' : 'hidden'"
      >
        <li
          v-for="item in navItems"
          :key="item.to"
          class="flex flex-wrap items-center border-b border-line lg:h-[72px] lg:flex-nowrap lg:border-0"
          :data-has-menu="item.groups ? '' : undefined"
          @pointerenter="item.groups && onEnter(item.label, $event)"
          @pointerleave="item.groups && onLeave($event)"
        >
          <RouterLink
            :to="item.to"
            class="flex min-h-12 flex-1 items-center text-base lg:min-h-0 lg:flex-none lg:border-b-[3px] lg:py-2.5 lg:text-[15px]"
            :class="isActive(item.to)
              ? 'pl-3 font-semibold text-black shadow-[inset_3px_0_0_#f5df00] lg:border-primary-500 lg:pl-0 lg:shadow-none'
              : 'font-medium text-[#333] hover:text-black lg:border-transparent'"
            :aria-current="isActive(item.to) ? 'page' : undefined"
            @click="closeAll"
          >
            {{ item.label }}
          </RouterLink>

          <template v-if="item.groups">
            <button
              type="button"
              class="grid h-11 w-11 cursor-pointer place-items-center rounded-md text-[#333] lg:w-7"
              :data-caret="item.label"
              :aria-expanded="openMenu === item.label"
              :aria-controls="`mm-${item.label.toLowerCase()}`"
              :aria-label="`${openMenu === item.label ? 'Tutup' : 'Buka'} submenu ${item.label}`"
              @click="onCaret(item.label, $event)"
            >
              <ChevronDown
                :size="16"
                :stroke-width="2.2"
                class="transition-transform"
                :class="openMenu === item.label && 'rotate-180'"
                aria-hidden="true"
              />
            </button>

            <div
              :id="`mm-${item.label.toLowerCase()}`"
              class="w-full basis-full lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-full lg:w-auto lg:basis-auto lg:pt-2"
              :class="openMenu === item.label ? 'block' : 'hidden'"
            >
              <div class="lg:mx-auto lg:w-[calc(100%-clamp(32px,5vw,96px))]">
                <div
                  class="pb-3 lg:pointer-events-auto lg:grid lg:max-h-[calc(100vh-110px)] lg:grid-cols-[288px_1fr] lg:overflow-auto lg:rounded-lg lg:border lg:border-line lg:bg-white lg:pb-0 lg:shadow-[0_8px_24px_rgba(0,0,0,0.1)]"
                >
                  <div class="hidden flex-col gap-2 border-r border-line p-4 lg:flex">
                    <div role="tablist" aria-orientation="vertical" :aria-label="`Kategori ${item.label.toLowerCase()}`" class="grid gap-1">
                      <button
                        v-for="(group, gi) in item.groups"
                        :key="group.label"
                        type="button"
                        role="tab"
                        class="flex min-h-14 cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-left text-[15px] font-semibold hover:bg-neutral-50"
                        :class="gi === groupIndex(item.label) && 'bg-neutral-50 shadow-[inset_3px_0_0_#111]'"
                        :aria-selected="gi === groupIndex(item.label)"
                        @pointerenter="onTabEnter(item.label, gi, $event)"
                        @click="activeGroup[item.label] = gi"
                      >
                        <span class="grid size-9 flex-none place-items-center rounded-md border border-primary-500 bg-primary-500">
                          <component :is="group.icon" :size="20" aria-hidden="true" />
                        </span>
                        <span>{{ group.label }}</span>
                      </button>
                    </div>
                    <RouterLink
                      :to="item.to"
                      class="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start border-b-[3px] border-primary-500 text-sm font-bold"
                      @click="closeAll"
                    >
                      {{ item.allLabel }} <ChevronRight :size="14" aria-hidden="true" />
                    </RouterLink>
                  </div>

                  <div class="lg:min-h-[316px] lg:px-8 lg:py-6">
                    <div
                      v-for="(group, gi) in item.groups"
                      :key="group.label"
                      role="tabpanel"
                      class="pb-2"
                      :class="gi !== groupIndex(item.label) && 'lg:hidden'"
                    >
                      <div class="my-2 lg:mb-4 lg:mt-0">
                        <b class="block font-heading text-[15px] font-semibold leading-[22px] lg:text-base">{{ group.heading }}</b>
                        <span class="mt-0.5 block text-sm text-muted">{{ group.text }}</span>
                      </div>
                      <ul class="grid grid-cols-1 gap-0.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-4 lg:gap-y-1">
                        <li v-for="link in group.items" :key="link.title">
                          <RouterLink
                            :to="link.to"
                            class="flex min-h-11 gap-3 rounded-md px-3 py-2.5 text-dark-900 hover:bg-neutral-50"
                            :class="link.text ? 'items-start' : 'items-center'"
                            @click="closeAll"
                          >
                            <span class="grid size-9 flex-none place-items-center rounded-md border border-primary-500 bg-primary-500">
                              <component :is="link.icon" :size="20" aria-hidden="true" />
                            </span>
                            <span>
                              <b class="block text-[15px] font-semibold leading-snug">{{ link.title }}</b>
                              <small v-if="link.text" class="mt-0.5 block text-[13px] leading-[1.45] text-muted">{{ link.text }}</small>
                            </span>
                          </RouterLink>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </li>

        <li class="border-0 pt-4 lg:hidden">
          <RouterLink to="/kontak" class="btn btn-dark w-full" @click="closeAll">Konsultasi gratis</RouterLink>
        </li>
      </ul>

      <div class="flex items-center gap-2.5">
        <RouterLink to="/kontak" class="btn btn-dark hidden min-h-[42px] px-5 lg:inline-flex">Konsultasi gratis</RouterLink>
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