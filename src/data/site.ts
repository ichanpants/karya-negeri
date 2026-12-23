// Data kontak & bisnis. Ubah di sini saja, seluruh halaman ikut berubah.
export const WA_ADMINS = [
  { label: 'Admin 1', number: '6281338200318', display: '0813-3820-0318' },
  { label: 'Admin 2', number: '6282225927050', display: '0822-2592-7050' },
]

export const INSTAGRAM_URL = 'https://www.instagram.com/karyanegeri_'
export const INSTAGRAM_HANDLE = '@karyanegeri_'
export const FACEBOOK_NAME = 'Karya Negeri'
export const FACEBOOK_URL = 'https://www.facebook.com/search/top?q=Karya%20Negeri'
export const MAPS_URL = 'https://maps.app.goo.gl/aBxD6YoXPdC47NtY8'
// Peta tertanam: titik dari listing Google Maps "KARYA NEGERI".
export const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=KARYA+NEGERI&ll=-8.1696694,113.7327789&z=17&hl=id&output=embed'
export const WORKSHOP_ADDRESS =
  'Perumahan Puri Bunga Nirwana Cluster Bintaro M 24, Karangrejo, Kec. Sumbersari, Kab. Jember, Jawa Timur 68121'
export const OPENING_HOURS = 'Senin – Sabtu, 08.00 – 18.00 WIB'

export function waLink(message: string, number = WA_ADMINS[0].number) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const CONSULT_MESSAGE =
  'Halo Karya Negeri, saya ingin konsultasi kebutuhan konveksi/percetakan. Terima kasih.'

export const orderMessage = (product: string) =>
  `Halo Karya Negeri, saya tertarik memesan *${product}*. Boleh info detail harga, pilihan bahan, dan minimal ordernya? Terima kasih.`
