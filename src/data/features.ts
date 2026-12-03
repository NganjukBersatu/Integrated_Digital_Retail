import {
  Barcode,
  Boxes,
  CreditCard,
  Printer,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Store,
  Table as TableIcon,
  TrendingUp,
  Users,
  WifiOff,
} from 'lucide-vue-next'
import tabletKasir from '@/assets/foto/IDR-tabletkasir.webp'
import laporanPenjualan from '@/assets/foto/IDR-laptopdashboardkuning.webp'
import type { Feature, FeatureHighlightData } from '@/types/feature'
import kasir from '@/assets/foto/IDR-kasirbakery.webp'

export const mainFeatures: Feature[] = [
  {
    id: 'kasir',
    title: 'Kasir dan struk',
    description:
      'Catat transaksi dengan cepat, cetak struk thermal, atau kirim struk digital melalui WhatsApp.',
    icon: ReceiptText,
    to: '/fitur/kasir',
  },
  {
    id: 'stok',
    title: 'Manajemen stok',
    description:
      'Kelola persediaan, multi-gudang, stok opname, dan notifikasi saat stok mulai menipis.',
    icon: Boxes,
    to: '/fitur/stok',
  },
  {
    id: 'pembayaran',
    title: 'Multi pembayaran',
    description:
      'Terima pembayaran tunai, QRIS, kartu, e-wallet, dan transfer bank dalam satu kasir.',
    icon: CreditCard,
    to: '/fitur/pembayaran',
  },
  {
    id: 'laporan',
    title: 'Laporan penjualan',
    description:
      'Pantau penjualan harian, performa produk, laporan per kasir, hingga laba rugi.',
    icon: TrendingUp,
    to: '/fitur/laporan',
  },
  {
    id: 'pelanggan',
    title: 'Pelanggan dan poin',
    description:
      'Simpan data pelanggan, riwayat belanja, program member, dan diskon loyalitas.',
    icon: Users,
    to: '/fitur/pelanggan',
  },
  {
    id: 'cabang',
    title: 'Multi cabang',
    description:
      'Pantau performa beberapa outlet melalui dashboard pusat dengan akses terkelola.',
    icon: Store,
    to: '/fitur/cabang',
  },
]

export const supportingFeatures: Feature[] = [
  {
    id: 'offline',
    title: 'Mode offline',
    description: 'Tetap berjualan saat internet mati, data tersinkron saat online',
    icon: WifiOff,
    to: '/fitur/offline',
  },
  {
    id: 'printer',
    title: 'Printer thermal',
    description: 'Bluetooth dan USB, ukuran 58 mm dan 80 mm',
    icon: Printer,
    to: '/fitur/printer',
  },
  {
    id: 'impor',
    title: 'Impor spreadsheet',
    description: 'Unggah produk lewat spreadsheet sesuai template',
    icon: TableIcon,
    to: '/fitur/impor',
  },
  {
    id: 'barcode',
    title: 'Barcode dan varian',
    description: 'Scan barcode dan kelola varian produk',
    icon: Barcode,
    to: '/fitur/barcode',
  },
  {
    id: 'akses',
    title: 'Hak akses pengguna',
    description: 'Atur akses pemilik, admin, dan kasir',
    icon: ShieldCheck,
    to: '/fitur/akses',
  },
  {
    id: 'emenu',
    title: 'QR E-Menu dan denah meja',
    description: 'Untuk restoran dan kafe',
    icon: QrCode,
    to: '/fitur/emenu',
  },
]

export const featureHighlights: FeatureHighlightData[] = [
  {
    id: 'kasir',
    eyebrow: 'Kasir',
    title: 'Layar kasir yang tidak membuat antrean panjang',
    description:
      'Pilih produk, hitung total, lalu bayar. Struk bisa dicetak di printer thermal atau dikirim lewat WhatsApp.',
    points: [
      'Tunai, QRIS, kartu, e-wallet, transfer',
      'Printer thermal 58 mm dan 80 mm',
      'Tetap bisa berjualan saat internet mati',
    ],
image: { src: kasir, alt: 'Kasir bakery melayani pelanggan' },
  },
  {
    id: 'laporan',
    eyebrow: 'Laporan',
    title: 'Hasil usaha terbaca tanpa hitung manual',
    description:
      'Lihat penjualan harian, produk terlaris, laporan per kasir, dan laba rugi.',
    points: ['Laporan harian dan per kasir', 'Produk terlaris', 'Laba rugi'],
    image: { src: laporanPenjualan, alt: 'Laporan penjualan di laptop', isUi: true },
    reverse: true,
  },
]