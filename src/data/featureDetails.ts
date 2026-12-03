import type { Component } from 'vue'
import {
  Barcode, Boxes, CheckCircle2, Clock, CreditCard, Info, MessageCircle, Printer, QrCode,
  ReceiptText, ShieldCheck, Store, Table as TableIcon, Tag, TrendingUp, Users, WifiOff, Zap,
} from 'lucide-vue-next'
import type { Feature } from '@/types/feature'
// Kalau CheckCircle2 error di versi lucide-mu, ganti dengan CircleCheck

export const featureOrder = [
  'kasir', 'pembayaran', 'stok', 'laporan', 'pelanggan', 'cabang',
  'offline', 'printer', 'impor', 'barcode', 'akses', 'emenu',
] as const
export type FeatureSlug = (typeof featureOrder)[number]

export const isFeatureSlug = (s: string): s is FeatureSlug =>
  (featureOrder as readonly string[]).includes(s)

export const featurePath = (slug: string) => `/fitur/${slug}`

/* ---------- Gambar ---------- */
// Semua file di src/assets/foto dibaca otomatis. Key di bawah = kode gambar di desain.
const files = import.meta.glob('../assets/foto/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const urlByFile: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()!, url]),
)

const photoFile: Record<string, string> = {
  tb: 'IDR-tabletkasir.png', // tablet kasir di meja marmer (sudah kamu punya)
  '4': 'IDR-laptopdashboardkuning.png', // laptop dashboard kuning (sudah kamu punya)
  cf: 'IDR-kasirkafe.jpg', // kasir kafe + printer + mesin kartu
  bk: 'IDR-kasirbakery.jpg', // kasir bakery melayani pelanggan
  qr: 'IDR-qris.jpg', // bayar QRIS dari ponsel
  pay: 'IDR-pembayaran.jpg', // kasir kafe, layar tablet + printer (16:9)
  b: 'IDR-kasirtablet.jpg', // close-up kasir wanita memakai tablet
  kt: 'IDR-dapur.jpg', // dapur restoran
  db: 'IDR-laptopdashboard.jpg', // laptop dashboard biru
  sv: 'IDR-pelayan.jpg', // pelayan mengantar kopi
  rs: 'IDR-stafrestoran.jpg', // staf di restoran ramai
  '7': 'IDR-multiperangkat.jpg', // dashboard di monitor + tablet
  '0': 'IDR-dashboardimpor.jpg', // tampilan dashboard IDR kuning-hitam
  pr: 'IDR-printer.jpg', // tablet kasir + printer + mesin kartu
}

export const imgSrc = (key: string): string => {
  const url = urlByFile[photoFile[key]]
  if (!url && import.meta.env.DEV) {
    console.warn(`[featureDetails] gambar "${photoFile[key]}" (key ${key}) tidak ditemukan di src/assets/foto`)
  }
  return url ?? ''
}

/* ---------- Ikon ---------- */
export const icons = {
  receipt: ReceiptText, card: CreditCard, box: Boxes, chart: TrendingUp, users: Users,
  store: Store, wifioff: WifiOff, printer: Printer, table: TableIcon, barcode: Barcode,
  shield: ShieldCheck, qr: QrCode, bolt: Zap, chat: MessageCircle, clock: Clock,
  checkc: CheckCircle2, info: Info, tag: Tag,
} satisfies Record<string, Component>
export type IconKey = keyof typeof icons

