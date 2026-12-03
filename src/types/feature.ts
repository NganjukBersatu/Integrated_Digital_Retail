import type { Component } from 'vue'

export interface Feature {
  id: string
  title: string
  description: string
  icon: Component
  to?: string // opsional: kartu manfaat di halaman detail tidak punya link
}

export interface FeatureImage {
  src: string
  alt: string
  kind?: 'photo' | 'ui' | 'wide'
  isUi?: boolean // tetap didukung untuk data lamamu
}

export interface FeatureHighlightData {
  id?: string
  eyebrow: string
  title: string
  description: string
  points?: string[]
  image: FeatureImage
  reverse?: boolean
}