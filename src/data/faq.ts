import type { Faq } from '../types'
import { faqs as homeFaqs } from './home'

export const faqPage: Faq[] = [
  ...homeFaqs,
  { question: 'Apakah IDR tetap berjalan saat internet mati?', answer: 'Mode offline memungkinkan proses penjualan tetap berjalan. Data akan tersinkron saat koneksi internet kembali tersedia.' },
  { question: 'Printer struk apa yang kompatibel?', answer: 'IDR mendukung printer thermal Bluetooth dan USB berukuran 58 mm maupun 80 mm yang umum digunakan.' },
]