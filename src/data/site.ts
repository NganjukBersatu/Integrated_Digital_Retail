import type { FooterColumn, NavLink } from '../types'

export const navLinks: NavLink[] = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Solusi', href: '#solusi' },
  { label: 'Harga', href: '#harga' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'FAQ', href: '#faq' },
]

export const contact = {
  whatsappUrl: 'https://wa.me/6285119966640',
  whatsappLabel: '+62 851-1996-6640',
  email: 'idrofficialcorp@gmail.com',
  address: 'Dsn. Batur, Ds. Sumberkepuh, Kec. Tanjunganom, Kab. Nganjuk, Jawa Timur',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dsn.+Batur,+Ds.+Sumberkepuh,+Kec.+Tanjunganom,+Kab.+Nganjuk,+Jawa+Timur',
}

export const socials: NavLink[] = [
  { label: 'Instagram', href: 'https://instagram.com/idrofficialcorp' },
  { label: 'TikTok', href: 'https://tiktok.com/@idrofficialcorp' },
  { label: 'X', href: 'https://x.com/idrofficialcorp' },
]

export const footerColumns: FooterColumn[] = [
  {
    title: 'Jelajahi',
    links: [
      { label: 'Beranda', href: '#beranda' },
      { label: 'Fitur', href: '#fitur' },
      { label: 'Solusi', href: '#solusi' },
      { label: 'Harga', href: '#harga' },
    ],
  },
  {
    title: 'Informasi',
    links: [
      { label: 'Tentang IDR', href: '#tentang' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Konsultasi', href: '#kontak' },
    ],
  },
]