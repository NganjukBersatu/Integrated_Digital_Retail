import type { DemoTab, Faq, Highlight, Plan, Slide, Step } from '../types'
import imgRestoran from '../assets/foto/IDR-restoran.webp'
import imgTablet from '../assets/foto/IDR-tabletkasir.webp'
import imgDashboard from '../assets/foto/IDR-dashboard.webp'
import imgLaptop from '../assets/foto/IDR-laptopdashboardkuning.webp'
import imgDapur from '../assets/foto/IDR-karyawanbagiandapur.webp'
import imgQris from '../assets/foto/IDR-pelangganscanqrisdikasir.webp'
import imgCafe from '../assets/foto/IDR-cafe.webp'
import imgPelayanan from '../assets/foto/IDR-kasirdanpelanggananglebelakangkasir.webp'
import imgKasirCatat from '../assets/foto/IDR-kasirmencatatpesananpelanggan.webp'
import imgPeralatan from '../assets/foto/IDR-peralatanlengkapkasir.webp'

export const slides: Slide[] = [
  { image: imgRestoran, badge: 'IDR — Integrated Digital Retail', title: 'Satu aplikasi kasir untuk semua kebutuhan usaha', text: 'Kasir, pembayaran, dan laporan terhubung dalam satu sistem, dari toko kecil sampai banyak cabang.' },
  { image: imgTablet, badge: 'Kasir', title: 'Kasir cepat untuk restoran, kafe, dan toko', text: 'Pilih menu, hitung total, lalu bayar dalam hitungan ketukan.' },
  { image: imgDashboard, badge: 'Laporan', title: 'Laporan penjualan yang jelas dalam satu layar', text: 'Pantau penjualan, transaksi, dan produk terlaris kapan saja.' },
  { image: imgDapur, badge: 'Makanan dan minuman', title: 'Dapur, meja, dan kasir berjalan serempak', text: 'Pesanan tercatat rapi sehingga tim bisa fokus melayani.' },
  { image: imgQris, badge: 'Pembayaran', title: 'Terima QRIS dan semua cara bayar di satu kasir', text: 'Pelanggan membayar dengan cara favorit, transaksi langsung tercatat.' },
  { image: imgCafe, badge: 'Kafe dan bakery', title: 'Antrean ramai tetap terlayani dengan tenang', text: 'Kasir cepat dan struk otomatis untuk kafe, bakery, dan toko roti.' },
  { image: imgPelayanan, badge: 'Pelayanan', title: 'Layani pelanggan lebih ramah, tanpa repot mencatat', text: 'Catat pesanan dan struk dengan cepat agar senyum tetap di wajah pelanggan.' },
]

export const highlights: Highlight[] = [
  {
    eyebrow: 'Kasir',
    title: 'Kasir yang cepat dan fleksibel',
    text: 'Catat transaksi, terima berbagai pembayaran, lalu cetak atau kirim struk digital, bahkan saat internet mati.',
    points: ['Tunai, QRIS, kartu, e-wallet, transfer', 'Printer thermal 58 mm dan 80 mm', 'Mode offline tersinkron saat online'],
    href: '/fitur/kasir', 
  },
  {
    eyebrow: 'Laporan',
    title: 'Ambil keputusan dari laporan yang jelas',
    text: 'Dashboard menampilkan penjualan, transaksi, stok menipis, dan produk terlaris dalam satu layar.',
    points: ['Grafik 7 hari sampai 1 tahun', 'Laporan per kasir dan laba rugi', 'Akses sesuai peran pengguna'],
    href: '/fitur/laporan',
  },
]

export const demoTabs: DemoTab[] = [
  { label: 'Kasir', title: 'Kasir', image: imgKasirCatat, alt: 'Kasir mencatat pesanan pelanggan di tablet', steps: ['Pilih atau scan produk', 'Pilih pembayaran: tunai, QRIS, kartu, e-wallet', 'Cetak struk atau kirim lewat WhatsApp'] },
  { label: 'Struk', title: 'Struk', image: imgPeralatan, alt: 'Printer struk dan peralatan kasir lengkap', steps: ['Pilih cara kirim struk: cetak atau WhatsApp', 'Catat pelanggan agar riwayat belanja tersimpan', 'Beri diskon untuk pelanggan member'] },
  { label: 'Laporan', title: 'Laporan', image: imgLaptop, alt: 'Dashboard laporan IDR di laptop', wide: true, steps: ['Buka dashboard', 'Pilih periode: 7 hari sampai 1 tahun', 'Lihat produk terlaris dan aktivitas terbaru'] },
  { label: 'Multi cabang', title: 'Multi cabang', image: imgRestoran, alt: 'Pelayan di restoran ramai', steps: ['Tambahkan outlet', 'Atur hak akses pemilik, admin, kasir', 'Pantau laporan gabungan semua cabang'] },
]

export const platforms: string[] = ['Android', 'iOS', 'Tablet', 'Browser komputer', 'Mode offline', 'Printer thermal']

export const plans: Plan[] = [
  { label: 'Paket awal', name: 'Standart', desc: 'Paket dasar untuk memulai dan mengelola usaha Anda.', price: 'Rp 2,4', unit: 'juta / tahun', points: ['Semua fitur utama IDR', 'Kasir dan laporan penjualan', 'Manajemen produk dan stok', 'Struk digital', 'Dukungan via WhatsApp'], cta: 'Konsultasi gratis' },
  { label: 'Pilihan populer', name: 'Custom Tampilan', desc: 'Tampilan aplikasi disesuaikan dengan identitas brand Anda.', price: 'Rp 3,5', unit: 'juta / tahun', points: ['Semua fitur paket Standart', 'Logo dan warna sesuai brand', 'Tampilan kasir dan struk custom', 'Dukungan via WhatsApp'], cta: 'Konsultasi gratis', featured: true },
  { label: 'Fleksibel', name: 'Custom Fitur', desc: 'Fitur dirancang mengikuti kebutuhan operasional bisnis.', price: 'Tanyakan Admin', points: ['Semua fitur paket Custom Tampilan', 'Fitur khusus sesuai kebutuhan', 'Konsultasi kebutuhan bersama tim', 'Dukungan prioritas'], cta: 'Tanyakan ke admin' },
]

export const steps: Step[] = [
  { number: '01', title: 'Atur profil usaha', text: 'Siapkan akun dan lengkapi informasi dasar toko atau bisnis Anda.' },
  { number: '02', title: 'Masukkan data produk', text: 'Tambahkan produk secara manual atau impor melalui spreadsheet.' },
  { number: '03', title: 'Mulai bertransaksi', text: 'Gunakan kasir melalui perangkat yang didukung dan pantau laporan usaha.' },
]

export const faqs: Faq[] = [
  { question: 'Perangkat apa saja yang didukung?', answer: 'IDR berjalan di Android, iOS, tablet, dan browser komputer. Satu akun dapat digunakan di beberapa perangkat sesuai pengaturan akses.' },
  { question: 'Apa saja paket yang tersedia?', answer: 'Tersedia paket Standart, Custom Tampilan, dan Custom Fitur. Harga Custom Fitur menyesuaikan kebutuhan dan dapat dikonsultasikan dengan admin.' },
  { question: 'Apakah data saya aman?', answer: 'Informasi produk menyebutkan data dienkripsi dan dicadangkan otomatis setiap hari. Untuk detail penerapan keamanan, silakan konfirmasi kepada tim IDR.' },
  { question: 'Bisakah impor produk dari Excel?', answer: 'Bisa. Produk dapat diunggah melalui spreadsheet sesuai template yang disediakan.' },
]