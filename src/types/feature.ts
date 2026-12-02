import type { Component } from 'vue'

export interface Feature {
  id: string
  title: string
  description: string
  icon: Component
  to: string
}

export interface HighlightImage {
  src: string
  alt: string
  /** true untuk tangkapan layar UI (rasio 1000/563) */
  isUi?: boolean
}

export interface FeatureHighlightData {
  id: string
  eyebrow: string
  title: string
  description: string
  points: string[]
  image: HighlightImage
  reverse?: boolean
}