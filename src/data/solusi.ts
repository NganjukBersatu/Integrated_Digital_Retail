import type { BranchSection, SolutionItem } from '../types'
import imgRestoran from '../assets/foto/IDR-restoran.webp'
import imgCafe from '../assets/foto/IDR-cafe.webp'
import imgBakery from '../assets/foto/IDR-bakery.webp'
import imgDashboard from '../assets/foto/IDR-dashboard.webp'

export const solutions: SolutionItem[] = [
  { name: 'Restoran', text: 'Catat pesanan per meja, teruskan ke dapur, lalu selesaikan pembayaran di kasir yang sama.', image: imgRestoran, alt: 'Restoran', href: '/solusi/restoran' },
  { name: 'Kafe', text: 'Kasir cepat, pembayaran QRIS, dan struk digital untuk kafe dan coffee shop.', image: imgCafe, alt: 'Kafe', href: '/solusi/kafe' },
  { name: 'Bakery', text: 'Catat penjualan harian, pantau stok roti, dan kirim struk dengan cepat.', image: imgBakery, alt: 'Bakery', href: '/solusi/bakery' },
]

export const multiBranch: BranchSection = {
  eyebrow: 'Multi cabang',
  title: 'Kelola lebih dari satu outlet',
  text: 'Semua cabang masuk ke satu dashboard pusat. Pemilik melihat laporan gabungan, kasir hanya membuka bagian miliknya.',
  points: ['Dashboard pusat semua outlet', 'Hak akses pemilik, admin, dan kasir', 'Laporan gabungan per cabang'],
  href: '#fitur-cabang',
  image: imgDashboard,
  alt: 'Dashboard IDR',
}