const meta: Record<FeatureSlug, [IconKey, string, string]> = {
  kasir: ['receipt', 'Kasir dan struk', 'Catat transaksi cepat, cetak struk thermal atau kirim lewat WhatsApp'],
  pembayaran: ['card', 'Multi pembayaran', 'Tunai, QRIS, kartu, e-wallet, dan transfer bank dalam satu kasir'],
  stok: ['box', 'Manajemen stok', 'Multi gudang, stok opname, dan pemberitahuan saat stok menipis'],
  laporan: ['chart', 'Laporan penjualan', 'Penjualan harian, produk terlaris, laporan per kasir, dan laba rugi'],
  pelanggan: ['users', 'Pelanggan dan poin', 'Data pelanggan, riwayat belanja, program member, dan diskon loyalitas'],
  cabang: ['store', 'Multi cabang', 'Pantau semua outlet dari satu dashboard pusat'],
  offline: ['wifioff', 'Mode offline', 'Tetap berjualan saat internet mati, data tersinkron saat online'],
  printer: ['printer', 'Printer thermal', 'Bluetooth dan USB, ukuran 58 mm dan 80 mm'],
  impor: ['table', 'Impor spreadsheet', 'Unggah produk lewat spreadsheet sesuai template'],
  barcode: ['barcode', 'Barcode dan varian', 'Scan barcode dan kelola varian produk'],
  akses: ['shield', 'Hak akses pengguna', 'Atur akses pemilik, admin, dan kasir'],
  emenu: ['qr', 'QR E-Menu dan denah meja', 'Untuk restoran dan kafe'],
}

/** Kartu ringkas tiap fitur (dipakai di "Layanan lainnya") */
export const featureLinks = Object.fromEntries(
  featureOrder.map((slug) => {
    const [icon, title, description] = meta[slug]
    return [slug, { id: slug, title, description, icon: icons[icon], to: featurePath(slug) } satisfies Feature]
  }),
) as Record<FeatureSlug, Feature>

/** 6 fitur berikutnya secara melingkar, sama seperti di desain */
export const relatedOf = (slug: FeatureSlug): FeatureSlug[] => {
  const i = featureOrder.indexOf(slug)
  return Array.from({ length: 6 }, (_, n) => featureOrder[(i + 1 + n) % featureOrder.length])
}

/* ---------- Konten 12 halaman ---------- */
type Img = { key: string; alt: string; kind: 'photo' | 'ui' | 'wide' }
type Pair = [string, string]

export interface FeatureDetail {
  title: string
  h1: string
  lead: string
  heroImage?: Img // tanpa gambar = hero satu kolom
  benefits: [IconKey, string, string][]
  flow: { reverse: boolean; eyebrow: string; title: string; lead: string; items: Pair[]; image: Img }
  steps?: { eyebrow: string; title: string; lead: string; items: Pair[] }
  highlight?: { reverse: boolean; eyebrow: string; title: string; lead: string; points: string[]; image: Img }
  faqTitle: string
  faq: Pair[]
}

