import { Coffee, MessageCircle, Package, Printer, QrCode, Receipt, ScanBarcode, Tag, TrendingUp, Utensils, Wheat, Zap } from 'lucide-vue-next'
import type { RelatedItem, SolutionDetail } from '../types'
import imgRestoran from '../assets/foto/IDR-restoran.webp'
import imgMeja from '../assets/foto/IDR-karyawanmengantarpesanandimejapelanggan.webp'
import imgJamRamai from '../assets/foto/IDR-karyawanperjalananmengantarpesanan.webp'
import imgCafe from '../assets/foto/IDR-cafe.webp'
import imgKasirCatat from '../assets/foto/IDR-kasirmencatatpesananpelanggan.webp'
import imgTablet from '../assets/foto/IDR-tabletkasir.webp'
import imgBakery from '../assets/foto/IDR-bakery.webp'
import imgKasirBakery from '../assets/foto/IDR-kasirbakery.webp'
import imgPeralatan from '../assets/foto/IDR-peralatanlengkapkasir.webp'

export const solutionDetails: SolutionDetail[] = [
  {
    slug: 'restoran',
    name: 'Restoran',
    icon: Utensils,
    heroTitle: 'Restoran yang tertata dari meja sampai dapur',
    heroText: 'Catat pesanan per meja, teruskan ke dapur, lalu selesaikan pembayaran di kasir yang sama.',
    heroImage: imgRestoran,
    benefits: [
      { icon: QrCode, title: 'QR E-Menu dan denah meja', text: 'Pantau meja dan terima pesanan lebih rapi.' },
      { icon: Package, title: 'Stok bahan terkontrol', text: 'Stok bahan dan resep ikut berkurang saat menu terjual.' },
      { icon: Printer, title: 'Struk dapur terpisah', text: 'Printer dapur dan struk pelanggan dipisah.' },
    ],
    flow: {
      eyebrow: 'Alur pesanan',
      title: 'Dari meja ke dapur tanpa bolak-balik',
      text: 'Semua tercatat di satu sistem.',
      items: [
        { title: 'Denah meja dan QR E-Menu', text: 'Lihat status meja dan terima pesanan dari pelanggan.' },
        { title: 'Stok bahan dan resep', text: 'Bahan berkurang otomatis sesuai menu yang terjual.' },
        { title: 'Printer dapur', text: 'Pesanan tercetak di dapur, struk di kasir.' },
      ],
      image: imgMeja,
    },
    tools: {
      points: ['Pesanan tercatat per meja', 'Tunai, QRIS, kartu, e-wallet, dan transfer', 'Laporan penjualan dan menu terlaris', 'Mode offline saat internet bermasalah'],
      image: imgJamRamai,
    },
    faq: [
      { question: 'Apakah ada denah meja?', answer: 'Ya. IDR mendukung QR E-Menu dan denah meja untuk restoran dan kafe.' },
      { question: 'Apakah dapur bisa menerima pesanan terpisah?', answer: 'Bisa. Printer dapur dan struk dapat dipisah.' },
      { question: 'Apakah stok bahan ikut berkurang?', answer: 'Ya. Stok bahan dan resep dapat berkurang otomatis.' },
    ],
  },
  {
    slug: 'kafe',
    name: 'Kafe',
    icon: Coffee,
    heroTitle: 'Antrean ramai tetap terlayani dengan tenang',
    heroText: 'Kasir cepat, pembayaran QRIS, dan struk digital untuk kafe dan coffee shop.',
    heroImage: imgCafe,
    benefits: [
      { icon: Zap, title: 'Antrean lebih singkat', text: 'Pilih menu, hitung total, lalu bayar dalam hitungan ketukan.' },
      { icon: Tag, title: 'Member dan diskon', text: 'Beri poin dan diskon untuk pelanggan langganan.' },
      { icon: TrendingUp, title: 'Menu terlaris', text: 'Ketahui menu yang paling laku tiap hari.' },
    ],
    flow: {
      eyebrow: 'Kafe',
      title: 'Kasir yang pas untuk bar dan meja',
      text: 'Layani pelanggan tanpa repot mencatat.',
      items: [
        { title: 'Pesanan cepat', text: 'Menu tertata sehingga kasir tidak mencari lama.' },
        { title: 'Beragam pembayaran', text: 'Tunai, QRIS, kartu, e-wallet, dan transfer.' },
        { title: 'Struk WhatsApp', text: 'Kirim struk digital atau cetak di printer thermal.' },
      ],
      image: imgKasirCatat,
    },
    tools: {
      points: ['Menu dan harga mudah diubah', 'Stok bahan terpantau', 'Printer thermal 58 mm dan 80 mm', 'Laporan harian per kasir'],
      image: imgTablet,
    },
    faq: [
      { question: 'Apakah cocok untuk coffee shop kecil?', answer: 'Ya. IDR bisa dipakai dari satu outlet sampai banyak cabang.' },
      { question: 'Apakah bisa terima QRIS?', answer: 'Bisa. QRIS termasuk metode pembayaran yang didukung.' },
      { question: 'Apakah struk bisa dikirim ke pelanggan?', answer: 'Bisa, lewat WhatsApp.' },
    ],
  },
  {
    slug: 'bakery',
    name: 'Bakery',
    icon: Wheat,
    heroTitle: 'Bakery yang rapi, roti selalu siap dijual',
    heroText: 'Catat penjualan harian, pantau stok roti, dan kirim struk dengan cepat.',
    heroImage: imgBakery,
    benefits: [
      { icon: ScanBarcode, title: 'Scan barcode produk', text: 'Produk langsung masuk keranjang.' },
      { icon: Package, title: 'Stok harian terpantau', text: 'Tahu produk yang hampir habis.' },
      { icon: MessageCircle, title: 'Struk digital', text: 'Cetak atau kirim lewat WhatsApp.' },
    ],
    flow: {
      eyebrow: 'Bakery',
      title: 'Dari etalase sampai kasir',
      text: 'Penjualan harian tercatat tanpa hitung manual.',
      items: [
        { title: 'Produk dan varian', text: 'Kelola varian rasa atau ukuran dalam satu produk.' },
        { title: 'Pemberitahuan stok menipis', text: 'Siapkan produksi sebelum barang habis.' },
        { title: 'Laporan harian', text: 'Lihat produk terlaris tiap hari.' },
      ],
      image: imgKasirBakery,
    },
    tools: {
      points: ['Scan barcode atau pilih dari daftar', 'Pembayaran tunai dan digital', 'Printer thermal untuk struk', 'Cocok untuk satu toko maupun banyak cabang'],
      image: imgPeralatan,
    },
    faq: [
      { question: 'Apakah bisa scan barcode?', answer: 'Bisa. Scan barcode dan kelola varian produk.' },
      { question: 'Apakah ada pemberitahuan stok?', answer: 'Ya, saat stok menipis.' },
      { question: 'Apakah bisa untuk banyak cabang?', answer: 'Bisa melalui fitur multi cabang.' },
    ],
  },
]

export const relatedFeatures: RelatedItem[] = [
  { icon: Receipt, title: 'Kasir dan struk', text: 'Catat transaksi cepat, cetak struk thermal atau kirim lewat WhatsApp', to: '/fitur/kasir' },
  { icon: Package, title: 'Manajemen stok', text: 'Multi gudang, stok opname, dan pemberitahuan saat stok menipis', to: '/fitur/stok' },
  { icon: TrendingUp, title: 'Laporan penjualan', text: 'Penjualan harian, produk terlaris, laporan per kasir, dan laba rugi', to: '/fitur/laporan' },
]