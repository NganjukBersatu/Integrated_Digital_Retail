import { Coffee, CreditCard, Printer, QrCode, Receipt, ScanBarcode, ShieldCheck, Store, Table, TrendingUp, Users, Utensils, Wheat, WifiOff } from 'lucide-vue-next'
import type { NavItem } from '../types'

export const navItems: NavItem[] = [
  { label: 'Beranda', to: '/' },
  {
    label: 'Fitur',
    to: '/fitur',
    allLabel: 'Lihat semua fitur',
    groups: [
      {
        label: 'Fitur bisnis',
        icon: CreditCard,
        heading: 'Fitur bisnis',
        text: 'Kasir, stok, dan laporan terhubung dalam satu sistem.',
        items: [
          { icon: Receipt, title: 'Kasir dan struk', text: 'Catat transaksi cepat, cetak struk thermal atau kirim lewat WhatsApp', to: '/fitur/kasir' },
          { icon: CreditCard, title: 'Multi pembayaran', text: 'Tunai, QRIS, kartu, e-wallet, dan transfer bank dalam satu kasir', to: '/fitur/pembayaran' },
          { icon: TrendingUp, title: 'Laporan penjualan', text: 'Penjualan harian, produk terlaris, laporan per kasir, dan laba rugi', to: '/fitur/laporan' },
          { icon: Users, title: 'Pelanggan dan poin', text: 'Data pelanggan, riwayat belanja, program member, dan diskon loyalitas', to: '/fitur/pelanggan' },
          { icon: Store, title: 'Multi cabang', text: 'Pantau semua outlet dari satu dashboard pusat', to: '/fitur/cabang' },
        ],
      },
      {
        label: 'Fitur pendukung',
        icon: ShieldCheck,
        heading: 'Fitur pendukung',
        text: 'Kemudahan harian agar usaha tetap berjalan lancar.',
        items: [
          { icon: WifiOff, title: 'Mode offline', text: 'Tetap berjualan saat internet mati, data tersinkron saat online', to: '/fitur/offline' },
          { icon: Printer, title: 'Printer thermal', text: 'Bluetooth dan USB, ukuran 58 mm dan 80 mm', to: '/fitur/printer' },
          { icon: Table, title: 'Impor spreadsheet', text: 'Unggah produk lewat spreadsheet sesuai template', to: '/fitur/impor' },
          { icon: ScanBarcode, title: 'Barcode dan varian', text: 'Scan barcode dan kelola varian produk', to: '/fitur/barcode' },
          { icon: ShieldCheck, title: 'Hak akses pengguna', text: 'Atur akses pemilik, admin, dan kasir', to: '/fitur/akses' },
          { icon: QrCode, title: 'QR E-Menu dan denah meja', text: 'Untuk restoran dan kafe', to: '/fitur/emenu' },
        ],
      },
    ],
  },
  {
    label: 'Solusi',
    to: '/solusi',
    allLabel: 'Lihat semua solusi',
    groups: [
      {
        label: 'Makanan dan minuman',
        icon: Utensils,
        heading: 'Makanan dan minuman',
        text: 'Pesanan, meja, stok bahan, dan laporan dalam satu sistem.',
        items: [
          { icon: Utensils, title: 'Restoran', to: '/solusi/restoran' },
          { icon: Coffee, title: 'Kafe', to: '/solusi/kafe' },
          { icon: Wheat, title: 'Bakery', to: '/solusi/bakery' },
        ],
      },
    ],
  },
  { label: 'Harga', to: '/harga' },
  { label: 'Tentang', to: '/tentang' },
  { label: 'FAQ', to: '/faq' },
]