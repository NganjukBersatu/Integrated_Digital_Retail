export interface NavLink { label: string; href: string }
export interface FooterColumn { title: string; links: NavLink[] }
export interface Slide { image: string; flip?: boolean; badge: string; title: string; text: string }
export interface Highlight { eyebrow: string; title: string; text: string; points: string[]; href: string }
export interface DemoTab { label: string; title: string; image: string; alt: string; wide?: boolean; steps: string[] }
export interface Plan {
  label: string; name: string; desc: string; price: string; unit?: string
  points: string[]; cta: string; featured?: boolean
}
export interface Step { number: string; title: string; text: string }
export interface Faq { question: string; answer: string }

export interface SolutionItem { name: string; text: string; image: string; alt: string; href: string }
export interface BranchSection {
  eyebrow: string; title: string; text: string; points: string[]
  href: string; image: string; alt: string
}

export interface AboutContent {
  eyebrow: string; title: string; text: string
  points: string[]; image: string; alt: string
}