export const featureDetails: Record<FeatureSlug, FeatureDetail> = {
  kasir: {
    title: 'Kasir dan struk',
    h1: 'Kasir cepat, antrean lebih pendek',
    lead: 'Catat transaksi dalam hitungan ketukan, lalu cetak struk thermal atau kirim struk digital lewat WhatsApp.',
    heroImage: { key: 'cf', alt: 'Kasir dan struk', kind: 'photo' },
    benefits: [
      ['bolt', 'Transaksi lebih cepat', 'Pilih atau scan produk, hitung total, lalu bayar tanpa langkah berlebih.'],
      ['chat', 'Struk sesuai pelanggan', 'Cetak di printer thermal atau kirim lewat WhatsApp.'],
      ['wifioff', 'Tetap jalan saat offline', 'Penjualan tetap tercatat dan tersinkron saat online.'],
    ],
    flow: {
      reverse: false, eyebrow: 'Alur transaksi', title: 'Dari pilih produk sampai struk',
      lead: 'Satu layar kasir untuk seluruh langkah transaksi.',
      items: [
        ['Pilih atau scan produk', 'Cari produk dari daftar atau scan barcode agar tidak salah input.'],
        ['Pilih pembayaran', 'Terima tunai, QRIS, kartu, e-wallet, dan transfer dari layar yang sama.'],
        ['Cetak atau kirim struk', 'Cetak di printer 58 mm atau 80 mm, atau kirim lewat WhatsApp.'],
      ],
      image: { key: 'tb', alt: 'Kasir dan struk', kind: 'photo' },
    },
    highlight: {
      reverse: true, eyebrow: 'Keunggulan', title: 'Dirancang untuk jam ramai',
      lead: 'Layar yang ringkas membantu kasir melayani lebih banyak pelanggan.',
      points: ['Cari produk atau scan barcode', 'Pembayaran campuran dalam satu transaksi', 'Printer thermal 58 mm dan 80 mm', 'Android, iOS, tablet, dan browser komputer'],
      image: { key: 'bk', alt: 'Kasir dan struk', kind: 'photo' },
    },
    faqTitle: 'Pertanyaan tentang kasir dan struk',
    faq: [
      ['Apakah kasir IDR bisa dipakai tanpa internet?', 'Bisa. Mode offline membuat penjualan tetap berjalan dan data tersinkron saat koneksi kembali.'],
      ['Apakah struk bisa dikirim ke pelanggan?', 'Bisa. Struk digital dapat dikirim lewat WhatsApp selain dicetak.'],
      ['Perangkat apa yang bisa dipakai sebagai kasir?', 'Android, iOS, tablet, dan browser komputer.'],
    ],
  },
  pembayaran: {
    title: 'Multi pembayaran',
    h1: 'Terima semua cara bayar dalam satu kasir',
    lead: 'Tunai, QRIS, kartu, e-wallet, dan transfer bank dicatat di satu tempat sehingga pelanggan bebas memilih.',
    heroImage: { key: 'qr', alt: 'Multi pembayaran', kind: 'photo' },
    benefits: [
      ['users', 'Pelanggan bebas memilih', 'Setiap pelanggan membayar dengan cara yang paling nyaman.'],
      ['receipt', 'Pencatatan rapi', 'Setiap pembayaran tercatat pada transaksinya.'],
      ['chart', 'Laporan terpadu', 'Semua metode masuk ke laporan penjualan yang sama.'],
    ],
    flow: {
      reverse: true, eyebrow: 'Metode pembayaran', title: 'Metode yang didukung',
      lead: 'Pilih saat transaksi, tanpa berpindah aplikasi.',
      items: [
        ['Tunai dan transfer bank', 'Catat pembayaran tunai dan transfer langsung di layar kasir.'],
        ['QRIS dan e-wallet', 'Pelanggan membayar dengan aplikasi yang sudah mereka pakai.'],
        ['Kartu', 'Terima pembayaran kartu dan catat pada transaksi.'],
      ],
      image: { key: 'pay', alt: 'Kasir kafe memproses pembayaran pelanggan dengan tablet, printer struk, dan mesin kartu', kind: 'wide' },
    },
    steps: {
      eyebrow: 'Alur', title: 'Cara kerjanya', lead: 'Tiga langkah dari total belanja sampai lunas.',
      items: [
        ['Hitung total', 'Produk dan diskon dijumlahkan otomatis.'],
        ['Pilih metode', 'Pilih satu atau beberapa cara bayar.'],
        ['Selesai', 'Transaksi tercatat dan struk siap dikirim.'],
      ],
    },
    faqTitle: 'Pertanyaan tentang multi pembayaran',
    faq: [
      ['Metode pembayaran apa saja yang didukung?', 'Tunai, QRIS, kartu, e-wallet, dan transfer bank.'],
      ['Apakah pembayaran masuk ke laporan?', 'Ya. Setiap transaksi tercatat dan tampil di laporan penjualan.'],
      ['Apakah ada biaya untuk tiap metode pembayaran?', 'Biaya mengikuti penyedia layanan pembayaran yang Anda pakai. Untuk rinciannya, tanyakan ke tim IDR.'],
    ],
  },
  stok: {
    title: 'Manajemen stok',
    h1: 'Stok barang terpantau di semua gudang',
    lead: 'Stok berkurang setiap ada penjualan dan pemberitahuan muncul saat jumlahnya menipis.',
    heroImage: { key: 'b', alt: 'Manajemen stok', kind: 'photo' },
    benefits: [
      ['box', 'Stok selalu terbaru', 'Setiap penjualan memperbarui jumlah stok.'],
      ['info', 'Pemberitahuan dini', 'Tahu produk yang hampir habis sebelum kosong.'],
      ['store', 'Banyak gudang', 'Kelola persediaan di beberapa gudang sekaligus.'],
    ],
    flow: {
      reverse: false, eyebrow: 'Persediaan', title: 'Kelola persediaan tanpa catatan manual',
      lead: 'Dari penerimaan barang sampai pengecekan stok.',
      items: [
        ['Multi gudang', 'Pantau persediaan tiap gudang dari satu tempat.'],
        ['Stok opname', 'Cocokkan jumlah fisik dengan data di sistem.'],
        ['Impor produk', 'Unggah daftar produk dari spreadsheet agar tidak input satu per satu.'],
      ],
      image: { key: 'kt', alt: 'Manajemen stok', kind: 'photo' },
    },
    highlight: {
      reverse: true, eyebrow: 'Keunggulan', title: 'Stok bahan dan barang dalam satu sistem',
      lead: 'Cocok untuk toko retail maupun dapur restoran.',
      points: ['Pemberitahuan saat stok menipis', 'Stok per gudang dan per outlet', 'Stok opname berkala', 'Terhubung langsung dengan penjualan kasir'],
      image: { key: 'db', alt: 'Manajemen stok', kind: 'ui' },
    },
    faqTitle: 'Pertanyaan tentang manajemen stok',
    faq: [
      ['Apakah stok berkurang otomatis?', 'Ya. Stok berkurang saat penjualan tercatat.'],
      ['Bagaimana saya tahu stok menipis?', 'Sistem menampilkan pemberitahuan saat jumlah stok menipis.'],
      ['Bisakah mengelola lebih dari satu gudang?', 'Bisa. IDR mendukung multi gudang.'],
    ],
  },
  laporan: {
    title: 'Laporan penjualan',
    h1: 'Laporan yang membantu mengambil keputusan',
    lead: 'Dashboard menampilkan penjualan, transaksi, stok menipis, dan produk terlaris dalam satu layar.',
    heroImage: { key: 'db', alt: 'Laporan penjualan', kind: 'ui' },
    benefits: [
      ['chart', 'Gambaran yang jelas', 'Grafik penjualan dari 7 hari sampai 1 tahun.'],
      ['users', 'Performa per kasir', 'Lihat transaksi dan penjualan tiap kasir.'],
      ['tag', 'Produk terlaris', 'Ketahui produk yang paling sering terjual.'],
    ],
    flow: {
      reverse: true, eyebrow: 'Dashboard', title: 'Laporan yang tersedia',
      lead: 'Baca hasil usaha tanpa hitung manual.',
      items: [
        ['Penjualan harian', 'Pantau pendapatan dan jumlah transaksi setiap hari.'],
        ['Laporan per kasir', 'Bandingkan transaksi antar kasir.'],
        ['Laba rugi', 'Lihat hasil usaha dalam satu laporan.'],
      ],
      image: { key: '4', alt: 'Laporan penjualan', kind: 'ui' },
    },
    steps: {
      eyebrow: 'Alur', title: 'Membaca laporan', lead: 'Tiga langkah dari dashboard ke keputusan.',
      items: [
        ['Buka dashboard', 'Dari ponsel atau komputer.'],
        ['Pilih periode', '7 hari sampai 1 tahun.'],
        ['Ambil tindakan', 'Lihat produk terlaris dan aktivitas terbaru.'],
      ],
    },
    faqTitle: 'Pertanyaan tentang laporan penjualan',
    faq: [
      ['Apakah laporan bisa dilihat dari ponsel?', 'Bisa. Dashboard dapat dibuka dari ponsel atau komputer.'],
      ['Apakah semua pengguna bisa melihat laporan?', 'Tidak. Akses diatur menurut peran: pemilik, admin, dan kasir.'],
      ['Periode apa yang tersedia di grafik?', 'Grafik penjualan tersedia dari 7 hari sampai 1 tahun.'],
    ],
  },
  pelanggan: {
    title: 'Pelanggan dan poin',
    h1: 'Kenali pelanggan dan buat mereka kembali',
    lead: 'Simpan data pelanggan, riwayat belanja, program member, dan diskon loyalitas.',
    heroImage: { key: 'sv', alt: 'Pelanggan dan poin', kind: 'photo' },
    benefits: [
      ['users', 'Data terkumpul', 'Simpan data pelanggan saat transaksi berlangsung.'],
      ['receipt', 'Riwayat belanja', 'Lihat apa saja yang pernah dibeli pelanggan.'],
      ['tag', 'Diskon loyalitas', 'Beri keuntungan untuk pelanggan setia.'],
    ],
    flow: {
      reverse: false, eyebrow: 'Loyalitas', title: 'Program member yang sederhana',
      lead: 'Mulai dari data pelanggan sampai diskon.',
      items: [
        ['Data pelanggan', 'Catat pelanggan agar riwayat belanjanya tersimpan.'],
        ['Program member', 'Daftarkan pelanggan sebagai member.'],
        ['Poin dan diskon', 'Beri poin dan diskon loyalitas untuk pelanggan setia.'],
      ],
      image: { key: 'b', alt: 'Kasir memakai tablet kasir untuk program member', kind: 'photo' },
    },
    highlight: {
      reverse: true, eyebrow: 'Keunggulan', title: 'Struk digital yang membuat pelanggan kembali',
      lead: 'Kirim struk lewat WhatsApp dan simpan riwayat belanja.',
      points: ['Struk cetak atau WhatsApp', 'Riwayat belanja per pelanggan', 'Program member dan poin', 'Diskon khusus member'],
      image: { key: 'cf', alt: 'Pelanggan dan poin', kind: 'photo' },
    },
    faqTitle: 'Pertanyaan tentang pelanggan dan poin',
    faq: [
      ['Apakah riwayat belanja tersimpan?', 'Ya. Riwayat belanja tersimpan pada data pelanggan.'],
      ['Bisakah membuat harga khusus member?', 'Harga grosir dan member tersedia untuk usaha retail dan grosir.'],
      ['Bagaimana mengirim struk ke pelanggan?', 'Struk digital dapat dikirim lewat WhatsApp.'],
    ],
  },
  cabang: {
    title: 'Multi cabang',
    h1: 'Semua cabang dalam satu dashboard',
    lead: 'Pemilik melihat laporan gabungan dari semua outlet, sementara kasir hanya membuka bagian miliknya.',
    heroImage: { key: 'rs', alt: 'Multi cabang', kind: 'photo' },
    benefits: [
      ['store', 'Satu dashboard pusat', 'Pantau semua outlet tanpa berpindah akun.'],
      ['shield', 'Akses terkelola', 'Atur siapa yang boleh melihat apa.'],
      ['chart', 'Laporan gabungan', 'Bandingkan performa antar cabang.'],
    ],
    flow: {
      reverse: true, eyebrow: 'Banyak outlet', title: 'Kelola outlet tanpa repot',
      lead: 'Dari penambahan cabang sampai laporan gabungan.',
      items: [
        ['Tambah outlet', 'Daftarkan cabang baru ke sistem yang sama.'],
        ['Hak akses per peran', 'Pemilik, admin, dan kasir punya akses berbeda.'],
        ['Laporan per cabang', 'Lihat laporan tiap outlet atau gabungan semuanya.'],
      ],
      image: { key: '7', alt: 'Multi cabang', kind: 'ui' },
    },
    steps: {
      eyebrow: 'Alur', title: 'Mulai multi cabang', lead: 'Tiga langkah mengembangkan usaha.',
      items: [
        ['Tambahkan outlet', 'Daftarkan setiap cabang.'],
        ['Atur akses', 'Tentukan pemilik, admin, dan kasir.'],
        ['Pantau laporan', 'Lihat gabungan semua cabang.'],
      ],
    },
    faqTitle: 'Pertanyaan tentang multi cabang',
    faq: [
      ['Berapa cabang yang bisa dikelola?', 'Sesuaikan dengan kebutuhan Anda. Konsultasikan jumlah outlet ke tim IDR.'],
      ['Apakah kasir bisa melihat cabang lain?', 'Tidak. Akses diatur menurut peran dan outlet.'],
      ['Apakah laporan bisa digabung?', 'Bisa. Dashboard pusat menampilkan laporan gabungan semua cabang.'],
    ],
  },
  offline: {
    title: 'Mode offline',
    h1: 'Tetap berjualan saat internet mati',
    lead: 'Penjualan tetap tercatat tanpa koneksi, lalu data tersinkron saat perangkat kembali online.',
    benefits: [
      ['wifioff', 'Tanpa gangguan', 'Antrean tidak terhenti karena sinyal.'],
      ['clock', 'Sinkron otomatis', 'Data terkirim saat koneksi kembali.'],
      ['checkc', 'Data tetap utuh', 'Setiap transaksi tercatat di sistem.'],
    ],
    flow: {
      reverse: false, eyebrow: 'Offline', title: 'Kasir yang tidak bergantung sinyal',
      lead: 'Cocok untuk lokasi dengan internet tidak stabil.',
      items: [
        ['Transaksi tetap berjalan', 'Catat penjualan seperti biasa.'],
        ['Sinkron saat online', 'Data otomatis masuk ke laporan.'],
        ['Struk tetap bisa dicetak', 'Gunakan printer thermal tanpa internet.'],
      ],
      image: { key: 'rs', alt: 'Mode offline', kind: 'photo' },
    },
    steps: {
      eyebrow: 'Alur', title: 'Cara kerjanya', lead: 'Tiga tahap saat sinyal hilang.',
      items: [
        ['Internet mati', 'Kasir tetap bisa dibuka.'],
        ['Jual seperti biasa', 'Transaksi disimpan di perangkat.'],
        ['Online kembali', 'Data tersinkron ke sistem.'],
      ],
    },
    faqTitle: 'Pertanyaan tentang mode offline',
    faq: [
      ['Apakah semua fitur bisa dipakai offline?', 'Penjualan tetap berjalan. Fitur yang butuh internet, seperti kirim struk WhatsApp, menunggu koneksi kembali.'],
      ['Kapan data tersinkron?', 'Saat perangkat kembali online.'],
      ['Apakah data aman jika internet lama mati?', 'Transaksi tersimpan di perangkat sampai tersinkron.'],
    ],
  },
   printer: {
    title: 'Printer thermal',
    h1: 'Cetak struk di printer thermal',
    lead: 'Hubungkan printer lewat Bluetooth atau USB, dengan ukuran kertas 58 mm dan 80 mm.',
    benefits: [
      ['printer', 'Dua ukuran kertas', 'Pilih 58 mm atau 80 mm sesuai kebutuhan.'],
      ['bolt', 'Cetak cepat', 'Struk langsung keluar setelah pembayaran.'],
      ['chat', 'Alternatif digital', 'Kirim struk lewat WhatsApp.'],
    ],
    flow: {
      reverse: true, eyebrow: 'Perangkat', title: 'Sambungan fleksibel',
      lead: 'Pakai printer yang sudah Anda punya.',
      items: [
        ['Bluetooth', 'Cocok untuk kasir di ponsel atau tablet.'],
        ['USB', 'Sambungan stabil untuk kasir di komputer.'],
        ['58 mm dan 80 mm', 'Sesuaikan dengan ruang meja kasir.'],
      ],
      image: { key: 'pr', alt: 'Printer thermal', kind: 'photo' },
    },
    steps: {
      eyebrow: 'Alur', title: 'Cara memasang', lead: 'Tiga langkah menyambungkan printer.',
      items: [
        ['Nyalakan printer', 'Siapkan kertas thermal.'],
        ['Sambungkan', 'Lewat Bluetooth atau USB.'],
        ['Cetak', 'Selesaikan transaksi dan struk keluar.'],
      ],
    },
    faqTitle: 'Pertanyaan tentang printer thermal',
    faq: [
      ['Ukuran kertas apa yang didukung?', '58 mm dan 80 mm.'],
      ['Sambungan apa yang tersedia?', 'Bluetooth dan USB.'],
      ['Apakah merek printer tertentu diwajibkan?', 'Tanyakan ke tim IDR untuk memastikan kecocokan printer Anda.'],
    ],
  },
  impor: {
    title: 'Impor spreadsheet',
    h1: 'Masukkan ratusan produk lewat spreadsheet',
    lead: 'Unggah daftar produk sesuai template sehingga Anda tidak perlu input satu per satu.',
    benefits: [
      ['table', 'Sesuai template', 'Isi spreadsheet, lalu unggah.'],
      ['clock', 'Hemat waktu', 'Siap berjualan lebih cepat.'],
      ['checkc', 'Lebih rapi', 'Data produk seragam sejak awal.'],
    ],
    flow: {
      reverse: false, eyebrow: 'Impor', title: 'Dari spreadsheet ke kasir',
      lead: 'Mulai dengan data produk yang sudah Anda miliki.',
      items: [
        ['Unduh template', 'Gunakan format yang disediakan.'],
        ['Isi data produk', 'Nama, harga, dan stok awal.'],
        ['Unggah', 'Produk langsung muncul di kasir.'],
      ],
      image: { key: '0', alt: 'Impor spreadsheet', kind: 'ui' },
    },
    highlight: {
      reverse: true, eyebrow: 'Keunggulan', title: 'Cocok untuk migrasi',
      lead: 'Pindah dari catatan lama tanpa mengetik ulang.',
      points: ['Unggah dari Excel atau spreadsheet', 'Cocok untuk toko dengan banyak produk', 'Bisa diperbarui kapan saja', 'Didampingi tim IDR saat mulai'],
      image: { key: 'tb', alt: 'Impor spreadsheet', kind: 'photo' },
    },
    faqTitle: 'Pertanyaan tentang impor spreadsheet',
    faq: [
      ['Format file apa yang dipakai?', 'Spreadsheet sesuai template yang disediakan IDR.'],
      ['Bisakah impor lebih dari sekali?', 'Tanyakan ke tim IDR untuk alur pembaruan data.'],
      ['Apakah tim IDR membantu?', 'Ya, silakan konsultasi saat mulai.'],
    ],
  },
  barcode: {
    title: 'Barcode dan varian',
    h1: 'Scan barcode, kelola varian produk',
    lead: 'Cari produk lewat scan barcode dan atur varian seperti ukuran atau rasa.',
    benefits: [
      ['barcode', 'Scan cepat', 'Produk langsung masuk keranjang.'],
      ['tag', 'Varian produk', 'Satu produk, banyak pilihan.'],
      ['checkc', 'Minim salah input', 'Kurangi kesalahan ketik harga.'],
    ],
    flow: {
      reverse: true, eyebrow: 'Produk', title: 'Produk tertata rapi',
      lead: 'Barcode dan varian dalam satu daftar.',
      items: [
        ['Scan barcode', 'Gunakan pemindai atau kamera perangkat.'],
        ['Varian', 'Kelola ukuran, warna, atau rasa.'],
        ['Stok per varian', 'Pantau stok tiap pilihan.'],
      ],
      image: { key: 'b', alt: 'Barcode dan varian', kind: 'photo' },
    },
    steps: {
      eyebrow: 'Alur', title: 'Cara memakai', lead: 'Tiga langkah menjual dengan barcode.',
      items: [
        ['Daftarkan produk', 'Isi kode barcode dan varian.'],
        ['Scan di kasir', 'Produk muncul otomatis.'],
        ['Bayar', 'Selesaikan transaksi.'],
      ],
    },
    faqTitle: 'Pertanyaan tentang barcode dan varian',
    faq: [
      ['Apakah bisa scan lewat kamera ponsel?', 'Tanyakan ke tim IDR untuk perangkat yang Anda gunakan.'],
      ['Bisakah satu produk punya banyak varian?', 'Bisa. Varian dikelola pada produk yang sama.'],
      ['Apakah cocok untuk retail dan grosir?', 'Ya. Barcode dan varian ada di solusi retail dan grosir.'],
    ],
  },
  akses: {
    title: 'Hak akses pengguna',
    h1: 'Atur siapa boleh melihat dan mengubah apa',
    lead: 'Tentukan akses pemilik, admin, dan kasir agar data usaha tetap aman.',
    benefits: [
      ['shield', 'Data lebih aman', 'Kasir hanya melihat yang dibutuhkan.'],
      ['users', 'Peran jelas', 'Pemilik, admin, dan kasir.'],
      ['chart', 'Laporan terlindungi', 'Hanya peran tertentu yang membuka laporan.'],
    ],
    flow: {
      reverse: false, eyebrow: 'Peran', title: 'Tiga peran pengguna',
      lead: 'Setiap anggota tim bekerja sesuai tanggung jawabnya.',
      items: [
        ['Pemilik', 'Akses penuh ke laporan dan pengaturan.'],
        ['Admin', 'Kelola produk, stok, dan pengguna.'],
        ['Kasir', 'Fokus pada transaksi penjualan.'],
      ],
      image: { key: '7', alt: 'Hak akses pengguna', kind: 'ui' },
    },
    highlight: {
      reverse: true, eyebrow: 'Keunggulan', title: 'Tim bekerja lebih tenang',
      lead: 'Akses terkelola mengurangi risiko salah ubah data.',
      points: ['Peran berbeda per anggota tim', 'Laporan hanya untuk peran tertentu', 'Cocok untuk banyak kasir', 'Berlaku di semua outlet'],
      image: { key: 'kt', alt: 'Hak akses pengguna', kind: 'photo' },
    },
    faqTitle: 'Pertanyaan tentang hak akses pengguna',
    faq: [
      ['Peran apa saja yang tersedia?', 'Pemilik, admin, dan kasir.'],
      ['Apakah kasir bisa melihat laporan?', 'Tidak, kecuali diberi akses sesuai peran.'],
      ['Apakah berlaku untuk multi cabang?', 'Ya. Akses diatur per peran dan outlet.'],
    ],
  },
  emenu: {
    title: 'QR E-Menu dan denah meja',
    h1: 'QR E-Menu dan denah meja untuk restoran dan kafe',
    lead: 'Pelanggan memesan lewat QR, tim melayani sesuai denah meja.',
    benefits: [
      ['qr', 'Pesan lewat QR', 'Pelanggan membuka menu dari meja.'],
      ['table', 'Denah meja', 'Lihat status meja sekilas.'],
      ['clock', 'Layanan lebih cepat', 'Pesanan masuk langsung ke tim.'],
    ],
    flow: {
      reverse: true, eyebrow: 'Restoran dan kafe', title: 'Dari meja ke dapur',
      lead: 'Pesanan tercatat rapi tanpa bolak-balik.',
      items: [
        ['QR di meja', 'Pelanggan scan lalu memilih menu.'],
        ['Denah meja', 'Pantau meja kosong dan terisi.'],
        ['Pesanan masuk kasir', 'Tercatat di sistem dan siap dibayar.'],
      ],
      image: { key: 'sv', alt: 'QR E-Menu dan denah meja', kind: 'photo' },
    },
    steps: {
      eyebrow: 'Alur', title: 'Cara kerjanya', lead: 'Tiga langkah dari duduk sampai bayar.',
      items: [
        ['Scan QR', 'Pelanggan membuka E-Menu.'],
        ['Pesan', 'Pesanan masuk ke sistem.'],
        ['Bayar', 'Kasir menyelesaikan transaksi.'],
      ],
    },
    faqTitle: 'Pertanyaan tentang QR E-Menu dan denah meja',
    faq: [
      ['Untuk usaha apa fitur ini?', 'Restoran dan kafe.'],
      ['Apakah perlu aplikasi tambahan bagi pelanggan?', 'Tidak perlu, cukup scan QR.'],
      ['Apakah denah meja bisa disesuaikan?', 'Ya, silakan konsultasikan dengan tim IDR.'],
    ],
  },
}