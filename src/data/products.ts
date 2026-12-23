// Katalog produk. Untuk menambah produk, salin satu blok lalu ubah isinya.
// Foto: taruh file di public/produk/ lalu isi `image: 'produk/nama-file.jpg'`.
export const CATEGORIES = [
  'Apparel & Konveksi',
  'Seminar Kit',
  'Souvenir & Merchandise',
] as const

export type Category = (typeof CATEGORIES)[number]

export type Product = {
  id: string
  name: string
  description: string
  category: Category
  image?: string
}

export const PRODUCTS: Product[] = [
  { id: 'polo-bordir', name: 'Polo Shirt Bordir', category: 'Apparel & Konveksi', description: 'Seragam instansi dan kantor dengan logo bordir yang rapi.', image: 'produk/polo-bordir.jpg' },
  { id: 'polo-sablon', name: 'Polo Shirt Sablon', category: 'Apparel & Konveksi', description: 'Polo berkerah dengan desain sablon untuk tim dan kegiatan.', image: 'produk/polo-sablon.jpg' },
  { id: 'kaos-24s', name: 'Kaos 24s Sablon', category: 'Apparel & Konveksi', description: 'Cotton Combed 24s untuk event dan komunitas.', image: 'produk/kaos-24s.jpg' },
  { id: 'jersey-fullprint', name: 'Jersey Fullprint', category: 'Apparel & Konveksi', description: 'Untuk olahraga, panitia, dan komunitas.', image: 'produk/jersey-fullprint.jpg' },
  { id: 'kaos-topi-rimba', name: 'Kaos dan Topi Rimba', category: 'Apparel & Konveksi', description: 'Paket kegiatan outdoor dan lapangan.', image: 'produk/kaos-topi-rimba.jpg' },
  { id: 'seminar-kit', name: 'Tas Spunbond, Lanyard + ID Card, & Book Note', category: 'Seminar Kit', description: 'Paket seminar kit lengkap untuk peserta acara.', image: 'produk/seminar-kit.jpg' },
  { id: 'tas-spunbond', name: 'Tas Spunbond Sablon', category: 'Seminar Kit', description: 'Goodie bag custom dengan logo acara Anda.', image: 'produk/tas-spunbond.jpg' },
  { id: 'mug', name: 'Mug Full Print', category: 'Souvenir & Merchandise', description: 'Mug custom berlogo instansi atau event.', image: 'produk/mug.jpg' },
  { id: 'payung', name: 'Payung Sablon', category: 'Souvenir & Merchandise', description: 'Merchandise promosi yang berguna dipakai harian.', image: 'produk/payung.jpg' },
  { id: 'box-souvenir', name: 'Box Souvenir', category: 'Souvenir & Merchandise', description: 'Kemasan custom agar souvenir tampil lebih rapi.', image: 'produk/box-souvenir.jpg' },
]
